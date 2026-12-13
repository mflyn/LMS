const { createHttpTestHarness } = require('../../../common/test/httpTestHarness');
const { createTask5Fixtures } = require('./helpers/task5Fixtures');
const app = require('../server');
const { formatLocalDate } = require('../../../common/utils/familyDate');
const BodyMeasurement = require('../models/BodyMeasurement');
const User = require('../../../common/models/User');

const { request, close } = createHttpTestHarness();
afterEach(close);
const root = '/api/growth-logs/measurements';
let f, client, childId;
beforeEach(async () => {
  f = await createTask5Fixtures();
  client = await request(app);
  childId = String(f.childA1._id);
});
const call = (method, url, user = f.parentA) => client[method](url)
  .set(f.headers(user, method.toUpperCase(), url));
const list = () => call('get', root + '?childId=' + childId);
const sample = { date: '2025-01-02', heightCm: 121.5, weightKg: 23.05 };
const create = (data = sample) => call('post', root).send({ childId, ...data });

test('measurements are private from ordinary logs; history is dated, paged and may contain one metric', async () => {
  const saved = await create().expect(201);
  expect(saved.headers['cache-control']).toContain('no-store');
  const { revision } = saved.body.data.item;
  expect(revision).toMatch(/^[a-f0-9]{24}$/);
  await create({ date: '2024-02-29', heightCm: 120 }).expect(201);
  await create({ date: '2025-01-03', weightKg: 24 }).expect(201);
  const response = await list().expect(200);
  expect(response.headers['cache-control']).toContain('no-store');
  expect(response.body.data).toMatchObject({
    familyId: String(f.familyA._id), childId, total: 3,
    today: formatLocalDate(new Date(), f.familyA.timezone)
  });
  expect(response.body.data.items).toEqual([
    { date: '2025-01-03', heightCm: null, weightKg: 24, revision: expect.any(String) },
    { ...sample, revision },
    { date: '2024-02-29', heightCm: 120, weightKg: null, revision: expect.any(String) }
  ]);
  const page = await call('get', root + '?childId=' + childId + '&pageSize=1&page=2').expect(200);
  expect(page.body.data.items).toEqual([{ ...sample, revision }]);
  for (const user of [f.parentA, f.childA1]) {
    const logs = await call('get', '/api/growth-logs?childId=' + childId, user).expect(200);
    expect(logs.body.data.items).toEqual([]);
  }
});

test('duplicate dates, stale co-parent edits, delete and recreate cannot overwrite each other', async () => {
  const [first, second] = await Promise.all([create(), create()]);
  expect([first.status, second.status].sort()).toEqual([201, 409]);
  const revision = (await list()).body.data.items[0].revision;
  const path = root + '/' + revision;
  f.familyA.memberParentIds.push(f.parentB._id);
  await f.familyA.save();
  const change = { childId, ...sample, weightKg: null };
  const saved = await call('patch', path, f.parentB).send(change).expect(200);
  const next = saved.body.data.item.revision;
  expect(next).not.toBe(revision);
  await call('patch', path).send({ childId, ...sample }).expect(409);
  await call('delete', path + '?childId=' + childId).expect(409);
  expect((await list()).body.data.items).toEqual([{ ...sample, weightKg: null, revision: next }]);
  await call('delete', root + '/' + next + '?childId=' + childId).expect(200);
  expect((await list()).body.data.total).toBe(0);
  await create().expect(201);
  await call('delete', root + '/' + next + '?childId=' + childId).expect(409);
  expect((await list()).body.data.total).toBe(1);
});

test('all operations require current parent membership and a matching child', async () => {
  const path = root + '/' + (await create().expect(201)).body.data.item.revision;
  await client.get(root + '?childId=' + childId).expect(401);
  for (const user of [f.childA1, f.childA2, f.parentB]) {
    await call('get', root + '?childId=' + childId, user).expect(403);
    await call('post', root, user).send({ childId, ...sample }).expect(403);
    await call('patch', path, user).send({ childId, ...sample }).expect(403);
    await call('delete', path + '?childId=' + childId, user).expect(403);
  }
  const sibling = String(f.childA2._id);
  expect((await call('get', root + '?childId=' + sibling)).body.data.items).toEqual([]);
  await call('patch', path).send({ childId: sibling, ...sample }).expect(409);
  await call('delete', path + '?childId=' + sibling).expect(409);
  expect((await list()).body.data.total).toBe(1);
  f.familyA.childIds.pull(childId);
  await f.familyA.save();
  await list().expect(403);
  await call('delete', path + '?childId=' + childId).expect(403);
});

