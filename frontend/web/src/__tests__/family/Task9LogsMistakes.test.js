import React from 'react';
import { webcrypto } from 'crypto';
import { TextEncoder } from 'util';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import GrowthLogsPage from '../../pages/family/GrowthLogsPage';
import MistakesPage from '../../pages/family/MistakesPage';
import { clearParentSession, saveParentSession } from '../../services/familySession';
import {
  createGrowthLog,
  createMistake,
  getMistake,
  getCurriculumMapping, putCurriculumMapping, resolveCurriculumCommand,
  deletePrivateMedia,
  listGrowthLogs,
  listMistakes,
  uploadPrivateMedia,
  updateGrowthLog,
  updateMistake
} from '../../services/familyApi';

let mockFamilyContext;

jest.mock('../../contexts/FamilyContext', () => ({
  useFamily: () => mockFamilyContext
}));

const familyContext = (overrides = {}) => ({
    family: { familyId: '000000000000000000000001' },
    selectedChildId: '000000000000000000000002',
    selectedChild: { childId: '000000000000000000000002', name: '小明' },
    childScopeVersion: 1,
    ...overrides
});

const deferred = () => {
  let resolve;
  const promise = new Promise((nextResolve) => { resolve = nextResolve; });
  return { promise, resolve };
};

jest.mock('../../services/familyApi', () => ({
  createGrowthLog: jest.fn(),
  createMistake: jest.fn(),
  getMistake: jest.fn(),
  getCurriculumMapping: jest.fn(), putCurriculumMapping: jest.fn(), resolveCurriculumCommand: jest.fn(),
  deletePrivateMedia: jest.fn(),
  getPrivateMediaAccess: jest.fn(),
  listGrowthLogs: jest.fn(),
  listMistakes: jest.fn(),
  updateGrowthLog: jest.fn(),
  updateMistake: jest.fn(),
  uploadPrivateMedia: jest.fn()
}));

const growthLog = (overrides = {}) => ({
  logId: '000000000000000000000005',
  familyId: '000000000000000000000001',
  childId: '000000000000000000000002',
  date: '2026-07-11',
  dimension: 'physical',
  area: '跳绳',
  content: '完成 500 个',
  durationMinutes: 20,
  mood: 'happy',
  ...overrides
});

const mistake = (overrides = {}) => ({
  mistakeId: 'mistake-1',
  familyId: '000000000000000000000001',
  childId: '000000000000000000000002',
  dimension: 'academic',
  subject: '数学',
  knowledgePointName: '分数计算',
  reason: 'calculation',
  corrected: false,
  reviewed: false,
  mastered: false,
  ...overrides
});

const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };
const renderPage = (page) => render(<MemoryRouter future={routerFuture}>{page}</MemoryRouter>);

