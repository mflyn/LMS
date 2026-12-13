import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CloseOutlined, DeleteOutlined, EditOutlined, LeftOutlined, RightOutlined } from '@ant-design/icons';
import { useFamily } from '../../contexts/FamilyContext';
import { useChildResource } from '../../hooks/useChildResource';
import { createMeasurement, deleteMeasurement, listMeasurements, updateMeasurement } from '../../services/familyApi';
import { isSessionCurrent } from '../../services/familySession';
import { assertLearningScope, isLearningDenied, isLearningId } from '../../services/learningSources';
import FamilyDialog from './FamilyDialog';
import './BodyMeasurements.css';

const PAGE_SIZE = 10;
const valid = value => !value.trim() || (/^\d{1,3}(?:\.\d{1,2})?$/.test(value.trim()) && Number(value) > 0);
const toNumber = value => value.trim() ? Number(value) : null;

function History({ data, onPage, onSelect }) {
  const { items, total, page } = data;
  return <section className="measure-history">
    <h3>测量历史</h3>
    {items.length ? <table>
      <thead><tr><th>日期</th><th>身高 (cm)</th><th>体重 (kg)</th><th>操作</th></tr></thead>
      <tbody>{items.map(item => <tr key={item.revision}>
        <th scope="row">{item.date}</th>
        <td>{item.heightCm ?? '-'}</td><td>{item.weightKg ?? '-'}</td>
        <td>
          <button type="button" title="编辑" aria-label={'编辑 ' + item.date} onClick={() => onSelect(item, false)}><EditOutlined /></button>
          <button type="button" title="删除" aria-label={'删除 ' + item.date} onClick={() => onSelect(item, true)}><DeleteOutlined /></button>
        </td>
      </tr>)}</tbody>
    </table> : <p>暂无测量记录</p>}
    {(page > 1 || total > PAGE_SIZE) && <div className="family-inline-actions">
      <button type="button" aria-label="上一页" disabled={page <= 1} onClick={() => onPage(page - 1)}><LeftOutlined /></button>
      <span>第 {page} 页，共 {total} 条</span>
      <button type="button" aria-label="下一页" disabled={page * PAGE_SIZE >= total} onClick={() => onPage(page + 1)}><RightOutlined /></button>
    </div>}
  </section>;
}

