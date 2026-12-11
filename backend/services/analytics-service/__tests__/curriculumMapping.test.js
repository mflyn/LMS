process.env.JWT_SECRET = 'synthetic-curriculum-test-only-auth';
process.env.MONGO_URI = 'mongodb://127.0.0.1:1/synthetic-config-only';
process.env.GATEWAY_IDENTITY_SECRET = 'synthetic-curriculum-test-only-gateway';
const { randomUUID } = require('crypto');
const { createHttpTestHarness } = require('../../../common/test/httpTestHarness');
const { createIdentityHeaders, resetIdentityNonceStore } = require('../../../common/middleware/gatewayIdentity');
const { createApp } = require('../app');
const { id, seed, Mistake, Event, Family, User, transactionRunner } = require('./helpers/ai3MistakeFixtures');
const { createCurriculumRouters } = require('../routes/curriculum');
const { pack, digest } = require('../services/curriculumPack');
const Ajv2020 = require('ajv/dist/2020');
const validSnapshot = new Ajv2020().compile(require('../../../../docs/contracts/curriculum-card-snapshot-v2.schema.json'));

const { request, close } = createHttpTestHarness();
const base = '/api/curriculum/nodes';
let app, f, path, mapping;
const makeApp = (enabled = true) => createApp({ env: { CURRICULUM_CARDS_ENABLED: enabled ? 'true' : 'false' } });
beforeAll(async () => { for (const model of [Mistake, Event, Family, User]) await model.init(); });
beforeEach(async () => {
  resetIdentityNonceStore(); f = await seed(); app = makeApp();
  path = '/api/mistakes/' + f.targetId; mapping = path + '/curriculum-mapping';
});
afterEach(close);
async function call(method, url, body, user = { role: 'parent', id: f.actorId }) {
  const req = (await request(app))[method](url).set(createIdentityHeaders({
    method: method.toUpperCase(), originalUrl: url, user, secret: process.env.GATEWAY_IDENTITY_SECRET
  }));
  return body ? req.send(body) : req;
}
async function command() {
  const list = await call('get', base + '/search');
  expect(list.status).toBe(200);
  const { packVersion, items } = list.body.data;
  expect(items).toHaveLength(3);
  const cardId = items[0].cardId;
  const detail = await call('get', base + '/' + cardId + '?packVersion=' + packVersion);
  expect(detail.status).toBe(200);
  return { action: 'select', expectedVersion: 0, commandId: randomUUID(), cardId, packVersion,
    contentHash: detail.body.data.contentHash };
}
const resolve = body => call('post', mapping + '/commands/' + body.commandId + '/resolve', {});
const projection = async () => (await call('get', mapping)).body.data.curriculumMapping;
const receipts = () => Mistake.db.model('CurriculumCommand').countDocuments({});
test.each([true, false])('ambiguous rejection commit never reports definitive 409 (committed=%s)', async committed => {
  const body = await command();
  await call('patch', path, { subject: 'english' });
  const env = { CURRICULUM_CARDS_ENABLED: 'true' };
  app = createApp({ env, curriculum: createCurriculumRouters({ env, transaction: async work => {
    if (committed) await transactionRunner(work);
    throw new Error('synthetic ambiguous commit');
  } }) });
  const unknown = await call('put', mapping, body);
  expect(unknown.status).toBe(503); expect(unknown.body.error.details).not.toHaveProperty('outcome');
  expect(await receipts()).toBe(committed ? 1 : 0);
  app = makeApp();
  await call('patch', path, { subject: '数学' });
  expect((await resolve(body)).body.data).toEqual({ commandId: body.commandId, outcome: 'notApplied' });
  expect((await call('put', mapping, body)).body.error.code).toBe('COMMAND_NOT_APPLIED');
  expect(await receipts()).toBe(1);
  expect((await projection()).version).toBe(0);
  expect((await call('put', mapping, { ...body, commandId: randomUUID() })).body.data.appliedVersion).toBe(1);
});
test.each([['改科', { subject: 'english' }, 409], ['普通备注', { parentNote: 'Synthetic edit' }, 200]])(
  'transaction rechecks after ordinary PATCH commits during select: %s', async (_label, patch, status) => {
    const body = await command(), original = Mistake.updateOne.bind(Mistake);
    let editResponse;
    const spy = jest.spyOn(Mistake, 'updateOne').mockImplementationOnce(async (...args) => {
      editResponse = await call('patch', path, patch);
      return original(...args);
    });
    try {
      const result = await call('put', mapping, body);
      expect(editResponse.status).toBe(200); expect(result.status).toBe(status);
      const saved = await Mistake.findById(f.targetId).lean();
      expect(saved).toMatchObject(patch); expect(saved.stateRevision).toBe(1);
      expect((await projection()).version).toBe(status === 200 ? 1 : 0);
      if (status === 409) expect(result.body.error.code).toBe('SUBJECT_NOT_APPLICABLE');
    } finally { spy.mockRestore(); }
  });
