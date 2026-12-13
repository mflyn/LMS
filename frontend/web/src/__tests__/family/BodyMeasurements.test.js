import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import GrowthLogsPage from '../../pages/family/GrowthLogsPage';
import * as api from '../../services/familyApi';
import { saveParentSession } from '../../services/familySession';

jest.mock('../../services/familyApi');
let mockFamily;
jest.mock('../../contexts/FamilyContext', () => ({ useFamily: () => mockFamily }));
const id = n => String(n).padStart(24, '0');
const scope = { familyId: id(1), childId: id(2) };
const row = { date: '2026-02-10', heightCm: 127.5, weightKg: 25.05, revision: id(3) };
const page = (items = []) => ({ ...scope, today: '2026-02-11', items, page: 1, pageSize: 10, total: items.length });
const login = actor => saveParentSession({ token: 'test-session', user: { id: id(actor), role: 'parent' } });
const ui = () => <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
  <GrowthLogsPage />
</MemoryRouter>;
const click = async name => userEvent.click(await screen.findByRole('button', { name }));
const fill = (name, value) => fireEvent.change(screen.getByLabelText(name), { target: { value } });

beforeEach(() => {
  jest.resetAllMocks(); localStorage.clear(); sessionStorage.clear(); login(10);
  mockFamily = { family: { familyId: scope.familyId }, selectedChildId: scope.childId,
    selectedChild: { childId: scope.childId, name: '合成孩子' }, childScopeVersion: 1 };
  api.listGrowthLogs.mockResolvedValue({ items: [] });
  api.listMeasurements.mockResolvedValue(page([row]));
});

test('open on demand, reject incomplete decimals and save one value with family date', async () => {
  render(ui());
  await screen.findByText('暂无成长记录');
  expect(api.listMeasurements).not.toHaveBeenCalled();
  await click('身高体重');
  expect(await screen.findByLabelText('测量日期')).toHaveValue('2026-02-11');
  await click('保存测量');
  fill('身高（cm）', '121.');
  fill('体重（kg）', '23');
  await click('保存测量');
  expect(api.createMeasurement).not.toHaveBeenCalled();
  fill('身高（cm）', '');
  const item = { date: '2026-02-11', heightCm: null, weightKg: 23, revision: id(4) };
  api.createMeasurement.mockResolvedValue({ ...scope, item });
  api.listMeasurements.mockResolvedValue(page([item, row]));
  await click('保存测量');
  expect(await screen.findByText('测量记录已保存。')).toBeVisible();
  expect(api.createMeasurement.mock.calls[0][0]).toEqual({ childId: scope.childId,
    date: item.date, heightCm: null, weightKg: 23 });
  expect(api.createGrowthLog).not.toHaveBeenCalled();
  expect(await screen.findByText('2026-02-11')).toBeVisible();
});

test('edits and confirmed deletes target the displayed version, never silently replace a co-parent edit', async () => {
  render(ui()); await click('身高体重');
  await click('编辑 2026-02-10');
  expect(screen.getByLabelText('测量日期')).toBeDisabled();
  fill('身高（cm）', '128');
  api.updateMeasurement.mockRejectedValueOnce({ response: { status: 409 } });
  const replacement = { ...row, revision: id(5), weightKg: 26 };
  api.listMeasurements.mockResolvedValue(page([replacement]));
  await click('保存修改');
  expect(api.updateMeasurement.mock.calls[0].slice(0, 2)).toEqual([row.revision,
    { childId: scope.childId, date: row.date, heightCm: 128, weightKg: 25.05 }]);
  await click('重新读取');
  await click('删除 2026-02-10');
  expect(api.deleteMeasurement).not.toHaveBeenCalled();
  api.deleteMeasurement.mockResolvedValue({ ...scope, deletedRevision: replacement.revision });
  api.listMeasurements.mockResolvedValue(page());
  await click('确认删除');
  expect(await screen.findByText('暂无测量记录')).toBeVisible();
  expect(api.deleteMeasurement.mock.calls[0].slice(0, 2)).toEqual([scope.childId, replacement.revision]);
  expect(api.updateMeasurement).toHaveBeenCalledTimes(1);
});

test('canceling an edit preserves an unfinished addition, without mixing dates or values', async () => {
  render(ui()); await click('身高体重');
  await screen.findByText(row.date);
  fill('身高（cm）', '128.25');
  await click('编辑 2026-02-10');
  expect(screen.getByLabelText('身高（cm）')).toHaveValue('127.5');
  await click('取消');
  expect(screen.getByLabelText('身高（cm）')).toHaveValue('128.25');
  expect(screen.getByLabelText('体重（kg）')).toHaveValue('');
  expect(screen.getByLabelText('测量日期')).toHaveValue('2026-02-11');
  expect(api.updateMeasurement).not.toHaveBeenCalled();
});

test('lost response requires reading again, never resends; a denied reload clears private values', async () => {
  render(ui()); await click('身高体重');
  await screen.findByText(row.date);
  fill('身高（cm）', '128.3');
  api.createMeasurement.mockRejectedValueOnce(new Error('offline'));
  await click('保存测量');
  await screen.findByText(/结果尚未确认/);
  expect(screen.queryByRole('button', { name: '保存测量' })).toBeNull();
  api.listMeasurements.mockRejectedValueOnce({ response: { status: 403 } });
  await click('重新读取');
  await screen.findByText(/当前身份无法读取/);
  expect(screen.queryByText(row.date)).toBeNull();
  expect(screen.queryByDisplayValue('128.3')).toBeNull();
  expect(api.createMeasurement).toHaveBeenCalledTimes(1);
});

test('late history after child switch and mismatched responses cannot reveal the first child', async () => {
  let finish;
  api.listMeasurements.mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }));
  const view = render(ui()); await click('身高体重');
  await waitFor(() => expect(api.listMeasurements).toHaveBeenCalledTimes(1));
  mockFamily = { ...mockFamily, selectedChildId: id(8), selectedChild: { childId: id(8), name: '手足' }, childScopeVersion: 2 };
  view.rerender(ui());
  await act(async () => finish(page([row])));
  expect(screen.queryByRole('dialog')).toBeNull();
  await click('身高体重');
  await screen.findByText(/当前身份无法读取/);
  expect(screen.queryByText(row.date)).toBeNull();
});

test('account switch closes the dialog and ignores late save acknowledgement', async () => {
  let finish;
  api.createMeasurement.mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }));
  render(ui()); await click('身高体重');
  await screen.findByText(row.date);
  fill('身高（cm）', '128.3');
  await click('保存测量');
  act(() => login(11));
  await act(async () => finish({ ...scope, item: { ...row, heightCm: 128.3, date: '2026-02-11', weightKg: null } }));
  expect(screen.queryByRole('dialog')).toBeNull();
  expect(screen.queryByText('测量记录已保存。')).toBeNull();
  expect(api.listMeasurements).toHaveBeenCalledTimes(1);
});