// Unmounted by GrowthLogsEditor on every family, child or session change.
export default function BodyMeasurements({ session, onClose }) {
  const { selectedChild, selectedChildId: childId, family } = useFamily();
  const familyId = family.familyId;
  const [page, setPage] = useState(1);
  const [addition, setAddition] = useState({});
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [denied, setDenied] = useState(false);
  const [reconcile, setReconcile] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const writing = useRef(false);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);
  const load = useCallback(async ({ signal }) => {
    const result = await listMeasurements({ childId, page, pageSize: PAGE_SIZE }, signal, session);
    assertLearningScope(result, 'childId', childId, familyId, childId);
    if (!Array.isArray(result.items) || !result.today || result.page !== page) throw new Error('Invalid measurement list');
    return result;
  }, [childId, familyId, page, session]);
  const resource = useChildResource({ load, enabled: !denied });
  const { data } = resource;
  const draft = editing || addition;
  const { revision, removing, date = data?.today, heightCm = '', weightKg = '' } = draft;
  const close = () => { if (!writing.current) onClose(); };
  const select = (item, remove) => {
    setError(''); setNotice('');
    setEditing(item ? { date: item.date, revision: item.revision, removing: remove,
      heightCm: String(item.heightCm ?? ''), weightKg: String(item.weightKg ?? '') } : null);
  };
  const refresh = () => {
    if (!editing) setAddition({});
    setEditing(null); setReconcile(''); setError('');
    if (page === 1) resource.reload();
    else setPage(1);
  };
  const change = event => {
    const setDraft = editing ? setEditing : setAddition;
    setDraft({ ...draft, [event.target.name]: event.target.value });
    setError(''); setNotice('');
  };
  const save = async event => {
    event.preventDefault();
    if (writing.current || reconcile || denied || !data || !isSessionCurrent(session)) return;
    if (!removing) {
      if (!date || date > data.today) return setError('请选择今天或更早的测量日期。');
      if (!heightCm.trim() && !weightKg.trim()) return setError('身高和体重至少填一项。');
      if (!valid(heightCm) || !valid(weightKg)) return setError('请输入大于 0 的数字，最多三位整数、两位小数。');
    }
    const payload = { childId, date, heightCm: toNumber(heightCm), weightKg: toNumber(weightKg) };
    const current = () => mounted.current && isSessionCurrent(session);
    writing.current = true;
    setBusy(true); setError(''); setNotice('');
    try {
      const result = removing ? await deleteMeasurement(childId, revision, session)
        : revision ? await updateMeasurement(revision, payload, session) : await createMeasurement(payload, session);
      if (!current()) return;
      assertLearningScope(result, 'childId', childId, familyId, childId);
      const { item } = result;
      if (removing ? result.deletedRevision !== revision
        : !isLearningId(item?.revision) || item.revision === revision || item.date !== date
          || item.heightCm !== payload.heightCm || item.weightKg !== payload.weightKg) {
        throw new Error('Unconfirmed measurement');
      }
      setNotice(removing ? '测量记录已删除。' : '测量记录已保存。');
      refresh();
    } catch (failure) {
      if (!current()) return;
      if (isLearningDenied(failure)) { setDenied(true); setEditing(null); setAddition({}); }
      else if (failure.response?.status === 400) setError('请核对测量日期和数值。');
      else if (failure.response?.status === 409) setReconcile(revision
        ? '记录已被修改或删除，请重新读取后核对。' : '当天已有记录，请重新读取后编辑。');
      else setReconcile('操作结果尚未确认，请重新读取记录后核对。');
    } finally {
      writing.current = false;
      if (current()) setBusy(false);
    }
  };

  return <FamilyDialog labelledBy="measure-title" onClose={close}>
    <header className="measure-heading">
      <div><p className="family-eyebrow">{selectedChild.name}</p><h2 id="measure-title">身高体重</h2></div>
      <button type="button" title="关闭" aria-label="关闭" disabled={busy} onClick={close}><CloseOutlined /></button>
    </header>
    {denied || isLearningDenied(resource.error) ? <p role="alert">当前身份无法读取此记录。</p>
      : <>
        {notice && <p role="status" className="family-success-message">{notice}</p>}
        {reconcile || resource.error ? <>
          <p role="alert">{reconcile || '无法读取测量记录。'}</p>
          <button type="button" className="family-button secondary" onClick={refresh}>重新读取</button>
        </> : !data ? <p role="status">正在读取测量记录…</p> : <>
          <form onSubmit={save} noValidate>
            {removing ? <p>确认删除 {date} 的测量记录？删除后无法撤销。</p> :
              <div className="family-form-grid measure-fields">
                <label>测量日期<input type="date" name="date" value={date} max={data.today} disabled={busy || !!revision} onChange={change} /></label>
                <label>身高（cm）<input name="heightCm" value={heightCm} inputMode="decimal" autoComplete="off" disabled={busy} onChange={change} /></label>
                <label>体重（kg）<input name="weightKg" value={weightKg} inputMode="decimal" autoComplete="off" disabled={busy} onChange={change} /></label>
              </div>}
            {error && <span className="family-form-error" role="alert">{error}</span>}
            <div className="family-inline-actions">
              <button type="submit" className={'family-button ' + (removing ? 'danger' : 'primary')} disabled={busy}>
                {busy ? '处理中…' : removing ? '确认删除' : revision ? '保存修改' : '保存测量'}
              </button>
              {revision && <button type="button" className="family-button secondary" disabled={busy} onClick={() => select(null)}>取消</button>}
            </div>
          </form>
          {!revision && !busy && <History data={data} onPage={setPage} onSelect={select} />}
        </>}
      </>}
  </FamilyDialog>;
}