test('a stale signed parent identity cannot use a retained membership after losing the role', async () => {
  const path = root + '/' + (await create().expect(201)).body.data.item.revision;
  await f.parentA.updateOne({ $set: { role: 'student' } });
  await list().expect(403);
  await call('patch', path).send({ childId, ...sample }).expect(403);
  await call('delete', path + '?childId=' + childId).expect(403);
  await create({ date: '2025-01-04', heightCm: 125 }).expect(403);
});

test.each([
  ['coparent', 'inactive'], ['coparent', 'suspended'],
  ['owner', 'inactive'], ['owner', 'suspended'],
  ['coparent', null], ['coparent', ''], ['coparent', 'unknown'], ['coparent', ['active']]
])('%s with explicit status %j cannot read or mutate measurements with a previously valid identity', async (role, status) => {
  f.familyA.memberParentIds.push(f.parentB._id);
  await f.familyA.save();
  const actor = role === 'owner' ? f.parentA : f.parentB;
  const reader = role === 'owner' ? f.parentB : f.parentA;
  const url = root + '?childId=' + childId;
  const first = (await create().expect(201)).body.data.item;
  // Use a separate date for DELETE so a broken PATCH cannot just invalidate its revision.
  const second = (await create({ ...sample, date: '2025-01-03' }).expect(201)).body.data.item;
  const snapshot = () => BodyMeasurement.find({ familyId: f.familyA._id, childId }).sort({ date: 1 }).lean();
  const before = await snapshot();
  expect((await call('get', url, actor).expect(200)).body.data.items).toEqual([second, first]);

  // Change only the stored status, retaining the same signed actor identity and membership.
  await User.collection.updateOne({ _id: actor._id }, { $set: { status } });
  const responses = [
    await call('get', url, actor),
    await call('post', root, actor).send({ childId, date: '2025-01-04', heightCm: 125 }),
    await call('patch', root + '/' + first.revision, actor).send({ childId, ...sample, weightKg: 24 }),
    await call('delete', root + '/' + second.revision + '?childId=' + childId, actor)
  ];
  expect(responses.map(response => response.status)).toEqual([403, 403, 403, 403]);
  for (const response of responses) {
    expect(response.body.error.code).toBe('CHILD_ACCESS_DENIED');
    expect(response.body).not.toHaveProperty('data');
    expect(response.headers['cache-control']).toContain('no-store');
  }
  expect(await snapshot()).toEqual(before);
  expect((await call('get', url, reader).expect(200)).body.data.items).toEqual([second, first]);
});

test.each([
  ['owner', 'active'], ['coparent', 'active'], ['owner', 'missing'], ['coparent', 'missing']
])('%s with %s status retains all four operations', async (role, status) => {
  f.familyA.memberParentIds.push(f.parentB._id);
  await f.familyA.save();
  const actor = role === 'owner' ? f.parentA : f.parentB;
  const target = { _id: actor._id };
  if (status === 'missing') await User.collection.updateOne(target, { $unset: { status: 1 } });
  const expected = { ...target, status: status === 'missing' ? { $exists: false } : 'active' };
  expect(await User.collection.countDocuments(expected)).toBe(1);
  const item = (await call('post', root, actor).send({ childId, ...sample }).expect(201)).body.data.item;
  const url = root + '?childId=' + childId;
  expect((await call('get', url, actor).expect(200)).body.data.items).toEqual([item]);
  const change = await call('patch', root + '/' + item.revision, actor)
    .send({ childId, ...sample, heightCm: 122 }).expect(200);
  expect(change.body.data.item.heightCm).toBe(122);
  await call('delete', root + '/' + change.body.data.item.revision + '?childId=' + childId, actor).expect(200);
  expect((await list().expect(200)).body.data.items).toEqual([]);
  expect(await User.collection.countDocuments(expected)).toBe(1);
});

test('reject invalid dates, empty metrics, malformed numbers and injected fields without writing', async () => {
  for (const fields of [
    { date: '2025-02-29' }, { date: '2999-10-10' }, { date: ['2025-01-02'] },
    { heightCm: null, weightKg: null }, { heightCm: 0 }, { heightCm: -2 }, { weightKg: 0.001 },
    { weightKg: '12.' }, { heightCm: true }, { heightCm: 1000 }, { weightKg: { $ne: 0 } },
    { familyId: String(f.familyB._id) }, { createdBy: childId }
  ]) await create({ ...sample, ...fields }).expect(400);
  await create({ childId: { $ne: '' } }).expect(400);
  expect((await list()).body.data.total).toBe(0);
});
