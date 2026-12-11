import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getCurriculumCard, getCurriculumMapping, putCurriculumMapping, resolveCurriculumCommand, searchCurriculum } from '../../services/familyApi';
import { isSessionCurrent } from '../../services/familySession';
import { newTutorOperationId } from '../../services/tutorCommands';

const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-[1-5][a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const receiptMatches = (r, id, outcomes) => r?.commandId === id && outcomes.includes(r.outcome)
  && (r.outcome !== 'applied' || (Number.isSafeInteger(r.appliedVersion) && r.appliedVersion > 0));
const denied = (cause, privateTarget) => [401, 403, ...(privateTarget ? [404] : [])].includes(cause?.response?.status);
const conflictCodes = ['SUBJECT_NOT_APPLICABLE', 'PACK_CHANGED', 'VERSION_CONFLICT', 'COMMAND_NOT_APPLIED'];
const btn = 'family-button secondary';
async function hashBody(body) {
  const bytes = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify(body)));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('');
}
function pendingId(prefix) {
  try {
    const key = Object.keys(localStorage).sort().find(k => k.startsWith(prefix));
    if (!key) return '';
    const id = key.slice(prefix.length);
    return uuid.test(id) ? id : 'blocked';
  } catch { return 'blocked'; }
}

// The parent owns the mistake draft and its write lock; this section only replaces its own projection.
export default function CurriculumMappingPanel({ item, session, scopeCurrent, onDenied }) {
  const id = item.mistakeId;
  const prefix = 'family-growth.curriculum.v1:' + JSON.stringify([session.actorId, item.familyId, item.childId, id]) + ':';
  const [view, setView] = useState(item), [pending, setPending] = useState(() => pendingId(prefix));
  const [q, setQ] = useState(''), [list, setList] = useState(null), [card, setCard] = useState(null);
  const [message, setMessage] = useState(''), [busy, setBusy] = useState(false), [stale, setStale] = useState(false);
  const live = useRef(false), lock = useRef(false), original = useRef(null), generation = useRef(0);
  const current = () => live.current && isSessionCurrent(session) && scopeCurrent();
  useLayoutEffect(() => {
    live.current = true;
    return () => { live.current = false; original.current = null; };
  }, []);
  useEffect(() => {
    const sync = e => {
      if (!e.key || e.key.startsWith(prefix)) {
        generation.current += 1;
        setPending(pendingId(prefix)); setStale(true); setList(null); setCard(null);
      }
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [prefix]);
  async function run(fn, privateTarget = true) {
    if (!current() || lock.current) return;
    lock.current = true; setBusy(true); setMessage('');
    try { await fn(); }
    catch (e) {
      if (current()) {
        if (denied(e, privateTarget)) onDenied();
        else setMessage('本次操作未能确认。请重新核对。');
      }
    } finally { lock.current = false; if (current()) setBusy(false); }
  }
  async function refresh() {
    const read = ++generation.current;
    setStale(true); setCard(null); setList(null);
    try {
      const result = await getCurriculumMapping(id, session);
      if (!current() || generation.current !== read) return;
      if (!Number.isSafeInteger(result?.curriculumMapping?.version)) throw new Error('Missing projection');
      setView(result); setStale(false);
    } catch (e) {
      if (!current()) return;
      if (denied(e, true)) onDenied();
      else if (generation.current === read) setMessage('关联状态待刷新，原错题草稿未变。');
    }
  }
  async function send(commandId, resolve = false) {
    let result, text;
    try {
      result = resolve ? await resolveCurriculumCommand(id, commandId, session)
        : await putCurriculumMapping(id, original.current, session);
      if (!receiptMatches(result, commandId, resolve ? ['applied', 'notApplied'] : ['applied'])) throw new Error('Missing terminal receipt');
      text = result.outcome === 'applied' ? '教材关联已保存。' : '原关联操作未生效。';
    } catch (cause) {
      if (!current()) return;
      if (denied(cause, true)) { onDenied(); return; }
      const error = cause?.response?.data?.error;
      if (cause?.response?.status !== 409 || !conflictCodes.includes(error?.code)
        || !receiptMatches(error.details, commandId, ['notApplied'])) {
        setMessage('关联结果尚未确认。请核对原操作，不要重新选卡。'); return;
      }
      text = '原关联操作未生效，请核对当前学科、版本及教材后重新选择。';
    }
    if (!current()) return;
    localStorage.removeItem(prefix + commandId); original.current = null;
    setPending(pendingId(prefix)); setMessage(text); await refresh();
  }
  function change(action) {
    return run(async () => {
      if (pendingId(prefix) || stale || !view.curriculumMappingEnabled || (action === 'select' && (!view.canSelectCurriculum || !card))) return;
      const commandId = newTutorOperationId();
      const viewed = generation.current;
      const body = { commandId, expectedVersion: view.curriculumMapping.version, action,
        ...(action === 'select' ? { cardId: card.cardId, packVersion: card.packVersion, contentHash: card.contentHash } : {}) };
      const hash = await hashBody(body);
      if (!current() || generation.current !== viewed || pendingId(prefix)) return;
      localStorage.setItem(prefix + commandId, hash);
      original.current = body; setPending(commandId); setCard(null); setList(null);
      await send(commandId);
    });
  }
  const { snapshot, applicability } = view.curriculumMapping;
  if (!snapshot && !view.canSelectCurriculum && !pending && !message && !stale) return null;
  return <section aria-label="教材关联">
    <h3>教材关联</h3>
    {snapshot && <p>{applicability === 'historical' ? '原教材引用（不适用于当前学科）' : '当前教材引用'}：{snapshot.displayName} · {snapshot.textbookLabel} · 印刷页 {snapshot.printedPages}</p>}
    {message && <p role="status">{message}</p>}
    {pending === 'blocked' ? <p role="alert">无法核对本地命令标记，已停止新的关联操作。</p> : pending ? <>
      {original.current?.commandId === pending && <button className={btn} type="button" disabled={busy} onClick={() => run(async () => {
        if (await hashBody(original.current) !== localStorage.getItem(prefix + pending) || !current()) return;
        await send(pending);
      })}>按原操作重试</button>}
      <button className={btn} type="button" disabled={busy} onClick={() => run(() => send(pending, true))}>核对原操作（尚未保存则取消）</button>
    </> : <>
      <button className={btn} type="button" disabled={busy} onClick={() => run(refresh)}>刷新教材关联</button>
      {view.canSelectCurriculum && <><label>课程名称或别名<input maxLength={64} value={q} onChange={e => setQ(e.target.value)} /></label>
        <button className={btn} type="button" disabled={busy || stale} onClick={() => run(async () => {
          setList(null); setCard(null); const result = await searchCurriculum(q, session);
          if (current()) setList(result);
        }, false)}>查找教材知识点</button></>}
      {list?.items.length === 0 && <p>本单元未收录，可以不关联。</p>}
      {list?.items.map(c => <button className={btn} type="button" key={c.cardId} disabled={busy || stale} onClick={() => run(async () => {
        setCard(null); const detail = await getCurriculumCard(c.cardId, list.packVersion, session);
        if (current() && detail.cardId === c.cardId && detail.packVersion === list.packVersion) setCard(detail);
      }, false)}>{c.displayName}</button>)}
      {card && <div><p>{card.textbookLabel} · 印刷页 {card.printedPages}</p><p>{card.learningCue}</p>
        {card.prerequisite && <p>先修提示：{card.prerequisite}</p>}
        <button type="button" className={btn} disabled={busy || stale} onClick={() => change('select')}>确认关联这张卡</button></div>}
      {list && <button type="button" className={btn} disabled={busy} onClick={() => { setList(null); setCard(null); }}>取消选卡</button>}
      {snapshot && view.curriculumMappingEnabled && <button type="button" className={btn} disabled={busy || stale} onClick={() => change('clear')}>移除教材关联</button>}
    </>}
  </section>;
}