describe('Task 9 growth logs', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear(); sessionStorage.clear();
    saveParentSession({ token: 'synthetic-parent', user: { id: '000000000000000000000004', name: '家长', role: 'parent' } });
    mockFamilyContext = familyContext();
    listGrowthLogs.mockResolvedValue({ items: [], total: 0, page: 1, pageSize: 20 });
  });

  test.each([
    ['moral', '整理书包'],
    ['academic', '数学练习'],
    ['physical', '跳绳'],
    ['artistic', '钢琴'],
    ['labor', '整理房间']
  ])('creates a %s growth log for the selected child', async (dimension, area) => {
    const user = userEvent.setup();
    createGrowthLog.mockResolvedValue({ log: growthLog({ dimension, area, content: `完成${area}` }) });
    renderPage(<GrowthLogsPage />);

    await screen.findByText('暂无成长记录');
    await user.click(screen.getByRole('button', { name: '记录成长' }));
    await user.selectOptions(screen.getByLabelText('成长维度'), dimension);
    if (dimension === 'academic') await user.type(screen.getByLabelText('学科'), '数学');
    await user.type(screen.getByLabelText('领域'), area);
    await user.type(screen.getByLabelText('日期'), '2026-07-11');
    await user.type(screen.getByLabelText('记录内容'), `完成${area}`);
    await user.type(screen.getByLabelText('时长（分钟）'), '20');
    await user.click(screen.getByRole('button', { name: '保存成长记录' }));

    await waitFor(() => expect(createGrowthLog).toHaveBeenCalledWith(expect.objectContaining({
      childId: '000000000000000000000002',
      dimension,
      area,
      content: `完成${area}`,
      durationMinutes: 20
    })));
    expect(await screen.findByText(`完成${area}`)).toBeInTheDocument();
  });

  test('edits an existing growth log', async () => {
    const user = userEvent.setup();
    listGrowthLogs.mockResolvedValue({ items: [growthLog()], total: 1 });
    updateGrowthLog.mockResolvedValue({ log: growthLog({ content: '完成 600 个' }) });
    renderPage(<GrowthLogsPage />);

    await user.click(await screen.findByRole('button', { name: '编辑 完成 500 个' }));
    const content = screen.getByLabelText('记录内容');
    await user.clear(content);
    await user.type(content, '完成 600 个');
    await user.click(screen.getByRole('button', { name: '保存成长记录' }));

    await waitFor(() => expect(updateGrowthLog).toHaveBeenCalledWith('000000000000000000000005', expect.objectContaining({
      content: '完成 600 个'
    })));
    expect(await screen.findByText('完成 600 个')).toBeInTheDocument();
  });

  test('shows reflection and dated weekly navigation; ordinary editing does not resend an unchanged reflection', async () => {
    const user = userEvent.setup();
    listGrowthLogs.mockResolvedValue({ items: [growthLog({ childReflection: '孩子旧反思', date: '2026-07-11' })], total: 1 });
    updateGrowthLog.mockResolvedValue({ log: growthLog({ childReflection: '孩子新反思', content: '调整正文' }) });
    renderPage(<GrowthLogsPage />);
    expect(await screen.findByText('孩子旧反思')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '查看本周复盘：完成 500 个' })).toHaveAttribute('href', '/app/reports?weekStart=2026-07-06');
    await user.click(screen.getByRole('button', { name: '编辑 完成 500 个' }));
    await user.clear(screen.getByLabelText('记录内容'));
    await user.type(screen.getByLabelText('记录内容'), '调整正文');
    await user.click(screen.getByRole('button', { name: '保存成长记录' }));
    await screen.findByText('孩子新反思');
    expect(updateGrowthLog.mock.calls[0][1]).not.toHaveProperty('childReflection');
  });

  test('distinguishes a retryable error from an empty log list', async () => {
    const user = userEvent.setup();
    listGrowthLogs
      .mockRejectedValueOnce(new Error('temporary failure'))
      .mockResolvedValueOnce({ items: [], total: 0 });
    renderPage(<GrowthLogsPage />);

    expect(await screen.findByText('暂时无法加载数据，请重试。')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '重新加载数据' }));
    expect(await screen.findByText('暂无成长记录')).toBeInTheDocument();
  });

  test('ignores a growth-log mutation response after switching children', async () => {
    const user = userEvent.setup();
    const pending = deferred();
    createGrowthLog.mockReturnValueOnce(pending.promise);
    const view = renderPage(<GrowthLogsPage />);

    await screen.findByText('暂无成长记录');
    await user.click(screen.getByRole('button', { name: '记录成长' }));
    await user.type(screen.getByLabelText('日期'), '2026-07-11');
    await user.type(screen.getByLabelText('记录内容'), '旧孩子记录');
    await user.click(screen.getByRole('button', { name: '保存成长记录' }));

    mockFamilyContext = familyContext({
      selectedChildId: '000000000000000000000003',
      selectedChild: { childId: '000000000000000000000003', name: '小红' },
      childScopeVersion: 2
    });
    view.rerender(
      <MemoryRouter future={routerFuture}>
        <GrowthLogsPage />
      </MemoryRouter>
    );
    await act(async () => pending.resolve({ log: growthLog({ content: '旧孩子记录' }) }));

    expect(screen.queryByText('旧孩子记录')).not.toBeInTheDocument();
    expect(await screen.findByText('暂无成长记录')).toBeInTheDocument();
  });
});

