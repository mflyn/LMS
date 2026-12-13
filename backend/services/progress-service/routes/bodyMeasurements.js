const express = require('express');
const mongoose = require('mongoose');
const { authenticateGateway } = require('../../../common/middleware/auth');
const User = require('../../../common/models/User');
const { assertLocalDate, formatLocalDate } = require('../../../common/utils/familyDate');
const { logFamilyOperation } = require('../../../common/utils/familyAudit');
const { parsePagination, sendFamilyError } = require('../../../common/utils/familyResponse');
const { requireParentChild } = require('../services/growthAccess');
const BodyMeasurement = require('../models/BodyMeasurement');

const router = express.Router();
const isId = value => typeof value === 'string' && /^[0-9a-f]{24}$/i.test(value);
const validNumber = value => value === null || (typeof value === 'number' && value > 0
  && /^\d{1,3}(\.\d{1,2})?$/.test(String(value)));
const invalid = res => sendFamilyError(res, 400, 'VALIDATION_ERROR', 'Invalid measurement');
const denied = res => sendFamilyError(res, 403, 'CHILD_ACCESS_DENIED', 'Cannot access measurements');
const stale = res => sendFamilyError(res, 409, 'MEASUREMENT_CHANGED', 'Reload measurements');
const view = ({ date, heightCm, weightKg, revision }) => ({ date, heightCm, weightKg, revision });

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
}, authenticateGateway);

const scoped = handler => async (req, res) => {
  if (req.user.role !== 'parent' || !isId(req.user.id)) return denied(res);
  const childId = ['GET', 'HEAD', 'DELETE'].includes(req.method) ? req.query.childId : req.body?.childId;
  if (!isId(childId) || (req.params.revision && !isId(req.params.revision))) return invalid(res);
  try {
    // Read the stored scalar without schema defaults. Only legacy accounts may omit status.
    const actor = await User.findOne({ _id: req.user.id, role: 'parent' }).select('status').lean();
    if (!actor || (Object.hasOwn(actor, 'status') && actor.status !== 'active')) return denied(res);
    const access = await requireParentChild(req.user, childId);
    if (!access || (req.user.familyId && req.user.familyId !== String(access.familyId))) return denied(res);
    const scope = { familyId: String(access.familyId), childId: String(access.child._id) };
    return await handler(req, res, scope, formatLocalDate(new Date(), access.family.timezone));
  } catch (error) {
    if (error.code === 11000) return sendFamilyError(res, 409, 'MEASUREMENT_EXISTS', 'Date already recorded');
    return sendFamilyError(res, 500, 'INTERNAL_ERROR', 'Cannot process measurements');
  }
};

router.get('/', scoped(async (req, res, scope, today) => {
  let pagination;
  try { pagination = parsePagination(req.query); } catch { return invalid(res); }
  const { skip, page, pageSize } = pagination;
  const [rows, total] = await Promise.all([
    BodyMeasurement.find(scope).sort({ date: -1 }).skip(skip).limit(pageSize).lean(),
    BodyMeasurement.countDocuments(scope)
  ]);
  return res.json({ success: true, data: { ...scope, today, items: rows.map(view), total, page, pageSize } });
}));

const save = scoped(async (req, res, scope, today) => {
  const { date, heightCm = null, weightKg = null } = req.body;
  const editing = req.method === 'PATCH';
  if (Object.keys(req.body).some(key => !['childId', 'date', 'heightCm', 'weightKg'].includes(key))
      || typeof date !== 'string' || date > today || !validNumber(heightCm) || !validNumber(weightKg)
      || (heightCm === null && weightKg === null)
      || (editing && (!('heightCm' in req.body) || !('weightKg' in req.body)))) return invalid(res);
  try { assertLocalDate(date); } catch { return invalid(res); }

  // The built-in unique _id protects a day even on installations where autoIndex is disabled.
  const _id = [scope.familyId, scope.childId, date].join(':');
  const values = { heightCm, weightKg, revision: new mongoose.Types.ObjectId(), updatedBy: req.user.id };
  const item = editing
    ? await BodyMeasurement.findOneAndUpdate(
      { ...scope, _id, revision: req.params.revision }, { $set: values }, { new: true }
    )
    : await BodyMeasurement.create({ ...scope, _id, date, ...values, createdBy: req.user.id });
  if (!item) return stale(res);
  logFamilyOperation(req, { ...scope, operation: editing ? 'measurement.update' : 'measurement.create', result: 'saved' });
  return res.status(editing ? 200 : 201).json({ success: true, data: { ...scope, item: view(item) } });
});

router.post('/', save);
router.patch('/:revision', save);
router.delete('/:revision', scoped(async (req, res, scope) => {
  const { revision } = req.params;
  const deleted = await BodyMeasurement.findOneAndDelete({ ...scope, revision });
  if (!deleted) return stale(res);
  logFamilyOperation(req, { ...scope, operation: 'measurement.delete', result: 'deleted' });
  return res.json({ success: true, data: { ...scope, deletedRevision: revision } });
}));

module.exports = router;