test('valid catalog references, no learning writes; invalid/injected requests never claim a command', async () => {
  for (const [q, nodeId, printedPages] of [['竖式', 'cnm_p102', '43–44'], ['乘法应用', 'cnm_p087', '45、47、51'], ['估算', 'cnm_p233', '53–55']]) {
    const list = await call('get', base + '/search?q=' + encodeURIComponent(q));
    expect(list.body.data.items).toHaveLength(1);
    const { cardId } = list.body.data.items[0];
    const detail = await call('get', base + '/' + cardId + '?packVersion=' + list.body.data.packVersion);
    expect(detail.body.data).toMatchObject({ printedPages, source: { nodeId, license: 'CC BY-NC 4.0' } });
    expect(detail.headers['cache-control']).toBe('no-store');
  }
  expect((await call('get', base + '/search?q=unknown')).body.data.items).toEqual([]);
  const body = await command();
  expect((await call('put', mapping, { ...body, familyId: f.familyId })).status).toBe(400);
  const forbidden = await call('patch', path, { curriculumMapping: { version: 3 } });
  expect(forbidden.status).toBe(403); expect(forbidden.body.error.code).toBe('FIELD_ACCESS_DENIED');
  expect(await receipts()).toBe(0); expect((await projection()).version).toBe(0);
  expect(await Event.countDocuments({ mistakeId: f.targetId })).toBe(0);
});
test.each(['subject', 'pack', 'version'])('durably rejects %s conflicts before delayed replay', async kind => {
  const body = await command();
  if (kind === 'subject') expect((await call('patch', path, { subject: 'english' })).status).toBe(200);
  if (kind === 'pack') {
    const version = 'synthetic-next', candidate = { version, cards: pack.cards.map(({ contentHash: _old, ...card }) => {
      const next = { ...card, packVersion: version }; return { ...next, contentHash: digest(next) };
    }) };
    const env = { CURRICULUM_CARDS_ENABLED: 'true' };
    app = createApp({ env, curriculum: createCurriculumRouters({ env, candidate, releaseHash: digest(candidate) }) });
    expect((await call('get', base + '/search')).body.data.packVersion).toBe(version);
  }
  if (kind === 'version') body.expectedVersion = 1;
  const denied = await call('put', mapping, body);
  const receipt = { commandId: body.commandId, outcome: 'notApplied' };
  expect(denied.status).toBe(409);
  expect(denied.body.error).toMatchObject({ code: {subject:'SUBJECT_NOT_APPLICABLE',pack:'PACK_CHANGED',version:'VERSION_CONFLICT'}[kind], details: receipt });
  if (kind === 'subject') await call('patch', path, { subject: 'Math' });
  if (kind === 'pack') app = makeApp();
  expect((await call('put', mapping, body)).body.error).toMatchObject({ code: 'COMMAND_NOT_APPLIED', details: receipt });
  expect((await resolve(body)).body.data).toEqual(receipt);
  expect(await projection()).toEqual({ version: 0, snapshot: null, applicability: 'none' });
});
test('confirmed snapshot survives off, subject change, old command and explicit clear', async () => {
  const body = await command(), receipt = { commandId: body.commandId, outcome: 'applied', appliedVersion: 1 };
  expect((await call('put', mapping, body)).body.data).toEqual(receipt);
  const stored = await projection();
  expect(stored).toMatchObject({ version: 1, applicability: 'applicable', snapshot: { contentHash: body.contentHash, cardId: body.cardId } });
  expect(validSnapshot(stored.snapshot)).toBe(true);
  expect(validSnapshot({ ...stored.snapshot, childId: f.childId })).toBe(false);
  expect((await call('put', mapping, { ...body, expectedVersion: 1 })).status).toBe(409);
  await call('patch', path, { subject: 'english' });
  app = makeApp(false);
  expect((await call('get', base + '/search')).status).toBe(503);
  expect(await projection()).toEqual({ ...stored, applicability: 'historical' });
  expect((await resolve(body)).body.data).toEqual(receipt);
  expect((await call('put', mapping, body)).body.data).toEqual(receipt);
  const clear = { action: 'clear', expectedVersion: 1, commandId: randomUUID() };
  expect((await call('put', mapping, clear)).status).toBe(503);
  app = makeApp();
  expect((await call('put', mapping, clear)).status).toBe(200);
  expect(await projection()).toEqual({ version: 2, snapshot: null, applicability: 'none' });
  expect((await resolve(body)).body.data).toEqual(receipt);
  expect(await Event.countDocuments({ mistakeId: f.targetId })).toBe(0);
});
test('explicit cancellation is repeatable; co-parent cannot cancel another actor operation', async () => {
  const body = await command();
  const cancel = await resolve(body);
  expect(cancel.body.data).toEqual({ commandId: body.commandId, outcome: 'notApplied' });
  expect((await resolve(body)).body.data).toEqual(cancel.body.data);
  expect((await call('put', mapping, body)).body.error.code).toBe('COMMAND_NOT_APPLIED');
  const member = { role: 'parent', id: f.memberId };
  expect((await call('put', mapping, body, member)).body.data.outcome).toBe('applied');
  expect((await resolve(body)).body.data.outcome).toBe('notApplied');
});
test('concurrent co-parents need the version actually viewed', async () => {
  const body = await command();
  const results = await Promise.all([call('put', mapping, body), call('put', mapping,
    { ...body, commandId: randomUUID() }, { role: 'parent', id: f.memberId })]);
  expect(results.map(r => r.status).sort()).toEqual([200, 409]);
  expect((await projection()).version).toBe(1);
});
test('unreadable pack keeps stored snapshot and original receipts, not new claims', async () => {
  const body = await command();
  expect((await call('put', mapping, body)).status).toBe(200);
  const stored = await projection(), env = { CURRICULUM_CARDS_ENABLED: 'true' };
  app = createApp({ env, curriculum: createCurriculumRouters({ env, candidate: { version: pack.version, cards: [] } }) });
  expect((await call('get', base + '/search')).status).toBe(503);
  expect(await projection()).toEqual(stored);
  expect((await resolve(body)).body.data.appliedVersion).toBe(1);
  expect((await call('put', mapping, { action: 'clear', commandId: randomUUID(), expectedVersion: 1 })).status).toBe(503);
  expect(await receipts()).toBe(1);
});
test('original receipt cannot restore a snapshot another parent has removed', async () => {
  const body = await command();
  const first = await call('put', mapping, body);
  expect(first.status).toBe(200);
  const clear = { action: 'clear', commandId: randomUUID(), expectedVersion: 1 };
  expect((await call('put', mapping, clear, { role: 'parent', id: f.memberId })).body.data.appliedVersion).toBe(2);
  for (const reply of [await resolve(body), await resolve(body), await call('put', mapping, body)]) {
    expect(reply.body.data).toEqual(first.body.data);
  }
  expect(await projection()).toEqual({ version: 2, snapshot: null, applicability: 'none' });
  expect(await receipts()).toBe(2);
});
test('old child access preserved, no mapping on child DTO; cross-scope and revoked access denied', async () => {
  const body = await command();
  await call('put', mapping, body);
  const child = { role: 'student', id: f.childId, childId: f.childId, familyId: f.familyId, tokenVersion: 0 };
  const detail = await call('get', path, null, child);
  expect(detail.status).toBe(200);
  expect(detail.body.data.mistake).not.toHaveProperty('curriculumMapping');
  expect((await call('get', mapping, null, child)).status).toBe(403);
  expect((await call('put', mapping, body, child)).status).toBe(403);
  expect((await call('get', base + '/search', null, child)).body.error.code).toBe('CHILD_ACCESS_DENIED');
  expect((await call('post', mapping + '/commands/' + body.commandId + '/resolve', {}, child)).status).toBe(403);
  expect((await call('patch', path, { reviewed: true }, child)).status).toBe(200);
  expect((await call('patch', path, { subject: 'english' }, child)).body.error.code).toBe('FIELD_ACCESS_DENIED');
  const foreign = await seed();
  const foreignPath = '/api/mistakes/' + foreign.targetId;
  expect((await call('get', foreignPath, null, child)).body.error.code).toBe('CHILD_ACCESS_DENIED');
  const outside = await call('get', foreignPath + '/curriculum-mapping');
  const absent = await call('get', '/api/mistakes/' + id() + '/curriculum-mapping');
  expect(outside.status).toBe(404); expect(absent.status).toBe(404); expect(outside.body).toEqual(absent.body);
  expect((await call('get', mapping, null, { role: 'parent', id: id() })).status).toBe(404);
  await Family.updateOne({ _id: f.familyId }, { $pull: { memberParentIds: f.memberId } });
  expect((await call('post', mapping + '/commands/' + body.commandId + '/resolve', {}, { role:'parent',id:f.memberId })).status).toBe(404);
});
