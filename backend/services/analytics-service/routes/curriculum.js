const express = require('express');
const mongoose = require('mongoose');
const { authenticateGateway } = require('../../../common/middleware/auth');
const { resolveChildAccess, resolveFamilyAccess } = require('../../../common/utils/familyAccess');
const { sendFamilyError } = require('../../../common/utils/familyResponse');
const { runMongoTransaction } = require('../../../common/services/mongoTransaction');
const Family = require('../../../common/models/Family');
const Mistake = require('../models/FamilyMistake');
const { pack, verifyPack, math, digest, projection, summary, snapshotOf } = require('../services/curriculumPack');

const Receipt = mongoose.models.CurriculumCommand || mongoose.model('CurriculumCommand', new mongoose.Schema({
  _id: String, commandId: String, bodyHash: String, outcome: { type: String, enum: ['applied', 'notApplied'] },
  appliedVersion: Number
}, { versionKey: false, autoCreate: false, autoIndex: false, strict: 'throw' }));
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const validId = s => typeof s === 'string' && uuid.test(s);
const fail = (status, code, message, details) => ({ status, code, message, details });
const missing = () => fail(404, 'RESOURCE_NOT_FOUND', 'Resource not found');
const invalid = () => fail(400, 'VALIDATION_ERROR', 'Invalid curriculum request');
const unavailable = () => fail(503, 'CURRICULUM_UNAVAILABLE', 'Curriculum selection is unavailable');
const success = data => ({ status: 200, data });
const keysOnly = (obj, keys) => obj && typeof obj === 'object' && !Array.isArray(obj)
  && Object.keys(obj).every(k => keys.includes(k));
function normalize(body) {
  const base = ['commandId', 'expectedVersion', 'action'];
  if (!validId(body?.commandId) || !Number.isSafeInteger(body.expectedVersion) || body.expectedVersion < 0) return null;
  const keys = body.action === 'select' ? [...base, 'cardId', 'packVersion', 'contentHash'] : base;
  if (!['select', 'clear'].includes(body.action) || !keysOnly(body, keys) || keys.length !== Object.keys(body).length) return null;
  if (body.action === 'select' && (![body.cardId, body.packVersion].every(v => typeof v === 'string' && /^[A-Za-z0-9._-]{1,96}$/.test(v))
    || typeof body.contentHash !== 'string' || !/^[0-9a-f]{64}$/.test(body.contentHash))) return null;
  return Object.fromEntries(keys.map(k => [k, body[k]]));
}
const output = (res, result) => result.status === 200
  ? res.json({ success: true, data: result.data })
  : sendFamilyError(res, result.status, result.code, result.message, result.details);
const guarded = fn => async (req, res) => {
  try { return output(res, await fn(req)); }
  catch { return output(res, fail(503, 'CURRICULUM_RESULT_UNKNOWN', 'Result cannot be confirmed')); }
};
const parentOnly = (req, res, next) => req.user.role === 'parent'
  ? next() : output(res, fail(403, 'CHILD_ACCESS_DENIED', 'Parent access required'));