describe('Task 9 mistakes', () => {
  beforeAll(() => {
    Object.defineProperty(window.crypto, 'subtle', { configurable: true, value: webcrypto.subtle });
    globalThis.TextEncoder = TextEncoder;
  });
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear(); sessionStorage.clear();
    saveParentSession({ token: 'synthetic-parent', user: { id: '000000000000000000000004', name: '家长', role: 'parent' } });
    getMistake.mockResolvedValue({ mistake: mistake() });
    mockFamilyContext = familyContext();
    deletePrivateMedia.mockResolvedValue({});
    listMistakes.mockResolvedValue({ items: [], total: 0, page: 1, pageSize: 20 });
  });

  const courses = () => ({
    curriculumMappingEnabled: true, canSelectCurriculum: true,
    curriculumMapping: { version: 1, applicability: 'applicable', snapshot: {
      displayName: '合成竖式', textbookLabel: '合成版次', printedPages: '43–44'
    } }
  });
  const openCourse = async user => {
    const row = mistake(courses());
    listMistakes.mockResolvedValue({ items: [row], total: 1 });
    getMistake.mockResolvedValue({ mistake: row });
    const view = renderPage(<MistakesPage />);
    await user.click(await screen.findByRole('button', { name: '复盘 分数计算' }));
    await screen.findByRole('region', { name: '教材关联' });
    return view;
  };
  test.each([true, false])('mapping settled (applied=%s) only refreshes its own section and preserves unsaved attachments and note', async applied => {
    const user = userEvent.setup();
    await openCourse(user);
    await user.type(screen.getByLabelText('家长备注'), '仍在编辑');
    uploadPrivateMedia.mockResolvedValueOnce({ media: { mediaId: 'new-image', mimeType: 'image/png' } })
      .mockRejectedValueOnce(new Error('synthetic upload failure'));
    await user.upload(screen.getByLabelText('题目附件'), ['one.png', 'two.png'].map(name => new File(['img'], name, { type: 'image/png' })));
    putCurriculumMapping.mockImplementationOnce(async (_id, { commandId }) => {
      if (applied) return { commandId, outcome: 'applied', appliedVersion: 2 };
      throw { response: { status: 409, data: { error: { code: 'VERSION_CONFLICT', details: { commandId, outcome: 'notApplied' } } } } };
    });
    getCurriculumMapping.mockRejectedValueOnce(new Error('synthetic read failure'))
      .mockResolvedValueOnce({ ...courses(), canSelectCurriculum: false, curriculumMapping: {
        ...courses().curriculumMapping, version: 2, applicability: 'historical'
      } });
    await user.click(screen.getByRole('button', { name: '移除教材关联' }));
    await screen.findByText('关联状态待刷新，原错题草稿未变。');
    await user.click(screen.getByRole('button', { name: '刷新教材关联' }));
    await screen.findByText(/原教材引用（不适用于当前学科）/);
    expect(screen.getByLabelText('家长备注')).toHaveValue('仍在编辑');
    expect(screen.getByText(/two.png：/)).toBeInTheDocument();
    expect(uploadPrivateMedia).toHaveBeenCalledTimes(2); expect(deletePrivateMedia).not.toHaveBeenCalled();
    expect(getMistake).toHaveBeenCalledTimes(1); expect(updateMistake).not.toHaveBeenCalled();
    updateMistake.mockResolvedValueOnce({ mistake: mistake({ subject: 'english' }) });
    await user.click(screen.getByRole('button', { name: '保存复盘' }));
    expect(updateMistake.mock.calls[0][1]).toMatchObject({ parentNote: '仍在编辑', questionMediaIds: ['new-image'] });
    expect(updateMistake.mock.calls[0][1]).not.toHaveProperty('subject');
  });
  test('late mapping read cannot unlock an unknown ordinary PATCH', async () => {
    const user = userEvent.setup(), pending = deferred();
    await openCourse(user);
    getCurriculumMapping.mockReturnValueOnce(pending.promise);
    await user.click(screen.getByRole('button', { name: '刷新教材关联' }));
    updateMistake.mockRejectedValueOnce(new Error('synthetic dropped response'));
    await user.click(screen.getByRole('button', { name: '保存复盘' }));
    await screen.findByText(/保存结果尚未确认/);
    await act(async () => pending.resolve(courses()));
    expect(screen.getByRole('button', { name: '保存复盘' })).toBeDisabled();
    expect(updateMistake).toHaveBeenCalledTimes(1);
  });
  test('permission loss clears the private editor even when a prior ordinary save later succeeds', async () => {
    const user = userEvent.setup(), pending = deferred(), write = deferred();
    await openCourse(user);
    getCurriculumMapping.mockImplementationOnce(() => pending.promise.then(() => {
      throw { response: { status: 404 } };
    }));
    await user.click(screen.getByRole('button', { name: '刷新教材关联' }));
    updateMistake.mockReturnValueOnce(write.promise);
    await user.click(screen.getByRole('button', { name: '保存复盘' }));
    await act(async () => pending.resolve());
    expect(screen.queryByRole('dialog')).toBeNull();
    await act(async () => write.resolve({ mistake: mistake() }));
    expect(screen.queryByText('复盘已保存。')).toBeNull();
    expect(screen.queryByText(/合成竖式/)).toBeNull();
    expect(screen.queryByRole('button', { name: '查看已保存错题' })).toBeNull();
  });
  test('wrong receipt retains the original marker; lost resolve is repeated without resending PUT', async () => {
    const user = userEvent.setup(), view = await openCourse(user);
    putCurriculumMapping.mockResolvedValueOnce({ commandId: 'wrong', outcome: 'applied', appliedVersion: 2 });
    await user.click(screen.getByRole('button', { name: '移除教材关联' }));
    await screen.findByText(/关联结果尚未确认/);
    const commandId = putCurriculumMapping.mock.calls[0][1].commandId;
    const key = Object.keys(localStorage).find(k => k.startsWith('family-growth.curriculum.v1:'));
    expect(key).toContain(commandId); expect(localStorage.getItem(key)).toMatch(/^[a-f0-9]{64}$/);
    view.unmount(); clearParentSession();
    saveParentSession({ token: 'synthetic-co-parent', user: { id: '000000000000000000000005', role: 'parent' } });
    const other = await openCourse(user);
    expect(screen.queryByRole('button', { name: /核对原操作/ })).toBeNull();
    other.unmount(); clearParentSession();
    saveParentSession({ token: 'synthetic-return', user: { id: '000000000000000000000004', role: 'parent' } });
    await openCourse(user);
    expect(screen.queryByText('按原操作重试')).toBeNull();
    resolveCurriculumCommand.mockRejectedValueOnce(new Error('lost resolve')).mockResolvedValueOnce({ commandId, outcome: 'notApplied' });
    getCurriculumMapping.mockResolvedValueOnce(courses());
    const button = await screen.findByRole('button', { name: /核对原操作/ });
    await user.click(button); expect(localStorage.getItem(key)).not.toBeNull();
    await user.click(button); await screen.findByText('原关联操作未生效。');
    expect(localStorage.getItem(key)).toBeNull();
    expect(resolveCurriculumCommand.mock.calls.map(c => c[1])).toEqual([commandId, commandId]);
    expect(putCurriculumMapping).toHaveBeenCalledTimes(1);
  });
  test('creates an academic-only mistake for the selected child', async () => {
    const user = userEvent.setup();
    createMistake.mockResolvedValue({ mistake: mistake() });
    renderPage(<MistakesPage />);

    await screen.findByText('暂无错题');
    expect(screen.getByText('错题仅用于智育学习复盘')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '记录错题' }));
    await user.type(screen.getByLabelText('学科'), '数学');
    await user.type(screen.getByLabelText('知识点'), '分数计算');
    await user.selectOptions(screen.getByLabelText('错误原因'), 'calculation');
    await user.click(screen.getByRole('button', { name: '保存错题' }));

    await waitFor(() => expect(createMistake).toHaveBeenCalledWith(expect.objectContaining({
      childId: '000000000000000000000002',
      subject: '数学',
      knowledgePointName: '分数计算',
      reason: 'calculation'
    })));
    expect(await screen.findByText('分数计算')).toBeInTheDocument();
  });

  test('clears an existing review date through the submitted patch and an authoritative reread', async () => {
    const user = userEvent.setup();
    let stored = mistake({ reviewReminderDate: '2026-11-10' });
    listMistakes.mockResolvedValue({ items: [{ ...stored }], total: 1 });
    getMistake.mockImplementation(async () => ({ mistake: { ...stored } }));
    updateMistake.mockImplementation(async (_id, payload) => {
      // JSON omits undefined fields; the server only patches fields it receives.
      stored = { ...stored, ...JSON.parse(JSON.stringify(payload)) };
      return { mistake: { ...stored } };
    });
    renderPage(<MistakesPage />);

    await user.click(await screen.findByRole('button', { name: '复盘 分数计算' }));
    expect(await screen.findByLabelText('提醒复习日期')).toHaveValue('2026-11-10');
    fireEvent.change(screen.getByLabelText('提醒复习日期'), { target: { value: '' } });
    await user.click(screen.getByRole('button', { name: '保存复盘' }));
    await screen.findByText('复盘已保存。');
    await user.click(screen.getByRole('button', { name: '查看已保存错题' }));

    expect(await screen.findByLabelText('提醒复习日期')).toHaveValue('');
    expect(getMistake).toHaveBeenCalledTimes(2);
    expect(updateMistake).toHaveBeenCalledTimes(1);
    expect(updateMistake.mock.calls[0][1]).not.toHaveProperty('subject');
    expect(updateMistake).toHaveBeenCalledWith('mistake-1', expect.objectContaining({
      reviewReminderDate: '', reviewed: false, mastered: false
    }));
    expect(createMistake).not.toHaveBeenCalled();
  });

  test('preserves an unchanged review date when saving an existing mistake', async () => {
    const user = userEvent.setup();
    const existing = mistake({ reviewReminderDate: '2026-11-10' });
    listMistakes.mockResolvedValue({ items: [existing], total: 1 });
    getMistake.mockResolvedValue({ mistake: existing });
    updateMistake.mockResolvedValue({ mistake: existing });
    renderPage(<MistakesPage />);

    await user.click(await screen.findByRole('button', { name: '复盘 分数计算' }));
    expect(await screen.findByLabelText('提醒复习日期')).toHaveValue('2026-11-10');
    await user.click(screen.getByRole('button', { name: '保存复盘' }));
    await screen.findByText('复盘已保存。');
    expect(updateMistake).toHaveBeenCalledWith('mistake-1', expect.objectContaining({
      reviewReminderDate: '2026-11-10'
    }));
  });

  test.each(['', '2026-11-10'])('preserves create behavior for review date "%s"', async reviewReminderDate => {
    const user = userEvent.setup();
    createMistake.mockResolvedValue({ mistake: mistake({ reviewReminderDate: reviewReminderDate || undefined }) });
    renderPage(<MistakesPage />);
    await screen.findByText('暂无错题');
    await user.click(screen.getByRole('button', { name: '记录错题' }));
    await user.type(screen.getByLabelText('学科'), '数学');
    if (reviewReminderDate) fireEvent.change(screen.getByLabelText('提醒复习日期'), { target: { value: reviewReminderDate } });
    await user.click(screen.getByRole('button', { name: '保存错题' }));
    await screen.findByText('错题已记录。');

    expect(createMistake).toHaveBeenCalledTimes(1);
    const submitted = JSON.parse(JSON.stringify(createMistake.mock.calls[0][0]));
    if (reviewReminderDate) expect(submitted.reviewReminderDate).toBe(reviewReminderDate);
    else expect(submitted).not.toHaveProperty('reviewReminderDate');
    expect(submitted).toMatchObject({ reviewed: false, mastered: false });
    expect(updateMistake).not.toHaveBeenCalled();
  });

  test('updates correction, review, mastery and parent note', async () => {
    const user = userEvent.setup();
    listMistakes.mockResolvedValue({ items: [mistake()], total: 1 });
    updateMistake.mockResolvedValue({
      mistake: mistake({ corrected: true, reviewed: true, mastered: true, parentNote: '已掌握' })
    });
    renderPage(<MistakesPage />);

    await user.click(await screen.findByRole('button', { name: '复盘 分数计算' }));
    await user.click(screen.getByLabelText('已订正'));
    await user.click(screen.getByLabelText('已复习'));
    await user.click(screen.getByLabelText('已掌握'));
    await user.type(screen.getByLabelText('家长备注'), '已掌握');
    await user.click(screen.getByRole('button', { name: '保存复盘' }));

    await waitFor(() => expect(updateMistake).toHaveBeenCalledWith('mistake-1', expect.objectContaining({
      corrected: true,
      reviewed: true,
      mastered: true,
      parentNote: '已掌握'
    })));
    await waitFor(() => {
      expect(
        within(screen.getByRole('heading', { name: '分数计算' }).closest('article')).getByText('已掌握')
      ).toBeInTheDocument();
    });
  });

  test('TC-MPA-WEB-004 creates ordered question and answer collections with canonical arrays only', async () => {
    const user = userEvent.setup();
    uploadPrivateMedia
      .mockResolvedValueOnce({ media: { mediaId: 'question-image', mimeType: 'image/png', displayName: '题目.png' } })
      .mockResolvedValueOnce({ media: { mediaId: 'question-pdf', mimeType: 'application/pdf', displayName: '试卷.pdf', pageCount: 2 } })
      .mockResolvedValueOnce({ media: { mediaId: 'answer-pdf', mimeType: 'application/pdf', displayName: '答案.pdf', pageCount: 1 } });
    createMistake.mockResolvedValueOnce({
      mistake: mistake({
        questionMediaIds: ['question-image', 'question-pdf'],
        childAnswerMediaIds: ['answer-pdf']
      })
    });
    renderPage(<MistakesPage />);

    await screen.findByText('暂无错题');
    await user.click(screen.getByRole('button', { name: '记录错题' }));
    await user.type(screen.getByLabelText('学科'), '数学');
    await user.upload(screen.getByLabelText('题目附件'), [
      new File(['image'], '题目.png', { type: 'image/png' }),
      new File(['pdf'], '试卷.pdf', { type: 'application/pdf' })
    ]);
    await user.upload(
      screen.getByLabelText('答案附件'),
      new File(['pdf'], '答案.pdf', { type: 'application/pdf' })
    );
    await user.click(screen.getByRole('button', { name: '保存错题' }));

    await waitFor(() => expect(createMistake).toHaveBeenCalledWith(expect.objectContaining({
      childId: '000000000000000000000002',
      questionMediaIds: ['question-image', 'question-pdf'],
      childAnswerMediaIds: ['answer-pdf']
    })));
    const payload = createMistake.mock.calls[0][0];
    expect(payload).not.toHaveProperty('questionMediaId');
    expect(payload).not.toHaveProperty('childAnswerMediaId');
    expect(await screen.findByText('题目附件 2 · 答案附件 1')).toBeInTheDocument();
    expect(deletePrivateMedia).not.toHaveBeenCalled();
  });

  test('TC-MPA-WEB-004 normalizes a legacy scalar and clears it through the canonical group', async () => {
    const user = userEvent.setup();
    getMistake.mockResolvedValueOnce({ mistake: mistake({ questionMediaId: 'legacy-question' }) });
    listMistakes.mockResolvedValueOnce({
      items: [mistake({ questionMediaId: 'legacy-question' })],
      total: 1
    });
    updateMistake.mockResolvedValueOnce({
      mistake: mistake({ questionMediaIds: [], childAnswerMediaIds: [] })
    });
    renderPage(<MistakesPage />);

    await user.click(await screen.findByRole('button', { name: '复盘 分数计算' }));
    expect(screen.getByText('已添加 1/10')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '移除题目附件 1' }));
    await user.click(screen.getByRole('button', { name: '保存复盘' }));

    await waitFor(() => expect(updateMistake).toHaveBeenCalledWith('mistake-1', expect.objectContaining({
      questionMediaIds: []
    })));
    const payload = updateMistake.mock.calls[0][1];
    expect(payload).not.toHaveProperty('questionMediaId');
  });

  test('TC-MPA-WEB-003 prevents save and close while a parent attachment upload is in flight', async () => {
    const user = userEvent.setup();
    const pendingUpload = deferred();
    uploadPrivateMedia.mockReturnValueOnce(pendingUpload.promise);
    renderPage(<MistakesPage />);

    await screen.findByText('暂无错题');
    await user.click(screen.getByRole('button', { name: '记录错题' }));
    const upload = user.upload(
      screen.getByLabelText('题目附件'),
      new File(['pdf'], '题目.pdf', { type: 'application/pdf' })
    );

    await waitFor(() => expect(uploadPrivateMedia).toHaveBeenCalledTimes(1));
    expect(screen.getByRole('button', { name: '保存错题' })).toBeDisabled();
    expect(screen.getByRole('button', { name: '关闭' })).toBeDisabled();

    await act(async () => pendingUpload.resolve({
      media: { mediaId: 'question-pdf', mimeType: 'application/pdf', displayName: '题目.pdf' }
    }));
    await upload;
    expect(screen.getByRole('button', { name: '保存错题' })).toBeEnabled();
    expect(screen.getByRole('button', { name: '关闭' })).toBeEnabled();
  });
});
