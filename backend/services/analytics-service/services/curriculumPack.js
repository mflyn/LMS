const { createHash } = require('crypto');

// Local, manually checked print references. Never query the upstream dataset at run time.
const version = 'pep4a-2026-u3.v1';
const textbookLabel = '人教版数学四年级上册（2026 秋），第三单元 多位数乘两位数';
const source = Object.freeze({
  dataset: 'cn-math-taxonomy', datasetVersion: '4ca185498dbd5101214439252d503610daa69a6d',
  attribution: 'xiaoyang111222/cn-math-taxonomy', license: 'CC BY-NC 4.0',
  adaptation: 'LMS 原创表现描述，教材印刷页人工核对'
});
const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const cards = [
  ['pep4a26-u3-column', '多位数乘两位数的竖式计算', '43–44', 'cnm_p102', ['竖式', '数位对齐'],
    '能说明第二个部分积从哪一位写起，并按数位相加。', '两位数乘两位数（cnm_p086）'],
  ['pep4a26-u3-application', '两位数乘法的应用', '45、47、51', 'cnm_p087', ['乘法应用', '数量关系'],
    '能辨认每份量和份数，并用乘法求总量。', ''],
  ['pep4a26-u3-estimation', '用估算解决问题', '53–55', 'cnm_p233', ['估算', '往大估'],
    '能根据问题选择估大或估小，并解释估计值为何足以判断。', '']
].map(([cardId, displayName, printedPages, nodeId, aliases, learningCue, prerequisite]) => {
  const card = { cardId, packVersion: version, displayName, textbookLabel, printedPages, learningCue,
    prerequisite, source: Object.freeze({ ...source, nodeId }), aliases: Object.freeze(aliases) };
  return Object.freeze({ ...card, contentHash: digest(card) });
});
const pack = Object.freeze({ version, cards: Object.freeze(cards) });
// A released version must not silently acquire different print references.
const releaseHash = 'd304c90694cb41996206de9030d742daccf95ed56dfed36eecf36bdfd1e3ea63';
const verifyPack = (candidate, expected = releaseHash) => Array.isArray(candidate?.cards)
  && digest(candidate) === expected && candidate.cards.length > 0
  && new Set(candidate.cards.map(c => c.cardId)).size === candidate.cards.length
  && candidate.cards.every(({contentHash, ...c}) => c.packVersion === candidate.version && contentHash === digest(c));
const math = subject => ['math', '数学'].includes(String(subject).trim().toLowerCase());
const projection = mistake => {
  const { version: mappingVersion = 0, snapshot = null } = mistake.curriculumMapping || {};
  return { version: mappingVersion, snapshot, applicability: snapshot ? (math(mistake.subject) ? 'applicable' : 'historical') : 'none' };
};
const summary = ({cardId, displayName, textbookLabel: label, printedPages}) => ({
  cardId, displayName, textbookLabel: label, printedPages
});
const snapshotOf = card => ({ ...summary(card), schemaVersion: 2, source: card.source,
  packVersion: card.packVersion, contentHash: card.contentHash });
module.exports = { pack, verifyPack, math, digest, projection, summary, snapshotOf };