const noFamily = () => fail(403, 'CHILD_ACCESS_DENIED', 'Current family access required');
const protect = router => router.use((req, res, next) => { res.set('Cache-Control', 'no-store'); next(); }, authenticateGateway, parentOnly);
const fields = '_id familyId childId subject curriculumMapping';
async function scopeOf(req) {
  if (![req.params.mistakeId, req.user.id].every(value => /^[a-f0-9]{24}$/i.test(value))) return null;
  const families = await Family.find({ $or: [{ ownerParentId: req.user.id }, { memberParentIds: req.user.id }] })
    .select('_id childIds').lean();
  if (!families.length) return null;
  const target = await Mistake.findOne({ _id: req.params.mistakeId,
    $or: families.map(f => ({ familyId: f._id, childId: { $in: f.childIds } })) }).select('childId familyId').lean();
  if (!target) return null;
  const access = await resolveChildAccess(req.user, String(target.childId));
  if (String(access?.familyId) !== String(target.familyId)) return null;
  return { _id: target._id, childId: target.childId, familyId: target.familyId };
}
function terminal(row, body) {
  const data = { commandId: row.commandId, outcome: row.outcome };
  if (row.outcome === 'applied') {
    data.appliedVersion = row.appliedVersion;
    if (body && digest(body) !== row.bodyHash) return fail(409, 'COMMAND_ID_REUSED', 'Command body differs');
  } else if (body) return fail(409, 'COMMAND_NOT_APPLIED', 'Original command was not applied', data);
  return success(data);
}
function createCurriculumRouters({ env, candidate = pack, releaseHash,
  transaction = work => runMongoTransaction({ mongooseInstance: mongoose, work }) }) {
  const verified = verifyPack(candidate, releaseHash);
  const enabled = () => env.CURRICULUM_CARDS_ENABLED === 'true' && verified;
  let collectionReady;
  const catalog = protect(express.Router());
  catalog.get('/search', guarded(async req => {
    if (!await resolveFamilyAccess(req.user)) return noFamily();
    if (!enabled()) return unavailable();
    const { q = '' } = req.query;
    if (!keysOnly(req.query, ['q']) || typeof q !== 'string' || [...q.trim()].length > 64) return invalid();
    const items = candidate.cards.filter(c => [c.displayName, ...c.aliases].some(name => name.includes(q.trim()))).map(summary);
    return success({ packVersion: candidate.version, items });
  }));
  catalog.get('/:cardId', guarded(async req => {
    if (!await resolveFamilyAccess(req.user)) return noFamily();
    if (!enabled()) return unavailable();
    if (!keysOnly(req.query, ['packVersion']) || typeof req.query.packVersion !== 'string') return invalid();
    if (req.query.packVersion !== candidate.version) return fail(409, 'PACK_CHANGED', 'Reopen the current card');
    const card = candidate.cards.find(c => c.cardId === req.params.cardId);
    return card ? success(card) : missing();
  }));
  const mapping = protect(express.Router({ mergeParams: true }));
  const view = m => ({ curriculumMapping: projection(m), curriculumMappingEnabled: enabled(), canSelectCurriculum: enabled() && math(m.subject) });
  mapping.get('/', guarded(async req => {
    const scope = await scopeOf(req);
    const target = scope && await Mistake.findOne(scope).select(fields).lean();
    return target ? success(view(target)) : missing();
  }));
  async function execute(req, resolve) {
    const scope = await scopeOf(req);
    if (!scope) return missing();
    const body = resolve ? null : normalize(req.body);
    const commandId = resolve ? req.params.commandId : body?.commandId;
    if (!validId(commandId) || !keysOnly(req.query, []) || (resolve && !keysOnly(req.body ?? {}, []))) return invalid();
    const key = digest([scope.familyId, scope.childId, scope._id, req.user.id, commandId]);
    // Older replica sets require the collection to exist before a snapshot transaction.
    if (resolve || enabled()) {
      if (!collectionReady) collectionReady = Receipt.createCollection().catch(e => { collectionReady = null; throw e; });
      await collectionReady;
    }
    try {
      return await transaction(async session => {
        const target = await Mistake.findOne(scope).select(fields).session(session).lean();
        if (!target) return missing();
        const access = await resolveChildAccess(req.user, String(scope.childId));
        if (String(access?.familyId) !== String(scope.familyId)) return missing();
        const prior = await Receipt.findById(key).session(session).lean();
        if (prior) return terminal(prior, body);
        if (!resolve && !enabled()) return unavailable();
        const version = projection(target).version;
        const card = body?.action === 'select' && candidate.cards.find(c => c.cardId === body.cardId);
        let conflict;
        if (body?.action === 'select' && !math(target.subject)) conflict = 'SUBJECT_NOT_APPLICABLE';
        else if (body?.action === 'select' && (!card || candidate.version !== body.packVersion || card.contentHash !== body.contentHash)) conflict = 'PACK_CHANGED';
        else if (body && version !== body.expectedVersion) conflict = 'VERSION_CONFLICT';
        const data = { commandId, outcome: resolve || conflict ? 'notApplied' : 'applied' };
        if (data.outcome === 'applied') {
          if (!Number.isSafeInteger(version + 1)) throw new Error('Invalid mapping version');
          data.appliedVersion = version + 1;
          const changed = await Mistake.updateOne(scope, { $set: { curriculumMapping: {
            version: data.appliedVersion, snapshot: card ? snapshotOf(card) : null,
            confirmedBy: req.user.id, confirmedAt: new Date()
          } } }, { session, timestamps: false });
          if (changed.matchedCount !== 1) throw new Error('Target changed');
        }
        await Receipt.create([{ _id: key, ...data, ...(body ? { bodyHash: digest(body) } : {}) }], { session });
        return conflict ? fail(409, conflict, 'Review the current mapping before choosing again', data) : success(data);
      });
    } catch (e) {
      if (e.code !== 11000) throw e;
      const current = await scopeOf(req);
      if (!current || String(current.familyId) !== String(scope.familyId) || String(current.childId) !== String(scope.childId)) return missing();
      const winner = await Receipt.findById(key).readConcern('majority').lean();
      if (!winner) throw e;
      return terminal(winner, body);
    }
  }
  mapping.put('/', guarded(req => execute(req, false)));
  mapping.post('/commands/:commandId/resolve', guarded(req => execute(req, true)));
  return { catalog, mapping, view };
}
module.exports = { createCurriculumRouters };
