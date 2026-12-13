# 家庭自主学习 MVP 增量 Gate

> **2026-12-13 身高体重记录 R2：** 用户复审通过，批次 **ACCEPTED / USER_APPROVED / LOCAL_SYNTHETIC_ONLY**；非活跃家长仍可读写测量记录的 P2 **CLOSED / USER_APPROVED**。基线 `09150f17`，完整补丁 `f26a3c3f35f252dd27bd82a799c62e6a516f75392b80125ba7db58bfe849c1c9`，见[验收、评审与冻结证据](evidence/body-measurements-20261213/acceptance.md)。独立复评清单 22 项，含清单自身共 23 个文件。开发、独立复验和历史失败分列；真人、iPad Safari 真机及现有实例待验，不关闭其他门禁，不代表发布批准。

> **2026-11-16 AI外发预览反馈P2限定本地验收批准：** 用户复审通过，`QA-AI1-PREVIEW-FEEDBACK-001` 为 **CLOSED / USER_APPROVED / LOCAL_ONLY**。绑定基线 `9e97aa58d0dc98aaae0af14b18d586c733f87ef9`、补丁 `d1b5fa514de3844c7532fa191653a1471ec2ab358003bda73806b45fda5cbf8d`，见[批次关闭与复验证据](evidence/ai1-preview-feedback-20261116/README.md#限定关闭记录2026-11-16)。本轮冻结重建目录组件复验2套件38项通过；开发Chromium相关19项通过与最终两引擎各2项专项分开，WebKit相关4通过/15失败及此前失败仍保留，不写为全量全绿。本轮复审未重跑浏览器。原请求 `REAL_REQUEST_EVIDENCE_PENDING`、T4/T8/AI-1 OPEN、SERVER_TIMING_UNVERIFIED、MANUAL_PENDING/DEVICE_PENDING、Docker INCOMPLETE_FAILED及其他未关闭/后置状态不变；不授权模型、服务器、Git提交推送或部署。

> **2026-11-15 当前交付状态校正：已合并、自动化通过、真人／真机待验。** 固定 main 为 `1abb623da7eed3bd27b159da3216189952586f1e`，PR #49／#51／#50 已合并；[main CI 43665482647](https://github.com/mflyn/LMS/actions/runs/43665482647)通过，前端 78 套件／1279 项、07b 10 套件／113 项、13b 102 项。可选任务跳过不计通过，PR #49 合并后 94 通过／3 失败及后续分批修订保持历史身份，不改写为一次全绿。当前范围及证据见[开发交付摘要](README.md#当前交付摘要2026-11-15)，[测试线程差异交接](family-child-entry-test-plan.md#8-main-1abb623d-差异验收交接2026-11-15)仅准备，不更新入口或执行验收。
>
> T5-NB-001／002 当前 **SCOPED_AUTOMATION_COMPLETE**，从当前自动化待办移出；下方各批批准时的 OPEN_NONBLOCKING 字段只保留历史快照，不能据此重新列为未完成补测。AI2-VIEW-NB-001 OPEN_NONBLOCKING 不变。T4/T8/AI-1 OPEN、SERVER_TIMING_UNVERIFIED、MANUAL_PENDING、DEVICE_PENDING、历史 Docker INCOMPLETE_FAILED、历史失败及后置状态均保持；本次不关闭总门禁、不扩展执行器、不授权提交推送、模型、服务器或部署。旧 `2ac06898` 业务闭环证据不改绑到新 main。

> **2026-11-14 知识点接续限定验收批准：** 用户复审通过，批准本批 LOCAL_SYNTHETIC_AUTOMATION_ONLY 验收（ACCEPTED / USER_APPROVED）及加载态误判测试保护 P2 关闭（CLOSED / USER_APPROVED）。[批准记录第 7 节](evidence/t5-nb-page-continuation-20261114/README.md#7-用户批准与限定关闭)绑定 R4 六文件候选补丁及 44 份冻结证据；第 6 节待验收文字保留为历史快照。开发两引擎各 5 项通过与独立静态复评分开，保留 R1 误判诊断、R2 304 失败和 R3 被替代的调度取样证据。不关闭真人／真机或其他总门禁，不改变既有未关闭／后置状态，不新增 Git、真人入口、模型或部署授权。

> **2026-11-14 T5 非阻断补测限定收口：** 用户授权核实并纳入永久回归，T5-NB-001／002 当前为 SCOPED_AUTOMATION_COMPLETE，见[固定候选、独立分批结果与开发纳入复验](evidence/t5-nb-page-continuation-20261114/README.md)。仅关闭固定候选内的自动化补测缺口；下方 T5／T6／T7／AI-2 等批准时的 OPEN_NONBLOCKING 字段及历史失败仍为当时快照，不改写历史。T4/T8/AI-1 OPEN、SERVER_TIMING_UNVERIFIED、DEVICE_PENDING/MANUAL_PENDING、历史 Docker INCOMPLETE_FAILED、AI2-VIEW-NB-001 及其他后置范围不变；不更新真人入口、不新增总门禁放行或 Git／模型／服务器／部署授权。

> **2026-11-13 当前交付摘要：已合并、真人待验。** PR #42、#43、#44 已分别合入 main，当前核对代码基线为 `ce264b9dec6fb469dd78154f507bba8e997b7e90`。
> 孩子标签页隔离及在途 PIN 修订的独立复评、源/合并 SHA 与 CI 见[交付索引](evidence/child-tab-session-20261113/README.md)。真人测试由测试／评审线程继续，不将入口准备、合并或 CI 通过记为真人验收通过。
> 下方各日期记录及原失败保留历史身份，不重写为一次全量通过；本摘要不改变 T4/T8/AI-1 OPEN、SERVER_TIMING_UNVERIFIED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、非阻断补测及后置范围，也不授权模型调用、服务器操作、部署或 WP1/T8 执行器开发。

> **2026-11-08 任务列表局部验收与交付：** 用户在本轮复审通过后批准执行局部收口及专用分支交付。
> 任务列表批次为 ACCEPTED / USER_APPROVED / LOCAL_SYNTHETIC_ONLY，筛选外及页外任务回看混入列表 P2 为 CLOSED / USER_APPROVED。
> 冻结候选、分批复验与公开范围见[本次关闭记录](evidence/mvp-task-list-20261108/acceptance.md)。仅授权提交推送、Draft PR及CI，不合并、部署、调用模型或操作服务器。
> T4/T8/AI-1 OPEN、SERVER_TIMING_UNVERIFIED、DEVICE_PENDING、历史失败及后置状态不变；下方各批记录保留历史身份，WP1/T8执行器不随本批交付。

> **2026-11-08 MVP专用分支交付授权：** 已验收局部修订可提交、推送并创建Draft PR及检查CI；不合并、不部署、不调用模型或操作服务器。范围与证据见[公开交付说明](evidence/mvp-closeout-20261108/public-delivery.md)。旧禁止Git文字为当时快照；WP1/T8执行器增量不随本批交付，未关闭门禁不变。

> **2026-11-08 MVP优先裁决：** 用户要求先完成MVP，其他工作记录后置。当前范围见[联合清单§0](t4-t8-joint-acceptance.md#0-mvp-优先与后置范围2026-11-08)：WP1底层执行器剩余开发REMAINDER_DEFERRED / NOT_COMPLETE，不再阻塞产品闭环开发；恢复可靠性与真实启用验收不取消。T4/T8/AI-1 OPEN、SERVER_TIMING_UNVERIFIED、DEVICE_PENDING及历史失败/非阻断/后置状态不变。下方已冻结批次、旧实现授权和计数保留历史身份，不据此关闭门禁或恢复工具开发。

> **2026-11-08 MVP局部批次验收：** 用户已批准两项修订及三份使用指引验收，状态为 ACCEPTED / USER_APPROVED / LOCAL_SYNTHETIC_ONLY；反思跨入口未知写入保护、错题复习日期清空两项 P2 为 CLOSED / USER_APPROVED。见[评审与关闭记录](evidence/mvp-closeout-20261108/acceptance.md)，绑定原冻结清单与本轮独立复验证据。开发全量、分批浏览器和独立专项不相加、不改写为一次全量通过；本次不是MVP或T4/T8/AI-1总门禁关闭。SERVER_TIMING_UNVERIFIED、DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、非阻断补测及后置范围保持；不调用模型、操作服务器、提交推送或部署。

> AI2-5 / AI-2最新批准：2026-11-04用户明确批准关闭汇总及限定合成范围工程总门禁，见[关闭批准记录](evidence/ai2-5-20261103/closure-readiness.md)。31项核心覆盖与两批冻结候选、独立9/3证据保留原身份；历史OPEN为当时快照，不覆盖本次授权。真实启用及其他门禁未关闭。

**AI2-5 status:** CLOSED
**AI-2 gate:** CLOSED
**AI-2 approval:** USER_APPROVED
**AI-2 scope:** ENGINEERING_SYNTHETIC_ONLY
**AI-2 device:** DEVICE_PENDING
**AI-2 retained gates:** T4 OPEN / T8 OPEN / AI-1 OPEN
**AI-2 Docker audit:** INCOMPLETE_FAILED
**AI-2 nonblocking:** AI2-VIEW-NB-001 OPEN_NONBLOCKING / T5-NB-001 OPEN_NONBLOCKING / T5-NB-002 OPEN_NONBLOCKING
**AI-2 historical failures:** PRESERVED
**AI-2 deferred:** REMAINDER_DEFERRED
**AI-2 real model:** NOT_AUTHORIZED / QUALIFIED_COUNTER_PENDING
**AI-2 Git:** MERGED_DEFAULT_OFF / NO_NEW_GIT_AUTHORIZATION
**AI-2 deployment:** NOT_AUTHORIZED

> **2026-11-04 AI-2 合并后状态：** PR #38 已按用户授权以 merge commit `a4f051e26f3514da051910a3495e11b149a32c45`
> 合入 main，合并后 CI 41801096578 成功。固定源 SHA、测试计数和证据包摘要见[合并后记录](evidence/ai2-5-20261103/postmerge.md)。
> 当前只授权本地 T8 复验及状态文档收口，不授权新的提交推送、模型调用或部署；原 Git 限制和失败保留为历史快照。

> **2026-11-03 当前 Git 交付状态：** T8 限定本地交付、AI-1 双仓默认关闭合成工程均已按用户授权
> 合入各自 main，合并后 CI 通过，固定 SHA 和证据见 §29.34。合并不是门禁关闭：
> T4/T8/AI-1 OPEN，B/D OPEN、QUALIFIED_COUNTER_PENDING、DEVICE_PENDING、两项非阻断补测及后置范围不变。
> 下方按日期保留原批准快照及失败事实；旧“不提交/不合并”描述不覆盖 §29.34 的后续 Git 授权，真实发送/部署仍未授权。

> **2026-10-24 最新范围裁决：** 用户批准取消高级恢复/新孤儿回收对页面开发的前置阻塞。
> T2-G 未完成范围及用户删除恢复 D2b 剩余、D3/D4/E 为 REMAINDER_DEFERRED，D01 未关闭；
> §21 及后续旧进度为历史快照，不表示继续扩展这些模块。T2 限定合成工程总门禁已关闭（§22.6），T1 CLOSED 不变；D2B-05 查询超时单独批准关闭（§22.7），原失败保留。
> T2-2 至 T2-6 合成范围汇总验收 CLOSED；保留权限、幂等、版本、隐私删除和现有启动预检，不自动启动 T3–T9。
> 当前页面退出条件及真实试点限制以[执行记录 §11](family-self-directed-learning-t2-execution.md#11-2026-10-24-mvp-范围调整与页面运行依赖)为准。
> 不把后置等同测试通过；§22.11 的仅本地/暂停合并为当时快照。最新 T3 条件授权及独立复评见 §23.8：限定合成工程关闭，最新 CI 通过后可 merge commit，不授权部署。

**Status:** T0 CONTRACT BASELINE
**Increment:** SELF-DIRECTED-LEARNING-MVP-1
**Current implemented baseline:** FGT-MVP-1.7, 38/38 COVERED
**Recorded at:** 2026-10-21
**Base commit:** `79b34615`
**Implementation status:** `SL-01` 至 `SL-07` 仍 PLANNED；T1 后端已关闭，T2 合成工程已关闭，真机、T7 集成和完整产品验收未完成
**Current revision review:** APPROVED，用户确认复审通过；R3-LEARNING 与后续门禁 P2 均 CLOSED，T0 门禁完成。详见 §17，不代表 T1 或真实家庭效果通过。
**T1 latest review:** APPROVED / CLOSED，2026-10-23 用户批准关闭 T1 后端工程总门禁及 R4 汇总项（§18.40）；R1–R4 均 CLOSED。
**T1 closure scope:** BACKEND_SYNTHETIC_ONLY
**Production deployment:** NOT_AUTHORIZED

**T2 latest review:** 限定合成工程及三项 P2 原关闭不变；D2B-05 查询超时复审通过、用户批准 CLOSED（§22.7）。原批准时的失败快照保留，高级恢复及新回收仍后置。
**T2 closure scope:** ENGINEERING_SYNTHETIC_ONLY
**T2 approval:** APPROVED
**T2 approval-time full regression:** FAILED / D2B-05 / REMAINDER_DEFERRED
**T2 latest full regression:** PASSED / CI 40099315976 / e744cba1
**D2B-05 query timeout:** APPROVED / CLOSED / QUERY_ONLY
**T2 device:** DEVICE_PENDING
**T2 deployment:** T8_PENDING / NOT_AUTHORIZED
**T2 deferred:** REMAINDER_DEFERRED

**T3 gate:** CLOSED
**T3 approval:** APPROVED
**T3 scope:** ENGINEERING_SYNTHETIC_ONLY
**T3 device:** DEVICE_PENDING
**T3 deferred:** REMAINDER_DEFERRED
**T3 manifest P3:** APPROVED / CLOSED / SYNTHETIC_ONLY（§23.10）；专用分支提交及 PR 授权见 §23.11，不授权合并或部署

本 Gate 记录自主学习增量的契约、执行状态和证据。T0 完成只表示后续开发不再自行发明接口、
版本、迁移或错误语义；不表示作品、求助、清单、日计划、订正连接、家庭部署或四周试点已经完成。

权威输入：

- [产品增量需求](../product/family-learning-tracker.md#14-自主学习-mvp-增量需求planned)
- [增量架构契约](../architecture/family-learning-tracker-architecture.md#12-自主学习-mvp-增量架构契约planned)
- [增量 API 契约](../api/family-learning-tracker-api.md#14-自主学习-mvp-增量-api-契约planned)
- [自主学习系统设计](../architecture/family-self-directed-learning-system-design.md)
- [执行计划](../superpowers/plans/2026-10-21-family-self-directed-learning-mvp.md)
- [需求追踪](./family-growth-requirement-traceability.md#planned-autonomous-learning-increment)

## 1. T0 基线证据

| 项目 | 结果 | 说明 |
| --- | --- | --- |
| Git 基线 | `79b34615` | 执行前 `main` 与 `origin/main` 指向同一提交；自主学习规划文档为本地未提交内容 |
| 本地运行时 | Node `v26.9.0`、npm `11.19.1` | 高于项目和 CI 的 Node 22 基线；T1 进入代码实现前应在 Node 22 重跑基线 |
| 根依赖 | present | 未在 T0 重新安装或升级依赖 |
| 前端依赖 | present | 未在 T0 重新安装或升级依赖 |
| 后端家庭回归 | PASS | `npm run test:family-regression`：81 suites / 896 tests |
| 前端家庭回归 | BASELINE FAIL | `npm run test:ci --prefix frontend/web -- --runInBand`：27/29 suites、181/183 tests 通过；2 个既有断言失败 |
| 既有失败 1 | `ChildTodayTasks.test.js` | 测试仍查找 `mistakes`，当前 UI 显示“错题数据” |
| 既有失败 2 | `Task9ReportsRemindersRewards.test.js` | `findByText` 预期单一“今天还有 1 个任务”，当前页面有标题和正文两个匹配节点 |
| T0 文档门禁 RED | PASS AS EXPECTED | 先增加 T0 校验，因缺少 Gate 和 SL 契约失败，证明新增检查能捕获缺口 |
| T0 文档门禁 GREEN | PASS | `npm run docs:family:check`：23 approved、4 proposed self-directed-learning、8 proposed AI、22 AI contracts、388 fixtures、38 requirements |

上述前端失败发生在 T0 修改权威契约之前，不计为自主学习增量引入的回归；T0 不修改业务代码
或测试断言。T1 开始前需决定是否单独关闭这两个基线问题，并在本 Gate 记录新旧失败对比。

## 2. 计划需求状态

| Requirement | 最小范围 | 当前状态 | 首次实现任务 | 最终工程 Gate |
| --- | --- | --- | --- | --- |
| `SL-01` | 图片作品、稳定引用、幂等、版本确认、家长/孩子回看 | PLANNED | T1/T2 | T7 |
| `SL-02` | pending 任务独立求助和家长处理 | PLANNED | T3 | T7 |
| `SL-03` | 0 至 5 项清单、版本和基本分龄交互 | PLANNED | T4 | T7 |
| `SL-04` | DailyLearningPlan、排序和孩子估时 | PLANNED | T5 | T7 |
| `SL-05` | 任务、错题、订正任务和复习来源连接 | PLANNED | T6 | T7 |
| `SL-06` | 复用孩子反思和家长周报反馈的周复盘 | PLANNED | T7 | T7/T9 |
| `SL-07` | 家庭部署、备份恢复、回滚和四周验证 | PLANNED | T8 | T8/T9 |

## 3. T0 至 T9 执行状态

| Task | 状态 | 退出条件 |
| --- | --- | --- |
| T0 | CONTRACT_BASELINE | PRD、架构、API、追踪、Gate 和文档校验固定；不含功能实现 |
| T1 | CLOSED | 用户批准后端工程总门禁，仅限合成验收；R4 汇总关闭见 §18.40，不代表前端或真实部署完成 |
| T2 | CLOSED | APPROVED / ENGINEERING_SYNTHETIC_ONLY；T2-1/T2-R 及三项 P2 CLOSED，T2-2 至 T2-6 汇总批准关闭（§22.6 / 执行记录 §17）；D2B-05 查询缺陷单独 CLOSED（§22.7），原失败快照保留；DEVICE_PENDING，T8_PENDING / NOT_AUTHORIZED，T2-G REMAINDER_DEFERRED |
| T3 | CLOSED | APPROVED / ENGINEERING_SYNTHETIC_ONLY；两项 P2 独立复评及导航测试 P3 关闭见 §23.8；最新 CI 通过后可合并，DEVICE_PENDING、REMAINDER_DEFERRED 和不部署边界保留 |
| T4 | IN_PROGRESS | §24.9 求助投影 P2 已批准关闭；§24.10 固定候选服务器独立合成自动化通过，真机/人工待验收；总门禁 OPEN，关闭需用户批准 |
| T5 | CLOSED | §25.5 用户已批准限定合成工程；总门禁 CLOSED，仅 ENGINEERING_SYNTHETIC_ONLY；合并后双入口、WebKit 测试导航及异常收尾已批准关闭见 §25.9；DEVICE_PENDING、非阻断补测与后置边界保留 |
| T6 | CLOSED | §26.6 用户批准限定合成工程关闭；§26.7 仅授权专用分支/PR；DEVICE_PENDING、Docker INCOMPLETE_FAILED、非阻断补测和后置责任保留；不合并、不部署 |
| T7 | CLOSED | APPROVED / ENGINEERING_SYNTHETIC_ONLY（§27.42）；历史失败保留；脱敏交付已按授权合并 PR #35，main CI 通过见 §27.45；未部署 |
| T8 | IN_PROGRESS | §28 本地准备和限定合成恢复已验收；PR #36 已合入 main，合并后 CI 通过见 §29.34；总门禁 OPEN，服务器备份/恢复/部署未授权，真机及其他真实验收仍待完成 |
| T9 | NOT_STARTED | §14 每孩子及总体价值判定；总体 PASS 才关闭，PARTIAL/FAIL 不冒充完成 |

T1 关闭索引见[验收清单归并](./family-self-directed-learning-t1-acceptance-reconciliation.md)。
原 35 个条目及四个收尾工作包已核对，T1 范围内的工程汇总项随 §18.40 关闭；后续任务责任不计为已完成。
§18 的历史批次和失败事实保留，归并记录见 §18.30。

## 4. 固定接口和并发语义

### 4.1 完成作品

- 完成请求必须携带 `operationId`、`expectedCompletionVersion` 和
  `expectedChecklistVersion`，即使没有图片也不能走旧的无版本写路径。
- `completionMediaIds` 最多 10 张、保持顺序、不可重复，且只接受同 scope 的
  `task_completion` 图片。
- 幂等唯一作用域固定为
  `familyId + childId + taskId + actorId + action + operationId`。
- 同作用域同请求哈希重放原结果；同作用域不同哈希返回 `409 IDEMPOTENCY_KEY_REUSED`。
- 服务端为每条命令（含空新增集合）生成 UUID `remoteOperationId`，远程标识与首次命令占位同事务持久化。
  本地建立全局 remoteOperationId 唯一索引并保留原业务唯一索引；不同 actor 使用同一 UUID 必须分配不同远程标识。
  业务键竞争重读原命令；仅远程标识碰撞且占位事务确认回滚、无远程调用才可重分配。提交未知先恢复
  原事务结果/重读命令，不重建映射、不发送未确认持久化的标识。映射不可变且随终态保留、不单独 TTL；
  重试/重启/运维恢复复用，缺失映射阻断告警、禁止客户端 UUID 兜底。公开输入拒绝此字段，响应不返回它，
  规范请求哈希不包含生成标识。
- 内部 operationId 必须取持久化 remoteOperationId：prepare/commit/abort/status(operation) 保持内部
  字段 operationId，响应身份及摘要/作用域须匹配。新增 bindingOperationId 为当前远程标识，保留项沿用旧值；
  unbind 命令使用当前远程标识，但移除项使用持久化旧 bindingOperationId，releaseOperationId 只审计。
  references 模式不传命令标识；纯删除也复用映射，但不创建空远端 operation。
- 命令保存不可变成功响应投影 `successResponse`，与发布同事务写入，SUCCEEDED 后返回；字段为
  正式 API 的 taskId、status、两个版本、有序 mediaIds、引用状态、parentConfirmed、completedAt。
  后续更新/确认/归档不改变重放投影，当前状态另行 GET；不保存备注/图片正文/签名 URL，不授予媒体访问权。
- 每个任务最多一个活动完成命令：`activeCompletionOperation` 持完整 scope，首次 CAS 要求为空，
  恢复 CAS 验证 owner/阶段/版本。从占位到终态，完成新写、清单编辑、任务编辑、确认、取消和归档
  的最终原子写入拒绝活动意图或 pending_recovery，返回 503；材料 pending 也阻止新完成占位。
  鉴权/schema/同 key 异正文冲突及终态重放先于锁检查；独立 help 局部更新，恢复后新写重新 GET。
- 任务版本或清单版本不匹配返回 `409 VERSION_CONFLICT`，不产生部分写入。
- pending 意图保存可脱离客户端恢复的最小规范业务 patch 及哈希，终态清除临时 patch；不保存图片
  正文、签名 URL 或客户端时间。
- 旧稳定引用与目标顺序分为新增集合、保留集合和移除集合：只绑定新增、保留项沿用旧代次、发布
  后只解绑移除；各阶段不发送空媒体命令。纯重排或仅更新非媒体字段只本地发布，删除图片仍解绑非空移除集合。
- 媒体引用结果未知返回 `503 MEDIA_REFERENCE_PENDING`，恢复必须沿用原命令，不创建新命令猜测。
- 首次命令在任何远程媒体调用前，必须在本地事务中持久化命令占位、pending 意图和目标代次，
  再以 CAS 设置 `mediaRemoteOutcomeUncertain=true`；只有该 CAS 成功后才能 prepare/commit。
- 恢复入口固定为完全相同的完成 PATCH 与原 operationId，或读取持久化意图的受控运维恢复；
  GET 不触发恢复，也不允许生成新 operationId 猜测远端结果。
- 本地 schema/数量/重复 ID 校验在命令占位前完成。仅首次进程内 prepare 直接返回可信、结构
  完整且带匹配 commandHash 的 ABORTED 终态的稳定业务拒绝时，以事务/CAS 把命令收敛为
  失败、清除 pending 意图并恢复上一稳定引用。该路径不得递增 `completionVersion`、改写完成证据
  或执行 bind/unbind；同一命令重放相同失败，修正请求使用新的 `operationId`。
  恢复执行不得凭后来收到的稳定 4xx 清理意图；首次拒绝的失败收敛结果未知时仍以原 operationId 返回并恢复
  `MEDIA_REFERENCE_PENDING`。
- resource-service 为新完成字段持有 `MediaReferenceOperation`，唯一 scope/field/operationId，
  其中 operationId 为 remoteOperationId；校验 commandHash（含本地客户端 operationId、actor/action）和
  规范新增集合摘要；status/abort 使用内部凭据、不经 Gateway。内部同键异摘要仍阻断告警，不凭冲突清锁。
  终止与提交必须竞争同一 operation 记录，状态/版本 CAS 与全部引用变更同事务，冲突重读。
  abort 对无记录也创建 ABORTED 标记，对 COMMITTED 只返回提交已成功；两个终态不可逆。
- PREPUBLISH 受控引用状态对账使用 operation 模式。absent 不能作为失败终态证据：ABSENT 或过期
  PREPARED 调 abort，有效 PREPARED 继续 commit；匹配 COMMITTED 且新增引用全 bound 或有精确 privacyDeletion 凭证才发布，
  匹配 ABORTED 才本地失败清锁。裸 4xx、摘要冲突或未知结果不能终止；abort 返回 COMMITTED 则继续发布。
- 租约过期原子转为 ABORTED，同时释放原 prepared 引用；服务端 now >= leaseExpiresAt，重试不续租。
  prepare/commit/abort 请求路径均处理过期，status 返回服务器 leaseExpired，只读；不依赖后台任务。
  EXPIRED/ABORTED 映射公开 409 稳定码，媒体拒绝先提交终止记录再响应。终态记录不做 TTL 删除，
  媒体清理保留最小标记，新协议回收禁止直接删除 prepared 行。迟到 prepare/commit 不能复活引用。
  隐私删除须同事务终止相关 PREPARED operation 并释放完整新增集合；commit 胜出保留 COMMITTED 终态，
  依 MediaDeletionTombstone 精确凭证解除目标媒体 bound；prepare 与删除共享资产 referenceFence 实际写屏障。
  禁止新完成字段走旧协议路径，事务重试重新读取状态和服务器时间。
- 新增集合为空时不进行全称状态判断，直接本地发布。发布事务固化响应投影、递增版本并转
  `PUBLISHED_CLEANUP`；发布后不得回滚已发布作品，也不重复 prepare/commit/发布。
  对移除集合，同旧 bindingOperationId 的 bound 以当前 remoteOperationId 重放 unbind；同代次 released 或
  完整身份 absent 视为已无引用，absent 依赖活动锁阻止并发重绑。其他代次/prepared 阻断告警，
  合法混合逐项收敛，releaseOperationId 仅审计。移除集合全部收敛后事务置 SUCCEEDED/stable 并
  清除 pending/owner；空移除集合直接终结。本地结果未知先读阶段，查询失败继续 pending。
  此阶段使用 references 模式查询移除集合，不重用新增集合摘要，禁止 abort；COMMITTED 不因 unbind 反转。
- 家长确认携带其所见 `expectedCompletionVersion`；确认成功后完成证据冻结。
- 冻结/归档不阻止 task_completion 隐私删除；实际 actor、时间、scope/媒体/绑定代次保存最小凭证，不存正文。
  删除禁读并解除引用，不修改教学版本/星星；普通 released/absent 不能替代 PREPUBLISH 的精确删除凭证。
  deletedAt/最后释放时间较晚者满 30 天且无活跃引用才可清理，凭证不 TTL。备份可能保留更久，隔离恢复必须
  合并最新受保护删除日志后才能开放；缺失日志不得上线。全量家庭导出/删除不在本轮。
- 历史 completed 无媒体任务投影为 completion version 0、stable；确认用
  `expectedCompletionVersion=0`，只把缺失版本持久化为 0，不递增作品版本，并继续沿用现有
  pending 发星恢复流程。

### 4.2 清单与求助

- 清单 0 至 5 项；创建时未提供或显式提供空清单为 `checklistVersion=0`，提供非空有效清单为
  `checklistVersion=1`；后续修改从当前版本 CAS 递增，完成写入同时校验清单版本。
- 求助接口只接受 request 的 `helpType/note` 或 resolve 的 `parentResponse`，都携带
  `expectedHelpVersion`。
- 孩子或家长可 request，只有家长可 resolve；服务端记录真实 actor 与时间。
- request 的安全重放必须同时满足：当前记录仍为 pending、
  `currentHelpVersion === expectedHelpVersion + 1`、规范化后的 `helpType + note` 完全相同，且
  认证 actor 与 `requestedByActor` 相同。其他旧 request 返回 `409 VERSION_CONFLICT`；
  旧版本 resolve 返回 `409 VERSION_CONFLICT`。求助不改变任务主状态、completion、星星、错题或掌握度。

### 4.3 日计划

- `GET/PUT /api/children/:childId/daily-learning-plans/:localDate` 使用 `expectedVersion` CAS。
- GET 不存在返回空计划/version 0 且不写库；首次 PUT 用 expectedVersion 0 创建 version 1。
- 唯一索引为 `{familyId, childId, localDate}`；唯一竞争和旧版本统一返回
  `409 VERSION_CONFLICT`。
- 只允许写家庭当地今天；历史只读，未来计划不在本轮范围。
- childEstimatedMinutes 保留分钟值；短/中/长为 5/15/30 快捷值，可留空。estimateRecordedBy 在估时
  新增/改变时由服务端认证 actor 写入，同值/仅排序保留，清空时清除，旧缺失为 unknown/null。
  updatedByActor 记录本次计划写入者；客户端伪造审计字段拒绝，家长输入不冒充孩子独立估时。

### 4.4 来源连接

- `FamilyMistake.sourceTaskId` 和 GrowthTask 的 `sourceTaskId/sourceMistakeId` 都是可选加法字段。
- 资源所有者通过内部最小读取验证同家庭同孩子；不信任客户端传来的 scope。
- 来源不存在与跨家庭/跨孩子来源对公开调用统一返回 `404 RESOURCE_NOT_FOUND`；真实原因只进入
  脱敏内部审计，不能形成资源 ID 存在性侧信道。
- 任务到错题、错题到订正任务分两次显式提交；不承诺跨服务原子事务。
- `task_completion` 不能直接当作 `mistake_answer`；首版重新上传正确 purpose。

## 5. 数据迁移和索引策略

T0 裁定为加法升级，不进行真实数据迁移：

1. 老任务缺失新字段时，读取为 `checklistVersion=0`、`completionVersion=0`、
   `helpVersion=0` 及空集合；GET 不写库。
2. 第一次相关写入在同一原子条件更新中按需原子初始化；不得批量重写全部任务。
3. `GrowthTaskCompletionOperation` 使用完整业务/actor/operation 复合唯一索引；不持久化签名 URL。
   同时建立本地 remoteOperationId 唯一索引；resource 的 `MediaReferenceOperation` 使用完整
   scope/field/operationId（远程标识）唯一索引，两端记录和不可变映射均纳入备份。
4. `DailyLearningPlan` 使用 `{familyId, childId, localDate}` 唯一索引。
5. 任务查询按待处理求助需要增加以 `familyId + childId + helpRequest.status` 开头的索引时，
   T3 必须用查询计划和数据规模证明后再固定，不在 T0 猜测多余索引。
6. 索引启用前在恢复副本检查冲突；发现冲突即停止，不自动合并或删除儿童记录。
7. 只有实际发现无法按需初始化的历史冲突时才编写 repair 脚本，并要求 dry-run、审计计数和
   `--check` 零漂移；当前没有批量迁移授权。

## 6. 旧客户端和发布兼容

- 老数据继续可读，老任务可按既有规则取消或归档。
- 新完成、清单更新、求助、日计划和作品确认写路径必须携带各自版本字段。
- 旧客户端缺少 operation/version 时返回 `400 CLIENT_UPGRADE_REQUIRED`，不得静默执行旧写逻辑。
- 前后端必须作为匹配版本在维护窗口协调发布；iPad 需要刷新缓存后再开放增强写入口。
- completionMediaIds 写入启用前验证远端 operation 唯一索引、公共 client、新引用协议及软删除/回收
  路径同版本；回滚保留终态标记，待恢复命令只能由理解新协议的版本处理。
- “旧数据可读”不等于旧客户端可以继续修改作品。混合新前端/旧后端或旧前端/新后端不视为
  默认安全运行状态。

## 7. 回滚和数据保护

- 尚未接收新写入时，可以关闭入口并恢复旧镜像和已验证快照。
- 接收新写入后，先停写并备份新状态；优先前进修复，不能只回滚到会绕过冻结或版本规则的旧后端继续写。
- 应用回滚保留新增字段、索引、命令记录、日计划和媒体引用，不通过回滚脚本删除历史儿童数据。
- 只有在列出将丢失的时间范围、确认恢复点并取得明确授权后，才能恢复旧数据快照。
- T0 没有执行生产部署、外部写入、批量数据修复、备份覆盖或回滚操作。

## 8. T0 关闭条件

- [x] `SL-01` 至 `SL-07` 以 PLANNED 状态进入 PRD、架构、API、追踪矩阵和本 Gate。
- [x] `operationId`、`expectedCompletionVersion`、`expectedChecklistVersion`、
  `expectedHelpVersion` 和日计划 `expectedVersion` 语义固定。
- [x] `VERSION_CONFLICT`、`IDEMPOTENCY_KEY_REUSED`、`MEDIA_REFERENCE_PENDING` 和
  `CLIENT_UPGRADE_REQUIRED` 的使用边界固定。
- [x] 远程媒体调用前持久化意图和不确定标记、原 PATCH 恢复入口、GET 无副作用已经固定。
- [x] 媒体稳定业务拒绝、失败命令收敛、重放和修正请求新 operationId 的边界已经固定。
- [x] 历史 completed 无媒体任务的版本 0/stable 投影、确认 CAS 和发星衔接已经固定。
- [x] 清单创建版本和求助 request 的版本/正文/actor 重放条件已经固定。
- [x] 来源不存在与越权来源使用相同公开 404，避免跨家庭/孩子存在性侧信道。
- [x] 老数据按需原子初始化，当前不得批量重写的迁移策略固定。
- [x] 旧客户端阻断、协调发布、前进修复和数据快照回退授权边界固定。
- [x] T0 不新增 ADR；理由是本增量没有改变现有数据权威源或服务边界。
- [x] 现有后端和前端基线结果已记录，既有失败与新增失败可以区分。
- [x] T0 修改后的文档 Gate、链接和格式验证通过。
- [x] 最小成功响应投影、每任务活动完成命令互斥和发布后解绑阶段已固定，T1 反例列入计划。
- [x] `supportLevelUsed` 与 `helpType` 均不得进入本轮 completionEvidence，负向门禁覆盖两者。
- [x] 远程 operation 两终态、无记录 abort、租约过期事务和迟到请求拒绝已固定；T1 故障用例已列入计划。
- [x] 本地/远程命令标识分离及不可变映射、唯一索引、线协议取值和跨 actor 同 UUID 验收已固定；见 §12。

T0 契约基线已经关闭。T1 开始后仍须以测试先行，并在本 Gate 增加实际代码版本、权限拒绝、
幂等、媒体恢复和回归证据；不得把 T0 的文档通过记录复用为 T1 实现通过。
这里保留原 T0 记录；后续 R1–R8、R3-LEARNING 和门禁 P2 的评审已由用户确认通过，当前关闭记录见 §17。

## 9. T0 独立审查修订

关闭前的只读独立审查发现并完成以下契约修订：

1. 把完成媒体流程统一为“远程调用前先持久化命令/pending 意图和不确定标记”，关闭
   prepare 已送达但本地没有恢复记录的崩溃窗口。
2. 固定恢复只使用原完成 PATCH/operationId 或受控运维重放；GET 不触发恢复。
3. 来源不存在与跨家庭/跨孩子来源使用同一公开 `404 RESOURCE_NOT_FOUND`，消除资源存在性侧信道。
4. 固定历史 completed 无媒体任务的 version 0/stable 投影、确认 CAS 和现有发星恢复衔接。
5. 清理系统设计中的旧请求示例、旧幂等错误码和已解决的未决项；文档门禁增加上述规范的
   精确断言，并检查拟议文档尾随空格。
6. 区分媒体稳定业务拒绝与结果未知：稳定拒绝收敛失败命令并恢复上一稳定引用，未知结果只以
   原 operationId 恢复；修正请求使用新的 `operationId`。
7. 从完成证据移除 `helpType`，保留 `needsHelp` 作为完成时困难回顾；`helpType` 只属于当前求助。
8. 求助 request 的安全重放同时校验相邻版本、规范正文和认证 actor；旧 resolve 固定返回版本冲突。
9. 固定任务创建时空清单为 version 0、非空清单为 version 1，避免 T4 自行决定初始化语义。
10. 修复完成请求 JSON 重复键，并在文档门禁中增加 fenced JSON 重复键检查。
11. 统一验证顺序：P0 短期观察与 T1–T8 并行，T1–T8 完成后执行 T9 四周正式家庭验证。
12. 增加受控引用状态对账，避免首次拒绝与本地收敛同时未知时永久 pending，同时禁止无证据清理。
13. pending 意图保存最小规范业务 patch，确保客户端关闭后仍能发布同一完成证据，终态及时清理。
14. 固定完成媒体新增/保留/移除集合和代次规则，避免保留引用被新 operation 重绑冲突。

本轮先增强门禁再改正文，`npm run docs:family:check` 按预期以 29 条错误失败，覆盖上述稳定拒绝、
字段边界、求助重放、清单初始化、重复 JSON 键和验证顺序缺口。正文修订后必须用同一命令转绿，
证明新增检查不是事后无效断言。

后续交叉检查继续把“首次进程内稳定拒绝”和“恢复阶段后来收到稳定 4xx”分开，并修复求助备注
字段命名；门禁按预期新增 12 条失败，随后才同步修订五份权威契约文档。

最终独立复审继续补出并关闭四项实现歧义：未知结果终止对账、脱离客户端恢复所需的最小规范
业务 patch、媒体新增/保留/移除代次，以及跨权威章节的有边界门禁。合法缩进/波浪线 JSON 围栏
也纳入检查。校验器保留 5 个可重复负向探针：替代围栏重复键、completionEvidence 重新加入
helpType、取消求助 actor 相等、稳定拒绝保留 pending、非空清单错误初始化为 version 0。

正文修订后再次执行同一命令并通过：23 份 approved 文档、4 份自主学习拟议文档、5 个自主学习
契约负向探针、8 份 AI 拟议文档、22 份 AI 契约、388 个契约 fixture 和 38 项既有需求全部通过
检查。本记录只证明 T0 契约与文档门禁收敛，不作为 T1–T9 的代码、部署或家庭验证证据。

修订后 `npm run docs:family:check`、`node --check scripts/check-family-docs.js`、跟踪文件
`git diff --check` 以及拟议未跟踪文档的尾随空格扫描必须全部通过，T0 才保持关闭状态。

## 10. 第二轮复审修订

本轮逐项关闭 3 个 P1 与 1 个 P2 契约问题（仅 T0，T1 实现仍为 NOT_STARTED）：

| 问题 | 修订 | T1 验收反例 |
| --- | --- | --- |
| P1 成功重放缺少不可变结果 | 发布事务固化 successResponse，终态按原投影重放 | A 成功、B 更新、重放 A；确认/归档后重放及授权撤销 |
| P1 活动完成命令互斥不足 | 完整 scope owner 与最终原子写入 CAS，终态清理 | 新 id/不同 actor、清单编辑、取消/归档竞争、旧执行器延迟写入 |
| P1 发布后解绑恢复缺口 | PREPUBLISH 与 PUBLISHED_CLEANUP 分阶段，发布后仅向成功收敛 | 纯删除、解绑响应丢失、终结事务未知、混合状态及代次冲突 |
| P2 P2 储备字段门禁缺口 | completionEvidence 同时拒绝 helpType/supportLevelUsed | 注入 supportLevelUsed 必须失败 |

先增加门禁再修正文，本轮 `npm run docs:family:check` 退出 1，出现 40 条五份契约缺失和
3 条新探针基线缺失错误。正文同步后以同一命令验证。现有 5 个负向探针保留，新增成功投影、
单活动命令、发布后禁止回滚三个删除探针及 supportLevelUsed 注入探针，共 9 个；该数量取代第 9 节
上一轮的 5 个探针记录。关键词检查只证明文档约束存在，状态机正确性仍须由 T1 的故障/并发测试证明。

本轮验证结果：

| 校验 | 实际结果 |
| --- | --- |
| `npm run docs:family:check` | 退出 0；23 approved、4 proposed self-directed、9 probes、8 proposed AI、22 AI contracts、388 fixtures、38 requirements |
| `node --check scripts/check-family-docs.js` | 退出 0 |
| `git diff --check` | 退出 0 |
| 完整 validate 的内存 mutation 验证 | 17/17 被拒绝：五份文档分别删除成功投影/活动命令/禁止回滚约束共 15 项，两个模型分别注入 supportLevelUsed 共 2 项；恢复原文后通过 |

mutation 验证临时拦截 fs.readFileSync 返回内存变体，调用导出的 validate 并核对具体错误；未修改
仓库文档。当前 9 个内置负向探针可随标准门禁重复执行。业务回归、故障注入和真实媒体恢复留待 T1，
本轮未执行部署、真实数据写入、提交或推送。

## 11. 远程终态与租约复审修订

第二轮修订后的只读复审发现两个 P1：只读 absent 不能排除迟到远程写入；过期 prepared 重试无法
commit 且没有运行时回收调用。第 4.1 节及五份契约现统一采用资源服务的持久 operation 两终态协议：
abort 与 commit 争用同一记录，过期在请求路径原子终止，终态标记保留。第 9、10 节是历史验证，
其中基于引用 absent/released 直接终止的早期说明已由本节和第 4.1 节取代。

| 问题 | 关闭依据 | T1 必须验证 |
| --- | --- | --- |
| absent 后迟到写入 | ABSENT abort 创建 ABORTED，prepare/commit 都检验并原子竞争终态 | status absent、abort、迟到 prepare；abort 与 commit 双向竞争；响应丢失 |
| 过期租约持续 pending | prepare/commit/abort 都能过期原子终止，status 提供 leaseExpired | 无 worker、停机超过租约、到期边界、重复 prepare 不续租、本地失败结果未知 |

先增强门禁再修正文：标准文档命令退出 1（30 条五份契约缺失、2 条新探针基线缺失）；新增
absent 终态证据和过期原子终止的负向探针，内置探针从 9 个增为 11 个。门禁只能证明契约约束存在，
T1 尚未实现远程 operation 模型/API，不能据此声称生产恢复已通过。

本轮自审（设计时序推演，非运行时并发测试）：

| 时序 | 核对结论 |
| --- | --- |
| status ABSENT 后 abort 先于延迟 prepare | ABORTED 标记先落库，后续 prepare/commit 不产生引用副作用 |
| prepare 先于 abort | abort 原子释放完整 prepared 集合并存终态，不留半终止记录 |
| commit 与 abort 竞争 | 同记录写冲突使两者串行；COMMITTED 胜出继续发布，ABORTED 胜出拒绝提交 |
| prepare 后停机超过租约或恰好到期 | 请求路径按服务器时间原子过期终止，不需要 worker，不续租死循环 |
| abort 响应丢失或本地 FAILED 提交未知 | 原 operation 查询返回固定终态，按本地 owner/阶段 CAS 恢复，不能使用新 id |
| 已发布后解绑未知 | 只使用 references 模式恢复移除集合，不 abort、不反转 COMMITTED、不重复递增版本 |
| 媒体软删除与 commit 竞争 | 自审补齐同事务终止完整 PREPARED operation；提交胜出保留 bound 并禁读 |
| 媒体清理或旧请求重放 | 保留最小终态标记，不直接删新协议 prepared，不复活已解绑引用 |

上述两个 P1 在设计契约层面关闭，本轮自审未发现这些时序中的新增阻断项。验证结果：

- `npm run docs:family:check` 退出 0：23 approved、4 proposed self-directed、11 probes、8 proposed AI、
  22 AI contracts、388 fixtures、38 requirements。
- `node --check scripts/check-family-docs.js`、`git diff --check` 通过；新增拟议文档无尾随空格。
- 完整 validate 的 10 次内存 mutation 均按预期失败：五份文档分别删除 absent 禁止终止和过期原子
  终止规则，错误均定位到相应文档；恢复原文后通过。测试未写文件，11 个内置探针可随标准命令重复执行。

T1 必须用真实副本集验证事务竞争、故障注入、软删除/清理及回滚路径，文档推演和文字门禁不替代这些测试。

## 12. 本地与远程命令身份分离修订

后续复审发现 §11 未覆盖的 P1：本地含 actor 的幂等作用域与远端键不一致，不同 actor 复用客户端 UUID
可在本地占位后反复收到远端摘要冲突，无法获得匹配终态并释放锁。§11 原两项修复保留，但其“未发现新增
阻断项”不代表本项通过；本节增加不可变 remoteOperationId 映射，取代客户端 UUID 直接传远端的早期规则。

设计/API/计划/本 Gate 的 §4.1 已统一：首次占位持久化服务端 UUID、本地唯一索引防碰撞、内部线协议
operationId 取映射值、绑定与解绑代次分离、未知提交不能重建映射、备份和回滚保留映射。无实际数据迁移。
T1/T8 准入还要求检查缺失映射的试验命令，发现即停止启用并单独评审修复，不能猜测回填。

| T1 必须验收 | 关键断言 |
| --- | --- |
| TC-SL-REMOTE-ID-001：A 已失败/已成功，B 同任务同客户端 UUID | R_A != R_B；B 带非空新增集合正常终结并释放锁；A 终态重放不变、无交叉写入 |
| TC-SL-REMOTE-ID-002：A 活动时 B 同 UUID；同 actor 重试 | B 无占位/远程调用；A 收敛后 B 可用当前版本提交；同 actor 同正文复用，异正文 409 |
| TC-SL-REMOTE-ID-003：未知提交、重启、过期、UUID 冲突 | 只用已提交映射；迟到 A 不影响 B；不得以重生成标识绕过终态或冲突 |
| TC-SL-REMOTE-ID-004：替换/纯删除及回滚 | unbind 用当前 R_B，目标旧代次 R_A；保留引用不重绑；恢复映射完整，公开输入不能指定远程标识 |

上述均为待实现的运行时验收，不标记为已通过。

本轮验证记录：

- 先增强门禁再修订文档：`npm run docs:family:check` 退出 1，报告 25 条映射约束缺失和 5 条
  新探针基线缺失。更新时序图后，门禁额外拒绝 5 条未同步的旧时序断言；同步为远程标识后通过。
- 标准门禁退出 0：23 approved、4 proposed self-directed、16 probes、8 proposed AI、22 AI contracts、
  388 fixtures、38 requirements；增加的 5 个负向探针保护身份映射约束，保留原终态/租约检查。
- 完整 validate 的 25 次内存 mutation（五份契约各删除五条映射规则）均拒绝；另 8 次分别移除计划和
  Gate 中四个验收编号，均拒绝。恢复内存原文后完整门禁通过，未写临时文档或业务数据。
- `node --check scripts/check-family-docs.js`、`git diff --check` 通过。

自审范围与结论（设计时序推演，不是数据库并发测试）：

| 时序/边界 | 本轮结论 |
| --- | --- |
| A 已 ABORTED/FAILED，B 同客户端 UUID 新增媒体 | 独立 R_B 不再命中 R_A 终态和摘要，原 P1 的永久冲突路径被消除 |
| A 已 COMMITTED/SUCCEEDED，B 同 UUID 更新，随后重放 A | B 用当前版本与 R_B；保留项仍绑定 R_A；A 只重放固定结果，不重绑或改 B |
| A 尚活动，B 同 UUID；同 actor 并发重复提交 | 任务 CAS 阻止 B 占位；本地业务唯一键保证同命令只保留一个映射，竞争者重读 |
| UUID 唯一碰撞、占位提交结果未知、进程重启 | 仅确认回滚且未调用远端时重分配；未知结果和恢复不重建映射、不发送候选标识 |
| prepare/abort 响应丢失、租约过期、迟到请求 | 复用原 R_A；既有原子终态和过期规则不变，不能影响 R_B 或通过换标识复活 |
| 替换、纯删除及解绑重试 | 当前远程标识用于 unbind 命令，旧绑定代次用于目标校验；不混用、无空远端命令 |
| 回滚/备份恢复、公开标识注入 | 映射与两端记录一同保留；缺失映射停用；公开输入拒绝，响应不暴露内部标识 |

该 P1 在设计契约层面关闭，本轮上述范围未发现新增阻断项。原两个终态/租约 P1 的保护保持不变。
T1 尚未实现映射或远端模型，真实副本集的 TC-SL-REMOTE-ID-001 至 004 仍为准入必测，不能以本记录
替代运行时证据。本轮不提交、不推送、不部署；回退本次文档修订不能作为绕过 T1 验收的理由。

## 13. R1–R8 核实、处置方案与开发自审（2026-10-22）

历史 §11–§12 的“commit 后软删除保留 bound”描述由 R4 的专门隐私删除契约取代；历史执行记录不改写。
当前规范以 §4.1 和正式 API §14.2 为准，保持 COMMITTED 终态但以精确删除凭证释放目标媒体引用。

本节按“先核实 → 方案自审 → 必要修订 → 开发自测 → 独立复评”执行。需求/设计/开发线程负责前四步；
测试/评审线程负责独立复评和测试执行，开发自审不能代替独立复评。长期目标已由用户确认，不能再次作为待选方向。
以下行号是修订前快照定位，后续优先按章节/符号检索；不重写既有历史执行证据。

| 项目 | 核实结论与当前事实（修订前） | 方案、文件与验收 |
| --- | --- | --- |
| R1 P1 | 成立。PRD 1–34 行仍只定义成长跟踪，§14 为增量；docs/README §权威关系仍把自主学习当作后续方向；根 README 仍写 Task 1–11 | PRD/总体架构/两级 README/追踪/Gate 区分“已确认长期目标、FGT-MVP-1.7 已实现基础、SL-01..07 PLANNED 增量”；保留 38/38 和原证据日期，不新造发布版本。检查入口一致性与状态负向门禁 |
| R2 P1 | 已修复（设计层面）。架构 §12.3 1128–1251 行已有活动 owner、完整 CAS、终态重放优先、remoteOperationId 和旧代次；后端尚未实现 | 不重复修改媒体命令互斥；核对 A 占位/超时后 B、异 actor、A 原请求重放、A 成功后 B 旧版本 409/新版本可占位、A 失败后版本不增。保留 TC-SL-REMOTE-ID-001..004；运行时证据待 T1 |
| R3 P1 | 成立。理论 §7.4 有一周基线；计划 T9 414–433 行缺少可审查的证据下限和结论规则 | Gate 新增唯一 T9 评估规程，理论/设计/PRD/计划引用；按孩子分别观察、PASS/PARTIAL/FAIL、缺失与停止规则，不加后台采集或评分。用虚构无个人数据的判定反例检查规则 |
| R4 P2 | 成立。growthTasks.js 589–634 的 DELETE 仅取消/归档；mediaService.js 238–261 只释放 prepared；mediaCleanupService.js 33–49 跳过 bound，确认冻结缺少隐私解除路径 | 在 SL-01 必要范围扩展既有媒体 DELETE 的 task_completion 语义：原 scope 授权、最小删除凭证、资源服务事务解除引用、30 天及备份恢复边界。同步架构/API/系统设计/计划/Gate，现有基线行为明确保留。拒绝/并发/丢响应/恢复/清理测试列为 T1/T2/T8 准入，不操作真实数据 |
| R5 P2 | 成立。系统设计 §6.3 是短/中/长，§5.2 与 API §14.4 只有分钟，无估时输入者 | 最小方案为短=5/中=15/长=30 分钟的可选快捷值、可留空/改分钟；保留 childEstimatedMinutes 兼容名称，新增服务端 estimateRecordedBy 和 updatedByActor。仅估时变更更新归属；排序不篡改归属。不增加画像或能力断言。同步产品/模型/API/UI/计划/Gate |
| R6 P2 | 部分成立。现有 privateMediaRules.js、privateMediaProcessor.js 仅支持 JPEG/PNG/WebP（另有非完成用途 PDF）；没有 HEIC 实现或 Safari 自动转码保证。T2 只有提示 | 不引入解码器/OCR；使用新拍 JPEG 与显式导出 JPEG 的设备操作路径，禁止改后缀伪转换。按设备/系统版本记录真实输入 MIME 与回看、重试结果；无设备标记 DEVICE_PENDING，T8 不能通过 |
| R7 P2 | 部分成立。系统设计 §7.3 difficulty 已仅一次，§5.3 helpType 已分离；§7 开头仍写编码前补正式契约，且复制完整请求 | 保留关系、状态、交互、时序和恢复不变量；删除 §7.1–7.3 重复 JSON 请求体，引用正式 API §14；P2 草案保持隔离。门禁检查无重复请求 JSON/过期措辞，明确非运行时验证 |
| R8 P2 | 已修复主体。理论 §12 628–637 已为 P0 与 T1–T8 并行、之后 T9，没有先等四周才开发 | 仅明确无干预一周基线先于人工预演；开发可并行但不可把预演/功能切换期当干净基线。理论 §7.4/§8/结论与 T9 引用同一规则，保留 T0 已发生记录 |

### 13.1 方案自审（实施前）

| 自审问题 | 对方案的修订 | 结论 |
| --- | --- | --- |
| 统一产品标题会不会冒充新功能已上线？ | 顶部明确三层状态；保留 FGT-MVP-1.7 标签、38/38、历史日期；SL 仍 PLANNED | 通过 |
| 直接释放 bound 会不会让 COMMITTED 后本地未知永久 pending？ | 删除保存按 scope/mediaId/旧绑定代次匹配的持久凭证；仅凭可信隐私删除凭证允许发布不可读媒体占位，不放宽普通 released/absent。prepare 与删除还需共享资产写冲突屏障 | 通过 |
| 家长排序会不会把孩子估时改成家长填写？ | estimateRecordedBy 仅在分钟新增/变化时更新；排序写 updatedByActor，客户端不能伪造归属 | 通过 |
| PASS 是否把打卡和三个孩子比较当成成效？ | 每孩子单独基线与描述性证据；一年级可共同调节；无干净基线只能 PARTIAL，不能补造/计算总分 | 通过 |
| 真机、家庭数据和独立评审能否被开发自测替代？ | 设备/家庭观察均待实测；独立复评单列待执行；仓库仅匿名结论，本轮无业务实现/部署/数据写入 | 通过 |

方案自审结论：通过，可以按本节实施必要契约修订。无未解决的方案阻断项；设备与四周观察属于已明确的
后续验收限制，不冒充通过。回滚仅回退本轮文档/门禁改动，不动既有业务数据；以后实施隐私删除后禁止通过
旧镜像/旧快照恢复可读媒体，须保留删除凭证并前进修复。独立复评状态：PENDING。

## 14. T9 轻量价值验收规程

本节为理论/产品/设计/计划共用的唯一判定规则，不是孩子能力评分，也不声称因果实验结果。
工程通过与家庭价值通过分开记录；开发自测、功能能用或提交数量不能替代价值证据。

### 14.1 基线与最少证据

- 每个孩子单独建一份私有观察页。先做一周不改变家庭学习流程的基线，至少 3 个自然学习日；
  然后可做 P0 人工预演。开发可以并行，但预演、新功能、课程/作息显著变化的日期须标注，不能混入干净基线。
- 若先前已改变流程，不追忆补造基线；标为 BASELINE_MISSING 或 BASELINE_CONTAMINATED。
  可另选可比的一周重新观察；没有干净前置基线时本轮最高为 PARTIAL，只报告可用性/体验，不能断言改善。
- 正式 T9 在 T8 工程与设备验收后开始，四周至少覆盖一个数学单元；每孩子每周选 2 个自然学习日简记
  （目标约 3 日，最低共 8 次、分布四周），每周一次简短亲子复盘。缺课、生病或拒绝观察记录原因，不补刷。
- 基线前按年龄共同选择 1–2 个观察焦点；一年级允许共同调节，不以独立填表为 PASS 条件。
  每次只记启动（自己开始/需提醒）、计划（谁选顺序/估时）、自检（谁提醒/采用了什么）、求助
  （有无自然机会、是否说出卡点）、学习证据（已有私有作品或口述/订正的一条指向）。无求助机会记 N/A，非失败。
- 同时简记家长提醒次数和大致投入分钟、冲突/疲劳、睡眠或运动被挤占、额外屏幕负担；只作同一孩子
  前后描述，不精密计时、不录音录像、不新增埋点/画像。记录每天不超过约 1 分钟，周复盘约 5 分钟。
- 至少保留两次不同日期的具体行为例子（可口述），并区分孩子自主、家长提示、家长代录。
  估时 actor 只证明谁输入，不自动证明谁思考。原始内容留在家庭受控系统，不进入 Git/CI/评审截图。
- 学习效果核对复用已有作品、口述、订正或延迟再练习；在既有观察内选取至少两次不同日期的正式观察，与基线中可比的学习证据对照。
  对照边界为同一孩子、可比学习目标/内容、难度、支持程度和回忆间隔，不要求原题重测或所有能力都测一遍。
  简记孩子能否完成/解释、需要何种帮助或能否在相近间隔后再做，以及作出判断的证据指向。
  同样的正确结果若由成人代做或支持增加得来，不能直接视为学习效果稳定。
- 难度或支持变化无法解释时标为不可比；新难题不能直接对照旧熟题，间隔不同也不能直接判保持能力下降。
  不能区分成人代办、只有上传/打卡记录或无自然可比机会时保留未知；可以减少对流程的要求，不为取得 PASS 强行补测。
  核对已记录的全部相关学习证据与负向记录，不能只挑两次积极例子忽略持续变差。
  不强制新增考试、刷题、成绩总分、排名或后台采集；学习证据可与行为例子复用，不增加既定记录负担。

### 14.2 判定、停止与缺失

按以下顺序判定，首个命中即停止：FAIL → PARTIAL → PASS，否则 PARTIAL。
安全/身心停止条件和未解决的负向证据优先于主动性积极例子；下面 PASS 的全部条件是合取，
不得以两个积极例子抵消负向或未知事实，同一案例只给一个结论。

| 结论 | 每个孩子的判定条件 |
| --- | --- |
| PASS | 全部前提同时满足且未命中 FAIL/PARTIAL：干净基线及最少观察完整；足够且可解释的可比学习证据，未见明显、未解决的学习效果下降；已选焦点有至少两次具体证据显示更主动/更会使用适龄支架，或基线已稳定时在不增加支持下维持；亲子复盘认可可持续，未出现未解决的负担增加。结论限于该孩子/该场景，不要求证明成绩提升，也不证明软件造成进步 |
| PARTIAL | 未命中 FAIL，但无干净基线、缺失周/观察不足、只有功能可用证据、趋势混合、缺少可比学习证据、结果不确定或成人代办无法区分，或已观察到的学习下降尚未解决或调整后复核不足；保留已知事实并列修正/延长条件，不补齐虚构数据 |
| FAIL | 安全暂停仍未解决，或出现持续且未解决的冲突、疲劳、睡眠/运动挤占、屏幕依赖，或核心流程阻碍家庭且调整后仍不能使用；停止相关流程，不归咎孩子 |

证据缺失不能视为“没有下降”，也不能据此判孩子退步或 FAIL。一次波动先核对可比性，无法解释时为
不确定；可比证据反复显示完成、解释或延迟再练习变差时，记录具体负向事实，不做能力诊断。
调整支架、任务难度或负担，约定下一次自然学习机会复核；必要时暂停相关新流程，不要求增加练习量。
在下降未解决或复核不足期间为 PARTIAL（安全/持续不可用条件优先），不能凭主动性改善提前 PASS。
学习下降本身不自动判 FAIL；只有调整后持续不可用或命中原安全/身心停止条件才判 FAIL，适用上表未解决条件。
若调整后已有至少两次不同日期的可比复核证据表明负向问题已解决，且全部其他前提满足，才可重新判 PASS；
保留原下降、调整与复核记录，不以改难度、增加成人代办或删除记录制造“已解决”。

孩子要求停止、明显痛苦/冲突、睡眠被挤占或隐私事件时立即暂停相关功能/观察，无需等满四周。
重新开始须由家长和孩子确认负担已减轻并记录调整；不删除停用证据。安全暂停未解决即 FAIL，非安全的
自然中断导致证据不足为 PARTIAL。没有填写记录不等于孩子没有能力，缺失不计零、不插补。

总体结论只汇总各自结果：三个孩子都 PASS 且 T8 工程通过才可关闭本轮价值验收；任一 FAIL 不关闭并先处理
风险，其余含 PARTIAL 的情况保持 PARTIAL。禁止计算平均分、总分、兄弟姐妹排名或为达到 PASS 增加任务量。
仓库仅保存匿名标签、日期/观察数量、缺失类别、PASS/PARTIAL/FAIL、限制和下一步，不保存儿童内容。

待执行验收：TC-SL-VALUE-001 无基线不得 PASS；002 一年级共同调节可提供有效证据；003 无求助机会为 N/A；
004 某周缺失为 PARTIAL；005 睡眠/冲突停止条件优先；006 三人分别解释、不以工程成功替代价值结论。

### 14.3 合成判定反例

以下全部为虚构事实，用于复核条款及优先级；不是家庭试点结果，不采集真实儿童数据。
未特别指出缺失/变化的项目均假定满足 §14.1 的基线、观察和可比边界；PASS 仍要求 §14.2 的全部前提。

| 用例 | 合成事实 | 唯一结论 | 判定依据/下一步 |
| --- | --- | --- | --- |
| TC-SL-VALUE-007 | 主动性改善但学习下降：更主动排序提交、负担未增，同等难度与支持下多次不能解释原可解释步骤，尚未调整复核 | PARTIAL | 负向证据优先；调整并自然复核，不用积极例子抵消，也不直接归咎孩子 |
| TC-SL-VALUE-008 | 无可比学习证据：观察日期完整，有启动例子，但学习记录仅有上传次数 | PARTIAL | 证据缺失不能当没有下降；等待自然可比证据，不强制补测 |
| TC-SL-VALUE-009 | 难度或支持变化导致不可比：基线为熟题且成人逐步提示，正式期是新难题且独立完成，表现变差 | PARTIAL | 不能据此断言退步或稳定；标记变化并寻找自然可比证据 |
| TC-SL-VALUE-010 | 学习效果稳定且适龄主动性证据充分：两次不同日期可比解释/再练习保持，其他记录无未解决下降，一年级使用适龄支架更主动，亲子认可且负担未增 | PASS | 全部前提满足；不要求成绩提高，不声称软件造成进步 |
| TC-SL-VALUE-011 | 工程成功但家庭证据缺失：T8 和自动化测试全通过，未取得基线或四周家庭观察 | PARTIAL | 工程证据不能替代家庭价值，不能关闭本轮价值验收 |
| TC-SL-VALUE-012 | 睡眠/冲突停止条件优先：学习与主动性例子积极，但观察流程持续挤占睡眠且冲突未解决 | FAIL | 立即暂停，安全条件优先，不等四周完成也不被积极证据抵消 |
| TC-SL-VALUE-013 | 成人代办无法区分：作品看似正确且上传更主动，但无法确认哪些步骤由家长完成 | PARTIAL | 实际输入 actor 不能证明谁思考，不能把正确作品当学习稳定 |
| TC-SL-VALUE-014 | 下降调整后仍持续不可用：已降低流程负担并调整支架，可比负向证据持续，核心流程经调整仍阻碍日常学习 | FAIL | 命中原持续不可用规则，停止相关流程；不是按学习成绩给孩子判失败 |
| TC-SL-VALUE-015 | 下降已解决且可比复核充分：保留原下降记录，调整后两次不同日期在可比内容/难度/支持/间隔下表现恢复，其他 PASS 前提完整 | PASS | 负向问题有可解释的解决证据，不是靠更多代办或删记录消除 |

合成反例与正文缺条款探针只验证文档契约，不是自动评估孩子的程序，也不构成真实学习效果或因果证据。

## 15. R1–R8 实施后开发自审与交接证据

2026-10-22，按 §13 方案自审通过后实施。仅改文档和文档校验脚本；未启动 T1–T9 业务开发，
未部署、迁移、删除真实媒体、采集孩子观察数据、提交或推送，未向其他线程发送消息。

### 15.1 必要修订与自审结果

- R1：PRD/总体架构/根与 docs README/架构索引/追踪已对齐三层基线。保留 FGT-MVP-1.7、历史日期和
  38/38；SL 仍 PLANNED。门禁输出改称 baseline documents，避免把混合状态整篇文档称为全部批准。
- R2：保持原互斥设计。A 占位未发布或超时后 B（不同 id/actor）均被最终 CAS 拒绝；A 原请求走原 owner
  恢复；A 成功后 B 旧版本 409、新版本可占位；A 失败不增版本，B 用当前版本可占位。终态重放优先于活动锁，
  remoteOperationId 映射、过期/abort 与旧绑定代次仍有效。这是设计时序推演，不是运行时测试。
- R3：§14 成为唯一价值关闭标准。实施后自审发现计划摘要/M5 和 Gate T9 行仍偏重“四周用过”，已同步
  改为总体 PASS 才关闭。缺失/污染基线、成人代办、停止条件和独立解释均有明确分支。
- R4：正式架构/API 与系统设计/T1/T2/T8/Gate 已统一隐私删除例外。自审补入 tombstone/精确凭证唯一索引、
  首次审计不覆盖、恢复日志完整性检查；删除不能把 COMMITTED 改 ABORTED，也不能使 PREPUBLISH 永久等待 bound。
  不把普通 released/absent 当删除凭证，旧基线和历史自审结论显式标注适用范围/被取代部分。
- R5：分钟快捷值、estimateRecordedBy、updatedByActor、排序保留/变更更新、旧归属 unknown、伪造字段拒绝
  已同步产品/模型/API/交互/计划。actor 只证明输入者，不推导孩子思考过程。
- R6：已有 JPEG/PNG/WebP 字节校验保持；新拍 JPEG 与显式导出路径附 Apple 官方来源，真机矩阵列入 T2/T8。
  DEVICE_PENDING，不能称为已支持 HEIC 或真机通过；本轮没有可用于验证的目标 iPad。
- R7：删除系统设计 §7.1–7.3 的重复 JSON 请求体和“编码前补正式契约”措辞，API §14 为字段权威；
  原 helpType/supportLevelUsed 分离和重复键探针保持，不误改 P2 储备。门禁只校验文档，不证明事务正确。
- R8：原“最小补齐后四周”结论保留；只细化无干预基线先于预演、开发可并行、污染不可混入基线。

方案实施后自审：上述范围未发现未处理的阻断项。开发自审通过，独立复评仍 PENDING，R4/R5 等运行时能力
仍未实现；这不是对新增隐私契约或产品改动的独立批准。

### 15.2 开发自测与证据限制

- `npm run docs:family:check`：通过，23 baseline documents、4 proposed self-directed、16 原契约探针、
  8 proposed AI、22 AI contracts、388 fixtures、38 既有需求；新增 R1–R8 的约束存在性检查另在 validate 内执行。
- 15 次完整 validate 内存负向校验全部拒绝：移除方向层级、基线缺失/缺失处理、删除屏障/恢复日志要求、
  精确删除凭证、估时归属、设备限制、自审记录、实施顺序；或重新插入重复请求 JSON/旧措辞。恢复原文后通过，
  不写临时文档或业务数据。`node --check scripts/check-family-docs.js` 和 `git diff --check` 通过。
- 价值规则的六个虚构边界推演（不是家庭成效证据）：无基线但功能可用→PARTIAL；一年级共同调节且焦点证据
  完整/负担未增→可 PASS；无求助机会→N/A 不自动失败；某周缺失→PARTIAL；未解决睡眠挤占→停止并 FAIL；
  工程通过而家庭结论缺失→不关闭价值验收。没有计算孩子总分或比较孩子。
- 真实副本集故障注入、隐私删除/恢复演练、前端交互和 iPad 真机测试、基线/四周观察尚未执行，分别归
  TC-SL-PRIVACY-001..005、TC-SL-ESTIMATE-001..004、TC-SL-IPAD-001..004、TC-SL-VALUE-001..006。
  代码实现后由开发自测及独立测试分别留证；不得复用本节文档结果替代。

独立评审应优先复核 R4 新增的隐私删除与原远程终态恢复交互、R5 输入归属、R3 判定充分性；R2 已关闭设计
不重复扩张。实际设备或家庭观察不足时继续保留待验状态；任何真实数据操作/部署仍需单独授权。

## 16. R3-LEARNING 核实与修订交接（2026-10-22）

### 16.1 核实与最小方案

核实：成立，P2。修订前理论 §7.1（437–438 行）要求学习效果和身心状态不下降；本 Gate §14.1
虽采集学习证据，但 §14.2（450–452 行）的 PASS 未明确要求可比学习证据，也未明确学习下降与
主动性积极例子的判定优先级。“趋势混合”为 PARTIAL 不能无歧义排除该反例。此前 §15 的开发自审
及随后只读复审未识别这一缺口，保留原记录；本节跟踪后续修订，不将其追改为已验证。

最小方案：仅在 §14 补充轻量学习证据、可比边界、下降复核及互斥判定顺序；理论、PRD、系统设计、
T9 计划只指向该唯一规则。补充合成反例和正文分区校验，门禁不能从历史记录匹配关键词充数。
不修改 R1/R2/R4/R5/R6/R7/R8 契约，不启动 T1–T9，不新增考试、评分、埋点或真实儿童数据。

### 16.2 方案自审（规范正文与脚本修改前）

下表在修改 §14、关联引用及校验脚本之前记录；是方案自审，不是实施后测试结果。

| 问题 | 方案调整 | 通过依据 |
| --- | --- | --- |
| 主动性两次积极例子能否掩盖学习下降？ | PASS 同时要求足够且可解释的学习证据、未见明显未解决的下降；先判安全 FAIL，再判负向/不确定 PARTIAL，最后才判 PASS | 下降未解决时不能进入 PASS 分支 |
| 无证据是否会被误判为稳定或退步？ | 无可比证据、成人代办不明、结果不确定均 PARTIAL；不把缺失当没有下降，也不据此 FAIL | 缺失与负向事实分开，仍不计零/插补 |
| 难度或支持变化是否产生伪下降？ | 比较同一孩子的可比目标/内容、难度、支持程度和回忆间隔；无法解释的变化标不可比 | 不能把新难题与旧熟题或家长代做与独立完成直接比较 |
| 会不会为了证据增加考试或负担？ | 复用已有作品、口述、订正/延迟再练习，在既有观察中至少两次不同日期核对；无自然机会保留 PARTIAL | 不增任务量/考试/总分，不声称因果或能力诊断 |
| 确有下降是否直接判孩子失败？ | 先调整支架/负担，记录下一次自然复核；未解决或复核不足 PARTIAL；只在原安全或调整后持续不可用条件下 FAIL | 结论评价当前流程，负向事实不被积极例子覆盖，也不自动升级 FAIL |
| 规则与校验是否产生第二套真相？ | §14 保持唯一判定正文；其他文档只引用。门禁限定 §14.1/§14.2/§14.3，负向测试保留历史关键词但删除正文 | 可以检测正文缺条款；合成反例仅校验契约，不自动评价真实孩子 |

实施前方案自审结论：通过，无未解决的方案阻断项。接下来才修改规范正文和脚本，再记录实际测试结果。
本轮可通过撤回自身文档/门禁差异回滚，不动既有改动或业务数据。独立复评状态：PENDING。

### 16.3 实施后自审与开发自测

在 §16.2 记录完成后，先增加校验，再修改 §14 正文；未将实施后检查冒充实施前自审。
修改范围为本 Gate、理论 §7.4、PRD §14.3、系统设计 §13.2、实施计划 T9 和 `scripts/check-family-docs.js`。
只有 Gate 定义判断条件，其他四份文档引用该规则；未修改 API、媒体恢复或估时归属契约。

- 实施后自审消除一处歧义：PARTIAL 表行不再通过“未满足全部 PASS”递归引用 PASS；先按明确的
  FAIL/负向或未知 PARTIAL 条件判定，再核对 PASS 的全部前提，最后才使用 PARTIAL 兜底。
- 9 个合成案例（007..015）逐项推演结论一致：5 个 PARTIAL、2 个 PASS、2 个 FAIL；
  既覆盖主动性改善但学习下降、不可比/缺证据，也覆盖持续不可用和下降解决后的再判定。
- 红→绿：先运行新增校验，原正文因缺少 15 项判定/证据条款和 9 个合成案例返回退出码 1；
  修订正文后 `npm run docs:family:check` 返回 0，原 16 个自主学习契约探针保留，新增 24 个 value-gate text probes。
- 完整 validate 内存负向验证 26/26 被拒绝：15 个正文条款分别移除但保留历史文字；9 个反例结论改错；
  删除整个现行规范仅保留历史副本；重复反例编号。原文验证通过，全程没有写入临时文档或真实数据。
  最后进一步将检查限定在 §14 外层边界内，重新通过门禁及上述整节历史替代/重复编号两项验证。
- `node --check scripts/check-family-docs.js`、`git diff --check` 通过。文字匹配及合成案例校验只防止
  已定义条款/预期结论漂移，不是自然语言完整正确性证明，更不是评估真实孩子的程序或学习效果因果证据。

开发自审未发现本次范围内未处理阻断项；R3-LEARNING 修订完成，独立复评状态：PENDING。
真实基线、四周学习效果/负担观察仍未执行；T1–T9 业务开发、真机测试、运行时恢复和部署均未启动。
没有提交、推送、部署、处理真实数据或回发跨线程消息；由测试/评审线程读取本节后独立复评及验证。

### 16.4 门禁 P2 修复与自审

后续复审发现两项漏检：§14.2 的 FAIL 定义移入历史记录仍通过；删除下降解决后恢复 PASS 的
两次不同日期复核门槛仍通过。问题在文档保护脚本，§14 的判定规则不变；用户已授权修复。

修复只涉及 `scripts/check-family-docs.js` 和本节记录：

- 在 §14.2 内提取 PASS/PARTIAL/FAIL，分别要求恰好一条有效定义；缺失、重复或列结构错误均拒绝。
  FAIL 行必须保留未解决安全暂停、持续身心负担和调整后持续不可用三个分支，历史副本不能替代现行定义。
- 恢复 PASS 的完整门槛限定在 §14.2 正文：调整后至少两次不同日期的可比复核、负向问题已解决且其他
  前提全部满足。历史记录和 §14.3 的例子不能替代这条规范。
- 两个原漏检均固化为每次文档门禁执行的负向用例；同时固化三种判定行移入历史和重复的变体。
  原 24 个价值探针扩展为 35 个（19 项条款、9 个案例结论、7 个结构负向探针）。

红→绿证据：先加入负向用例，旧校验返回退出码 1，明确报告两个原漏检及三个重复判定行漏检；
修复校验后 `npm run docs:family:check` 返回 0。额外完整 validate 的 14/14 内存负向检查均被拒绝，
包括三种定义移入历史/重复、三个 FAIL 条件移除、恢复门槛删除/减为一次/去掉不同日期、FAIL 列畸形、
仅在例子中保留恢复门槛。原文重新校验通过，全程未改写被测文档或使用真实儿童数据。
`node --check scripts/check-family-docs.js`、`git diff --check` 通过。

实施后自审：检查边界确实限定到 §14.2，三个结论不再只取首条而忽略重复；两次不同日期与全部前提
没有被弱化；现有九个合成案例及规范正文未改动，历史 24/26 次验证记录保留。本次范围未发现新增阻断项，
该 P2 已修复并通过开发自测；独立复评状态：PENDING。文档门禁仍不是自然语言语义完整性证明，
更不代表真实家庭效果或因果证据；本轮未提交、推送、部署或启动业务开发。

## 17. T0 最终评审关闭

用户明确确认“复审通过”，授权更新评审记录、关闭本次 P2 和 R3-LEARNING，并在 T0 完成后启动 T1。
本节为当前状态；§13–§16 的 PENDING 是当时执行事实，保留而不追改历史审批。

| 项目 | 当前结论 | 关闭依据 |
| --- | --- | --- |
| R3-LEARNING | CLOSED | 学习效果可比证据成为 PASS 前提，负向/未知证据优先，下降调整/复核及互斥结论已复审通过 |
| R3 门禁 P2 | CLOSED | FAIL 定义与恢复 PASS 复核门槛均受正文保护；两个原漏检、14 个边界变体和撤去保护的反向验证均通过复审 |
| T0 | APPROVED / CLOSED | 契约、评审修订和文档门禁完成，用户已授权进入 T1；不替代业务测试、发布或家庭价值验收 |

T0 门禁以当前再次运行的 `npm run docs:family:check` 和 `git diff --check` 为交接证据。
当前仍未提交/推送，沿用工作区已有变更；不将历史前端基线失败隐藏为通过。

## 18. T1 分阶段实施

T1 已获授权，按现有计划进行，不扩大到 T2–T9。先在 Node 22 重跑既有基线，记录现存失败。
首批实现本地 `GrowthTaskCompletionOperation` 与远程 `MediaReferenceOperation` 的持久化模型、
唯一索引和校验测试；不注册新路由、不创建真实数据库索引、不启用完成作品写入口。
后续批次接入远程终态/租约事务与隐私删除、本地命令占位/恢复/确认竞争及完整拒绝/故障回归。
只有各项验收实际完成才关闭 T1，不以模型测试代替跨服务事务正确性。

风险与回滚：首批尚无业务调用，可撤回本批未启用代码；不得清理既有工作区变更。新协议启用后，
必须保留两端命令、remoteOperationId 映射和删除凭证，按既定前进修复策略执行，不能降级绕过终态。
本轮测试只使用合成数据与临时 MongoDB；部署、真实数据迁移/删除、提交和推送不在授权范围。

### 18.1 首批模型边界与验证

2026-10-22，在 Node v22.23.3 下执行。运行时取自临时 npm 缓存，没有修改项目依赖、lockfile 或系统 Node。

- `GrowthTaskCompletionOperation` 保存完整业务键、必填且不可变的 remoteOperationId、commandHash、
  目标版本、phase/version、固定字段成功投影或最小失败 code/status；业务唯一索引与远程标识唯一索引独立。
- `MediaReferenceOperation` 仅用于 growth_task.completionMediaIds；保存完整远程键、commandHash、
  referenceSetHash、非空唯一引用集合、state/version、租约和终态日期/失败码。ABSENT 不入库，两端均无 TTL。
- 身份字段使用 Mongoose immutable，普通 ORM 更新剥离这些修改；测试直接核对重新读取的身份和引用未变，
  不误认为所有 ORM 更新都会抛错。索引冲突通过临时 MongoDB 实际写入验证，不只检查 schema 声明。
- schema 的跨字段校验面向文档 validate/save；不是数据库级状态转换约束。下一批服务必须在同一事务中
  CAS phase/state/version，计算/校验摘要、固定已发布投影并保护终态；不能依赖 update validators 替代事务。
- 新模型目前仅被测试引用，旧 MediaReference 字段白名单、完成路由、媒体客户端和隐私删除逻辑未改变。
  因此尚未实现恢复、租约过期终止、运行时投影不可变、任务锁、确认竞争或媒体隐私删除协议。

修改前基线：

- `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-baseline-backend.json`：退出码 0，81 套件、896 测试通过。
- `npm run test:ci --prefix frontend/web -- --runInBand --json --outputFile=/tmp/lms-t1-baseline-frontend.json`：
  退出码 1，27 套件通过/2 失败、181 测试通过/2 失败。失败为 ChildTodayTasks 的旧 `mistakes` 文案断言，
  以及 Task9ReportsRemindersRewards 的“今天还有 1 个任务”多节点匹配；该测试后续还保留旧来源文案断言。
  本批未改前端，也未跳过、放宽这些测试；它们必须在前端相关交付前处理，不能将整体基线标成全绿。

首批红→绿：先加入两个模型测试，因两个模块不存在返回退出码 1；实现后发现引用对象被自动转数组，
沿用现有模型的显式数组 setter 拒绝；同时纠正 immutable 测试对 ORM 抛错的假设，改为核对实际数据库结果。
聚焦测试退出码 0，2 套件、73 测试通过，包含 0/1/10 张快照边界、重复/11 张/标量拒绝、同 UUID 不同 actor、
业务键重复、远程标识冲突、读回身份及成功投影顺序、失败与终态数据形状。测试使用独立临时 MongoDB，
没有验证跨服务事务或请求级恢复，不作为 T1 完整门禁通过的证据。

首轮修改后全量回归返回退出码 1：81 套件通过/2 套件失败，969 个断言通过；两个套件为
familyMediaPrivacy 和 childMediaReferences，报 `spawn .../node ENOENT`，不是断言失败。
排查确认执行器在回归期间再次通过同一个 npm exec 缓存运行文档门禁，npm 的 reify 日志记录了
移走并重新安装 Node 的过程（00:10:48 UTC），临时可执行文件的 mtime 也变为 00:10:51 UTC。
处理方式是停止重装缓存，把已安装 Node 22 的 bin 固定到 PATH 后执行原回归命令；不改测试或业务代码，
不跳过失败套件。此首轮失败证据保留，不以断言数通过冒充整套回归通过。

固定运行时后的完整验证：

- 将已安装 Node v22.23.3 的 bin 固定到 PATH，执行
  `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-models-backend-fixed-runtime.json`：
  退出码 0，83/83 套件、969/969 测试通过。比对前后 JSON 中套件路径和用例全名，原有 896 个测试无缺失，
  新增恰好 73 个；前次环境异常涉及的两个套件均正常通过。
- 固定 Node 22 直接执行 `node scripts/check-family-docs.js`：退出码 0，23 份基线文档、4 份自主学习文档、
  16 个契约探针、35 个价值门禁探针、8 份 AI 文档、22 项 AI 契约、388 个 fixtures、38 项既有需求通过。
- 两个模型、两个测试、resource 家庭 Jest 配置和文档门禁脚本的 `node --check` 通过；`git diff --check` 通过。

首批自审结论：本批未启用的模型/索引定义及测试范围内未发现遗留阻断项；现有家庭回归未新增失败，
未减少原有测试。没有改写历史审批/失败事实，没有向外暴露新路由或改变旧媒体协议。
本批完成不等于 T1 完成：上述事务、摘要校验、终态不可逆、租约到期、隐私删除、响应重放不可变和
审核竞争仍须按原 T1 清单逐项实现验证；T1 继续 IN_PROGRESS，SL-01 继续 PLANNED。
下一批从 resource 的事务化 operation 协议及终态/租约测试开始，再接隐私删除和 homework 编排。

### 18.2 第二批：远程事务协议服务

用户已授权继续 resource-service 的事务化 operation 协议、终态竞争及租约过期处理。本节接续 §18.1，
不改写首批当时未实现的事实。范围限于服务层与旧协议隔离；生产注册、公共 client、隐私删除联动和
homework 编排仍待后续批次，T1 保持 IN_PROGRESS。

实现：

- 新增 `services/mediaReferenceOperationService.js`，复用现有 transactionRunner，要求真实活动事务；
  prepare/commit/abort 将 operation 的 state/version CAS 与整组引用修改放在同一事务。
  Mongo 写冲突交给 withTransaction 重试，首插唯一竞争在有界的新事务中重读；重试重新采样时间。
- 完整 scope、UUID、64 位摘要、引用数量/字段/唯一性严格校验；按规范排序的引用集合计算并保存
  referenceSetHash，同键不同 commandHash 或集合拒绝且不修改记录。operation 与 references 两种 status
  使用只读事务快照，返回实际绑定代次，不返回资产内容、路径、URL。
- ABSENT abort 持久化 ABORTED；prepare 媒体业务拒绝也先提交 ABORTED，保留首次失败码。
  PREPARED 的 commit/abort 竞争同一行；终态重放不重绑、不续租、不反转、不删除 ledger。
- prepare/commit/abort 都处理 now >= leaseExpiresAt，原子释放完整 prepared 集合；status 只报告过期。
  commit 资产写屏障后再次检查截止点，防止等待写锁跨过租期。写屏障递增资产已有 __v，不新增常驻服务。
- 引用模型允许 completionMediaIds，但旧 prepare/commit/unbind 明确拒绝该字段，旧过期删除和单媒体释放
  helper 排除该字段，防止绕过新 ledger。未改变旧字段的绑定协议。

自审中的红→绿：

1. 新测试先因服务模块不存在失败。实现后，释放引用遇到旧模型跨字段校验器依赖文档 this 的问题；
   修复为先校验完整目标文档，再按完整 scope/原状态/旧代次 CAS 更新，所有写入仍在同一事务。
2. 增加“旧单媒体释放不能拆组”“等待资产写屏障跨过截止点”“同 operation 额外引用”三个负向用例，
   三项均先实际失败，再分别补齐 helper 隔离、二次采样和整组完整性检查；修复后通过。
3. 验证已提交后重放/abort 不反转，已释放后迟到重放不复活，过期不依赖 worker，旧终态与新代次互不覆盖。
   补测 familyId/childId/resourceId 隔离与 UUID/媒体 ID 大小写、输入顺序规范化。

启用边界与回滚：当前新服务仅被测试直接加载，server、内部路由和 Gateway 均未注册新入口。
既有 `mediaService.deleteMedia` 的单媒体释放和媒体物理清理尚未按新协议改造，不能用于新协议上线；
下一批必须先完成隐私删除整组终止、COMMITTED 精确凭证与 tombstone 保留，再接内部服务凭据和公共 client。
本批可撤回未启用服务及配套模型白名单/旧协议保护差异；不能通过删 ledger 或降级恢复已经启用的新协议数据。
本次只使用临时副本集及合成媒体，不部署、不迁移真实数据、不提交或推送。

验证记录（Node v22.23.3 固定 PATH，未重装运行时）：

- 初始 50 个服务测试修复文档校验上下文后通过；自审增加 4 个边界用例，其中 3 个先失败，修复后
  54/54 通过；再增加 3 个 scope 隔离及 1 个规范化用例，合计 58 个纳入家庭回归入口。
- 首轮 `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-operation-backend.json`：
  退出码 1，83/84 套件、1026/1027 测试通过；本批 58 个测试全部通过。
  既有 growthTaskMediaReferences 的 `complete returns pending without lifecycle mutation when media recovery cannot converge`
  出现 `socket hang up`，栈位于 Node HTTP client，未修改该测试及 homework 路由。
- 核对该用例直接注入 mock attachmentMediaService，不调用本批 resource operation 服务；保持代码和测试不变，
  独立重跑整个 growthTaskMediaReferences 套件，退出码 0，15/15 测试通过。单次未复现不能证明稳定性问题已修复，
  尚未确定该 socket 异常根因，保留为既有路径验证风险，不删除首次失败记录、不加自动重试或跳过用例。
- 保持上述 58 用例版本不变，完整复跑输出 `/tmp/lms-t1-operation-backend-recheck.json`：退出码 0，
  84/84 套件、1027/1027 测试通过。此结果不代替 socket 异常根因分析。
- 继续对照终态表自审，发现 COMMITTED 重放被过度套用当前引用完整性要求：后续合法清理或新代次重绑
  会错误拒绝历史成功。新增两个用例均先失败，修复后 60/60 聚焦测试通过。
  当前严格区分 PREPARED 整组不变量与持久终态：后者返回原终态及真实当前引用，不重绑；同原代次异常
  prepared 等矛盾仍拒绝。API 同步明确，当前 absent/其他绑定不是 PREPUBLISH 发布或清锁凭证，后续
  homework 必须核验原绑定/精确删除凭证。不同代次引用和缺失引用不能被伪装为旧代次 bound。
- 最终代码完整回归：固定 Node 22 后执行
  `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-operation-final.json`，
  退出码 0，84/84 套件、1029/1029 测试通过。与首批 83 套件/969 测试的 JSON 按路径和用例全名比对，
  旧用例无缺失，新增恰好 60 个。先前 socket 异常的套件在独立复跑和两次完整复跑均通过，但未据此宣称根因已修复。
- `node scripts/check-family-docs.js` 通过：保留 16 个自主学习契约探针、35 个价值门禁探针、388 个
  fixtures 及 38 项既有需求检查；相关服务/模型/测试/Jest 配置的 `node --check`、`git diff --check` 通过。

本批开发自审完成：scope/摘要验证先于终态使用；重复请求不续租、迟到命令不复活；事务回滚无半组引用；
PREPARED 原代次完整性与历史终态重放分开处理；旧协议不能从其命令/回收/helper 绕过新协议。
本批未启用服务范围内未发现遗留阻断项。残余项为上面的 socket 稳定性风险及已明确留待下一批的隐私删除、
保留清理、凭据路由和 client 接入，不能把开发自审当作独立评审或发布批准。
第二批服务层实现完成；T1 整体继续 IN_PROGRESS，下一批优先完成隐私删除整组事务和精确删除凭证。

### 18.3 第二批复审 P2：租约时钟重新采样

2026-10-22 复审发现 `T1-P2-LEASE-CLOCK`：prepare/abort 在额外引用查询前采样时间，
查询期间跨过截止点后仍使用旧值，分别遗漏过期终止、保存错误的 MEDIA_OPERATION_ABORTED；
响应也复用旧时钟。该发现补充 §18.2 的开发自审结论，不覆盖或删除当时的记录。
用户已批准修复、固化负向用例、更新记录并自审，未批准接入生产路由。

修复范围：

- prepare/abort 在异步完整性查询后、租约决策前重新采样，now >= leaseExpiresAt 优先过期终止，
  用同一决策时间保存 terminalAt 和整组 releasedAt。保留 commit 资产写屏障后的再次采样。
- 首次 operation 在插入前采样；重复 prepare 不重新创建记录、不续租。所有写命令响应与 status
  在最终引用读取后使用当前时间计算 leaseExpired，不复用终态决策时间。
- 若在未过期决策之后、最终读取期间才到期，PREPARED/leaseExpired=true 如实报告当前状态，
  不伪造 ABORTED/COMMITTED；下一次 commit/abort 重新检查并过期终止，不能凭该投影发布或清锁。
  API §14.2、总体设计及 T1 实施计划已同步。

新增回归用例（真实临时副本集，合成数据，不使用真实家庭数据）：

| 用例 | 故障注入 | 必须断言 |
| --- | --- | --- |
| prepare resamples the lease clock after the integrity query crosses the deadline | 真实 exists 查询完成时，时钟从截止前 1ms 推进到截止点 | ABORTED/EXPIRED、version=1、terminalAt、全部引用 released/时间/原代次一致；三种历史重放不改 ledger 或引用 |
| abort resamples the lease clock after the integrity query crosses the deadline | 同上，执行 abort | 保存 EXPIRED 而不是 ABORTED 失败码，整组释放，重放失败码与终态不可变 |
| prepare calculates leaseExpired using the clock after its final reference read | 决策未过期，最终真实引用读取后到期 | 响应 leaseExpired=true、原租期与数据不变、与 status 一致；后续 commit 原子过期终止 |

红绿证据：固定 Node v22.23.3，执行 resource-family 配置下的 mediaReferenceOperationService.test.js，
`--runInBand --silent --json --outputFile=...`。未改实现时输出 `/tmp/lms-t1-p2-clock-red.json`，
退出码 1，60 passed/3 failed；三个新增断言分别捕获 PREPARED/false、错误失败码、旧响应时钟。
修复后相同聚焦命令输出 `/tmp/lms-t1-p2-clock-green.json`，退出码 0，63/63 通过。
测试只在真实查询返回后推进注入时钟，不替换数据库结果，不靠真实等待或自动重跑掩盖失败。

生产隔离复核：以真实 createProductionApp、合成凭据和禁止 startSession 的 connection 执行 HTTP 探针，
旧 prepare/commit/unbind 对 completionMediaIds 返回 400 VALIDATION_ERROR，abort/status 返回 404，
无内部凭据的 prepare 返回 401；startSession 调用为 0，新 operation 服务/模型均未加载。
Gateway familyTask6Routes.test.js 3/3 通过。本次未修改 server、内部路由、Gateway 或公共 client。

自审：状态/version CAS、整组事务及资产写屏障未改；摘要/完整 scope 验证仍先于状态使用；
新用例覆盖持久化终态、释放整组与迟到重放，而不只验证 HTTP/返回值。未发现本次范围内新问题。

最终验证（固定 Node v22.23.3 PATH）：

- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-p2-clock-family.json`：
  退出码 0，84/84 套件、1032/1032 测试通过，无失败或跳过；日志 `/tmp/lms-t1-p2-clock-family.log`。
  与 §18.2 的 `/tmp/lms-t1-operation-final.json` 按路径/用例全名比对，原 1029 个用例无缺失，新增恰好上述 3 个。
- Gateway 聚焦命令：`node node_modules/jest/bin/jest.js --config=backend/gateway/jest.config.js
  --runInBand --runTestsByPath backend/gateway/__tests__/familyTask6Routes.test.js --silent`，退出码 0，3/3 通过。
- 服务与测试的 `node --check`、`node scripts/check-family-docs.js`、`git diff --check` 通过。
  文档门禁仍包含 16 个自主学习契约探针、35 个价值门禁探针、388 个 fixtures 和 38 项既有需求。
- 本轮未复现 §18.2 的 socket hang up，未修改该路径或增加重跑/跳过；根因未确定的既有风险仍保留，
  不能将一次完整通过解释为稳定性问题已解决。未执行前端、legacy 或部署验收，不将其标为本轮通过。

评审问题 `T1-P2-LEASE-CLOCK` 状态：CLOSED（2026-10-22 复审通过，用户明确批准关闭）。
独立复审重新执行家庭回归：84/84 套件、1032/1032 测试，无失败或跳过，证据
`/tmp/lms-t1-p2-rereview-family.json`；Gateway 3/3、文档门禁及真实生产 app 隔离探针通过。
两个跨截止点负向用例及独立响应时钟用例有效，未发现本次修订引入新问题。关闭仅针对该 P2，不代表 T1 发布批准。
隐私删除/精确凭证/保留清理仍未完成，新协议继续未启用，T1 保持 IN_PROGRESS。
本批无部署、迁移、提交或推送；回滚只撤回本次时钟修复及配套测试/文档，不删除任何 operation ledger。

### 18.4 第三批：完成媒体隐私删除与保留清理

用户授权实施，资源服务本批实现及自审完成；T1 整体 IN_PROGRESS，生产路由、公共 client、homework 编排仍不接入。
范围：资源服务独立删除事务、最小 tombstone/精确释放凭证、持久删除日志、30 天受控清理及测试。
实现约束：复用 operation 的整组校验与 CAS；删除和 prepare/commit 对同一资产实际写入，
不跨服务写教学记录；重复请求保留首次 actor/时间。日志失败不得报告删除成功，物理清理不得删除凭证。
本批只在临时副本集、临时文件目录验证，不迁移真实数据。未启用代码可撤回；存在删除事实后必须
保留凭证与日志并前进修复，不能回滚为可读。部署前的日志介质/备份完整性与隔离恢复演练仍须另行验收。

实现记录：

- MediaDeletionTombstone 保存唯一 mediaId 的首次 scope/actor/role/deletedAt/user_requested；
  MediaDeletionReceipt 保存完整 scope/资源/字段/绑定代次/releasedAt 的唯一释放凭证。
  严格 schema 拒绝正文/文件名/路径，首次字段 immutable，无 TTL；均在删除事务内写入。
- completionMediaPrivacyService 每次（含清理后的重试）查询当前用户、Family 成员及 childIds；
  孩子还核对当前 familyId/tokenVersion。资产实际写入与 prepare/commit 的 __v 屏障竞争。
  复用 operation 的完整组校验与状态/version CAS：PREPARED 整组 ABORTED，未过期为 RESOURCE_NOT_FOUND，
  已过期为 MEDIA_OPERATION_EXPIRED；COMMITTED 保留终态/terminalAt，仅竞争版本并释放目标媒体精确 bound。
  多任务引用逐一处理，任一异常 scope/字段/不完整组导致全部事务回滚，不写教学状态/版本/星星。
- operation/status 的引用投影新增 privacyDeletion（无凭证为 null）；从持久 receipt 加匹配 tombstone 生成，
  operation 模式要求原绑定代次，references 模式报告当前精确凭证。普通 released/absent 不产生凭证，
  清理资产/引用后仍可恢复原 COMMITTED 的精确删除证明；客户端提供凭证字段被拒绝。
- mediaDeletionJournal 在数据库事务提交后、成功返回前确认最小日志的文件/目录/父目录持久性。
  丢响应或日志失败返回 pending；重试从原证据重新确认日志，不重写首次 actor/时间或重置保留期。
  root 必须显式指定绝对路径且父目录已存在，日志是受保护的独立介质接口，不默认使用应用工作目录。
- completionMediaCleanupService 检查 deletedAt 和最后引用/凭证 releasedAt 都满 30 天、无活跃引用，
  先确认日志，再在事务外移除正文，最后重查并事务删除资产/released 引用；不删除 tombstone/receipt/operation。
  移除正文失败可重试；正文已移除但数据库失败仍保留禁读元数据，重试允许正文已不存在。
- 新删除事务同时写 privacyDeletionRecorded=true；旧清理的候选与删除条件均排除此标记，
  无标记的历史 task_completion 删除继续走旧清理。标记不代替授权或精确凭证，不接受公开传入。

测试与红绿过程：

1. 新 completionMediaPrivacy.test.js 初始因缺少 MediaDeletionTombstone 模块失败，随后实现模型与服务。
   首轮新隐私测试 20/20、原 operation 测试 63/63 通过，输出 `/tmp/lms-t1-privacy-first.json`。
2. 增加旧签名禁读、日志故障、物理删除后数据库失败、并发双 actor 删除、模型唯一/不可变/无 TTL、
   凭证伪造/孤儿凭证等检查，27/27 通过，输出 `/tmp/lms-t1-privacy-expanded.json`。
3. 自审补父目录 fsync 故障注入，先因错误返回成功而失败；补齐父目录同步后 28/28 通过，
   输出 `/tmp/lms-t1-privacy-journal-green.json`。不是以仅创建文件代替持久确认。
4. 自审发现初版按 purpose 全部排除旧清理会改变历史行为，新增兼容测试先失败（期望 cleaned=1，实际 0），
   收窄为新事务标记分流后通过。新隐私 29/29、旧清理 3/3，通过结果 `/tmp/lms-t1-privacy-cleanup-green.json`。
   旧 operation 的 ABSENT 引用断言仅增加正式可空 privacyDeletion 字段，未删除或弱化原语义断言。

最终验证（固定 Node v22.23.3 PATH）：

- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-privacy-family.json`：退出码 0，
  85/85 套件、1061/1061 测试通过，无失败/跳过；日志 `/tmp/lms-t1-privacy-family.log`。
  与 P2 独立复审 JSON 按路径和用例全名比对，原 1032 用例均保留，新增恰好 29 个。
- Gateway familyTask6Routes.test.js 3/3 通过。真实 createProductionApp 探针：旧 prepare/commit/unbind
  拒绝 completionMediaIds（400），abort/status 404，无凭据 401；事务启动为 0，新增 operation、
  删除/清理/日志服务及两个删除凭证模型均未加载。server、路由、Gateway、旧 mediaService 和公共 client 未改。
- 12 个相关 JS 文件（包含未跟踪新增文件）的 node --check 及逐文件空白检查通过；git diff --check 通过。
  node scripts/check-family-docs.js 通过：16 个自主学习契约探针、35 个价值门禁探针、388 fixtures、38 项既有需求。
- 全部数据与正文均为临时副本集及临时文件中的合成样本；未部署、未迁移真实数据、未提交或推送。

自审结论：本批服务层范围内未发现剩余阻断项。一次独立只读审查覆盖核心事务、凭证、日志、清理与授权，
未发现可复现的 P1/P2；其结论限于静态检查，后续标记分流由上述红绿与完整回归验证，不冒称独立验收批准。
P2 租约用例、终态竞争、回滚和历史重放继续通过。此前 socket hang up 根因风险仍保留，不因本次通过关闭。

下一批边界：生产依赖注入/内部凭据路由/公共 client、homework 恢复、HTTP/前端删除与冻结场景、
受保护日志介质配置和备份完整性/T8 隔离恢复演练尚待实施验收。不得把服务层测试当作真实备份恢复证据，
不得启用生产路由或宣称 SL-01/T1 已完成。本批完成后继续保持新协议未启用。

第三批复审结论（2026-10-22）：CLOSED。用户已批准独立复审结果并授权关闭本批评审。
复审重新执行家庭回归，85/85 套件、1061/1061 用例通过，无失败/跳过，退出码 0；
证据 `/tmp/lms-privacy-rereview-family.json`。与第三批自审相比无用例移除；与 P2 基线相比新增 29 个。
另有 Gateway 3/3、文档门禁、12 个 JS 文件语法/空白与 git diff --check 通过。
临时副本集额外探针验证 COMMITTED 删除事务回滚、同组不同媒体并发删除、租约截止点删除、
物理缺失标记的历史数据清理、并发清理，均通过；这些探针不是已入库的新增测试。
真实生产 app 探针仍为旧写接口 400、新 abort/status 404、无凭据 401、事务启动 0、新模块未加载。
本批服务层无待修订发现；真实介质/恢复演练和既有 socket hang up 根因风险仍保留，T1 仍 IN_PROGRESS。

### 18.5 第四批：隔离的公共 completion client

范围裁定：先交付新协议公共 client 的 prepare/commit/abort、status(operation/references) 适配与
严格响应校验；不改旧 client 行为，不实例化到生产依赖，不注册路由，不调用真实服务。
客户端显式接收已持久化 remoteOperationId，转换为内部 HTTP operationId；不生成、不回退公开 UUID。
本批不证明映射已持久化，持久化来源由后续 homework 占位事务负责。
未知传输结果、裸 4xx/5xx、畸形/错配响应均保留 pending；只有经验证的 200 ABORTED 是终态证据，
但何时允许本地失败清锁仍由后续编排阶段规则决定，client 不操作本地任务或数据库。
风险控制：所有参数先校验，完整引用集及远程摘要/代次逐项核验，不输出远端错误正文或 Axios 凭据。
回滚：本批没有业务调用或数据写入，撤回新增工厂、导出和配套测试即可；不回滚此前删除事实或凭证。
第四批交付时待办：精确代次 unbind 适配（现见 §18.6）、生产内部路由/依赖注入、homework 恢复与端到端验收。
实施状态：CLOSED，用户已批准本批复审及稀疏数组修复；复审证据见本节末。T1 整体 IN_PROGRESS，路由接入单独确认。

实现与验证记录（固定 Node v22.23.3）：

- 新 completionMediaReferenceClient 独立工厂经旧入口按需导出；只有显式构造新 client 才加载该模块。
  旧 client 的 prepare/commit/unbind 行为未改。当前业务代码没有构造新工厂。
- 严格请求白名单、1..10 非重复引用、远程映射和摘要；响应校验完整集合及逐项身份、终态/租约形状、
  精确 privacyDeletion，保留历史终态下的当前其他代次/absent。commit/abort 不接受 PREPARED。
- 未知结果不自动重试、不跟随 HTTP 重定向；错误一律脱敏，不将裸错误码当作终态。
  真实本地 HTTP 307 探针证实不会请求重定向目标，避免内部凭据随重定向转发。
- 首轮 74 个 client 测试因缺少工厂失败，`/tmp/lms-t1-client-red.log`；实现后新旧 client 98/98 通过。
  自审增加终态动作约束、规范绑定 UUID 与禁跟随重定向，7 个负向/请求配置断言先失败，
  `/tmp/lms-t1-client-hardening-red.log`；修正后通过，未弱化断言。
- 独立评审前 client 单元 97/97，旧 client 24/24，合计 121/121；
  `/tmp/lms-t1-client-unit-final.json`。涵盖映射缺失/公开 UUID 注入、摘要/集合错配、错误凭证、
  不完整租约/终态、裸 4xx/5xx、传输失败、历史代次及输入规范化。
- 真实临时 MongoDB 副本集契约测试 7/7，`/tmp/lms-t1-client-contract.json`：真实 provider 的
  ABSENT/PREPARED/COMMITTED/ABORTED、丢提交响应恢复、摘要冲突、租约、删除凭证和物理清理、
  历史命令的另一绑定代次；adapter 只替换传输，服务及事务真实执行，不冒称新 HTTP handler 已存在。
- 生产隔离检查已入库 completionProtocolIsolation.test.js，7/7：真实 createProductionApp 的旧
  prepare/commit/unbind 对新字段 400、abort/status 404、无凭据 401，数据库事务未启动；
  生产组合及旧 client 不加载新协议/隐私删除/清理/client 模块。
- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-client-family.json`：
  退出码 0，88/88 套件、1172/1172 用例通过，无失败/跳过；日志 `/tmp/lms-t1-client-family.log`。
  按路径及用例全名与 `/tmp/lms-privacy-rereview-family.json` 对比，原 1061 用例均保留，新增 111 个。
- 6 个本批 JS 文件（含未跟踪文件）语法/空白检查通过，git diff --check 通过。
  文档门禁通过：23 基线文档、4 自主学习文档、16 契约探针、35 价值探针、388 fixtures、38 项既有需求。

自审结论：本批传输与校验边界无剩余阻断项；未改变生产路由或旧 client 行为。协议校验通过仅证明
远程响应可解释，不替代 homework 本地 owner/阶段 CAS、持久化映射和逐项发布资格检查。
本批未迁移/修改真实数据，未提交、推送或部署。此前 socket hang up 根因风险仍保留。
生产内部路由与依赖注入、精确代次 unbind、homework 编排及真实备份恢复继续待办，生产接入另行确认。

独立检查与修正：只读 reviewer 在本批范围内未发现 P0-P2，报告一个 P3 稀疏数组边界：
Array.map 跳过空槽，使稀疏请求进入 transport，且自定义 adapter 的稀疏响应可绕过逐项校验。
普通 HTTP JSON 不直接产生稀疏响应，但进程内入参仍可能出现。按本批“完整引用集合必须校验”的
明确交付约束，本轮将其作为必须修正的契约缺口处理，不延期，不扩展到其他协议。
新增两个负向用例，先观察本地错误码不符及畸形响应被接受，`/tmp/lms-t1-client-sparse-red.log`。
改为逐槽 Array.from 校验，并在响应返回前检查剩余请求集合为空；新 client 99/99、旧 client 24/24
通过，`/tmp/lms-t1-client-sparse-green.json`。reviewer 只运行纯内存 client 测试（96 通过、1 跳过），
服务契约/路由/真实重定向由主线程全量回归验证；不冒称 reviewer 已复审修复后的版本。

修正后最终门禁：

- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-client-family-final.json`：
  退出码 0，88/88 套件、1174/1174 用例通过，无失败/跳过；日志 `/tmp/lms-t1-client-family-final.log`。
  对比第三批复审，原 1061 个用例无移除，本批新增 113 个（client 99、真实服务契约 7、生产隔离 7）。
- 修正后 6 个 JS 文件语法/空白、git diff --check、文档门禁重新通过。
- 最终自审未发现剩余阻断项；稀疏数组问题已修复并固化测试，本批仍等待用户复审，不提前记录用户批准。
  未接入任何生产路由或业务调用、未提交/推送/部署；T1 整体继续 IN_PROGRESS。

第四批复审结论（2026-10-22）：CLOSED。用户已批准复审，公共 completion client 与 P3 稀疏数组问题关闭。
复审证据 `/tmp/lms-t1-client-rereview-family.json`：88/88 套件、1174/1174 用例通过，退出码 0，
无失败/跳过，与修正后基线相比无用例移除；另有新旧 client 123/123、文档门禁及生产隔离验证通过。
此关闭仅覆盖第四批，不代表 T1 或生产接入获准；既有 socket hang up 根因风险仍保留。

### 18.6 第五批：精确绑定代次 unbind 与 client

范围：独立 operation service 与 completion client 增加 unbind，不修改生产路由、旧 client 或业务注入。
当前 remoteOperationId 映射为解绑审计 operationId，各项 bindingOperationId 必须来自旧绑定；
不传 commandHash、不创建当前 resource operation，支持纯移除及跨旧代次的完整移除集合。
同代次 bound 通过旧 COMMITTED operation 版本 CAS 和引用 CAS 整批事务释放；同代次 released 不改首次审计，
absent 如实返回。其他代次或 prepared（含已过期）整批拒绝，unbind 不是 abort。
响应 operation=null，只接受 released/absent；删除凭证按各项旧代次匹配，普通释放不生成隐私删除事实。
风险与回滚：防止迟到解绑伤及新绑定；使用合成数据副本集覆盖竞争、回滚及重试，不访问真实数据。
无 schema 迁移或生产调用，撤回新增方法及测试即可回滚；不得删除原 operation/删除凭证。
实施状态：CLOSED，用户已批准第五批复审；T1 整体 IN_PROGRESS，未批准生产接入。

实现与验收追踪：

| 边界 | 固化测试与预期 |
| --- | --- |
| 当前 R_B / 旧绑定 R_A | client 只映射持久化 remoteOperationId；移除项旧代次独立；不接受 commandHash/公开 UUID 兜底 |
| 终态与整批事务 | 1/10 引用、跨旧 operation、bound/released/absent 混合集合；旧终态/摘要/terminalAt 不变，每个实际写入的旧 operation 只增加一次版本 |
| 失败/重试 | 第二行写失败整批回滚；引用 CAS 丢失回滚后重试；operation CAS 重试耗尽保持 pending；丢响应重放保留首次审计 |
| 租约/代次 | prepared 即使过期也拒绝部分解绑；新代次 prepared/bound/released 均阻断旧解绑；历史 prepare/commit/abort 不重新绑定 |
| 隐私/保留 | 删除先于解绑、解绑先于删除及并发；清理后 absent 凭证仍匹配旧绑定，错误旧代次不复用其他凭证，普通释放不伪造删除凭证 |
| client 集合与错误 | 稀疏/重复/缺项/额外项、错误字段/代次/凭证、不合法终态、裸错误均拒绝；多个旧代次逐项匹配 |
| 家庭边界与隔离 | familyId/childId/resourceId 变化不能释放原引用；生产 app 使用合法新 unbind 请求体仍拒绝，不启动事务或加载新模块 |

测试先行证据：`/tmp/lms-t1-unbind-service-red.log` 的 23 个新服务测试、
`/tmp/lms-t1-unbind-client-red.log` 的 24 个新 client 测试均因缺少 unbind 方法失败。
初次实现后服务负向测试出现 6 个断言失败，原因是测试误用 status 而非项目 AppError.statusCode；
修正测试属性，保留 400 和 VALIDATION_ERROR 双重断言，未改变生产错误类型或放松拒绝条件。
随后补充 CAS 重试、provider 稀疏数组和双引用响应负向用例，并扩展真实 provider/client 契约。
生产隔离测试改用合法的新 unbind 请求体（含 bindingOperationId、不含 commandHash），
避免仅因畸形请求而得到 400 的假隔离证据。

自审与独立检查：本批范围内未发现剩余可复现的阻断项。独立 reviewer 对事务/代次/凭证、client
完整集合及生产依赖作只读审查，并实际执行新 unbind client 29/29 单测，退出码 0，无 actionable findings。
其事务与生产入口结论来自静态审查，没有重跑副本集或 HTTP；运行证据由主线程记录，不冒称独立验收批准。
边界仍在：absent 是当前事务快照结果，不能替代后续 homework owner/阶段锁；本批不修改本地任务状态，
不证明跨服务发布已完成，也不提供生产接入授权。既有 socket hang up 根因风险仍保留。

最终验证（固定 Node v22.23.3 PATH）：

- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-unbind-family.json`：
  退出码 0，89/89 套件、1239/1239 用例通过，无失败/跳过，167.743 秒；日志 `/tmp/lms-t1-unbind-family.log`。
  与第四批复审按路径/用例全名及重复计数比对，原 1174 个全部保留，新增 65 个：
  operation service 29（其中 provider 稀疏入参 4）、unbind client 29、真实 provider/client 契约 7。
- 生产隔离使用合法新 unbind 请求体后单独重跑：7/7 通过、退出码 0，
  `/tmp/lms-t1-unbind-isolation.json`；prepare/commit/unbind 400、abort/status 404、无凭据 401，
  事务启动为 0、新协议模块未加载。server、生产路由、Gateway 和旧 client 实现本批均未修改。
- 6 个相关 JS 文件（包括未跟踪文件）语法与逐文件空白检查、git diff --check 通过。
  文档门禁通过：23 基线文档、4 自主学习文档、16 契约探针、35 价值探针、388 fixtures、38 项既有需求。
- 所有数据库写入、正文删除与日志使用临时副本集/临时目录中的合成数据；未部署、迁移真实数据、提交或推送。

下一批仍为 homework 本地占位/owner CAS、持久化远程映射与恢复编排及其测试；路由/依赖注入需单独确认。
本批服务契约 adapter 不等于真实内部 HTTP 已实现，不提前勾选 T1 端到端或备份恢复验收。

第五批复审关闭（2026-10-22）：用户批准精确代次 unbind/client 复审。复审重新运行 89/89 套件、
1239/1239 用例，退出码 0，无失败/跳过，无用例新增或移除；证据 `/tmp/lms-t1-unbind-rereview-family.json`。
四个临时副本集探针另验证跨旧 operation 回滚、凭证缺 tombstone 回滚、已释放重放和全 absent 纯移除，均通过。
生产隔离 7/7、文档门禁、6 个 JS 语法/空白及 git diff --check 通过；没有待修订发现。

### 18.7 第六批：隔离的 homework 完成本地事务与恢复

范围：新增本地完成服务、媒体恢复编排、GrowthTask 加法兼容隐藏状态及测试；不注册路由、worker 或生产依赖。
复用现有家庭授权读取和事务 helper；跨服务只调用 completion client，不跨库读写资源引用。
首次占位同事务保存完整 owner、规范 hash、不可变 remoteOperationId 和最小 pending patch；
先确认不确定标记 CAS，再调用远端。PREPUBLISH、PUBLISHED_CLEANUP 的本地变化均按 owner/阶段/版本 CAS。
错误或未知结果保留意图，只有确定远程 ABORTED 才清失败锁；发布后只清理旧绑定，不再 abort 或重复发布。
风险/保护：覆盖越权、并发、新旧执行器、丢响应/数据库结果未知、隐私删除证据及历史终态重放。
回滚：未启用生产写入，无真实数据迁移；撤回新增服务与字段定义即可，不删除既有任务或 operation。
裁定：本批提供未注入生产的本地编排；旧完成/确认/编辑等 HTTP 写入口的统一锁接入属于后续生产接入批次，
不得把本批通过解释为这些旧入口已经遵守新锁，也不得在旧入口运行时启用新服务写真实数据。
裁定：完成字段缺失仍按旧版本 0 读取，不给历史任务批量写默认值；恢复元数据单独隐藏于 completionPending，
不复用材料引用的 mediaRemoteOutcomeUncertain。清单仅增加兼容定义与完成版本检查，不实现清单编辑端点。
实施状态：CLOSED，用户已批准本批复审及三项 P2 关闭；T1 整体仍 IN_PROGRESS，未批准生产接入。

实现/验收对应：

| 边界 | 本批固化场景 |
| --- | --- |
| 首次占位与映射 | owner/ledger 同事务；写入失败整组回滚；不同 actor 同 UUID 不共用远程标识；唯一碰撞仅回滚后重分配 |
| 本地 CAS | 同版本两个命令竞争、同命令并发、不重复发布；迟到执行器不能清除新 owner；清单/状态/owner/hash 变化阻断 |
| 结果未知 | claim/mark/publish/finalize/fail 本地提交后丢确认；prepare/commit 远端提交后丢响应；重启后仅读原映射恢复 |
| 远程收敛 | PREPARED 继续 commit；过期先 abort；ABSENT 对账后迟到 commit 胜出按 COMMITTED 发布；裸 4xx 保持 pending |
| 发布与清理 | 0/1/10 图片、纯重排、保留旧代次、纯移除不发空命令；解绑失败保留新证据和 owner；重试只清理，不再发布 |
| 隐私凭证 | COMMITTED 后精确隐私删除凭证允许发布；保留清理后 absent 凭证仍可恢复；普通 released 不足以发布 |
| 授权与重放 | 每次本地推进实时授权；撤销成员、其他孩子、过期孩子 token 拒绝；终态重放不取当前任务重建，不重复远端副作用 |
| 输入与响应 | 本地白名单/数量/重复/稀疏数组/版本校验先于占位；编排拒绝错标识/摘要/不完整集合/错误代次；业务媒体拒绝公开统一 404 |
| 兼容与隔离 | 旧任务读版本 0 无回填；pending patch 不进稳定投影；生产工厂只注入旧附件服务；旧 GET 不加载新服务、不恢复、不暴露意图 |

测试组织：homework 测试共用生命周期按新 completion 测试文件启用临时单节点副本集，旧套件保留原
MongoMemoryServer；不在单个测试内另外启动数据库。通过真实 provider/client 契约 adapter 测试两侧
事务，不宣称覆盖尚未注册的内部 HTTP。隐私恢复场景使用真实数据库删除凭证与清理状态，日志和文件
存储替身仅隔离外部 I/O；真实日志 fsync/清理失败已由第三批覆盖，实际备份恢复演练仍待发布前验收。

测试先行记录：初次 `/tmp/lms-t1-homework-red.log` 因缺失新服务而套件加载失败，未执行断言，
不计为 36 个负向用例已证伪。实现后的首轮失败来自合成 User 缺少唯一 username/email，以及 deleted
资产缺少 deletedAt；修正夹具，没有放宽业务拒绝或模型验证。随后本地编排 48/48 通过，补上隐私删除
与竞争、媒体编排和生产隔离后，定向 3/3 套件、69/69 用例通过，15.686 秒，退出码 0，
证据 `/tmp/lms-t1-homework-focused.json` 和 `/tmp/lms-t1-homework-focused.log`。

固定实现裁定：完成意图的独立字段为 completionPending.remoteOutcomeUncertain；模板中的旧材料
mediaRemoteOutcomeUncertain 不复用。经过校验的远程媒体业务拒绝统一公开 404 RESOURCE_NOT_FOUND，
租约过期/主动终止保留对应 409；错误响应本身不能清锁。字段与恢复说明同步 API §14、架构 §12.3
及自主学习详细设计 §5.3。生产依赖注入、真实内部 HTTP、旧写入口统一锁、运维告警接入及备份恢复
均非本批验收，不提前关闭 T1 整体门禁。

独立只读审查发现并修正三项 P2（已于本节末复审关闭，以下保留修正过程）：

1. `T1-HW-AUTH-ENUM`：不存在任务 404/越权任务 403 可区分存在性。read/complete/recover 对合法格式
   不存在或不可访问任务统一 403 CHILD_ACCESS_DENIED，保留鉴权先于 schema/终态重放的顺序。
2. `T1-HW-ERROR-CODES`：缺少新增 operation/期望版本、图片超限及非法勾选曾折叠为通用错误。
   按 API 分别恢复 CLIENT_UPGRADE_REQUIRED、MEDIA_ATTACHMENT_LIMIT_EXCEEDED、CHECKLIST_ITEM_INVALID；
   畸形格式、未知字段和 remoteOperationId 注入仍为 VALIDATION_ERROR。
3. `T1-HW-CHECKLIST-CASE`：清单 ID 错误使用媒体 ID 的小写去重，拒绝 A/a 两个合法项。
   清单按原始字符串精确去重，媒体仍按规范小写去重；排序后的勾选集合保持同命令幂等。

先修订原两个错误码断言并新增 14 个回归场景，`/tmp/lms-t1-homework-review-red.json` 实测
16 失败、49 通过，退出码 1，失败均为上述错误差异或合法清单被拒绝；随后修正实现。
reviewer 仅进行静态与进程内轻量验证，未修改文件、未启动数据库，未独立复审修复后的版本。
主线程负责修正后的运行验证，不把这次独立检查描述为用户验收或零发现。

修正后最终验证（Node v22.23.3）：

- 定向三个新套件 83/83 用例通过，退出码 0，13.663 秒；
  `/tmp/lms-t1-homework-review-green.json`、`/tmp/lms-t1-homework-review-green.log`。
- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-homework-family-final.json`：
  退出码 0，92/92 套件、1322/1322 用例通过，无失败/跳过，160.718 秒；
  日志 `/tmp/lms-t1-homework-family-final.log`。按文件路径、用例全名及重复计数与第五批复审比较，
  原 1239 个全部保留，新增 83 个（本地编排 65、媒体编排 16、生产组合隔离 2）。
- 首轮全量家庭回归 `/tmp/lms-t1-homework-family.json` 为 92/92 套件、1308/1308 用例通过，
  164.219 秒；它发生在三项 P2 修正之前，不作为最终通过证据。
- 9 个相关 JS 文件（包含未跟踪文件）语法/逐文件空白、git diff --check、文档门禁均通过。
  文档门禁包含 23 基线文档、4 自主学习文档、16 契约探针、35 价值探针、388 fixtures、38 项既有需求。
- 生产 server/路由/Gateway 未修改，新服务构造器引用只出现在独立模块与测试；完整回归包含两侧
  生产隔离验证。所有事务使用临时副本集合成数据，未接入生产、未迁移真实数据、未提交或推送。

修正后自审：三项 P2 均已有真实先红后绿证据，主线程复核错误优先级、规范化与恢复 hash 的一致性，
未发现本批剩余阻断项；这不代替用户复审批准。旧 socket hang up 根因风险仍保留，不能因本次回归
通过便声称根因消失。下一步先复审本批，生产接入/旧写入口锁改造仍须单独确认。

第六批复审关闭（2026-10-22）：用户明确批准关闭 homework 本地事务与恢复编排，以及
T1-HW-AUTH-ENUM、T1-HW-ERROR-CODES、T1-HW-CHECKLIST-CASE 三项 P2。
复审证据 `/tmp/lms-t1-homework-rereview-family.json`：92/92 套件、1322/1322 用例通过，
退出码 0，无失败/跳过，171.521 秒；与上轮比对无实际用例增删（仅一个夹具日期标签变化）。
另有四个临时副本集探针覆盖 mark/fail/finalize 事务回滚及解绑成功丢响应，均通过。
9 个 JS 语法/空白、文档门禁和 git diff --check 通过；生产路由仍未接入。

### 18.8 第七批：独立版本确认与发星恢复

实施状态：用户复审通过并授权关闭，本批 CLOSED；T1 整体 IN_PROGRESS，未获生产接入授权。
范围为未注入生产的确认服务及其测试，不改旧路由或奖励账本算法。
按计划实现 completed 作品 expectedCompletionVersion CAS、引用/owner 锁、历史无媒体版本 0 初始化，
确认同事务固化首位确认者、时间、反馈及 starAwardState=pending；提交确认后才调用现有发星 client。
发星失败/本地结果未知保持 pending，重试利用现有 task_confirmation 唯一账本键，禁止重复发星。
发星完成后另一个本地事务 CAS pending→awarded，重新校验当前家长授权和作品版本，不覆盖首次确认事实。
裁定：已 confirmed 的同版本重试可由当前仍获授权的共管家长发起；远程 confirmedByParentId 用当前请求者
满足现有 progress 实时授权，GrowthTask 的 confirmedByParentId/confirmedAt/parentFeedback 保留首次确认值。
不同版本重试仍冲突，不以已发星绕过授权/版本检查。确认不创建新的 completion operation 或递增作品版本。
风险与验证：用临时副本集合成数据覆盖完成/确认竞争、旧任务兼容、权限拒绝、发星丢响应、事务回滚/未知结果。
跨服务仅经既有 starAwardClient，测试 adapter 调用真实现有内部发星路由；不跨服务写库或接入新生产路由。
回滚：未启用生产写入，无迁移；撤回本批新增服务/测试即可，保留已存在的任务、命令和账本数据。
旧写入口统一锁、生产依赖注入和发布仍需单独确认，本批通过不代表 T1 整体完成。

实现与测试对应：

| 边界 | 固化用例 |
| --- | --- |
| 所见版本与竞争 | 版本不符拒绝；完成占位先胜则确认 pending/重新读取版本；确认先胜则新完成不能覆盖；双家长并发保留胜出者审计 |
| 作品与 owner | 活动 owner、pending 意图、两类引用 pending 均阻断；真实 bound 媒体确认不重绑、不改证据；旧完成命令仍按原投影重放 |
| 旧数据 | completed/confirmed-pending 无完成媒体且缺版本时初始化为 0；不改 completedAt、不创建新完成命令、不重复发星；非空媒体缺状态拒绝 |
| 发星幂等 | 真实既有 client → progress 内部凭据路由 → Task 5 账本，重复确认和双家长竞争只有一条账本；已 awarded 不再次发星 |
| 故障与恢复 | 确认/award 两阶段事务回滚和提交后丢确认；远程发星已成功但响应丢失/畸形；确认 CAS 丢失不留下部分写入；迟到响应不覆盖变化后的任务状态 |
| 授权与审计 | 孩子/离家家长/不存在任务拒绝；确认前和发星后实时授权；共管家长接续恢复不覆盖原确认审计；返回投影不包含隐藏恢复字段 |
| 生产隔离 | 工厂仍只注入旧附件服务；确认新模块不在生产 require cache；未修改旧路由、server 或 Gateway |

测试先行：`/tmp/lms-t1-confirm-red.log` 运行首个核心用例，确认服务尚未实现时该用例失败，
退出码 1（1 失败、28 因 testNamePattern 未选中）；不是套件加载失败。
实现后 29/29 通过，补充真实媒体、畸形响应、迟到响应和 CAS 回滚后，确认套件 33/33 通过，
加生产隔离共 2/2 套件、35/35 用例通过、退出码 0，9.897 秒；
证据 `/tmp/lms-t1-confirm-focused-final.json`、`/tmp/lms-t1-confirm-focused-final.log`。
以上均为合成数据临时副本集；真实现有路由经 Supertest adapter 验证，不代表新确认 HTTP 已接入。

自审与独立只读审查：未发现本批剩余可复现阻断项。独立 reviewer 核对确认/完成竞争、版本/owner CAS、
历史版本 0、事务外发星、未知结果/回滚、首次审计与实时权限，并执行 18 项纯内存检查，全部通过。
reviewer 未启动 Mongo 或运行仓库测试，纯内存结果不替代本节主线程真实副本集/HTTP 路由验收。
本批不改 starAwardClient、progress 发星路由/账本、旧 homework handler；现有奖励能力仅作依赖复用。
仍保留此前 socket hang up 根因风险；受控部署、实际索引检查、生产统一锁和备份恢复另行验收。

最终门禁（固定 Node v22.23.3）：

- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-confirm-family.json`：退出码 0，
  93/93 套件、1355/1355 用例通过，无失败/跳过，167.499 秒；日志 `/tmp/lms-t1-confirm-family.log`。
  与第六批复审按路径/用例名及重复计数核对，1322 个原用例全部保留，新增确认服务 33 个用例。
  比对仅规范化已知“deleted 媒体拒绝”参数化名称中的夹具日期，不忽略其他名称差异。
- 三个相关 JS 文件（新增服务、新增测试及扩展生产隔离测试）的语法/逐文件空白、git diff --check
  和文档门禁通过；23 基线文档、4 自主学习文档、16 契约探针、35 价值探针、388 fixtures、38 项既有需求。
- 新服务只有测试引用，生产 server/Gateway/路由与既有发星 client、progress 账本实现无修改。
  两侧生产隔离用例均纳入完整家庭回归；无新 worker，无真实数据库或文件删除操作。
- 自审及独立检查未发现待修订项；已同步 API、总体架构、详细设计和实施计划。未提交/推送/部署。

裁定影响：当前授权家长只接续既有发星幂等流程，不获得改写原确认事实的权限；若将来需要改变此
治理规则，需重新评审服务与 progress 的授权契约，不能在旧路由接入时隐式替换 confirmedByParentId。
用户复审关闭记录（2026-10-22）：版本确认、owner CAS、历史版本 0、发星幂等/未知结果恢复、
共管接续与首次确认审计通过。本轮另执行 4 个临时副本集探针通过；未修改生产路由。
首轮全量回归退出码 1：92/93 套件、1354/1355 用例通过，TC-T6-MEDIA-008 预期 403 实得 401。
该媒体套件单独重跑 43/43 通过；第二轮全量退出码 0，93/93 套件、1355/1355 用例通过，175.214 秒。
证据：`/tmp/lms-t1-confirm-rereview-family.log`、`/tmp/lms-t1-confirm-rereview-media.json`、
`/tmp/lms-t1-confirm-rereview-family-2.json`。用例清单按路径/名称/重复计数比对一致，
仅规范化两个已知动态夹具值（删除日期、非法确认字段中的 UUID）。

稳定性问题 STAB-T1-MEDIA-401：OPEN。familyMedia.test.js 的跨家庭/兄弟姐妹访问用例偶发返回 401，
根因未确定；相关测试和认证代码未被第七批修改，不能据此断言与本批无关或已解决。
后续收集脱敏 response.error.code 和认证阶段诊断，保留 403/CHILD_ACCESS_DENIED 断言，
不得放宽断言、跳过测试或仅凭重跑成功关闭。与此前 socket hang up 风险分别跟踪，不推定同一根因。
用户批准关闭本批实现评审不等于关闭此稳定性问题或批准生产发布。

### 18.9 第八批：独立任务编辑与取消/归档互斥

实施状态：用户复审及后续 P2 修复复审通过，CLOSED（关闭依据见 §18.10）；T1 整体 IN_PROGRESS。
按既有 T1 计划补齐任务生命周期写入的事务/owner CAS；生产路由未接入。
范围：独立服务复用任务编辑白名单，支持不含材料变更的 pending 任务编辑、pending 取消、
completed/confirmed 归档及终态重复删除；不物理删除任务，不改完成证据、版本、绑定或发星审计。
裁定：本批不实现材料附件编排或 T2 清单编辑；附件字段显式拒绝，不静默忽略、不调用旧附件服务。
原因是材料恢复和生产统一接入需独立验收；代价是本批服务不能替代完整旧 PATCH handler。
最终写入在同一事务中检查实时家庭权限、无活动 owner/pending、两类引用稳定及任务状态/__v；
confirmed 发星 pending 时仍禁止归档。事务回滚或提交未知不宣告成功，重试先读取当前状态。
验证：真实临时副本集覆盖权限/白名单、完成与编辑/取消竞争、确认与归档竞争、发星恢复、
CAS 失配、事务回滚与提交未知，以及首次取消时间/作品审计保留和生产模块隔离。
风险与回滚：仅合成数据，无真实库迁移；撤回新增服务/测试可回滚，旧生产 handler 保持原状。
本批不等于所有写入口已经受锁保护；生产接入、材料编排、清单编辑和跨服务端到端门禁仍待后续。

自审修正：初版仅在最终更新校验值，持锁任务的非法 dimension/空 title 先返回 503，
不符合 schema 优先于锁的约定。两个负向用例先红（预期 400、实得 503），
随后复用 Task.validate 在鉴权后、事务锁检查前校验白名单值，最终写入仍 runValidators。
红灯证据 `/tmp/lms-t1-mutation-schema-red.log`；修复后的绿灯及最终全量证据见下。

测试与自审记录：

| 边界 | 覆盖 |
| --- | --- |
| 权限与字段 | 家长/共管允许，孩子/离家家长/不存在任务拒绝；保护字段、非法模型值、材料/清单拒绝；编辑值在鉴权后先于锁校验 |
| 状态与审计 | pending 编辑/取消，completed/已发星 confirmed 归档；pending 发星拒绝；完成证据/命令重放、首次取消/确认审计保留 |
| owner 竞争 | 四种锁阻断 edit/remove；完成占位先胜；取消先胜；编辑先提交后完成保留元数据；旧事务快照不能覆盖新 owner |
| 确认竞争 | 归档先胜不发星；确认提交后等待发星响应时禁止归档；发星恢复成功才允许归档 |
| 故障与旧数据 | edit/remove 回滚、提交后丢确认、CAS 失配；缺 __v 和完成字段兼容；未知编辑重试不能覆盖后续完成；无活动事务/非法时钟拒绝 |
| 生产边界 | 生产工厂仍仅注入旧附件服务，require cache 不含新 mutation 模块；新服务无远程调用、无生产路由引用 |

首个红灯：`/tmp/lms-t1-mutation-red.log`，两个基础用例因未实现而失败，退出码 1；不是导入错误。
初次定向 3 套件 78 用例通过，增加交错/故障验证后 mutation 48/48 通过；
错误优先级两个负向用例先红，再修正。修复后最终定向 3/3 套件、85/85 用例通过（mutation 50、
confirmation 33、隔离 2），退出码 0、15.605 秒。
证据：`/tmp/lms-t1-mutation-focused-final.json`、`/tmp/lms-t1-mutation-focused-final.log`。
本批 mutation 的发星边界测试使用注入回执验证并发，不声称独立验证奖励账本；既有确认套件和全量
回归继续覆盖真实 Task 5 client/内部路由/唯一账本。本批不引入替代奖励算法。

自审与一次独立只读审查：纳入最新 schema 优先级修复后未发现剩余可复现缺陷。
独立审查对照 completion/confirmation、模型和编辑解析器，核对事务、最终 CAS、审计及生产隔离；
执行三个 JS 语法检查，未启动 Mongo/Jest，不替代主线程的真实副本集验证。
STAB-T1-MEDIA-401 仍 OPEN；不因本批结果通过关闭，生产接入需另行批准。

最终门禁（固定 Node v22.23.3）：

- 中间版本全量回归 94/94 套件、1403/1403 用例通过，退出码 0、174.2 秒；
  `/tmp/lms-t1-mutation-family.json`。该轮在 schema 优先级修正前启动，不作为最终修复证据。
- 修复后 `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-mutation-family-final.json`：
  退出码 0，94/94 套件、1405/1405 用例通过，无失败/跳过，165.956 秒；
  日志 `/tmp/lms-t1-mutation-family-final.log`。
- 与第七批复审结果按路径、用例名称及重复计数比对：原 1355 个全部保留，新增 mutation 50 个。
  只规范化上述两个已知动态夹具值，不忽略其他用例差异。
- 三个相关 JS 语法/逐文件空白检查、git diff --check、文档门禁通过；23 基线文档、4 自主学习
  文档、16 契约探针、35 价值探针、8 AI 文档/22 AI 契约、388 fixtures、38 项既有需求。
- 本轮媒体权限用例通过，STAB-T1-MEDIA-401 根因仍未解决。既有 socket hang up 风险同样保留。
- 无生产路由、server、Gateway、既有奖励或旧附件编排改动；无真实数据/索引迁移、无提交/推送/部署。
  独立服务不得在旧入口统一互斥及生产接入获批前用于真实任务；回滚无需修改真实数据。

下一步复审本批；材料编排统一互斥、生产 HTTP/依赖注入及端到端验收仍待后续单独实施/批准。

### 18.10 第八批复审 P2：全部字段转换失败挂起

状态：用户复审通过并批准关闭，CLOSED；T1 仍 IN_PROGRESS，生产路由未接入。
复审发现 mutation 的 Task.validate 在全部请求字段发生 CastError 时不返回。
当前 Mongoose 8.14.2 会移除转换失败的待校验路径，路径全空后其 Promise 无完成分支。
已有非法枚举/空标题用例只覆盖普通验证错误，未覆盖这一分支。
单字段 `{estimatedMinutes:"not-a-number"}` 和多字段 `{estimatedMinutes:"bad",targetAmount:"bad"}`
在真实临时副本集复现；编辑事务未开始、任务未变化，但未返回约定的 400。

用户已授权局部修订：鉴权、白名单之后先显式 Task.castObject，再校验；不升级依赖、不改生产路由。
保留原请求字段集合为校验路径（castObject 会略过 null），原 patch 继续交给最终更新，
避免丢失必填 null 的验证或可选 null 的清空行为；空 patch 不调用 validate。
最终事务重新鉴权、锁/版本/__v CAS、runValidators 和未知结果语义保持不变。
风险/回滚：只影响独立服务的请求校验，无数据/schema/索引变更；局部代码可撤回，无真实数据操作。
验证：单字段/多字段全转换失败分别覆盖无锁/持锁；必须有界返回 400，不能进入 edit 事务或改变任务；
孩子/离家家长仍优先 403；混合合法字段不能部分写入；验证合法转换、必填/可选 null 和空编辑。
测试中的有界等待只用于暴露未结束 Promise，不新增生产超时或重试绕过。

复审回归保留记录：`/tmp/lms-t1-mutation-rereview-family.json`，退出码 1，93/94 套件、
1404/1405 用例通过，169.069 秒；growthLogs.test.js 的 TC-T5-LOG-003 预期 201 实得 401。
该套件单独重跑 11/11 通过，证据 `/tmp/lms-t1-mutation-rereview-growthlogs.json`。
稳定性问题 STAB-T1-GROWTHLOGS-401：OPEN，根因未确定，后续需收集脱敏错误码和认证阶段诊断。
STAB-T1-MEDIA-401 同样保持 OPEN；两者是否同源尚未证明，与 socket hang up 风险分别保留。
不得因单独重跑或后续全量通过关闭稳定性问题，也不得放宽断言、跳过测试或更改身份校验。

修订及红绿证据：

- Task.castObject 在首次鉴权和白名单之后执行，转换成功后用原字段集合执行 Task.validate；
  保留原 patch 的 null 清空语义，不改变最终事务、锁/版本/__v CAS 或 runValidators。
- 新增 11 个用例：单字段/多字段转换失败各自无锁/持锁（4），孩子/离家家长优先拒绝（2），
  混合有效字段无部分写入（1），合法转换、必填 null、可选 null、空编辑（4）。
- 红灯：`/tmp/lms-t1-mutation-cast-red.json`、`.log`，退出码 1，4 个目标用例均失败，
  57 个因 testNamePattern 未选中。实际为 unsettled，不是导入/环境失败；11.152 秒。
- 绿灯：`/tmp/lms-t1-mutation-cast-focused.json`、`.log`，退出码 0，3/3 套件、96/96 用例通过，
  无跳过，14.89 秒；mutation 61、confirmation 33、生产隔离 2。原并发/回滚/CAS 用例继续执行。

自审：检查了 Mongoose 8.14.2 的 castObject/validate 路径；显式转换异常先被捕获，
不能再进入 validate 的零路径挂起分支。转换略过 null 时仍以原路径校验，不会绕过必填检查，
空 patch 不调用 validate。首次鉴权、事务内再次鉴权和最终 CAS 均保持原样，未发现剩余可复现缺陷。
生产 server/旧 handler、共同认证、两个偶发 401 用例和依赖/锁文件未修改；未升级 Mongoose。
两个相关 JS 语法/逐文件空白、git diff --check 与文档门禁通过。

最终回归（固定 Node v22.23.3）：

- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-mutation-cast-family.json`：
  退出码 0，94/94 套件、1416/1416 用例通过，无失败/跳过，179.405 秒；
  日志 `/tmp/lms-t1-mutation-cast-family.log`。
- 与复审清单按路径/名称/重复计数比对，原 1405 个全部保留，新增 mutation 11 个；
  仅规范化既有两个动态夹具值。mutation 61/61、媒体 43/43、growthLogs 11/11 通过。
- 文档门禁通过：23 基线文档、4 自主学习文档、16 契约探针、35 价值探针、
  8 AI 文档/22 AI 契约、388 fixtures、38 项既有需求。
- STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 均保持 OPEN，根因与是否同源未确定。
  本轮通过不替代稳定性调查；未改断言、跳过用例、调整认证或依赖。
- 无生产接入、真实数据/索引操作、提交/推送/部署。P2 等待复审，不能由本轮自审替代用户关闭。

用户关闭记录（2026-10-22）：用户确认复审通过，授权关闭本次 P2。复审重新运行全量家庭回归，
94/94 套件、1416/1416 用例通过，零失败/跳过，退出码 0、172.88 秒；证据
`/tmp/lms-t1-cast-rereview-family.json`、`.log`。核对显式转换、全部字段转换失败、null、
鉴权优先、最终 CAS 与生产隔离，未发现新增可复现问题。第八批及该 P2 复审关闭；
上述“等待复审”保留为当时记录，不代表当前状态。两项偶发 401 继续 OPEN。

### 18.11 第九批：独立内部 HTTP 路由与完成协议组合验收

状态：用户复审通过，CLOSED；不注册生产路由，T1 仍 IN_PROGRESS。
范围裁定：第六批已有真实 client/provider 的内存传输组合测试，本批补实际 HTTP 序列化、
现有服务凭据中间件、公共错误处理器与 homework 恢复的组合边界，不重复实现状态机。
新增独立 router 工厂，由测试应用显式注入；生产 server、旧 router 和 Gateway 保持原样。
测试内仅监听 loopback 随机端口，使用临时副本集和合成身份/媒体，不访问真实数据。
先验证拒绝凭据和成功响应的失败测试，再实现 prepare/commit/abort/status/unbind 路由；
覆盖丢响应、租约、异 actor 同 UUID、精确解绑和隐私删除后恢复，随后全量回归及自审。
风险/回滚：接口使用现有内部路径，但工厂没有生产挂载；未来接入需另外审批并解决旧材料协议分流。
本批可撤回新增工厂/测试，无数据库迁移或真实数据回滚。材料写入统一互斥、生产依赖注入、
HTTP 私有媒体删除接入及完整前端 E2E 仍未完成，不因本批通过提前勾选 T1 整体门禁。
STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 均保持 OPEN。

实现/定向证据：

- 新增 `resource-service/routes/completionMediaReferences.js`，仅导出工厂；显式注入 credential
  和完整的五动作 operationService，缺少依赖拒绝构造。路由先凭据校验，再调用原状态机，
  返回完整 `{success:true,data:{operation,references}}`；同步/异步异常统一传公共 errorHandler。
- 首轮红灯 2/2 失败：未注册动作返回 404，homework 无法完成真实 HTTP 提交；
  `/tmp/lms-t1-http-red.json`、`.log`，退出码 1、3.361 秒。扩展后 35/35 失败，
  `/tmp/lms-t1-http-red-all.json`、`.log`，退出码 1、5.096 秒；非导入或环境失败。
- 首次实现后的定向回归 43/44 通过：一个新增测试错误要求旧 operation 整行不变。
  原设计的精确 unbind 必须递增旧 operation.version 作为与隐私删除共享的事务写屏障；
  修正测试为终态/摘要/首次审计不变、成功分支 version 恰增 1、旧绑定精确释放给当前命令。
  未修改该业务行为，未屏蔽失败；证据 `/tmp/lms-t1-http-focused.json`、`.log`。
- 最终定向 3/3 套件、48/48 用例通过，退出码 0、9.347 秒：新增 HTTP 39，
  homework 隔离 2、resource 隔离 7；`/tmp/lms-t1-http-focused-final.json`、`.log`。
- HTTP 覆盖：五动作缺失/错误服务凭据及不能由用户凭据替代；授权后参数错误；只读 status；
  ABSENT abort、历史终态重放、持久化稳定拒绝；prepare/commit/unbind 后 socket 断开及重启恢复；
  租约到期整组终止；不同 actor 同 UUID 的成功/失败历史；错误凭据/摘要冲突不能清本地意图；
  精确旧代次解绑；真实临时文件/持久删除日志、保留清理后凭证经 HTTP 恢复；旧材料字段拒绝；
  同步/异步未知错误脱敏、非 POST 拒绝、构造依赖缺失拒绝。
- production 隔离新增对 router 模块未被加载的断言；生产 server、旧 router、Gateway 均未修改。
- 此证据不包含公开 homework HTTP、新隐私 DELETE HTTP、独立进程/数据库部署或真实网络故障验收；
  故障通过测试应用在真实状态机返回后销毁响应 socket 注入，业务状态机/客户端并未 mock。

自审与最终回归（固定 Node v22.23.3）：

- 自审按动作白名单、凭据/命令校验顺序、完整响应封装、同步/异步错误传播、真实断连恢复及
  生产模块隔离逐项核查，未发现本批新增可复现缺陷。工厂不创建连接/监听、不修改业务 CAS，
  未放宽 client 对远程终态、租约、摘要、引用集合及删除凭证的校验。
- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-http-family.json`：
  退出码 0，95/95 套件、1455/1455 用例通过，零失败/跳过，184.072 秒；
  日志 `/tmp/lms-t1-http-family.log`。新增 HTTP 39/39、媒体 43/43、growthLogs 11/11。
- 与第八批最终复审按文件/用例名/重复计数比对：原 1416 个全部保留，仅新增 HTTP 39 个。
  只规范化既有两个测试标题中的动态 deletedAt/UUID 夹具值，未忽略其他差异。
- JS 语法、git diff --check 和文档门禁通过；运行中的既有 MongoDB driver 弃用警告未隐藏或处理。
- STAB-T1-MEDIA-401 与 STAB-T1-GROWTHLOGS-401 继续 OPEN，根因及是否同源未确定；
  本轮通过不替代稳定性调查。旧 socket hang up 风险与本批主动断连故障注入分开记录。
- 测试监听已关闭，临时文件由用例清理；未注册生产路由、未操作真实数据/索引，未提交/推送/部署。
  本批等待用户复审，不替代完整 T1 验收。后续先补材料编排统一互斥与旧/新协议分流的独立验证；
  生产依赖注入、公开 homework HTTP、隐私 DELETE HTTP 及端到端接入仍需单独确认。

第九批关闭记录（2026-10-22）：用户已批准本批复审。关闭前复审证据为
`/tmp/lms-t1-http-rereview-family.json`、`.log`，退出码 0，95/95 套件、1455/1455 用例、
零跳过，181.841 秒；HTTP 39、homework 隔离 2、resource 隔离 7 均通过。
媒体 43 与 growthLogs 11 本轮通过，但两个稳定性问题继续 OPEN；此关闭不授权生产接入。

### 18.12 第十批：材料编排互斥及旧新协议分流独立验证

状态：开发/测试/自审及 P2 复审完成，P2 关闭见 §18.13；本批整体门禁尚未 CLOSED；仅独立依赖注入验证，
不修改生产装配，不关闭两项偶发 401，T1 仍 IN_PROGRESS。
后续复审发现真实材料 commit 丢响应恢复 P2，本节初次自审/门禁为历史证据；修订及重新验收见 §18.13，
不得以本节初次全绿认定第十批已关闭。

范围与措施：复用材料 saga，以显式 `completionIsolation: true` 增加完成 owner/pending/
恢复态互斥以及 completionVersion/checklistVersion 的最终 CAS；默认关闭以保持生产原行为。
占位同时写入隐藏的 mediaCompletionFence，恢复不可重基版本；历史无 fence pending 仅在版本 0
经最终 CAS 接续。新字段没有默认值/索引，不执行批量回填，API 不暴露它。
材料发布、精确旧代次清理、首轮稳定拒绝回滚均受相同屏障约束；未知结果只接续自己的持久意图。
独立分流工厂先校验服务凭据，再检查完整引用集合；旧材料/头像/错题继续走旧 provider 和数组 client，
完成作品只走新 operation provider，拒绝混合协议或静默降级。复用既有路由的审计与错误封装。

风险/回滚：这是尚未启用的内部能力，不是新增公开授权入口。调用方仍须完成家庭/孩子权限校验；
生产启用时必须原子切换所有写入口的互斥与协议分流，禁止仅启用 completion 写入口。
本批只使用临时副本集/合成数据/loopback HTTP，无迁移或真实数据操作；撤回新增工厂、测试和
未启用的选项即可回退。统一互斥以本地原子 CAS 与已有远程可恢复 saga 实现，不跨服务写数据库。
验证计划：先红后绿、双向竞争、最终 CAS、回滚及未知结果恢复、协议/凭据拒绝、历史旧数据兼容、
生产隔离与全量家庭回归；完整 T1 和生产接入仍需后续单独批准。

实施与自审记录（2026-10-22）：

- 材料服务新增显式启用选项；旧默认行为及旧路由保留。所有更新/创建回滚的最终写入增加统一
  完成互斥与版本检查；远程调用前重读材料 owner。发布失败重读不再接续另一个 owner 的 unbinding，
  也不将同 ID、不同绑定代次的后来结果当作本次成功。
- 新增独立 `resource-service/routes/mediaReferenceProtocolRouter.js`，复用既有 credential、
  旧审计路由、新五动作路由与 errorHandler，未复制业务状态机。生产模块隔离断言覆盖该新工厂。
- 初始材料红灯 `/tmp/lms-t1-material-red.json`、`.log`：20 个中 15 失败/5 通过，退出码 1。
  其中一个组合用例的 completion client 夹具缺少四个方法，修正完整接口后验证真实竞争；
  其余失败覆盖读锁、最终 CAS、错误 owner 接续、版本变化后的稳定拒绝清理。
- 协议分流红灯在仅委托旧 router 的基线实现上验证，修正新 client 输入必须为 remoteOperationId、
  unbind 无 commandHash/operation 终态的测试夹具后，仍为 16 失败/7 通过，退出码 1、3.131 秒；
  `/tmp/lms-t1-dispatch-red-corrected.json`、`.log`。没有修改这些既定 client/provider 契约。
- 自审发现并修复一个恢复缺口：仅用本次读取的版本做 CAS，重启会把旧材料意图重基到新版本。
  新增 completionVersion/checklistVersion 两个负向用例，修复前 28 通过/2 失败，退出码 1、5.199 秒，
  `/tmp/lms-t1-material-recovery-red.json`、`.log`；新增持久 fence 后 30/30 通过，原材料 114/114 保留，
  `/tmp/lms-t1-material-recovery-green.json`、`.log`，退出码 0、5.126 秒。
- 扩展时租约测试曾直接改写 operation 时间、未正确同步引用时间，破坏一致性导致 503；
  改为注入时钟并跨截止点，不改数据库内部状态、不开重试，验证原租约终态逻辑。
- 最终定向：5/5 套件、190/190 用例，零失败/跳过，退出码 0、13.793 秒；
  `/tmp/lms-t1-material-dispatch-final-focused.json`、`.log`。新材料互斥 40、新分流 27、
  既有材料 114、homework 隔离 2、resource 隔离 7。

| 独立验收范围 | 证据落点 |
| --- | --- |
| 完成 owner/pending/恢复态拒绝，最终版本 CAS，本地编辑、发布、清理及回滚 | growthTaskCompletionAttachmentIsolation.test.js |
| 持久版本 fence、重启拒绝重基、旧版本 0 接续、未知非零拒绝、接续 CAS 与丢响应 | growthTaskCompletionAttachmentIsolation.test.js |
| 材料阻止真实完成/编辑/取消，恢复后继续；保留旧绑定代次与重排顺序 | growthTaskCompletionAttachmentIsolation.test.js |
| prepare/commit/unbind 丢响应，本地 claim/publish/finalize 丢响应，同 owner 接续 | growthTaskCompletionAttachmentIsolation.test.js |
| 同一真实 HTTP 分流器上的两个 client/provider/homework 编排，双向互斥、引用不串用 | growthTaskCompletionProtocolDispatch.test.js |
| 四类旧字段兼容，新完成/abort/status/精确 unbind、租约终态及历史重放 | growthTaskCompletionProtocolDispatch.test.js |
| 凭据优先、混合集合双顺序、未知字段/类型、损坏集合、禁止降级、错误脱敏 | growthTaskCompletionProtocolDispatch.test.js |
| 生产不加载新工厂、不启用完成协议，默认旧材料服务仍工作 | 两个 completionProtocol/CompletionIsolation 测试与旧材料 114 用例 |

自审复核：逐个检查全部材料写入/回滚过滤条件、持久 fence 生命周期、未知结果重读、独立分流的
鉴权顺序与响应契约。上述恢复缺口已由先红后绿用例保护，目前未发现其他可复现缺陷。
不以此结论代替用户复审、生产授权或多进程部署验收；T1 仍 IN_PROGRESS。

最终门禁证据（固定 Node v22.23.3）：

- `npm run test:family-regression -- --silent --json --outputFile=/tmp/lms-t1-material-dispatch-family.json`：
  退出码 0，97/97 套件、1522/1522 用例，零失败/跳过，193.185 秒；
  日志 `/tmp/lms-t1-material-dispatch-family.log`。新增材料互斥 40、分流 27 全部通过。
- 与第九批复审 `/tmp/lms-t1-http-rereview-family.json` 按文件/完整用例名/重复计数对比，
  原 1455 个用例全部保留，仅增加 67 个。仅规范化既有两个动态标题中的 deletedAt 与 UUID，
  未忽略其他差异或减少门禁范围。
- 媒体 43/43、growthLogs 11/11 本轮通过；STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401
  仍 OPEN，根因/是否同源未确定。既有 socket hang up 风险保留，不与主动故障注入混淆。
- JS 语法、`git diff --check`、`node scripts/check-family-docs.js` 均通过；已有 driver 弃用警告保留。
- 生产 homework/resource server、旧内部 router、Gateway 无差异；它们不引用新工厂/启用选项。
  本批 HTTP listener 与临时 Mongo/测试数据均已由测试生命周期清理，没有真实数据操作或迁移。
- 本批未提交、推送、合并或部署。第九批已 CLOSED；第十批等待用户复审，T1 总门禁未提前关闭。
  公开 homework/隐私删除 HTTP、生产依赖注入、全写入口切换及前端端到端接入仍需后续单独确认。

### 18.13 第十批复审 P2：材料 prepared/bound 重放恢复

状态：本次 P2 经用户复审通过并批准关闭，CLOSED；全量门禁仍非全绿，T1 不关闭。
用户已批准修复，不授权生产路由接入或真实数据操作。

问题及评审依据：旧材料 provider 在同一 operation 已 bound 时，prepare 原样返回 bound；创建和
修改编排仅接受 prepared，导致远程 commit 成功后丢响应的任务一直停留 binding/pending。
旧 pending 即使成功补入版本 0 fence，也无法继续。此为共享旧编排的遗留缺陷，不是分流器引入。
先前 mockRejectedValueOnce 仅模拟抛错，未持久化远程成功状态，不能证明提交后丢响应恢复闭环。
复审原门禁仍为 97/97 套件、1522/1522 用例通过，210.187 秒，
`/tmp/lms-t1-material-rereview-family.json`、`.log`；独立真实 HTTP 探针三类场景均复现，
`/tmp/lms-t1-material-rereview-probe.log`。以上证据保留，不以重跑通过覆盖问题。

修订范围/风险/回滚：仅修改材料服务共用响应校验与两处 prepare 调用，允许 prepared/bound；
原完整集合校验、原 operation、后续严格 bound commit、精确 unbind 和最终 CAS 均保留。
不改 client/provider 契约，不创建新 operation/放宽 released，不增加自动重试或迁移。
该共享服务的默认旧路径也获得正确的重放处理，但 completionIsolation 默认关闭、生产装配不变。
测试只使用临时副本集/合成媒体/loopback HTTP，未操作真实数据；撤回本补丁不会改变数据格式，
但会恢复原丢响应卡住缺陷，不应以清锁/更换 operation 作为回退措施。

验收要求：创建、修改、旧 pending 接续三类均在真实 provider 提交成功后销毁 response socket，
确认远程 bound、本地 binding；重建编排实例恢复，确认 bound prepare 继续原 operation 的 commit，
保留已有绑定代次，精确释放旧引用，清除材料意图及 fence，稳定重放不再调用远程。
另测错误集合/非法状态不发布、不清锁，以及恢复后的最终 owner/阶段/完成和清单版本 CAS。

修订/定向证据（2026-10-22）：

- 三类真实故障测试先红：`/tmp/lms-t1-material-replay-red-corrected.json`、`.log`，退出码 1，
  新增 3 失败、原分流 27 通过，4.256 秒。服务端在真实 commit 返回成功后销毁 socket，
  不是在调用前模拟失败；本地已持久意图和远程 bound 均先断言，再重建 service 实例恢复。
  初轮测试夹具未防御既有 null 引用负向输入，额外造成一个 500；修正测试 middleware 后得到上述纯业务红灯，
  原始结果 `/tmp/lms-t1-material-replay-red.json`、`.log` 保留。
- 最小实现仅增加共用校验器允许状态集合、两处 prepare 的 prepared/bound 允许值；
  commit/unbind 调用仍分别传单一 bound/released，完整引用集合校验及所有最终 CAS 未修改。
- 首次扩大回归有一条既有测试把 prepare 的 bound 当成非法状态，结果 172 通过/1 失败，
  `/tmp/lms-t1-material-replay-green.json`、`.log`。按修正后的旧 provider 契约，把该负向夹具
  改为仍非法的 released，未删除用例或放松 pending/不发布断言；另加两个 prepared/bound 混合
  且乱序的完整集合正向用例，要求仍执行 commit，不将该历史错误断言当作产品限制。
- 最终定向：5/5 套件、224/224 用例、零失败/跳过，退出码 0、16.325 秒；
  `/tmp/lms-t1-material-replay-focused.json`、`.log`。HTTP 分流/恢复 61、旧材料 114、
  材料互斥 40、homework 隔离 2、resource 隔离 7。
- 新增 34 用例：三类真实提交后丢响应恢复 3；创建/修改各 9 类错误引用集合或非法状态 18；
  创建/修改各 5 类最终 CAS 竞争 10；默认旧装配恢复 1；完整乱序 prepared/bound 集合 2。
  错误响应验证保持同一本地意图，合法重放后继续恢复；成功重放保持原 operation 和保留绑定代次，
  旧引用按原代次释放，稳定后重复 resume 不再调用远程，也不创建 completion operation。

自审：逐项检查两条 prepare 路径均必须经过严格 bound commit、状态允许值未外溢至 commit/unbind，
完整引用集合仍要求数量相等且每个媒体/字段恰好匹配一次，缺失/额外/重复/错误字段/稀疏响应拒绝。
最终 owner、阶段、completionVersion、checklistVersion 竞争均保留 pending，不发布旧意图。
原先失败的三类真实场景已恢复通过，未发现本次修订新增可复现逻辑缺陷；以下全量失败仍须保留，
不能据定向通过宣称整体无问题或关闭第十批/T1。

全量执行与稳定性复核（2026-10-22）：

- 执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-material-replay-family.json`，
  Node v22.23.3；退出码 1，190.791 秒，96/97 套件、1555/1556 用例通过，1 失败、零跳过；
  原始 JSON 及 `/tmp/lms-t1-material-replay-family.log` 保留。原 1522 用例清单全部保留，新增 34，
  对比时仅规范化既有动态测试标题中的 UUID/时间。上述一个既有负向夹具的修正单独披露，不算新增。
- 唯一失败为 `growthTasks.test.js` 的 `soft-cancels pending tasks and archives completed tasks`，
  错误为 `socket hang up`，栈位于 Node HTTP client。与 §18.2 已记录的 socket 风险症状一致，
  但失败用例不同，尚不能断言同一根因，更不能判定已修复。
- 不改代码、不增加自动重试，单独诊断该完整套件：
  `npm run test:family-regression -- --runTestsByPath backend/services/homework-service/__tests__/growthTasks.test.js --json --outputFile=/tmp/lms-t1-material-replay-socket-diagnostic.json`，
  退出码 0，28/28 通过，6.599 秒；对应 `.json`、`.log` 保留。此结果仅表明未稳定复现，
  不替代上一次全量失败，也不把门禁改记为通过。
- 失败用例使用 `server.js` 默认 app，默认路由 `attachmentMediaService = null`，不执行本次修改的
  材料重放校验；本次销毁响应 socket 的故障注入只存在于独立分流测试 app。
  以上缩小了直接调用路径范围，但不足以证明稳定性失败原因，socket 风险继续待核查。
- 本轮 familyMedia 43/43、growthLogs 11/11 通过；`STAB-T1-MEDIA-401`、
  `STAB-T1-GROWTHLOGS-401` 仍 OPEN，不以本次通过关闭。生产路由与依赖装配未修改，
  `completionIsolation` 默认仍关闭；未提交、推送、部署或操作真实数据。

关闭依据：用户于 2026-10-22 明确批准本次复审。复审定向 5/5 套件、224/224 用例，
退出码 0，17.54 秒，`/tmp/lms-t1-material-p2-rereview-focused.json`；文档门禁和 diff 检查通过。
关闭仅针对 prepared/bound 重放 P2；前次全量 socket hang up 失败及两项偶发 401 保持 OPEN。

### 18.14 第十一批：独立完成/确认 HTTP 适配

状态：用户复审通过并批准关闭，CLOSED；T1 IN_PROGRESS，不接入生产，不关闭全量门禁。

范围：独立 router 工厂适配既有 PATCH complete/confirm，由真实 authenticateGateway 验证身份，
已有服务执行实时家庭授权、事务和恢复，异常交给公共 errorHandler。不创建公开 recover 端点，
恢复仍重提相同 PATCH；不提供新 GET/列表、材料写入或隐私 DELETE，不替代全写入口切换验收。
仅测试 app 显式挂载；生产 server、Gateway 和旧路由不改。

风险与保护：身份不得由 body 提供，禁止泄漏远程映射/恢复意图；过期身份、越权、旧版本和未知结果
须保持原稳定错误码。真实 HTTP/临时副本集测试验证成功响应丢失与原请求恢复；星星调用用合成幂等
适配器验证接续，不宣称 progress-service 真实 HTTP 发星验收完成。
回滚：移除未挂载的工厂与测试即可，不涉及数据库迁移/真实数据。全量门禁与三项稳定性问题继续保留。

实现与验证记录（2026-10-22）：

- 新增 `routes/growthTaskCompletion.js` 工厂，固定两个 PATCH 入口，必须显式提供 complete/confirm 服务；
  没有默认实例、监听或生产依赖创建。服务错误保持原对象交给 next，不折叠稳定错误码。
- 新增 `growthTaskCompletionPublicHttp.test.js`，两个真实 loopback HTTP server、Axios、真实身份信封、
  真实公共错误处理器、本地/远程事务服务与临时副本集。仅星星适配器为合成幂等账本，异常边界用 spy。
- 先红：首轮工厂缺失导致 27 失败，`/tmp/lms-t1-public-http-red.json`，退出码 1、3.207 秒；
  补空 router 后 27 用例因路由 404/缺依赖断言失败，`/tmp/lms-t1-public-http-red-routes.json`，
  退出码 1、4.1 秒。以第二轮作为实际行为红灯证据，不把导入失败当成恢复场景验证。
- 接线后 26 通过/1 失败，`/tmp/lms-t1-public-http-green.json`，退出码 1、6.166 秒。
  唯一失败是测试将 HTTP 日期字符串与数据库 Date 直接比较；对数据库投影作 JSON 序列化后逐字段比较，
  未改服务响应、不放松固定成功投影断言。随后增加 12 个 HTTP 边界用例。
- 定向 3/3 套件、48/48 用例，退出码 0、11.658 秒，`/tmp/lms-t1-public-http-focused.json`：
  新增公开 HTTP 39、homework 生产隔离 2、resource 生产隔离 7。生产模块缓存排除断言新增本批 router。

覆盖范围：

| 边界 | 证据 |
| --- | --- |
| 身份与家庭 | 未签名/篡改/过期/错误目标/nonce 重放/旧孩子 token；外家庭、兄弟姐妹、离家家长拒绝；无任务与无权限统一 403；授权先于业务校验 |
| 请求与错误契约 | 缺版本、非法类型、远程标识/actor 注入、11 张/重复媒体/未知清单、媒体 purpose/孩子/删除状态拒绝；同步/异步未知错误脱敏 |
| 完成与确认 | 0/1/10 张，确认所见版本，旧版本不发星；孩子不能确认，历史无媒体版本 0 可确认；confirmed 拒绝新完成命令 |
| 丢响应 | complete/confirm 成功 JSON 发送前销毁 socket，本地已终结后原请求重放不再写入/发星；内部 prepare/commit 已提交后断开，公开返回 503，重放原 PATCH 复用持久映射 |
| 幂等与审计 | 同 operation 异正文 409，不同 actor 同 UUID 获独立 remoteOperationId；确认后完成重放保持旧固定投影；离家后重放拒绝；共管家长恢复发星不改首次确认审计 |

不覆盖：Gateway JWT 登录/转发的完整部署链路、实际 progress-service HTTP、隐私 DELETE、详情/列表、
全写入口统一切换、前端与真机。不能把本批测试 app 当作可发布生产 app。

最终验证及自审：

- `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-public-http-family.json`，
  Node v22.23.3；退出码 0，98/98 套件、1595/1595 用例、零失败/跳过，228.947 秒；
  对应 `.json`、`/tmp/lms-t1-public-http-family.log` 保留。与前轮清单对比原 1556 用例全部保留，
  仅新增本批 39（只规范化既有测试标题中动态 deletedAt/operationId）。
- 自审及一次独立只读代码检查均未发现本批新增可确认逻辑缺陷。独立检查覆盖工厂、测试、认证及服务
  调用链，另做语法/纯内存签名验证，没有代替主执行者跑 Jest，也未授权任何生产接入。
- 接受检查中的测试加固建议：远程恢复后直接断言本地 SUCCEEDED、远端 COMMITTED、完整绑定代次
  和锁清除；共管恢复后重读数据库核对首次确认人/时间/反馈；合成星星适配器对重复命令返回
  awarded=false，补身份信封 method 错配断言。未改业务实现或删除用例。
- 上述断言补强后再执行三个定向套件：退出码 0，48/48 通过，12.159 秒；
  `/tmp/lms-t1-public-http-final-focused.json`、`.log`。全量证据对应补强前相同业务实现及 39 用例，
  补强后的测试以本次定向结果为准，不声称全量在最后一次断言编辑后重新执行。
- `node --check` 工厂/新增测试通过；文档门禁与 `git diff --check` 通过。
  生产 server/旧 growthTasks router/Gateway 无本批修改，生产隔离 9 用例通过。
- 本轮 growthTasks、familyMedia、growthLogs 均通过，不覆盖 §18.13 保存的 socket hang up 全量失败。
  socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 继续 OPEN，根因未证明或修复；
  运行全绿不等于稳定性问题、全量门禁、第十批整体门禁或 T1 已关闭。
- HTTP server 与临时副本集均由测试生命周期清理；未提交/推送/部署或操作真实数据。
  本批等待用户复审；后续补独立详情/列表读取与隐私删除 HTTP、真实发星链路以及完整组合验收，
  生产依赖注入/全写入口切换仍需单独确认。

第十一批关闭依据（2026-10-22）：用户批准复审并关闭该批。复审实际执行公开 HTTP 39、确认 33、
内部 HTTP 39、生产隔离 9，共 5/5 套件、120/120 用例，退出码 0，25.978 秒；
`/tmp/lms-t1-public-http-rereview.json`、`.log`，文档门禁及 diff 检查通过。
复审未发现本批新增可确认缺陷；关闭不覆盖全量稳定性风险、T1 整体门禁或生产接入。

### 18.15 第十二批：独立完成作品隐私删除 HTTP

状态：CLOSED，用户复审通过；生产未接入，T1 IN_PROGRESS。

分批裁定：从尚未完成的 TC-SL-PRIVACY HTTP 边界开始，优先验证真实删除请求与远端恢复，
暂不扩展详情/列表或全部 CRUD。新增独立 DELETE router 工厂，固定 authenticateGateway，
调用第三批隐私事务服务；204 必须晚于事务及 journal.persist 成功，不提供同步物理删除承诺。
验证授权、整组终止、精确凭证、丢响应及日志失败重试、确认/归档后删除和禁读。
保留原内部协议/完成编排，测试 app 独立组合，不修改生产 server/Gateway/旧 media router。

风险/回滚：仅临时 Mongo 副本集、合成媒体和临时目录；不得操作真实儿童资料或启用公网服务。
撤回未挂载工厂及测试不影响持久格式，无迁移。真实受保护日志介质/备份恢复、前端缓存清除和
生产切换另行验收；socket hang up 与两项 401 继续 OPEN，全量门禁不因本批通过关闭。

实现/定向记录（2026-10-22）：

- 新增独立 `routes/completionMediaPrivacy.js`，显式依赖 privacyService，固定认证、拒绝非空 JSON
  正文，不从正文接收身份/凭证；await deleteMedia 完成才发送空 204，错误交给公共 errorHandler。
  工厂无默认实例、连接或监听。测试 app 将其放在旧读取 router 前，非 task_completion 直接拒绝，
  不回退旧删除；不把该测试装配当作生产多 purpose 分流方案。
- 新增 `growthTaskCompletionPrivacyHttp.test.js`，真实双 HTTP server/Axios/签名身份、临时副本集、
  真实隐私/operation/完成编排和 fs journal。只使用合成文件，星星侧为合成适配器。
- 首轮 23 失败为测试夹具未注入既有 reader 必需的 MediaReferenceModel，退出码 1、5.438 秒，
  `/tmp/lms-t1-privacy-http-red.json`、`.log`；修正夹具后空工厂运行 13 失败/10 通过，
  退出码 1、5.781 秒，`/tmp/lms-t1-privacy-http-red-routes.json`、`.log`。
  第二轮才是行为红灯：旧路径不生成新删除凭证/持久日志、不具备整组删除恢复，既有鉴权等仍通过。
- 工厂实现后 2/2 套件、30/30 用例通过，退出码 0、7.55 秒，
  `/tmp/lms-t1-privacy-http-green.json`、`.log`。随后增加真实事务回滚/提交丢确认 2 个场景和
  DELETE 与内部 prepare/commit 并发 HTTP 2 个场景，不改变业务服务实现。
- 定向 4/4 套件、65/65 用例通过，退出码 0、14.518 秒，
  `/tmp/lms-t1-privacy-http-focused.json`、`.log`；新增 HTTP 27、原隐私事务 29、生产隔离 9。

| 范围 | 验收断言 |
| --- | --- |
| 授权 | 未签名/篡改/过期/旧孩子 token 拒绝；外家庭/兄弟姐妹/离家家长在删除前与重放时均拒绝；家长/孩子本人/共管均可删 |
| 响应 | 204 无正文且 journal 文件已存在；非法 ID/无资源/错误 purpose/非空 JSON 拒绝；未知异常 500 脱敏；无旧删除回退 |
| 整组与凭证 | PREPARED 整组 ABORTED 且只删目标资产；COMMITTED 保留终态，精确释放目标绑定、不影响另一张；DELETE 与 prepare/commit 真实 HTTP 竞争无活跃已删引用 |
| 不确定结果 | 公共 204 前断开 socket；DB 事务回滚/提交确认丢失；journal 失败后返回 503，重试保持首次 actor/时间/凭证及日志内容 |
| 禁读与保留 | 原访问签名删除前可读、删除后 404；申请新签名也拒绝，保留期内正文仍在；满保留期清理后 DELETE 仍可凭 tombstone 重放 |
| 完成组合 | 内部 prepare 丢响应后 DELETE，原完成命令稳定失败清锁；commit 丢响应后 DELETE，原映射经精确凭证恢复发布，版本加一次、原 mediaId 顺序不变 |
| 教学状态 | confirmed/archived 后可删，不修改任务版本、确认审计或重复发星；本批不验收真实星星 HTTP |

最终验证及自审：

- Node v22.23.3 执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-privacy-http-family.json`，
  退出码 0，99/99 套件、1622/1622 用例，零失败/跳过，213.582 秒；
  `/tmp/lms-t1-privacy-http-family.json`、`.log` 保留。与第十一批全量清单比较，原 1595 用例全部保留，
  仅新增本批 27；仅规范化既有两个测试标题的动态 deletedAt/operationId，不忽略其他清单差异。
- 自审与独立只读审查均未发现本批新增可确认缺陷。核对固定认证、家庭隔离、错误透传、204 与日志
  落盘先后、事务回滚/提交未知、公开及远程丢响应恢复、首次删除审计、精确凭证和保留清理后重放。
  独立审查未另跑 Jest，只做静态链路及语法检查，不作为第二次全量回归证据。
- 证据边界：并发 HTTP 测试没有强制事务交错屏障，不声称穷尽所有竞争顺序；提交丢确认采用真实事务
  提交后抛错，不能替代实际 Mongo 网络故障/进程崩溃演练。星星仍为合成适配器；真实受保护日志介质、
  备份恢复与前端清缓存仍待验收。独立工厂仅接受 task_completion，不可直接替换生产多 purpose 路由。
- 工厂/测试语法、文档门禁、`git diff --check` 通过；生产隔离 9 用例通过，生产 server、Gateway、
  旧 media router 未修改或挂载新协议。HTTP server、副本集及合成文件由测试生命周期清理。
- 本轮全量全绿不覆盖历史失败或证明稳定性根因已修复：socket hang up、STAB-T1-MEDIA-401、
  STAB-T1-GROWTHLOGS-401 继续 OPEN；全量门禁及 T1 不关闭。本批等待用户复审，生产接入需单独确认。
  未提交/推送/部署，未操作真实数据。

第十二批关闭依据（2026-10-22）：用户批准复审并关闭该批。复审实际执行独立隐私 HTTP 27、隐私事务 29、
operation 92、completion client 99、本地完成恢复 65、生产隔离 9，共 7/7 套件、321/321 用例，
退出码 0、27.344 秒；`/tmp/lms-t1-privacy-http-rereview.json`、`.log`，文档门禁及 diff 检查通过。
未发现本批新增可确认缺陷；不关闭三项稳定性问题、全量门禁或 T1，不授权生产接入。

### 18.16 第十三批：独立任务详情/列表读取

状态：CLOSED，用户复审通过；生产未接入，T1 IN_PROGRESS。

分批裁定：补齐 T1 详情/列表的只读 HTTP 边界，独立 read service/router，不修改旧生产 GET 的材料恢复行为。
详情和列表共用显式公开投影，返回当前已发布完成证据/版本，历史缺字段投影为 0/空集合，不回填。
PREPUBLISH 返回上一份稳定证据，PUBLISHED_CLEANUP 返回已发布证据及 pending_recovery；GET 不调用
媒体服务、不清锁、不恢复。通过事务快照内实时家庭授权及 familyId/childId 查询限定数据归属。
列表沿用分页、status/dimension、today/week 家庭时区；孩子默认本人，显式其他 childId 拒绝；
未知/结构化查询参数拒绝，避免误解为支持客户端投影或 scope 注入。

风险/回滚：测试仅使用合成数据和临时副本集；新服务不接受媒体恢复依赖，不跨服务读取数据库。
撤回未挂载工厂不涉及 schema/数据迁移。生产路由、真实发星及前端继续分批验收；三项稳定性问题保持 OPEN。

实现与定向记录（2026-10-22）：

- 新增 `growthTaskCompletionReadService.js` / `growthTaskCompletionRead.js`，固定 authenticateGateway；
  显式 transactionRunner，不创建连接/监听，没有媒体或发星 client。服务内仍检查 actor 存在及孩子 tokenVersion。
  详情合法但不存在/无权统一 403；列表实时授权后同时按 familyId/childId 查询，count 与 items 同快照顺序执行。
- 公开投影与原 taskView 业务字段保持兼容，仅独立读取工厂增加完成/清单字段。嵌套 evidence、清单及 actor
  也使用白名单；null/0/false 原样保留。旧生产 taskView/GET 未改动，未启用生产材料读取行为变更。
- 新增 `growthTaskCompletionReadHttp.test.js`。Supertest 实际 HTTP + 真实签名认证/公共错误处理器、临时
  副本集；完成事务使用真实本地服务，远程媒体为可控合成适配器，不宣称本批重新验证远程 HTTP。
- 先用空工厂执行 35 个用例：35 失败，退出码 1、4.87 秒，`/tmp/lms-t1-read-http-red.json`、`.log`；
  主要因 GET 404 和缺依赖约束失败，不是导入/环境故障。实现后连同 homework 生产隔离 2 用例，
  2/2 套件、37/37 通过，退出码 0、7.877 秒，`/tmp/lms-t1-read-http-green.json`、`.log`。
- 自审补强后新增套件共 38 用例：将重复的 raw pending 夹具压为一例嵌套字段防泄漏测试；另用真实本地
  complete 两次、解绑失败产生 PUBLISHED_CLEANUP，验证新证据/版本与 owner 保留；补服务层旧 token、
  无事务/数据库故障和 null/0/false 断言。定向 4/4 套件、112/112 通过，退出码 0、16.399 秒，
  `/tmp/lms-t1-read-http-focused.json`、`.log`（读取 HTTP 38、本地完成 65、生产隔离 9）。

| 范围 | 验收断言 |
| --- | --- |
| 身份与归属 | 未签名/篡改/过期/nonce 重放/旧 token 拒绝；外家庭、兄弟姐妹、离家/已删除家长、被移出家庭的孩子拒绝；共管可读 |
| 查询契约 | 孩子默认本人、显式其他孩子拒绝；未知/重复/结构化参数及非法页码拒绝；familyId/childId 同时限定；鉴权先于其他筛选校验 |
| 列表一致性 | 默认分页、最大页大小、安全整数与稳定 _id 次序；空页与 total；UTC/家庭跨日时 today/week 边界 |
| 投影与兼容 | 详情/列表同投影；旧版本 0、不回填；嵌套未知字段/隐藏材料与完成意图/绑定代次不暴露；null/0/false 保留 |
| 只读与恢复 | 真实发布 A/B 后 GET 读 B、重放 A 仍返回旧固定投影；真实 PREPUBLISH/PUBLISHED_CLEANUP 下 GET 不调用媒体、不清锁、不写任务或命令 |
| 隐私边界 | confirmed/archived 仍返回已发布 ID 和首次确认审计，不声称图片可读、不返回签名；读取异常不返回部分成功 |

自审与独立检查：

- 本批自审和一次独立只读静态审查均未发现新增可确认缺陷。独立审查未另跑测试，不作为重复运行证据。
  核对真实身份、授权模型、显式嵌套投影、版本兼容、无恢复依赖、同 session 顺序读取和生产模块隔离。
- 快照一致性依据既有 runMongoTransaction 的 snapshot 配置和所有查询绑定同 session 核对；本批未以
  并发修改家庭权限/任务数据的专门交错测试证明这一点。不得将当前证据表述为所有并发调度均已验收。
- 测试中媒体 client 为合成适配器，真实资源 HTTP 已有独立批次，本批不冒充其端到端验收；
  confirmed/archived 的 ID 投影测试也不替代删除禁读测试。GET 不验证媒体存在性，不能据此展示缓存内容。
- 新模块与测试语法、文档门禁、git diff --check 通过；生产 server、Gateway、旧 growthTasks/media router
  无本批修改。没有 schema/索引迁移、提交/推送、部署或真实数据操作。

最终全量证据：Node v22.23.3 执行
`npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-read-http-family.json`，
退出码 0，100/100 套件、1660/1660 用例，零失败/跳过，208.915 秒；对应 `.json`、`.log` 保留。
与第十二批全量清单对比，原 1622 用例全部保留，只新增本批 38；只规范化既有两个标题中动态
deletedAt/operationId，不忽略其他差异。该全量运行包含本批最终代码和全部断言。

本批待用户复审，非 CLOSED；本次全绿不证明历史稳定性根因已修复，socket hang up、
STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 继续 OPEN。全量门禁和 T1 不关闭，生产接入仍需单独确认。

第十三批关闭依据（2026-10-22）：用户批准复审并继续下一批。复审 6/6 套件、178/178 用例，
退出码 0、24.315 秒，`/tmp/lms-t1-read-http-rereview.json`、`.log`；文档门禁及 diff 检查通过。
未发现新增可确认缺陷；上述“待用户复审”为实施时状态，本条更新为 CLOSED，不关闭全量门禁或 T1。

### 18.17 第十四批：版本确认与真实发星 HTTP 组合验收

状态：用户复审通过，第十四批评审 CLOSED；全量有 socket hang up 失败，生产未接入，T1 IN_PROGRESS。

分批裁定：按 T1“确认成功后复用现有星星幂等命令”补齐真实 progress HTTP，不新增奖励服务或生产路由。
测试 app 组合独立完成/确认 router、真实 starAwardClient、既有 internalStars router 与真实 StarLedgerEntry。
补齐版本拒绝、账本幂等、公开/远程提交后丢响应、本地事务未知、共管接续及首次审计验证。
本批首先补已有实现的组合测试，不为制造红灯而删除/弱化既有实现；发现实际缺陷才按失败用例修复。

风险/回滚：仅 loopback 测试服务器、合成身份/凭据与临时副本集，禁止真实星星账本或家庭数据写入。
测试退出关闭服务器和副本集；撤回测试无需 schema/数据迁移。生产装配与新协议隔离不变，
三项稳定性问题保持 OPEN，全量门禁/T1 不提前关闭。

实施与定向记录（2026-10-22）：

- 新增 `growthTaskCompletionStarHttp.test.js`，双 loopback HTTP/Axios、真实身份认证、真实本地完成/
  确认事务、既有 starAwardClient、progress internalStars/service credential 与真实 StarLedgerEntry。
  只注入响应/事务失败点；发星响应、账本和余额不 mock。完成无图片路径使用不会被调用的媒体依赖。
- 第一次运行因测试 helper 缺少闭合括号未执行用例，退出码 1、0 用例、0.763 秒，
  `/tmp/lms-t1-star-http-initial.json`、`.log`；修复仅测试语法，不计业务红灯。
  修正并补自动重试/凭据范围断言后 24/24 用例通过，退出码 0、5.318 秒，
  `/tmp/lms-t1-star-http-green.json`、`.log`。本批为已有业务链路补组合证据，没有改写业务实现。
- 自审补“远端发星后成员被移出，最终本地授权拒绝，再由当前家长恢复”用例；全部完成前置操作均
  断言成功，避免负向用例因前置失败而误绿。并发请求仅接受 200 或稳定 STAR_AWARD_PENDING 503，
  随后重试必须成功，数据库中账本条数/金额/归属/来源及首次确认审计均有断言。
- 最终新增 25 用例，定向包含确认服务 33、starAwardClient 9、两侧生产隔离 9，合计 5/5 套件、
  76/76 用例，退出码 0、13.94 秒，`/tmp/lms-t1-star-http-focused.json`、`.log`。

| 范围 | 断言 |
| --- | --- |
| 版本与授权 | 正常版本/历史 0 确认；旧版本、孩子、外家庭、离家家长、活动 owner、未签名请求在发星前拒绝 |
| 内部凭据 | 缺失/错误服务凭据、错误家庭/孩子/家长 scope 均不写账本；公开只返回稳定脱敏错误 |
| 真实幂等 | 同任务首次一颗星，重放不增账本；公开响应丢失时本地已 awarded 不再次远程调用；自动重试复用原任务 |
| 远端未知 | 账本成功后断 socket 或损坏成功字段，公开返回 pending；重试返回相同 ledgerEntryId、awarded=false，无重复星星 |
| 本地未知 | confirm/award 两阶段分别真实事务内回滚与提交后抛错；确认未知不提前发星，终结未知重新读状态 |
| 共管与审计 | 首次确认人离家后当前家长可恢复；远端后权限撤销阻断最终本地写，当前家长接续；首次人/时间/反馈不改 |
| 并发 | 两家长同版本并发后收敛到唯一真实账本与首次确认审计，不把瞬时 503 当成功 |

边界：HTTP app 和业务事务使用同一测试进程/临时 Mongo 连接，不是独立数据库部署验证。
重建 client/confirmer 验证不依赖实例内状态，不代表真实进程崩溃演练；事务提交后抛错不等于 Mongo
网络故障。并发测试未强制穷尽交错。未加入图片到星星的 resource/homework/progress 三服务完整链路，
生产确认/读取/材料路由仍未切换，真实用户/生产账本未操作。

自审与独立只读检查均未发现本批新增可确认缺陷；独立检查仅静态核对，没有另跑测试。
唯一账本与首次确认审计的断言、真实客户端/路由调用、提交后故障注入及最终成员授权均已核对。
并发请求没有屏障保证同时进入账本首次插入窗口，不声称确定性穷尽唯一键竞争分支。
本批仅增加测试和文档，既有 starAwardClient、确认服务、奖励业务代码及生产装配均未修改。

最终验证与失败保留：

- Node v22.23.3 执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-star-http-family.json`，
  退出码 1，100/101 套件、1684/1685 用例通过，1 失败、零跳过，195.853 秒；`.json`、`.log` 原始证据保留。
  新增发星套件 25/25 通过。清单比较原 1660 用例全部保留，仅新增 25；仅规范化既有标题的动态
  deletedAt/operationId，不忽略其他差异。
- 唯一失败：progress-service `knowledgePoints.test.js` 的
  `TC-T5-POINT-008 parent updates mastery, counts and review timestamp`，错误为 `socket hang up`，
  栈起点 `Socket.socketOnEnd (node:_http_client:599:25)`。本批没有修改该测试、知识点路由或 progress setup；
  上一批全量该套件 9/9 通过。不能据此断言与历史 socket hang up 同根因或已证明与本批完全无关。
- 全量结束后单独诊断：`npm run test:family-regression -- --runTestsByPath backend/services/progress-service/__tests__/knowledgePoints.test.js --json --outputFile=/tmp/lms-t1-star-http-knowledge-diagnostic.json`，
  退出码 0，9/9 通过，4.636 秒；`.json`、`.log` 保留。没有改代码或增加重试来掩盖失败，
  独立通过不覆盖全量失败，不关闭稳定性问题；该知识点用例作为 socket hang up 新出现位置继续跟踪。
- 新测试语法、文档门禁与 git diff --check 通过；没有生产路由接入、提交/推送/部署或真实数据操作。
  该轮运行后等待用户复审，socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 保持 OPEN；
  全量门禁本轮非全绿，T1 不关闭。

用户复审关闭记录（2026-10-22）：

- 用户批准第十四批复审。复审重新执行确认、真实发星、公开 HTTP、内部发星及两侧生产隔离：
  7/7 套件、121/121 用例，零跳过，退出码 0，25.167 秒；
  `/tmp/lms-t1-star-http-rereview.json`、`.log`。文档门禁及 git diff --check 通过。
- 未发现新增可确认缺陷；事务故障注入与共享测试数据库、非确定性并发交错的证据边界不变。
  本次仅关闭第十四批评审，不覆盖原全量失败、不关闭三项稳定性问题或 T1 总门禁。

### 18.18 第十五批：完成图片、只读版本与真实发星三服务 HTTP 组合

状态：用户复审通过，第十五批及测试保护 P2 CLOSED；生产未接入，T1 IN_PROGRESS。

分批裁定：接续第十四批保留的带图片链路缺口，组合已有 resource operation HTTP、homework
完成/只读/确认 HTTP 与 progress 发星 HTTP。不新增业务协议，不启动生产装配或替换旧路由。
先补真实组合测试；已有正确实现不为制造红灯而删除，若发现业务缺陷再以失败用例驱动修复。

范围：0/1/10 张图片完成到确认发星、持久远程映射/精确绑定代次、媒体提交与清理丢响应、
只读不恢复/不泄露内部字段、版本拒绝、真实账本幂等、公开丢响应及共管审计接续。
风险/回滚：仅合成身份、临时副本集和 loopback 服务器；不读取或写入真实家庭数据。
撤回新增测试即可回滚，无迁移或生产开关；图片字节上传/签名读取/删除、独立进程部署仍不在本批。
三项稳定性问题及全量门禁保持 OPEN，独立服务组合通过不等于生产可发布。

实施与定向验证（2026-10-22）：

- 新增 `growthTaskCompletionThreeServiceHttp.test.js`，三个真实 loopback HTTP 应用、实际客户端、
  网关身份认证及服务凭据、真实完成事务/引用 operation/StarLedgerEntry，不模拟媒体或发星业务结果。
  测试按现有 setup 创建临时副本集，初始化真实唯一索引；每例清库并关闭三个 HTTP server。
- 首轮 16/16 用例通过，退出码 0，7.897 秒，`/tmp/lms-t1-three-http-initial.json`、`.log`。
  自审补纯重排、全部图片移除、不同 actor 同公开 UUID 三个场景，以及成功确认的版本/图片/审计断言。
- 补强后首次定向 5/6 套件、129/130 用例，退出码 1，26.304 秒，
  `/tmp/lms-t1-three-http-focused.json`、`.log`。唯一失败为测试误把纯删除调用序列写成 unbind；
  实际正确协议是 references status 对账后精确 unbind。核对 media service 后修正预期并断言旧代次，
  不修改业务实现，不把此失败记为业务缺陷红灯。
- 最终定向命令：`npm run test:family-regression -- --runTestsByPath backend/services/homework-service/__tests__/services/growthTaskCompletionThreeServiceHttp.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionStarHttp.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionPublicHttp.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionReadHttp.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionIsolation.test.js backend/services/resource-service/__tests__/completionProtocolIsolation.test.js --json --outputFile=/tmp/lms-t1-three-http-focused-green.json`。
  6/6 套件、130/130 用例，零跳过，退出码 0，28.189 秒；对应 `.json`、`.log` 保留。

| 范围 | 组合断言 |
| --- | --- |
| 正常链路 | 0/1/10 张图片按序完成、详情投影当前版本、共管确认后唯一真实账本及余额；完成/确认重放无重复绑定/发星 |
| 媒体未知 | prepare/commit 提交后断响应保留 PREPUBLISH；GET 无恢复副作用，确认不触发发星；重建 client/service 后原 PATCH 复用映射收敛 |
| 清理未知 | unbind 已释放旧代次后丢响应，GET 展示新版本/pending_recovery，但确认继续阻断；恢复不再次发布或改 completedAt |
| 集合与代次 | 替换中保留项沿用旧代次，新增项使用新映射；重排零媒体 HTTP；纯删除 references 对账/精确解绑且不新增空远端 operation |
| 映射与历史 | 不同 actor 同公开 UUID 对应两个持久映射；确认最新版本后重放旧成功投影仍不可改写任务/重复发星 |
| 拒绝路径 | 错 purpose、跨孩子、已删除媒体落 ABORTED/FAILED 且不能确认发星；外家庭/同家庭其他孩子/离家家长拒绝进入链路或读取图片 ID |
| 公开未知与共管 | 完成/确认公开响应丢失后无新增绑定/星星；远端账本丢响应后当前家长可接续，原确认人/时间/反馈及图片引用不变 |

本批自审核对：故障注入位于实际 provider 计算成功响应之后；完成前置动作均断言成功；
负向断言同时检查账本/远程调用及本地状态，不只依赖 HTTP 错误码。重建 client/service 仅证明
无实例内恢复状态依赖，不代表真实进程崩溃；本批未修改业务服务、schema、生产 server 或旧路由。
独立只读检查与自审修订：

- 独立检查确认真实 HTTP/provider/提交后故障注入有效，但发现测试保护 P2：混合换图清理用例
  未检查 resource 端保留项 b 及新增项 c，若错误释放整个旧操作会漏检。未认定当前业务误解绑。
- 已补故障后精确完整集合（a released/旧代次、b bound/旧代次、c bound/新代次），以及恢复后、
  确认后引用完整不变断言；同时补 PUBLISHED_CLEANUP 的 GET/确认前后任务、本地 operation、
  远端 operation、引用及 HTTP 调用数无副作用断言。
- 断言变异验证：只在临时测试数据库将 b 改成 released，定向运行目标用例，确实因 b 的 bound
  状态断言失败；退出码 1、1 失败/18 因 testNamePattern 未选中、4.332 秒，
  `/tmp/lms-t1-three-http-mutation.json`、`.log`。这是测试敏感性验证，不是业务缺陷复现。
  验证后移除临时故障写入，最终测试不含该注入或 skip；业务代码未改。
- 补强前家庭回归 102/102 套件、1704/1704 用例，零跳过，退出码 0，224.645 秒，
  `/tmp/lms-t1-three-http-family.json`、`.log`；该报告不代替补强后最终回归证据。
  本轮仅修复该测试保护缺口，不以通过关闭历史稳定性问题。

最终验证与自审结论（2026-10-22）：

- 移除临时故障注入后，用 Node v22.23.3 执行
  `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-three-http-final-family.json`，
  102/102 套件、1704/1704 用例，零跳过，退出码 0，200.520 秒；对应 `.json`、`.log` 保留。
  本次完整运行包含补强后的三服务用例 19/19，不以补强前报告替代。
- 与第十四批原全量报告比对：原 1685 用例全部保留，仅新增 19；仅对既有两个标题中的动态
  deletedAt/operationId 值作规范化，没有忽略其他用例名差异。
- 自审确认该 P2 的完整资源引用与无副作用断言已补齐，变异测试能捕获误释放保留引用；
  最终真实协议回归通过。未发现本批剩余可确认缺陷，等待用户复审，不直接关闭第十五批。
  新测试语法、文档门禁和 git diff --check 通过；生产 server/旧路由无本批改动，隔离测试继续通过。
- 原 `/tmp/lms-t1-star-http-family.json`、`.log` 仍保留 100/101 套件、1684/1685 用例通过的失败证据：
  knowledgePoints 的 TC-T5-POINT-008 报 socket hang up；早期 growthTasks socket hang up 记录亦不覆盖。
  本轮通过不能说明已修复这些故障，也不据此推定同根因。
- socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 保持 OPEN。生产接入仍须单独确认，
  T1 IN_PROGRESS，全量稳定性门禁不关闭。未提交、推送、部署或操作真实家庭数据。

第十五批用户复审关闭记录（2026-10-22）：

- 用户批准关闭第十五批及混合换图资源引用测试保护 P2。复审重新执行三服务、真实发星、公开/只读
  HTTP、resource operation、公共客户端与两侧生产隔离：9/9 套件、350/350 用例，零跳过，
  退出码 0，32.676 秒；`/tmp/lms-t1-three-http-rereview.json`、`.log`；文档门禁及 diff 检查通过。
- 完整引用集合/精确代次、故障后/恢复后/确认后状态、只读无副作用及账本幂等均获复审确认，
  未发现新增可确认缺陷。仅关闭该批及其 P2，三项稳定性风险、T1 与全量门禁状态不变。

### 18.19 第十六批：独立任务编辑与取消/归档 HTTP

状态：第十六批及多字段转换测试保护 P2 经用户复审通过并关闭；生产未接入，T1 IN_PROGRESS。

分批裁定：接续第八批已完成的 mutation service，新增仅显式启用的 HTTP router 工厂，
复用现有网关身份认证和公共错误处理，不复制权限/状态机/CAS 逻辑。
范围为 PATCH/DELETE 任务、鉴权优先、字段转换/校验、完成/确认互斥、事务及公开丢响应恢复、
首次取消与确认审计。材料附件/清单编辑不开放，旧生产路由不替换。
风险/回滚：仅 loopback 应用、合成身份/凭据和临时副本集；不操作真实家庭数据。
撤回新增工厂和测试即可回滚，无 schema/索引迁移；生产全写入口接入仍须单独确认。

实施记录（2026-10-22）：

- 新增 `routes/growthTaskCompletionMutation.js` 工厂，仅提供 PATCH/DELETE；固定网关身份认证，
  委托既有 edit/remove 事务服务，统一 200 成功投影/公共 errorHandler。没有生产 import/mount，
  生产隔离测试新增该文件的模块排除断言；没有修改 mutation service、schema 或旧路由。
- 先写 HTTP 测试：首次 38/38 失败，均因新工厂模块不存在，退出码 1，4.975 秒；
  `/tmp/lms-t1-mutation-http-red.json`、`.log`。这是新适配器缺失的红灯，不算既有业务缺陷。
- 添加最小工厂后 38/38 通过，退出码 0，5.291 秒；`/tmp/lms-t1-mutation-http-green.json`、`.log`。
  随后补两条真实在途请求的事务屏障、错误路径签名和 sync/async 异常脱敏，总计新增 44 用例。
- 定向命令：`npm run test:family-regression -- --runTestsByPath backend/services/homework-service/__tests__/services/growthTaskCompletionMutationHttp.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionMutationService.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionThreeServiceHttp.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionIsolation.test.js backend/services/resource-service/__tests__/completionProtocolIsolation.test.js --json --outputFile=/tmp/lms-t1-mutation-http-focused.json`。
  5/5 套件、133/133 用例，零跳过，退出码 0，19.691 秒；对应 `.json`、`.log` 保留。

| 范围 | 验证 |
| --- | --- |
| 身份与范围 | 未签名/篡改/路径错配/信封重放拒绝；孩子、外家庭、离家家长和不存在任务不能绕过服务鉴权 |
| 校验与投影 | 共管可编辑；显式转换、单字段/全部字段转换失败、必填 null 与可选 null、空编辑；错误不被 owner pending 掩盖；恢复内部字段不公开 |
| 功能边界 | 材料附件、repeatRule、受保护字段拒绝；不开放清单编辑或材料编排 |
| 互斥 | 静态 owner/两类 pending 状态均拒绝；真实 completion claim 提交后暂停时，PATCH/DELETE 拒绝且不清锁；真实确认 intent 提交后、远端发星前，归档拒绝 |
| 软删除与审计 | pending 取消保留首次 cancelledAt；completed/confirmed 归档保留证据、版本、完成/确认审计及账本；原完成命令仍重放旧成功投影 |
| 故障恢复 | 公开 PATCH/DELETE 提交后断响应；edit/remove 两阶段各覆盖事务内回滚与提交后抛错，重建服务后重读当前状态；编辑重试前已完成则拒绝 |
| 错误契约 | 事务未知为 503 MEDIA_REFERENCE_PENDING；待发星归档为 409 STAR_AWARD_PENDING；非预期异常统一脱敏 500 |

验证边界：loopback homework 与既有 progress HTTP 共享临时 Mongo 连接；完成走无图片路径，
媒体依赖一旦调用即报错，不宣称本批验收媒体上传/引用释放。故障是测试层事务后抛错/HTTP 断响应，
不是 Mongo 网络或进程崩溃演练。编辑赋值重试可能再次递增 __v，不承诺逐请求恰好一次；取消重试不改首次时间。
独立检查及自审修订：

- 独立只读审查未发现新增 router 的功能缺陷，但发现测试保护 P2：`all casts` 夹具混入不允许
  编辑的 actualMinutes，会先被字段白名单拒绝而误绿，不能证明多字段全部转换失败。
- 用真实 parseGrowthTaskPatch 复核旧夹具，“必须先通过字段解析”的断言失败，退出码 1，
  `/tmp/lms-t1-mutation-http-cast-fixture-red.log`；这是测试夹具错误，不是业务转换缺陷。
- 改为仅允许编辑的 estimatedMinutes/targetAmount；单字段/多字段两例增加透传 spy，确认真实
  Task.castObject 被调用一次、输入与请求一致、实际抛错，且每个选中字段均是 CastError。
  spy 不替换实现，finally 恢复；真实 parser/cast 的纯内存复核已通过，两例确实到达目标路径。
- 新 HTTP 互斥测试覆盖意图已提交且请求仍在途的顺序；第八批已有最终 owner/版本 CAS 和事务
  竞争回归仍保留，不把这两条 HTTP 屏障测试说成穷尽所有提交交错。
最终验证与自审（2026-10-22）：

- Node v22.23.3 执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-mutation-http-family.json`：
  103/103 套件、1748/1748 用例，零跳过，退出码 0，224.616 秒；对应 `.json`、`.log` 保留。
  原 1704 用例全部保留，仅新增 44；清单比较仅规范化既有两个标题的动态 deletedAt/operationId。
- 时间边界：该全量运行中的新套件在上述 CastError 测试保护修订前已加载；不能作为补强后的全量证据。
  补强仅改变新测试的夹具与断言，没有改业务实现或生产装配。
- 修订后按相同五套件定向命令，报告改为 `/tmp/lms-t1-mutation-http-final-focused.json`：
  5/5 套件、133/133 用例，零跳过，退出码 0，21.477 秒；对应 `.json`、`.log` 保留。
  44 个 HTTP 用例含真实 cast 路径断言全部通过；同时覆盖原服务 61、三服务组合 19、两侧生产隔离 9。
- 自审确认：真实 cast 调用及全部字段错误断言有效；路由仅认证/转发，业务授权、校验及 CAS 仍由
  既有事务服务负责；两条真实请求屏障均在事务提交后暂停，并在 finally 释放/等待，未留悬挂请求。
  公开丢响应与事务结果未知均由持久状态恢复，首次取消/确认审计不改；未发现本批剩余可确认缺陷。
  本批新测试保护 P2 修订完成，等待用户复审，不自行关闭第十六批。
- 新工厂/测试语法检查、文档门禁及 git diff --check 通过；无生产路由接入、schema/索引迁移、
  提交、推送、部署或真实数据操作。生产隔离排除项覆盖新工厂。
- 原 `/tmp/lms-t1-star-http-family.json`、`.log` 的 knowledgePoints socket hang up 失败仍保留
  （100/101 套件、1684/1685 用例通过）；更早 growthTasks socket hang up 证据亦不覆盖。
  socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 保持 OPEN，不推定同根因或已修复。
  T1 IN_PROGRESS，全量稳定性门禁不关闭；生产全写入口接入仍须单独确认。

第十六批复审关闭记录（2026-10-22）：

- 用户复审通过，授权关闭第十六批及多字段转换测试 P2；不扩展为生产接入或 T1 总门禁批准。
- 复审确认鉴权/错误契约、最终 owner/版本 CAS、丢响应/事务未知恢复及首次取消/确认审计闭环。
  单字段/多字段夹具均进入真实 cast，逐字段 CastError 断言有效，不再以白名单提前拒绝误绿。
- 复审命令为 family-regression 的 runTestsByPath，范围为 MutationHttp、MutationService、
  ConfirmationService、ThreeServiceHttp、homework Isolation、resource completionProtocolIsolation 六套件。
  `/tmp/lms-t1-mutation-http-rereview.json`、`.log`：6/6 套件、166/166 用例，零跳过，退出码 0，28.346 秒。
  文档门禁和 git diff --check 通过；复审未重跑全量，既有全量结果的时间边界不变。
- socket hang up 及两项偶发 401 保持 OPEN；生产路由未接入，全量稳定性门禁不关闭。

### 18.20 第十七批：带完成图片的任务编辑/取消归档组合验收

状态：第十七批及首次确认审计测试 P2 经用户复审通过并关闭；生产未接入，T1 IN_PROGRESS。

分批裁定：补齐第十六批无图片路径与第十五批真实三服务链路之间的组合缺口，
在现有 ThreeServiceHttp 测试应用挂载独立 mutation router；不增加新的业务服务或生产开关。
验证真实 prepare/commit/unbind 丢响应时编辑/删除不能清锁或帮助恢复，原命令恢复后才可归档；
验证混合换图后的完整引用集合、精确绑定代次、首次确认审计、账本以及归档丢响应重放。
范围不包含材料/清单编辑、媒体上传、物理删除或生产全写入口切换。
风险/回滚：仅合成数据、loopback HTTP 与临时副本集；撤回本批测试装配和文档即可回滚，
无 schema/索引迁移或真实数据操作。三项稳定性风险及全量门禁继续保留。

实施与定向验证（2026-10-22，Node v22.23.3）：

- 扩展既有 `growthTaskCompletionThreeServiceHttp.test.js`，新增 13 个用例；原 19 个用例保留。
  新增 helper 读取完整资产/引用/远端和本地 operation/账本快照及调用计数，
  混合换图显式断言 A released/旧代次、B bound/旧代次、C bound/新代次，不能只检查目标数组。
- 先运行新增测试，测试 app 尚无 mutation 装配：13/13 失败，既有 19 用例按名称筛选未执行，
  退出码 1，7.845 秒；`/tmp/lms-t1-mutation-media-red.json`、`.log`。
  失败来自 PATCH/DELETE 404（断响应用例也因 404 未断开），不是业务事务错误。
- 仅向测试 app 注入真实 mutation service/router，服务重建同步重建该实例；业务源码未修改。
  无名称筛选重新执行本套件：32/32 通过，零跳过，退出码 0，10.443 秒；
  `/tmp/lms-t1-mutation-media-green.json`、`.log`。
- 定向命令：`npm run test:family-regression -- --runTestsByPath backend/services/homework-service/__tests__/services/growthTaskCompletionThreeServiceHttp.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionMutationHttp.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionMutationService.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionStarHttp.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionIsolation.test.js backend/services/resource-service/__tests__/completionProtocolIsolation.test.js --json --outputFile=/tmp/lms-t1-mutation-media-focused.json`。
  6/6 套件、171/171 用例，零跳过，退出码 0，28.490 秒；对应 `.json`、`.log` 保留。

| 验证点 | 新增测试 |
| --- | --- |
| 媒体恢复互斥 | prepare/commit/unbind 真实成功后丢响应，PATCH/DELETE 503；GET 无副作用；原命令恢复后才归档，引用/映射代次正确 |
| 软归档及重放 | completed/confirmed × 正常/公开 DELETE 丢响应；归档保留引用、完成/确认审计，两个历史完成命令仍重放固定结果 |
| 发星未知与共管 | 真实星星账本已写、响应丢失时归档 409；离家家长 403，当前家长接续后归档，首次确认审计及唯一账本不变 |
| 顺序与权限 | 取消先胜不产生图片 operation；编辑先胜后完成/确认/归档保留新值；外家庭、同家庭其他孩子、离家家长不能修改已有图片任务 |

验证边界：本批只扩展独立集成测试，不新建业务 API，不表示完整生产入口已实现或获准。
媒体资产为合成记录，三服务 HTTP 共用测试进程与临时副本集，未演练真实上传、独立进程重启、
数据库 failover 或隐私物理删除；`rebuild` 仅重建应用服务实例。软归档保留引用符合现行契约。

自审与测试保护修订：

- 独立只读审查发现本批测试 P2：首次确认审计仅与之前快照比较，若快照本身错写确认人或遗漏
  反馈，测试仍可能通过。该发现针对测试保护，不代表已发现业务服务写错审计。
- 新增首次审计确定值断言：confirmedByParentId 必须为实际首次确认的共管家长，反馈为首次输入，
  confirmedAt 等于注入的确认时钟；恢复前推进时钟，现有前后快照断言继续保护首次时间不被重写。
  覆盖 confirmed 归档矩阵及真实发星丢响应/共管接续，不改业务服务。
- 临时仅在测试夹具中把已确认任务的 confirmedByParentId 改为错误家长，正常及丢响应两条归档
  用例均在新增确定值断言处失败：2 failed、30 按名称筛选未执行，退出码 1，4.131 秒；
  `/tmp/lms-t1-mutation-media-audit-negative.json`、`.log`。临时故障注入已撤回，不保留旁路或环境开关。
- 首轮全量 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-mutation-media-family.json`：
  103/103 套件、1761/1761 用例，零跳过，退出码 0，230.285 秒；对应 `.json`、`.log` 保留。
  该轮组合套件在上述审计断言补强前已加载，仅保留为中间证据，最终版本另行全量验证。

最终全量验证及用户复审关闭（2026-10-22）：

- 审计断言补强及临时故障撤回后的完整命令：`npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-mutation-media-final-family.json`。
  Node v22.23.3，103/103 套件、1761/1761 用例，零失败/跳过，退出码 0，220.236 秒；
  对应 `.json`、`.log` 保留，包含最终版本三服务组合 32/32 和两侧生产隔离用例。
- 与第十六批清单比较，原 1748 用例全部保留，仅新增 13；仅规范化两个既有标题中的运行时日期/UUID。
  文档门禁及 git diff --check 通过。此次最终结果不再使用审计补强前的中间全量充当最终证据。
- 用户复审确认媒体恢复互斥、完整引用及精确代次、归档丢响应、共管发星恢复及首次确认审计闭环；
  审计测试 P2 的确定值断言及负向探针有效，未发现新增可确认缺陷，授权关闭第十七批及该 P2。
- 关闭仅限本批；生产未接入，T1 IN_PROGRESS。socket hang up、STAB-T1-MEDIA-401、
  STAB-T1-GROWTHLOGS-401 继续 OPEN，历史失败证据保留，不关闭全量稳定性门禁。

### 18.21 第十八批：homework 完成协议只读启用前预检

状态：用户复审通过，第十八批及三项审查问题关闭；不连接真实数据库、不接入生产启动或路由，T1 IN_PROGRESS。

分批裁定：落实 API §14.7 的本地唯一索引与远程映射启用条件。模型声明和测试自动建索引
不能证明实际部署具备约束，因此增加独立显式调用的本地预检，不继续扩大 HTTP 组合矩阵。
范围仅 homework 自有 GrowthTaskCompletionOperation 集合：事务能力、实际业务/远程唯一索引、
TTL 禁止、非法/缺失 remoteOperationId，以及重复业务键/远程映射。额外更窄的唯一约束也须拒绝，
避免误把公开 UUID 变成跨 actor 全局唯一。等价索引不依赖名称，隐藏索引仍可实施唯一约束。
调用者必须显式声明已停写；该声明不代替运维停写措施，也不保证检查后没有索引或数据变化。
失败仅返回固定问题码，不输出家庭/孩子/命令标识、数据库地址或原始错误。
预检只读，不 init/syncIndexes、不建集合/索引、不修映射或删除终态；每条服务端查询 maxTimeMS=5000，
不允许聚合落盘。这不代替调用者的连接/选主超时或整个运维步骤的超时控制。
风险/回滚：仅临时副本集测试；撤回新增模块即可，无数据回滚。resource 侧预检、两端备份恢复、
受保护日志介质及生产切换仍待后续验收，本批通过不能证明映射从未被历史篡改。

实施及定向验证（2026-10-22，Node v22.23.3）：

- 新增独立 `services/growthTaskCompletionReadiness.js`，仅导入既有事务能力判断，不导入 Mongoose
  模型；以原生集合读实际索引和映射。没有生产 server/Gateway/路由装配或配置开关。
- 首次测试模块尚不存在：42/42 失败、零跳过，退出码 1，4.489 秒；
  `/tmp/lms-t1-readiness-red.json`、`.log`。实现后同套件 42/42 通过，退出码 0，5.924 秒；
  `/tmp/lms-t1-readiness-green.json`、`.log`。随后补齐真实 standalone、查询故障/限时和额外唯一索引场景，48 用例。
- 定向命令：`npm run test:family-regression -- --runTestsByPath backend/services/homework-service/__tests__/services/growthTaskCompletionReadiness.test.js backend/services/homework-service/__tests__/models/GrowthTaskCompletionOperation.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionService.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionIsolation.test.js backend/services/resource-service/__tests__/completionProtocolIsolation.test.js backend/common/services/__tests__/mongoTransaction.test.js --json --outputFile=/tmp/lms-t1-readiness-focused.json`。
  6/6 套件、167/167 用例，零跳过，退出码 0，20.286 秒；对应 `.json`、`.log` 保留。
  包含预检 48、模型 42、完成恢复 65、两侧生产隔离 9、共享事务 3。
- 成功只返回 `{ready:true,service:'homework-service',protocol:'task-completion-v1'}`。
  失败固定 code `COMPLETION_PROTOCOL_NOT_READY`，issues 为以下问题码，不携带冲突文档或标识：

| 问题码 | 阻断条件 |
| --- | --- |
| WRITES_NOT_PAUSED | 未显式确认已停写，任何数据库访问之前拒绝 |
| TRANSACTIONS_UNAVAILABLE | hello 失败或不具备可写副本集/事务前提；真实 standalone 负向测试 |
| OPERATION_COLLECTION_MISSING | 集合不存在，不自动创建 |
| COMMAND_SCOPE_INDEX_INVALID / REMOTE_MAPPING_INDEX_INVALID | 缺失或不完整的唯一约束，包括非唯一、稀疏、部分、错误键或非 simple 排序规则 |
| INDEX_BUILD_IN_PROGRESS | 索引仍在构建，不把尚未提交的 unique 规格当成生效约束 |
| UNEXPECTED_UNIQUE_INDEX | 额外 unique 或 prepareUnique 约束可能将公开 UUID 错误收紧为跨 actor 唯一 |
| OPERATION_TTL_FORBIDDEN | 任意 operation TTL 索引，不自动删除 |
| REMOTE_MAPPING_INVALID | 任一阶段缺失、非字符串、非规范小写 UUID 映射，包含空新增图片集合的命令 |
| COMMAND_SCOPE_DUPLICATE / REMOTE_MAPPING_DUPLICATE | 原生集合存在历史重复业务键/远程映射，不输出键值或修复 |
| READINESS_QUERY_FAILED | 索引/文档/聚合查询错误，保留失败状态且不泄漏原始驱动错误 |

测试验证实际临时索引（含等价异名/重排键/隐藏索引）、合法四阶段及同 UUID 异 actor、历史坏数据、
成功/失败前后文档和索引不变；只读 API 参数探针同时禁止写方法、建索引和模型 init。
生产隔离排除项覆盖新增模块。此批只校验本地 ledger 的上述前提，不宣称全 schema、
任务 pending 与远端状态交叉审计或历史篡改检测已经完成。

独立审查及自审修订：

- 独立只读审查指出 1 项 P1 与 2 项 P2：默认索引列表可能包含未完成构建的 unique 规格；
  额外 prepareUnique 也会拒绝新重复键；Mongo 正则 `$` 可接受最后一个换行。
  三项均在临时 MongoDB 中复现为错误 ready，通过负向断言报错，非仅凭文档推断。
- 新负向测试：独立临时副本集用 failpoint 暂停真实索引构建；真实 collMod 设置额外窄键
  prepareUnique 并证明跨 actor 同 UUID 插入被拒绝；原生插入带尾随换行的映射。
  3/3 失败、48 按名称筛选未执行，退出码 1，5.099 秒；
  `/tmp/lms-t1-readiness-review-red.json`、`.log`。failpoint 仅临时测试进程启用，finally 释放并关闭实例。
- 改用原生 runCursorCommand 的 listIndexes/includeBuildUUIDs，识别构建中包装并拒绝；完整消费游标，
  成功/失败均关闭，不退回缺少构建信息的 helper。真实构建完成后再次检查可通过。
  同时识别 prepareUnique，用绝对结束负向前瞻拒绝尾随字符；业务模型和生产装配不变。
- 补游标多批读取及失败关闭，修订后预检 53/53 通过，零跳过，退出码 0，9.211 秒；
  `/tmp/lms-t1-readiness-review-green.json`、`.log`。
- 自审补充：所有预检读取显式使用 primary，避免继承调用连接的次节点读偏好；两条参数断言先红
  （2 failed、51 按名称筛选未执行，退出码 1，3.203 秒），见 `/tmp/lms-t1-readiness-primary-red.json`、`.log`。
  这验证读取选项，不宣称已演练有复制延迟的多节点故障。
- 修订前首轮全量：104/104 套件、1809/1809 用例，零跳过，退出码 0，233.638 秒；
  `/tmp/lms-t1-readiness-family.json`、`.log`。该轮在上述修订前加载预检套件，只保留为中间证据。

语义依据：[MongoDB listIndexes](https://www.mongodb.com/docs/manual/reference/command/listindexes/)
说明会返回构建中索引；[4.4 实现](https://github.com/mongodb/mongo/blob/r4.4.29/src/mongo/db/catalog/list_indexes.cpp)
和 [7.0 实现](https://github.com/mongodb/mongo/blob/r7.0.14/src/mongo/db/catalog/list_indexes.cpp)
支持 includeBuildUUIDs 构建信息；[prepareUnique 官方说明](https://www.mongodb.com/docs/manual/core/index-unique/convert-to-unique/)
确认转换准备阶段已阻止新重复键。实际负向测试使用测试依赖默认 MongoDB 7.0.14；未声称完成 MongoDB 4.4 实机矩阵。

- 最终定向回归沿用上述六套件命令，报告改为 `/tmp/lms-t1-readiness-final-focused.json`：
  6/6 套件、172/172 用例，零跳过，退出码 0，23.188 秒；对应 `.json`、`.log` 保留。
  预检 53/53，包含真实索引构建阻断及完成后恢复 ready、prepareUnique、尾随换行、主节点读取选项、
  游标多批读取/关闭。其余原有 119 个相关用例仍保留。
- 修订后自审：构建信息通过真实游标命令取得，不被 driver helper 丢弃；游标任何终结均关闭，
  不支持命令或读取失败均阻断且脱敏；不增加跨服务读取、写数据库或生产挂载。
  三项发现已修订并通过负向/正向验证，等待用户复审，不自动关闭本批发现或第十八批。

最终全量验证（2026-10-22）：

- Node v22.23.3，命令：`npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-readiness-final-family.json`。
  104/104 套件、1814/1814 用例，零失败/跳过，退出码 0，252.401 秒；对应 `.json`、`.log` 保留。
  此结果来自三项修订及显式 primary 读取后的最终代码，不使用修订前全量作为最终证据。
- 对比第十七批最终报告，原 1761 用例全部保留，仅新增预检 53；清单比较仅规范化两个既有
  用例标题中的运行时日期/UUID。包含两侧生产隔离及全部完成协议相关回归。
- 新服务/测试语法检查、文档门禁、git diff --check 通过。自审未发现本批剩余可确认缺陷；
  只读预检及三项审查修订等待用户复审，未自行关闭。
- 没有生产启动/路由接入、真实数据读写、索引迁移、提交、推送或部署；撤回本批独立模块和
  测试即可回滚，不修改既有 ledger。resource 预检及实际 MongoDB 4.4/备份恢复矩阵继续待办。
- 历史 `/tmp/lms-t1-star-http-family.json`、`.log` 的 knowledgePoints socket hang up 和
  `/tmp/lms-t1-material-replay-family.json`、`.log` 的 growthTasks socket hang up 失败仍保留。
  socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 均 OPEN，不推定同源或已修复；
  T1 IN_PROGRESS，全量稳定性门禁不关闭，生产接入仍需单独确认。

第十八批复审关闭（2026-10-22）：用户明确批准关闭本批以及构建中索引 P1、prepareUnique P2、
UUID 尾随换行 P2。复审重新执行六套件：172/172 用例、6/6 套件、零失败/跳过，退出码 0，
25.166 秒；证据 `/tmp/lms-t1-readiness-rereview.json`、`.log`。文档门禁和 diff 检查通过。
此前最终全量 104/104、1814/1814 为实施阶段证据，复审未重新执行全量；不据此关闭稳定性门禁。

### 18.22 第十九批：resource operation 账本只读预检

状态：用户复审通过，第十九批及相关审查问题关闭；独立显式调用，不挂载生产启动或路由，T1 IN_PROGRESS。

分批裁定：延续 API §14.7，检查 resource 自有 MediaReferenceOperation 集合的事务前提、
实际完整唯一索引、构建状态、额外 unique/prepareUnique、TTL、重复作用域，以及持久命令的
身份、引用集合/摘要、版本和租约/终态字段一致性。过期 PREPARED 是可恢复状态，不自动过期或拒绝。
使用原生只读 API，不导入模型；调用方必须保持停写，读取指定 primary。固定问题码，不返回行或原始错误。
本批不验证 MediaReference/删除凭证/墓碑之间的一致性、日志介质、跨服务映射或备份恢复，
不证明合法格式的历史数据未被改写；不能以单账本 ready 解锁生产。连接与总步骤限时由调用方负责。
风险/回滚：仅在临时 MongoDB 测试，不操作真实数据；撤回独立模块及测试即可，无数据回滚。

实施及定向验证（2026-10-22，Node v22.23.3）：

- 新增 `resource-service/services/mediaReferenceOperationReadiness.js`，原生索引游标使用
  includeBuildUUIDs；要求完整、非部分/稀疏、simple 排序规则的 scope 唯一索引，允许异名、
  重排键及隐藏的等价索引，拒绝额外 unique/prepareUnique 与任意 TTL。
- 投影读取最小恢复字段，逐批流式检查，不收集全账本至数组；索引和文档游标均 finally 关闭。
  服务端查询 maxTimeMS=5000，聚合不落盘，不承诺整个连接或运维步骤五秒结束。
- 规范 UUID/摘要拒绝尾随字符，BSON ObjectId 校验不做字符串隐式转换；引用必须为 1..10 个
  不重复的 completionMediaIds 条目，顺序与服务规范化一致，重新计算 SHA-256 校验 referenceSetHash。
  commandHash 只校验格式，不声称在缺少原始业务命令时可以重算或证明其真实性。
- PREPARED 要求有效租约且无终态时间/失败码；COMMITTED/ABORTED 要求有效终态时间且无租约，
  仅 ABORTED 要求固定格式失败码；版本为非负安全整数。过期 PREPARED 原样保留，不续租/恢复。
- 返回 `{ready:true,service:'resource-service',protocol:'task-completion-v1',scope:'operation-ledger'}`；
  错误固定 `MEDIA_OPERATION_PROTOCOL_NOT_READY`，不回传原始异常或数据。

| 问题码 | 阻断条件 |
| --- | --- |
| WRITES_NOT_PAUSED | 未显式确认停写，在任何数据库访问之前拒绝 |
| TRANSACTIONS_UNAVAILABLE | 缺失连接、hello 失败或不具备可写副本集/会话/协议版本前提 |
| OPERATION_COLLECTION_MISSING | 集合不存在，不自动创建 |
| OPERATION_COLLECTION_COLLATION_INVALID | resource 账本默认非 simple，运行时查询与唯一索引的身份比较语义可能不一致 |
| COMMAND_SCOPE_INDEX_INVALID | 缺少已生效的完整业务 scope 唯一约束 |
| INDEX_BUILD_IN_PROGRESS | 索引尚在构建，不能以 unique 规格代替生效约束 |
| UNEXPECTED_UNIQUE_INDEX | 额外 unique/prepareUnique 约束收紧合法业务作用域 |
| OPERATION_TTL_FORBIDDEN | operation 账本存在 TTL |
| OPERATION_IDENTITY_INVALID | BSON 身份、资源类型/字段、UUID 或命令摘要格式错误 |
| OPERATION_REFERENCES_INVALID | 引用类型、数量、唯一性、字段、规范顺序或摘要错误 |
| OPERATION_STATE_INVALID | 状态、版本、租约、终态时间或失败码组合错误 |
| COMMAND_SCOPE_DUPLICATE | 历史重复业务 scope，不返回冲突身份或自动修复 |
| READINESS_QUERY_FAILED | 查询、游标迭代或关闭失败，失败状态不降级为 ready |

测试与自审补强：

- 先写 70 个用例，模块未实现时 70/70 失败、零跳过，退出码 1，3.725 秒，
  `/tmp/lms-t1-resource-readiness-red.json`、`.log`；实现后 70/70 通过、零跳过，退出码 0，
  9.086 秒，`/tmp/lms-t1-resource-readiness-green.json`、`.log`。
- 真实临时 MongoDB 校验 standalone 拒绝、索引构建 failpoint 阻断及完成后通过、collMod
  prepareUnique 的实际拒绝插入、重复历史数据、原生坏行、合法三状态和跨作用域复用 UUID。
- 自审发现 P2：仅 `_bsontype` 标签可能把普通对象误判为 ObjectId。首次反例在客户端 BSON
  序列化时失败（`/tmp/lms-t1-resource-readiness-type-red.json`、`.log`），不计为有效复现。
  改由 MongoDB `$arrayToObject` 生成普通对象后，坏数据真实落库且预检错误 ready；负向断言
  失败、其余 73 用例按名称筛选未执行，退出码 1，2.876 秒，
  `/tmp/lms-t1-resource-readiness-type-repro.json`、`.log`。修订为同时校验 BSON 方法与十六进制身份。
- 补文档游标后续批次坏行、索引/文档 close 失败、完整游标消费及无写入/无模型初始化断言。
  补强后七套件 262/262、零跳过，退出码 0，28.549 秒，
  `/tmp/lms-t1-resource-readiness-focused.json`、`.log`。
- 再补真实协议事务产物验收：通过现有 prepare/commit/abort 服务生成规范记录，预检接受三状态，
  过期 PREPARED 及媒体引用保持不变。最终预检 75 用例；七套件 263/263、零失败/跳过，
  退出码 0，26.603 秒，`/tmp/lms-t1-resource-readiness-final-focused.json`、`.log`。
  定向命令：`npm run test:family-regression -- --runTestsByPath backend/services/resource-service/__tests__/mediaReferenceOperationReadiness.test.js backend/services/resource-service/__tests__/mediaReferenceOperationModel.test.js backend/services/resource-service/__tests__/mediaReferenceOperationService.test.js backend/services/resource-service/__tests__/completionProtocolIsolation.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionReadiness.test.js backend/services/homework-service/__tests__/services/growthTaskCompletionIsolation.test.js backend/common/services/__tests__/mongoTransaction.test.js --json --outputFile=/tmp/lms-t1-resource-readiness-final-focused.json`。
- 生产隔离排除项加入新模块；无 server/Gateway/生产路由改动。语法、文档门禁和 diff 检查通过。
  使用临时 MongoDB 7.0.14；不声称完成 MongoDB 4.4 实机、复制延迟或故障切换矩阵。
- 本批及新发现 P2 修订等待用户复审；三项既有稳定性问题保持 OPEN，不关闭 T1 或全量稳定性门禁。

独立只读审查与修订：

- 审查指出两个 P2 及一个测试保护缺口：投影排除 `_id`，会放行无法通过终态 hydrate/CAS 的
  非 ObjectId 主键；聚合继承集合默认 collation，可能与已认可的 simple 唯一约束不一致；
  模型已导入后才安装 init spy，不能证明模块冷加载不导入模型。
- 增加真实原生数据用例：字符串 `_id` 落库且 hydrate 终态校验失败，旧预检错误 ready；
  默认 numericOrdering 的集合配 simple scope 唯一索引，两条不同规范 UUID 可插入，但默认查询
  将它们视为相等，旧预检误报重复，空集合则错误 ready。
  `/tmp/lms-t1-resource-readiness-review-red.json`、`.log`：3 失败、1 冷加载测试通过、75 按名称筛选未执行，
  退出码 1，3.215 秒。三条失败均抵达预检断言，不是环境或数据准备失败。
- 修订：投影并检查 `_id` 原生身份，不对外返回标识；原生 listCollections 检查集合默认排序规则。
  裁定采用明确拒绝非 simple 默认值，不仅给重复聚合加 simple：现有业务恢复查询也继承默认值，
  只修聚合会继续放行不安全的运行时查询。返回 OPERATION_COLLECTION_COLLATION_INVALID，
  不误报重复、不自动迁移。默认未配置或 simple 均符合原生协议身份语义。
- 补集合元信息读取/关闭失败与参数断言；冷加载测试启动独立 Node 进程，在首次 import 前拦截
  models/Mongoose 依赖，并验证故意加载 mongoose 确实被拦截，避免模块缓存掩盖导入副作用。
- 修订后定向沿用七套件命令，输出 `/tmp/lms-t1-resource-readiness-review-focused.json`、`.log`：
  7/7 套件、269/269 用例（预检 81），零失败/跳过，退出码 0，27.688 秒。
- 修订前全量 `/tmp/lms-t1-resource-readiness-family.json`、`.log`：105/105 套件、1889/1889 用例，
  零失败/跳过，退出码 0，238.880 秒。该轮在上述独立审查修订前加载预检，只保留为中间证据。
- 修订后自审：集合元信息、索引、文档三类游标均在 finally 关闭；读取失败或关闭失败均脱敏阻断；
  默认排序规则限制同时保护预检和既有运行时身份查询，主键校验覆盖后续终态 CAS。
  未增加生产挂载、真实数据迁移或跨服务数据库访问；本批自审 P2、两项审查 P2 与冷加载保护补强
  均已修订，等待用户复审，不自行关闭第十九批。

最终验证（2026-10-22）：

- Node v22.23.3，命令 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-resource-readiness-final-family.json`。
  105/105 套件、1895/1895 用例，零失败/跳过，退出码 0，249.451 秒；对应 `.json`、`.log` 保留。
  该轮在 `_id`、默认 collation、冷加载与元信息游标修订后运行，不使用修订前全量代替。
- 与第十八批最终全量清单比较，原 1814 用例全部保留，仅新增 resource 预检 81 用例；
  比较仅规范化三个既有用例标题里的运行时 UUID/日期（非法映射数组、deletedAt、非法确认 UUID）。
  无删减或跳过旧用例，生产隔离测试仍通过。
- 新模块与测试语法、文档门禁、git diff --check 通过。自审及独立审查发现的修订均有针对性
  反例和回归保护；最终自审未发现本批剩余可确认缺陷，仍等待用户复审，不自动关闭本批问题。
- 无生产路由/启动挂载、真实数据修改、索引迁移、提交、推送或部署。撤回本批独立模块、测试
  及测试清单项即可回滚，不修改业务数据。resource 单账本 ready 不替代跨集合、日志或备份恢复验收。
- 已核实两份历史失败报告仍保留：`/tmp/lms-t1-star-http-family.json`、`.log` 的 knowledgePoints
  socket hang up，以及 `/tmp/lms-t1-material-replay-family.json`、`.log` 的 growthTasks socket hang up。
  socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 均 OPEN，不推定同源或已修复；
  T1 IN_PROGRESS，全量稳定性门禁不关闭，生产接入仍需单独确认。

第十九批复审关闭（2026-10-22）：用户批准关闭本批、BSON 伪装身份 P2、账本 `_id` P2、
默认 collation P2 及冷加载测试保护缺口。复审七套件 269/269，零失败/跳过，退出码 0，36.284 秒；
`/tmp/lms-t1-resource-readiness-rereview.json`、`.log`。文档门禁和 diff 检查通过。
实施阶段最终全量 105/105 套件、1895/1895 用例为已有证据，复审未重跑全量，不据此关闭稳定性问题。

### 18.23 第二十批：隐私删除证据跨集合只读预检

状态：用户复审通过，第二十批及 P1/P2、相关测试缺口关闭；独立模块，不挂载生产启动或路由，T1 IN_PROGRESS。

分批裁定：在第十九批 operation 账本前提之上，增加 resource 自有墓碑、精确代次删除凭证、
媒体及当前引用的一致性检查。成功 scope 为 privacy-evidence，不等于完整 resource 发布许可。
先检查四个相关集合实际索引及默认排序规则，再按最小字段投影流式检查关联；不读取存储路径。
调用者必须保证停写，跨集合检查不是在线事务快照。不导入模型、不自动建索引、不写数据库，
不调用日志持久化或存储删除。撤回独立模块、测试及测试清单项即可回滚，无真实数据迁移。

契约与边界：

- 四个集合必须存在且默认 simple；预期唯一索引必须生效且完整，拒绝构建中、额外
  unique/prepareUnique、部分/稀疏约束和 TTL；不使用 autoIndex 修复部署状态。
- 墓碑验证原生身份、actor/role、purpose/reason 与删除时间；student actor 必须等于 child。
  仍存在的媒体必须带新协议删除标记，状态/家庭/孩子/删除时间与墓碑一致。
- 每份凭证对应同媒体/家庭/孩子的墓碑，以及 scope、绑定代次和引用集合均匹配的 COMMITTED
  operation。未清理时当前引用须为相同代次的隐私 released，释放时间与凭证相同。
- 同一完整 scope/media 的不同绑定代次凭证为可判定冲突，清理后仍以
  RECEIPT_GENERATION_CONFLICT 阻断；跨任务合法多凭证不受影响，不变更现有索引。
- 对墓碑涉及的全部当前引用做检查；整组 ABORTED 释放和正常解绑不伪装为删除凭证，
  无绑定删除不要求凭证。媒体保留清理后允许 asset/reference 均缺失，历史终态/凭证/墓碑仍保留。
- 从新协议媒体标记及隐私释放引用反向检查证据存在，不能只从墓碑/凭证出发；旧无标记、
  无新协议隐私释放引用的删除记录兼容，不自动升级或伪造证据。
- 仅数据库证据一致性，不验证日志介质已经持久化或文件已删除；日志确认失败但数据库删除
  已提交的状态可以通过本检查，必须由独立日志/恢复门禁继续阻断发布。
- 非删除媒体的全部活动引用、历史合法格式篡改、跨服务映射及备份恢复不在本批证明范围。
  生产路由接入仍需单独确认，socket hang up 与两项偶发 401 继续 OPEN，T1 IN_PROGRESS。

实现与验证记录（2026-10-22，Node v22.23.3）：

- 新增 `completionPrivacyReadiness.js` 与 84 条测试，纳入 resource-family 标准测试清单；
  生产隔离测试检查服务器冷加载没有引入此模块。未变更服务器、生产路由或数据库 schema。
- 原生查询仅访问 resource 自有五个集合，以 primary、maxTimeMS 和最小投影读取；
  集合元信息、索引及数据流游标在 finally 关闭。异常只返回固定问题码，不泄露原始错误、
  家庭/孩子/媒体标识或存储路径。失败关闭游标仍阻断；冷加载独立进程拒绝 Mongoose/model 导入。
- 原始 TDD 红灯 `/tmp/lms-t1-privacy-readiness-red.json`、`.log`：缺失模块，70 失败，退出码 1，
  3.005 秒。初版 `/tmp/lms-t1-privacy-readiness-green.json`、`.log`：70/70，退出码 0，26.190 秒。
- 自审 P2：仅从墓碑/凭证出发，会漏掉标记与证据均丢失但仍残留的隐私 released 引用。
  补原生坏数据反例 `/tmp/lms-t1-privacy-readiness-reverse-red.json`、`.log`：1 失败、
  70 按名称筛选未执行，退出码 1，2.839 秒，失败为预检错误返回 ready。增加反向引用扫描修复；
  `/tmp/lms-t1-privacy-readiness-focused.json`、`.log`：81/81，退出码 0，30.763 秒。
- 初次关联六套件 `/tmp/lms-t1-privacy-readiness-regression.json`、`.log`：6/6、317/317，
  零失败/跳过，退出码 0，55.645 秒。此轮早于独立审查修订，仅保留为中间证据。
- 独立审查 P1：保留清理后，若同一完整 scope/media 有两个 COMMITTED 历史代次及两份删除
  凭证，原预检逐份校验会误放行，而实际 references status 抛 MEDIA_OPERATION_INCONSISTENT。
  原生 MongoDB 反例 `/tmp/lms-t1-privacy-readiness-generations-red.json`、`.log`：1 失败、
  1 通过、81 按名称筛选未执行，退出码 1，4.122 秒。失败抵达预检断言，并非环境/夹具失败。
  采用完整 scope/media 下排除当前 bindingOperationId 的只读冲突查询，保留跨任务合法凭证。
- 同时补两个审查测试缺口：真实 A 正常解绑后重绑 B、另一个任务仍绑定、第三任务已解绑，
  删除只产生 B 与第二任务的精确凭证；清理前后均通过预检，清理后实际查询每一历史 operation
  和当前 references，旧代次/普通解绑无凭证。注入冲突旧代次后，预检与实际恢复均拒绝。
- PREPARED 实际两媒体整组删除其中一个：两引用均 released、账本 ABORTED，另一媒体仍 active、
  无删除凭证；保留清理后执行 operation/references status 和重复 DELETE，终态、凭证及首次
  删除审计不变。另补清理后凭证媒体不在有效 operation 引用集合中的负向用例。
- 三种真实事务路径 PREPARED/COMMITTED/UNBOUND 均经过日志确认失败后重试及文件删除失败后
  重试，预检不调用日志/存储、不改变数据快照。日志与存储接口使用故障注入桩，仅证明数据库
  状态与恢复调用组合，不声称日志介质持久性或真实文件备份/恢复已验收。
- 审查修订后新增套件 `/tmp/lms-t1-privacy-readiness-review-focused.json`、`.log`：84/84，
  零失败/跳过，退出码 0，34.538 秒。随后强化整组删除在清理前的两引用断言，最终回归另列。

最终关联验证与自审：

- 命令：`npm run test:family-regression -- --runTestsByPath`，六套件为 resource 的
  `completionPrivacyReadiness`、`completionMediaPrivacy`、`mediaReferenceOperationReadiness`、
  `mediaReferenceOperationService`、`completionProtocolIsolation`，及 homework 的
  `services/growthTaskCompletionPrivacyHttp`（均为 `__tests__` 下的 `.test.js` 文件）。
  使用 `--json --outputFile=/tmp/lms-t1-privacy-readiness-final-focused.json`；对应 `.log` 保留。
  最终 6/6 套件、320/320 用例，零失败/跳过，退出码 0，59.153 秒。
- 最终自审复核正反向证据、清理后跨代次冲突、整组 ABORTED、正常解绑、真实重放及审计保留；
  当前未发现本批剩余可确认缺陷。自审 P2、独立审查 P1 与两项测试缺口已修订并有测试保护，
  等待用户复审，不自行关闭。未修改生产 server/Gateway，隔离与冷加载测试通过。
- 实际索引构建/prepareUnique 负向测试使用临时 MongoDB 7.0.14 副本集；没有对真实数据库操作，
  也不据此宣称 MongoDB 4.4 或生产环境验收通过。
- 最终家庭版全量命令：`npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-privacy-readiness-final-family.json`。
  106/106 套件、1979/1979 用例，零失败/跳过，退出码 0，272.830 秒；对应 `.json`、`.log` 保留。
  该轮在全部审查修订和整组断言补强后运行，不使用初版或中间结果替代。
- 与第十九批最终全量清单逐项比较，原 1895 用例全部保留，仅新增本批 84 用例，无删除/跳过；
  只规范化三个既有标题中的动态 UUID/日期（非法映射数组、deletedAt、非法确认 UUID）。
- 文档门禁、JS 语法与 git diff --check 通过；本批生产装配差异为空，隔离测试通过。
  既有未提交工作保留，未执行提交、推送、部署、真实数据修复或索引迁移。
- 已再次核实历史 `/tmp/lms-t1-star-http-family.json`、`.log` 的 knowledgePoints socket hang up
  与 `/tmp/lms-t1-material-replay-family.json`、`.log` 的 growthTasks socket hang up 失败报告仍保留。
  本轮通过不证明历史根因已解决：socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401
  继续 OPEN。T1 IN_PROGRESS，全量稳定性门禁不关闭，生产路由接入仍须单独确认。

第二十批复审关闭（2026-10-22）：用户批准关闭本批、反向证据 P2、清理后跨代次凭证冲突 P1
及真实组合/清理后重放测试缺口。复审六套件 320/320，零失败/跳过，退出码 0，58.329 秒；
`/tmp/lms-t1-privacy-readiness-rereview.json`、`.log`。文档门禁与 diff 检查通过。
复审核实实施阶段全量 106/106 套件、1979/1979 用例的报告，未重跑全量，不关闭三项稳定性问题。

### 18.24 第二十一批：完成作品引用只读一致性预检

状态：用户复审通过并批准关闭本批及测试保护缺口；独立显式调用，不接入生产，T1 IN_PROGRESS。

分批裁定：在 operation 和隐私证据预检上补齐 completionMediaIds 当前引用与媒体、账本的
双向一致性。只读扫描 resource 自有集合，调用者保证停写；不访问 homework 数据库、
不验证跨服务业务任务存在，不执行恢复/续租/解绑/清理或索引迁移。

- 当前引用必须有原生身份、规范代次、合法状态字段、同家庭/孩子的完成图片媒体和包含该项的 operation。
- PREPARED 必须保有完整原代次引用集合、逐项租约相同且媒体仍 active；到期但未恢复仍合法，预检不转换终态。
- bound 必须对应 COMMITTED；released 必须对应 COMMITTED 或 ABORTED，普通解绑不要求 release 命令账本，
  ABORTED 释放标识须为原代次，隐私释放交由前置证据检查保护。
- COMMITTED 历史集合允许当前引用由新代次持有，不要求重绑回旧代次；若当前引用缺失，
  必须为媒体和引用已清理且仍有同家庭/孩子墓碑。ABORTED 可能从未准备，不要求历史集合仍有媒体/引用。
- 非 completion 字段不纳入新增扫描，保留旧协议；无引用的活动媒体允许存在。
- 固定脱敏问题码、primary/限时投影读取、游标关闭及冷加载隔离；成功 scope 仅为 reference-consistency。
  日志介质、跨服务快照/备份恢复与生产切换仍另行验收。回滚撤回本批独立模块、测试和文档即可。

实施与阶段证据（2026-10-22，Node v22.23.3）：

- 新增独立 `completionReferenceReadiness.js` 和测试，纳入 resource-family 测试清单；
  生产隔离测试增加新模块禁入检查。原 operation/隐私预检、协议服务和生产 server/Gateway 不修改。
- 首组 52 用例 TDD 红灯 `/tmp/lms-t1-reference-readiness-red.json`、`.log`：模块缺失，
  52 失败、零跳过，退出码 1，2.974 秒；实现后 `/tmp/lms-t1-reference-readiness-green.json`、`.log`：
  52/52，退出码 0，4.694 秒。此红灯证明新能力尚未存在，不作为特定 bug 的复现证据。
- 补原生流式读取/关闭错误、查询错误脱敏、最小投影/无写入断言和三个真实事务生命周期，
  `/tmp/lms-t1-reference-readiness-focused.json`、`.log`：61/61，零失败/跳过，退出码 0，7.156 秒。
- 真实路径包含 prepare、commit、普通 unbind、重绑、过期但尚未恢复、显式 abort、整组隐私中止、
  保留清理和重复删除。各阶段预检前后快照不变，日志/存储调用数不变，首次删除审计不改写。
  预检不访问真实数据库；临时 MongoDB 副本集配合日志/存储桩，不宣称实际介质或部署验收完成。
- 初次关联七套件 `/tmp/lms-t1-reference-readiness-regression.json`、`.log`：7/7、381/381，
  零失败/跳过，退出码 0，71.287 秒；早于以下测试补强，仅保留为阶段证据。
- 独立审查未发现功能性误放行/误拒绝或读写隔离缺陷，指出 P3 测试保护缺口：
  现有反例不能独立保护“有墓碑但媒体尚存时，不得把当前引用缺失视为清理完成”的条件。
  本批补一条原生数据负例，先确认前置隐私预检允许此组合，再要求本预检拒绝；删除媒体后转为通过。
  `/tmp/lms-t1-reference-readiness-review-case.json`、`.log`：1 通过、61 按名称筛选未执行，
  退出码 0，3.037 秒。这是测试补强，不是已发现并修改了功能缺陷。
- 为证明保护有效，临时去掉 `asset ||` 条件，反例实际错误放行，
  `/tmp/lms-t1-reference-readiness-mutation-red.json`、`.log`：1 失败、61 按名称筛选未执行，
  退出码 1，3.023 秒；不是环境/夹具失败。运行结束即在 finally 恢复原条件，无变异残留。
  该缺口按清理门槛的合同保护处理，避免后续改动误报 ready；不扩展运行时实现。
- 最终关联命令 `npm run test:family-regression -- --runTestsByPath`，七套件为 resource 的
  `completionReferenceReadiness`、`completionPrivacyReadiness`、`completionMediaPrivacy`、
  `mediaReferenceOperationReadiness`、`mediaReferenceOperationService`、`completionProtocolIsolation`，
  及 homework 的 `services/growthTaskCompletionPrivacyHttp`（均为 `__tests__` 下的 `.test.js` 文件）。
  使用 `--json --outputFile=/tmp/lms-t1-reference-readiness-final-focused.json`；对应 `.log` 保留。
  最终 7/7 套件、382/382 用例，新增套件 62 用例，零失败/跳过，退出码 0，64.909 秒。
- 最终自审核对完整集合、精确作用域/代次、过期未恢复、历史重绑、普通解绑与隐私清理组合；
  冷加载隔离、查询错误脱敏、游标关闭与无写入断言均通过。未发现本批剩余可确认缺陷。
  独立审查测试缺口已补强，等待用户复审，不自行关闭第二十一批或其审查事项。
- 最终家庭版全量命令 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-reference-readiness-final-family.json`：
  107/107 套件、2041/2041 用例，零失败/跳过，退出码 0，278.530 秒；对应 `.json`、`.log` 保留。
  在测试补强及临时变异恢复后执行，不以阶段结果代替最终验证。
- 与第二十批最终报告比较，原 1979 用例全部保留，仅新增本批 62 用例，无删除/跳过。
  只规范化三个既有标题中的动态 UUID/日期（非法映射数组、deletedAt、非法确认 UUID）。
- 文档门禁、两个新增 JS 文件语法和 git diff --check 通过；生产 server/Gateway 没有本批差异，
  新模块只被测试显式调用，生产隔离测试通过。未提交、推送、部署或修改真实数据/索引。
- 历史 `/tmp/lms-t1-star-http-family.json`、`.log` 的 knowledgePoints socket hang up 与
  `/tmp/lms-t1-material-replay-family.json`、`.log` 的 growthTasks socket hang up 失败证据仍保留。
  socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 均 OPEN，不推定根因已修复。
  T1 IN_PROGRESS，全量稳定性门禁不关闭；生产路由接入仍需单独确认。

第二十一批复审关闭（2026-10-22）：用户批准关闭本批及媒体尚存清理门槛的测试保护缺口。
复审七套件 382/382，零失败/跳过，退出码 0，68.769 秒；
`/tmp/lms-t1-reference-readiness-rereview.json`、`.log`。文档门禁、语法与 diff 检查通过。
复审核实上一轮全量 107/107 套件、2041/2041 用例报告，未重跑全量。
本次关闭不包含三项稳定性问题、全量稳定性门禁、T1 或生产接入。

### 18.25 第二十二批：删除日志持久化故障与重启重试

状态：用户复审通过并批准关闭本批及同步等待测试 P2 保护缺口；不接入生产，T1 IN_PROGRESS。

范围与裁定：补齐 T1 隐私删除成功前日志持久性、TC-SL-PRIVACY-004 清理前日志确认的故障验证。
复用现有 journal 的独占临时文件、文件同步、硬链接发布及目录同步协议，补实际文件系统的
分阶段失败、并发和进程重启证据，以及删除/清理组合的拒绝与重试。发现实现问题时先复现再修复。
仅在受控临时目录与临时 MongoDB 副本集上使用合成数据，不改真实日志介质、权限、数据或索引。
不新增恢复写入脚本或生产装配；回滚仅撤回本批测试及文档，若产生实现修订须另记回滚范围。
真实断电、磁盘/NAS 持久性、独立日志完整性和跨服务旧快照恢复均不由本批证明。
socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 保持 OPEN，全量稳定性门禁不关闭。

实施与阶段证据（2026-10-22，Node v22.23.3）：

- 新增 `resource-service/__tests__/mediaDeletionJournal.test.js`，16 个测试纳入 resource-family。
  六个故障点为 parent sync、write、file sync、link 发布、临时文件 unlink、journal directory sync；
  除明确注入的系统调用失败外，实际使用临时文件，断言失败拒绝、句柄关闭、文件状态及新实例重试。
  覆盖同步顺序/成功确认等待、相同/冲突证据并发、两个子进程发布前后中断及重新启动。
  子进程以 42 退出模拟应用中断，不是断电测试；中断遗留 tmp 保留，不当作日志或自动清理。
- `completionMediaPrivacy.test.js` 新增 3 例：文件/目录同步失败贯穿删除、共管家长重试、保留清理、
  清理后重放；真实日志冲突阻断清理，不覆盖现有日志/首次数据库审计、不删除在线正文。
- `growthTaskCompletionPrivacyHttp.test.js` 新增 2 例：真实文件/目录同步错误通过真实 HTTP 返回脱敏 503，
  原签发内容 URL 和再次授权均 404，媒体正文暂保留；另一家长重试得到空 204，首次审计/精确凭证不变。
- 既有 journal、隐私删除、清理和 HTTP 实现无需修改；本批为已有契约的故障验证补齐，不重复实现持久化逻辑。
  第一轮 `/tmp/lms-t1-journal-focused.json`、`.log`：16/16，零失败/跳过，退出码 0，0.788 秒。
  关联四套件 `/tmp/lms-t1-journal-regression.json`、`.log`：4/4、84/84，零失败/跳过，退出码 0，13.368 秒。
- 保护性变异：临时将 journal 的 `await directory.sync()` 替换为无同步等待；
  `/tmp/lms-t1-journal-mutation-red.json`、`.log`：3 个套件、4 个测试因提前成功确认失败，
  73 个按名称筛选未执行，退出码 1，5.996 秒。真实 HTTP 断言实际观察到错误的 204 而非 503；
  非环境/夹具失败。测试后 finally 恢复原实现，没有变异残留，也不将变异描述为实际功能缺陷。
- 恢复后关联命令 `npm run test:family-regression -- --runTestsByPath`，四套件为 resource 的
  `mediaDeletionJournal`、`completionMediaPrivacy`、`completionProtocolIsolation`，及 homework 的
  `services/growthTaskCompletionPrivacyHttp`（均位于对应 `__tests__` 下，`.test.js`）。
  `/tmp/lms-t1-journal-final-focused.json`、`.log`：4/4、84/84，零失败/跳过，退出码 0，12.270 秒。
- 以上均为阶段证据，不能据此关闭本批或全量门禁；最终证据见下方补强后记录。
- 独立审查指出 P2 测试保护缺口：原 directory-sync 屏障只在进入同步时断言未完成，
  可能漏掉“调用 sync 但未 await，稍后提前确认”。因此将屏障扩展为 file-sync、publish、directory-sync，
  记录屏障完成前关闭句柄/发布/删除临时文件等依赖操作，不能只观察调用顺序。
  同时补 delete/cleanup 等待 journal 确认的服务层屏障、部分写入即退出及重启冲突证据拒绝。
  这是测试保护修订，不是运行时缺陷；不使用任意 sleep 判断异步步骤已完成。
- 修订后分别单独注入三个 fire-and-forget 变异，逐次恢复，避免多个变异相互影响：
  directory.sync 未等待：`/tmp/lms-t1-journal-directory-await-red.json`、`.log`，1 失败/18 按名称筛选未执行；
  删除 journal.persist 未等待：`/tmp/lms-t1-journal-delete-await-red.json`、`.log`，1 失败/33 按名称筛选未执行；
  清理 journal.persist 未等待：`/tmp/lms-t1-journal-cleanup-await-red.json`、`.log`，1 失败/33 按名称筛选未执行。
  三次退出码均为 1，分别捕获提前关闭目录句柄、删除成功确认、清理成功确认，不是环境失败。
  较早三处同时变异报告 `/tmp/lms-t1-journal-await-mutation-red.json`、`.log` 仅作阶段证据，
  3 失败/50 筛选未执行、退出码 1、3.204 秒；最终归因以以上三个独立变异为准。所有变异均在 finally 恢复。
- 修订后定向 `/tmp/lms-t1-journal-reviewed-focused.json`、`.log`：4/4 套件、89/89 用例，
  零失败/跳过，退出码 0，12.419 秒。新增 journal 套件最终 19 例；既有 privacy 增加 5 例、HTTP 增加 2 例，
  本批合计新增 26 例。原有运行时实现、存储格式、生产入口不变。
- 补强过程中启动的全量阶段报告 `/tmp/lms-t1-journal-stage-family.json`、`.log`：108/108 套件、
  2065/2065 用例，零失败/跳过，退出码 0，293.818 秒。该运行未包含最后两个服务等待屏障，
  不作为最终版本证据；所有测试修订与变异恢复后的全量验证另行执行。
- 修订后自审：核对三个等待屏障的真实后续操作、失败传播、finally 释放与文件句柄关闭，
  重启冲突必须返回明确 evidence conflict 而非任意子进程失败；确认部分 tmp 不能替代完整日志。
  普通同步失败仍禁止成功确认/物理清理，重试及清理后重放保留首次审计。未发现剩余可确认问题。
  独立审查 P2 已补强并经独立变异验证，等待用户复审，不自行关闭第二十二批及该项 P2。
- 最终家庭版全量命令 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-journal-final-family.json`：
  108/108 套件、2067/2067 用例，零失败/跳过，退出码 0，280.818 秒；对应 `.json`、`.log` 保留。
  在全部测试修订与临时变异恢复后执行；原 2041 用例全部保留、新增 26，无删除/跳过。
  比较只规范化既有三个标题族中的动态 UUID/日期，不把测试改名或删除当成原用例保留。
- 文档门禁、三个测试文件语法及 git diff --check 通过；生产隔离 7/7，server/Gateway 无本批差异。
  本批仅新增/扩展测试、测试清单和四份文档，运行时逻辑无保留变更；无需数据迁移或数据回滚。
  未提交、推送、部署或触碰真实媒体/日志介质。真实断电、NAS 备份与跨服务恢复仍待单独验收。
- 历史 `/tmp/lms-t1-star-http-family.json`、`.log` 和 `/tmp/lms-t1-material-replay-family.json`、`.log`
  的 socket hang up 失败证据仍保留；socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401
  均 OPEN，不以本轮全绿证明根因已修复。T1 IN_PROGRESS，全量稳定性门禁不关闭，生产接入仍需单独确认。

第二十二批复审关闭（2026-10-22）：用户批准关闭本批及同步等待测试 P2 保护缺口。
复审四套件 89/89，零失败/跳过，退出码 0，14.405 秒；`/tmp/lms-t1-journal-rereview.json`、`.log`。
文档门禁和 diff 检查通过；核实上一轮全量 108/108 套件、2067/2067 报告，但未重新执行全量或变异。
本次关闭不包含生产接入、T1、三项稳定性问题或全量稳定性门禁。

### 18.26 第二十三批：三服务 BSON 快照重建后的协议恢复

状态：用户复审通过，第二十三批及首次确认审计、pending GET 无副作用两项 P2 测试保护缺口关闭；不接入生产，T1 IN_PROGRESS。

范围与裁定：落实 TC-SL-REMOTE-ID-004 的应用协议子项。仅在现有测试临时副本集内，
停止 loopback HTTP 服务后对固定模型集合进行 BSON 序列化、清空并重建合成记录，再启动新的
resource/homework/progress 测试 app 与 client，验证持久映射、终态和精确绑定代次不依赖旧服务实例。
保留并核对现有索引，不迁移索引或重放真实日志；不新增生产恢复脚本，不访问真实数据库/介质。
测试用数据库重建不是 mongodump/mongorestore、多数据库一致快照、NAS 或灾备验收；
删除日志完整性与旧快照隐私防复活仍由后续专门验收负责，不勾选完整 TC-SL-REMOTE-ID-004 或 T8。
回滚仅撤回本批测试与文档，生产状态不变。socket hang up 和两项偶发 401 保持 OPEN，全量门禁不关闭。

实施与阶段证据（2026-10-22，Node v22.23.3）：

- 扩展 `homework-service/__tests__/services/growthTaskCompletionThreeServiceHttp.test.js`，
  抽取测试 app 启停，加入 BSON 重建辅助函数及 11 个组合用例；不增加运行时函数或生产路由。
  每轮关闭旧监听器，逐集合确认清空后插入 BSON 解码记录，核对原生文档及索引完全一致，
  再创建三组新 app/client；媒体故障记录和实际账本仍来自真实 loopback HTTP 提供方。
- 覆盖 prepare/commit 成功后丢响应，纯删除/混合换图分别在 unbind 执行前失败及成功后丢响应，
  COMMITTED/ABORTED 历史命令与异 actor 同 UUID，发星未知结果后的共管接续和首次确认审计，
  缺映射阻断，以及原租约恰好到期后的 ABORTED/FAILED 重放。GET/拒绝确认不触发远端恢复。
- 首轮 `/tmp/lms-t1-snapshot-focused.json`、`.log`：5 通过、3 失败、32 按名称筛选未执行，
  退出码 1，6.487 秒。核实失败为测试预期错误：references 模式不发送 bindingOperationId；
  普通解绑合法推进旧 COMMITTED operation 的 version/updatedAt，不改变 state/terminalAt/原摘要。
  已按现行契约修正断言，并要求解绑时旧代次、释放命令标识及终态事实均正确；不修改运行时实现。
- 增补解绑前及到期路径后，`/tmp/lms-t1-snapshot-three-service.json`、`.log`：1/1 套件、43/43 用例，
  零失败/跳过，退出码 0，14.589 秒；原套件 32 用例保留，新增 11。
- 以下保留阶段验证记录；最终验证另列，不以阶段结果关闭本批或任何总门禁。
- 关联命令 `npm run test:family-regression -- --runTestsByPath`：homework 的
  `services/growthTaskCompletionThreeServiceHttp`、`services/growthTaskCompletionService`、
  `services/growthTaskCompletionMediaService`、`services/growthTaskCompletionIsolation`，及 resource 的
  `completionProtocolIsolation`（均为各自 `__tests__` 下的 `.test.js`）。
  `/tmp/lms-t1-snapshot-regression.json`、`.log`：5/5 套件、133/133 用例，零失败/跳过，退出码 0，29.252 秒。
- 自查补强租约边界，明确核对重建前后原 PREPARED 记录不变、到期点成为 terminalAt/releasedAt，
  一条原引用按原代次 released 且租约清空，不能仅凭无 bound 引用放行误删。
  `/tmp/lms-t1-snapshot-lease.json`、`.log`：1 通过、42 按名称筛选未执行，退出码 0，4.871 秒。
  此补强晚于上述关联回归，最终完整验证另行执行。
- 独立只读审查发现两项 P2 测试保护缺口，未发现运行时缺陷：
  首次确认时钟未推进可能掩盖 confirmedAt 重写，且 awarded 重放只比较账本而未比较任务；
  重建后的 PUBLISHED_CLEANUP 与 starAwardState=pending 缺少 GET 无副作用覆盖。
  已分别在 pending 恢复及 awarded 重放前推进时钟、使用不同反馈并核对首次审计/完整任务记录；
  两类 pending 状态增加 GET 公开投影及任务/提供方完整快照不变断言。
  `/tmp/lms-t1-snapshot-review-fixes.json`、`.log`：11 通过、32 按名称筛选未执行，退出码 0，8.536 秒。
  这两项为测试保护修订，不修改运行时逻辑；等待用户复审，不自行关闭。

最终验证与自审（2026-10-22）：

- 全部测试修订后重新执行上述关联命令：`/tmp/lms-t1-snapshot-final-focused.json`、`.log`，
  5/5 套件、133/133 用例，零失败/跳过，退出码 0，35.836 秒。
- `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-snapshot-final-family.json`：
  108/108 套件、2078/2078 用例，零失败/跳过，退出码 0，282.094 秒；
  日志 `/tmp/lms-t1-snapshot-final-family.log`。全量进程启动早于最后的测试补强，
  但本批套件实际开始于 15:49:10.278 UTC，晚于测试文件最终修改时间 15:47:27.403 UTC；
  本套件 43/43 通过，之后没有再次修改测试或运行时代码。最终关联验证另在全部修改后重新运行。
- 与第二十二批 `/tmp/lms-t1-journal-final-family.json` 按用例名及重复次数比较：
  原 2067 个全部保留，新增 11，无移除；只规范化既有动态标题中的 UUID/日期，不忽略重复用例。
- 自审复核 BSON 重建前后的原生记录/索引、租约截止点、持久映射缺失阻断、完整引用与精确旧代次、
  历史终态重放及共管账本审计。两项 P2 已补齐测试保护，未发现新的可确认问题；
  本轮没有执行变异实验，不将通过结果描述为变异验证。第二十三批及两项 P2 仍等待用户复审。
- 文档门禁、测试文件语法及 `git diff --check` 通过；关联回归包含两套生产隔离测试。
  homework/resource server 与 Gateway 无本批差异；只修改测试和四份文档，无运行时变更、数据迁移、
  真实数据库访问、提交、推送或部署。撤回本批测试和文档即可回滚。
- 历史 `/tmp/lms-t1-star-http-family.json`、`.log` 及 `/tmp/lms-t1-material-replay-family.json`、`.log`
  继续保留。socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 仍 OPEN；
  本轮全绿不构成根因关闭证据。T1 IN_PROGRESS，全量稳定性门禁不关闭，生产接入仍需单独确认。

第二十三批复审关闭（2026-10-23）：用户批准关闭本批及两项 P2 测试保护缺口。
复审六套件 166/166，零失败/跳过，退出码 0，约 32 秒；`/tmp/lms-t1-snapshot-rereview.json`、`.log`。
文档门禁和 diff 检查通过；核实上一轮全量 108/108 套件、2078/2078 报告，复审未重跑全量或变异。
本次关闭不包含真实备份恢复、生产接入、T1、三项稳定性问题或全量稳定性门禁。

### 18.27 第二十四批：BSON 重建后的隐私删除凭证与保留清理恢复

状态：用户复审通过，第二十四批关闭；不接入生产，T1 IN_PROGRESS。

分批裁定：复用第二十三批三服务独立 HTTP 和 BSON 辅助函数，补齐隐私删除与完成恢复、保留清理
的组合验收。只重建删除后的合成数据库记录，日志和媒体留在临时目录；不恢复删除前旧快照，
不新增日志重放或生产恢复工具，不据此关闭旧快照防复活、真实备份恢复或 T8。
计划覆盖 PREPARED 整组中止、COMMITTED 精确删除凭证清理前后恢复、日志及文件删除失败重试、
首次删除审计、保留期限与错误代次/缺失凭证拒绝。仅改测试和文档，回滚不涉及真实数据。
生产接入需单独确认；socket hang up、两项偶发 401 和全量稳定性门禁继续 OPEN。

实施与阶段验证（2026-10-23，Node v22.23.3）：

- 三服务测试增加显式注入的隐私路由、临时媒体 store、真实删除 journal 和清理服务；每次 BSON
  重建均重新创建这些服务。临时目录只存合成内容，测试结束清理；生产入口没有改动。
- 新增 8 例：COMMITTED 删除丢响应在清理前/后恢复（2）、PREPARED 整组中止清理前/后（2）、
  清理后缺失/错误代次凭证阻断及修复后接续（2）、日志/文件删除失败后重建重试（2）。
  覆盖 30 天前 1 毫秒不清理及恰好到期清理、首次删除审计、原映射、真实账本幂等与 GET 无副作用。
- 首轮 `/tmp/lms-t1-privacy-snapshot-focused.json`、`.log`：测试辅助函数缺少结束括号导致解析失败，
  0 用例执行，退出码 1，0.882 秒；不是运行时功能失败或有效负向验证。修正语法，并按 store 现有
  契约以 RESOURCE_NOT_FOUND 验证正文缺失，不将其误写为底层 ENOENT。
- `/tmp/lms-t1-privacy-snapshot-focused-v2.json`、`.log`：8 通过，43 按名称筛选未执行，
  退出码 0，7.935 秒。完整关联回归、独立审查与最终自审另记，不以此阶段结果关闭门禁。
- 关联命令 `npm run test:family-regression -- --runTestsByPath`：homework 的
  `services/growthTaskCompletionThreeServiceHttp`、`services/growthTaskCompletionPrivacyHttp`、
  `services/growthTaskCompletionIsolation`，resource 的 `completionMediaPrivacy`、`mediaDeletionJournal`、
  `completionProtocolIsolation`（均为各自 `__tests__` 下的 `.test.js`）。
  `/tmp/lms-t1-privacy-snapshot-associated.json`、`.log`：6/6 套件、142/142 用例，零失败/跳过，
  退出码 0，31.953 秒。
- 自查再补强 COMMITTED 恢复后的完整媒体 ID/绑定代次，以及清理前 deleted/released、
  清理后正文和元数据均缺失的断言，避免只凭版本号或成功响应判断恢复完成。
  此补强晚于上述关联回归，最终验证另行执行；本轮未修改运行时逻辑。
- 独立只读审查已核对最新测试、fixture、对应实现及四份文档，未发现本批范围内可操作的 P1/P2。
  审查另执行测试文件语法检查通过，未单独运行 Jest；运行结果以下述主线程最终验证为准。
  自审确认异常凭证测试确实破坏 BSON 持久记录，失败期间不清锁、不发星，恢复原凭证后可继续；
  生产 server/Gateway 无本批修改。未执行变异实验，不把合成记录重建扩张为真实恢复保证。

最终验证（2026-10-23）：

- 最终版本重新执行上述六套件关联命令：`/tmp/lms-t1-privacy-snapshot-final-associated.json`、`.log`，
  6/6 套件、142/142 用例，零失败/跳过，退出码 0，31.790 秒，含 9 项生产隔离用例。
- 全部测试修订后执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-privacy-snapshot-final-family.json`：
  108/108 套件、2086/2086 用例，零失败/跳过，退出码 0，292.612 秒；
  日志 `/tmp/lms-t1-privacy-snapshot-final-family.log`。其中三服务套件 51/51 通过，原 43 保留、新增 8。
- 与第二十三批 `/tmp/lms-t1-snapshot-final-family.json` 按套件、用例名和重复次数比较：
  原 2078 个全部保留，无移除，新增恰为上述 8 个 BSON privacy 用例。只规范化既有三个动态标题组
  中的 UUID/日期，不忽略用例重复次数；比较退出码 0。
- 历史 `/tmp/lms-t1-star-http-family.json`、`.log` 及 `/tmp/lms-t1-material-replay-family.json`、`.log`
  均保留，并核实报告各有一项 socket hang up 失败。socket hang up、STAB-T1-MEDIA-401、
  STAB-T1-GROWTHLOGS-401 仍 OPEN，本轮全绿不证明根因已修复；T1 和全量稳定性门禁不关闭。
- 本批仅修改一个测试文件及四份文档，无生产运行时代码修改、数据迁移、提交、推送或部署。
  测试只访问临时副本集与临时合成文件；撤回本批测试和文档即可回滚。生产接入仍需单独确认。
- 文档门禁、测试文件语法、`git diff --check` 均通过；自审及独立审查未发现新的可确认问题。
  第二十四批等待用户复审，不自行关闭本批评审或上述长期验收项。

第二十四批复审关闭（2026-10-23）：用户批准关闭本批。复审六套件 142/142，零失败/跳过，
退出码 0，39.094 秒；`/tmp/lms-t1-privacy-snapshot-rereview.json`、`.log`。文档门禁及 diff 检查通过。
复审核实上一轮全量 108/108 套件、2086/2086 报告，未重新执行全量或变异。
本次关闭不包含生产接入、旧快照防复活、T1、三项稳定性问题或全量稳定性门禁。

### 18.28 第二十五批：保留清理数据库回滚与提交未知后的重建恢复

状态：用户复审通过并批准关闭本批及恢复前媒体基线 P2；最终全量有 socket hang up 失败，不接入生产，T1 IN_PROGRESS。

分批裁定：落实 TC-SL-PRIVACY-004 清理失败可重试的三服务恢复子项。第二十四批只注入日志和
文件删除失败；本批针对实际正文移除之后，元数据事务回滚或提交成功但确认丢失，分别组合
PREPARED 删除后的 ABORTED 和 COMMITTED 精确凭证路径。只在临时副本集注入事务故障并重建
删除后的 BSON；不操作真实数据，不恢复删除前旧快照，不新增恢复工具或生产路由。
验证正文缺失但证据保留、事务整体性、重复删除的幂等行为、原映射与首次审计、最终完成/失败及发星。
回滚仅撤回本批测试和文档；socket hang up、两项偶发 401 和全量稳定性门禁仍 OPEN。

实施与阶段验证（2026-10-23，Node v22.23.3）：

- 三服务测试工厂增加仅用于清理的事务包装：inspect 结果不注入故障，元数据删除回调返回 true
  后记录事务内剩余 deleted 资产/released 引用数量；rollback 在该真实事务提交前抛错，lost-ack
  仅在事务提交成功后抛错。测试要求故障被消耗、事务内删除已经发生；不修改运行时事务执行器。
- 新增 4 例 PREPARED/COMMITTED × rollback/lost-ack，检查物理删除成功后正文不可读，回滚时
  元数据整组保留、提交未知时整组已删；墓碑/精确凭证/原 operation/本地 pending 不变。
  BSON 重建后由另一家长重放删除仍保留首次审计，回滚重试的文件删除返回 false（已不存在），
  提交未知重试不再次执行物理删除。另一媒体的完整元数据与正文保持不变。
- 最终完成恢复仍只查询原映射：COMMITTED 正常完成且仅一笔星星，ABORTED 重放固定失败且不发星；
  再次重建后完整任务/提供方快照与公开重放响应不变。GET 前后也核对任务及提供方快照。
- `/tmp/lms-t1-cleanup-commit-focused.json`、`.log`：4 通过、51 按名称筛选未执行，退出码 0，
  6.952 秒。本批为既有协议的组合验收补齐，未修复或改写运行时逻辑；不是运行时红绿修复证据。
- 关联命令 `npm run test:family-regression -- --runTestsByPath`：homework 的
  `services/growthTaskCompletionThreeServiceHttp`、`services/growthTaskCompletionPrivacyHttp`、
  `services/growthTaskCompletionMediaService`、`services/growthTaskCompletionIsolation`，resource 的
  `completionMediaPrivacy`、`mediaDeletionJournal`、`completionProtocolIsolation`（均为各自 `__tests__` 下的 `.test.js`）。
  `/tmp/lms-t1-cleanup-commit-associated.json`、`.log`：7/7 套件、162/162 用例，零失败/跳过，
  退出码 0，35.733 秒。最终全量及独立审查结果另记，不以阶段通过关闭稳定性总门禁。
- 独立只读审查发现一项 P2：原断言在首次完成恢复后才保存 provider 快照，可能将恢复过程中
  错误改写的媒体状态固化为基线。已改为首次恢复前固定 Asset/Reference 基线，首次恢复及最终
  重放后都比较该基线，并确认已删正文不可读、另一媒体正文仍与原字节一致。四个组合均执行。
  审查未发现故障注入位置、fixture 串扰或运行时缺陷；此项仅补强测试，待用户复审，不自行关闭。
- `/tmp/lms-t1-cleanup-commit-review-fix.json`、`.log`：补强后 4 通过，51 按名称筛选未执行，
  退出码 0，6.229 秒。未执行变异实验；该结果只证明补强后的组合用例实际通过。
- 第一轮全量 `/tmp/lms-t1-cleanup-commit-final-family.json`、`.log`：108/108 套件、2090/2090 用例，
  零失败/跳过，退出码 0，293.091 秒。但该轮三服务套件在 P2 断言补强前已执行，仅作为阶段证据；
  最终版本全量另行运行并保留独立报告，不将此报告作为补强后的完整验证。

最终验证与自审（2026-10-23）：

- 全部测试修订后重新执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-cleanup-commit-final-family-v2.json`：
  107 通过/1 失败套件，2089 通过/1 失败用例，共 108 套件/2090 用例，零跳过，退出码 1，290.006 秒。
  日志 `/tmp/lms-t1-cleanup-commit-final-family-v2.log`。唯一失败为 progress-service
  `knowledgePoints.test.js` 的 `TC-T5-POINT-006 denies cross-family and sibling access`，错误 `socket hang up`。
  该测试及 knowledgePoints 路由无工作区差异；与既有 socket hang up 同类但不是同一用例，根因仍未定位，
  不把它推断为已排除回归，也不以阶段全绿覆盖最终失败。本次未为变绿再次重跑。
- 最终全量报告中上述关联 7 套件全部通过，共 162/162；三服务套件 55/55（原 51、新增 4），
  包含 P2 补强后的全部四个组合；9 项生产隔离用例通过。
- 与第二十四批 `/tmp/lms-t1-privacy-snapshot-final-family.json` 按套件、用例名和重复次数比较，
  原 2086 全部保留，新增 4，无移除；只规范化既有三个动态标题组的 UUID/日期，不忽略重复次数。
- 修订后自审确认媒体基线建立于首次完成恢复之前，两次恢复/重放后均检查完整 Asset/Reference
  与正文状态；未发现新的可确认实现问题。P2 已补强，但由用户复审关闭，本批不自行关闭。
  文档门禁、测试文件语法及 `git diff --check` 通过；未执行变异实验。
- 旧 `/tmp/lms-t1-star-http-family.json`、`.log` 和 `/tmp/lms-t1-material-replay-family.json`、`.log`
  保留，本次最终失败报告追加保留。socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401
  均 OPEN，T1 IN_PROGRESS，全量稳定性门禁不关闭，生产接入仍需单独确认。
- 仅修改一个测试文件及四份文档；无生产运行时变更、真实数据操作、迁移、提交、推送或部署。
  回滚仅撤回本批测试和文档；不影响已有删除记录或真实媒体。

第二十五批复审关闭（2026-10-23）：用户复审通过并批准进入下一步。复审重新执行关联七套件，
162/162 用例通过、零跳过、退出码 0，41.125 秒；报告 `/tmp/lms-t1-cleanup-commit-rereview.json`、`.log`。
确认恢复前媒体基线 P2 保护有效，未发现新增可确认 P1/P2。关闭的是本批评审及该测试缺口，
不是全量稳定性门禁；保留最终全量 v2 的 TC-T5-POINT-006 socket hang up 失败与两项偶发 401。

### 18.29 第二十六批：清理失败后先恢复业务、再清理的交错验证

状态：用户复审通过并批准关闭本批及持久作品集合/精确绑定代次 P2 测试保护缺口；生产不接入，T1 IN_PROGRESS，全量稳定性门禁 OPEN。

分批裁定：补齐 TC-SL-PRIVACY-003/004 的交错顺序。第二十五批先重试清理再恢复完成，本批
在正文已删除、元数据 rollback/lost-ack 后，先重建并恢复 PREPARED/COMMITTED 对应本地命令，
再重试清理。使用原映射和精确凭证，不新增 API、后台任务或真实数据恢复工具。
验证恢复前媒体基线、首次删除/确认审计、账本幂等及后续清理不改教学状态；只使用临时数据。
回滚仅撤回本批测试和文档；稳定性历史证据保留，不授权生产路由接入。

实施与阶段验证（2026-10-23）：

- 复用三服务独立 HTTP、真实临时媒体/日志和清理事务故障工厂，新增四种顺序组合，
  不新增 mock 成功结果或运行时补丁。故障后先重建，明确检查回滚仍保留元数据、提交未知已移除元数据。
- 在首次完成恢复前固定完整 Asset/Reference 基线；真实 status 请求校验原 remoteOperationId、
  commandHash 和完整引用集合。恢复不得重绑或改写媒体，已删正文不可读、另一媒体原字节不变。
- COMMITTED 恢复后由共管家长确认，断言首次确认人/时间/反馈以及一笔真实账本；ABORTED
  固定失败、确认拒绝且零发星调用。之后重复 DELETE 和清理重试逐段比较完整任务、本地命令、
  远程终态、墓碑/凭证、日志及账本。再次重建后由另一家长重放确认，时钟和反馈均改变，审计仍不变。
- 聚焦命令 `npm run test:family-regression -- --runTestsByPath backend/services/homework-service/__tests__/services/growthTaskCompletionThreeServiceHttp.test.js --testNamePattern='BSON recovery before cleanup retry'`：
  4 通过、55 按名称筛选未执行，退出码 0，5.943 秒；报告 `/tmp/lms-t1-recovery-before-cleanup-focused.json`、`.log`。
  这是已有契约的组合验证，不是运行时缺陷的红绿修复；未执行变异实验。
- 独立只读审查发现一项 P2：COMMITTED 恢复仅验证响应集合，再把落库任务保存为 settled，
  可能接受错误的持久作品集合/绑定代次。已在首次确认前及确认后明确核对 status/version、
  完整 completionMediaIds（包括已删媒体）和全部 bindingOperationId，均必须匹配原命令及原远程映射，
  再建立后续清理的业务基线。无需修改运行时实现；最终验证完成，等待用户复审关闭。
- 首轮全量 `/tmp/lms-t1-recovery-before-cleanup-family.json`、`.log`：108/108 套件、2094/2094
  用例通过、零跳过，退出码 0，282.406 秒。由于三服务套件执行后才补强持久作品集合/代次断言，
  该报告只作为阶段证据，不代表 P2 修订后的完整验证。最终版本另存报告，历史失败不覆盖。

最终验证与自审（2026-10-23，Node v22.23.3）：

- 全部修订完成后执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-recovery-before-cleanup-final-family.json`：
  108/108 套件、2094/2094 用例通过，零失败/跳过，退出码 0，277.136 秒。
  日志 `/tmp/lms-t1-recovery-before-cleanup-final-family.log`，不覆盖阶段报告或历史失败报告。
- 最终报告中的关联七套件共 166/166：三服务 59、隐私 HTTP 29、完成媒体恢复 16、resource 隐私 34、
  删除日志 19、homework 隔离 2、resource 隔离 7；新增四例及九项生产隔离均通过。
- 与第二十五批最终 v2 报告按套件/用例名/重复次数比较，原 2090 全部保留，新增四例，无移除。
  对照原始标题仅三个既有动态标题组的 UUID/日期变化，规范化后比较，不忽略重复次数。
- P2 修订后自审确认：建立 settled 基线前，首次确认前后均核对落库完整作品集合和原精确绑定代次；
  后续清理/重建/重放比较完整任务与命令，首次确认时间、家长及反馈不得被改写。
  恢复前媒体基线、删除凭证/日志和真实账本持续受保护，未发现新的可确认运行时问题。
  未执行变异实验，不声称本批四例单独覆盖所有凭证负向拒绝路径；既有缺失/错代凭证用例随全量通过。
- 文档门禁、测试文件语法和 `git diff --check` 通过。本轮仅一个测试文件和四份文档变更，
  不修改生产运行时、路由或 Gateway，不操作真实数据，不提交、推送或部署。
- 第二十五批 `/tmp/lms-t1-cleanup-commit-final-family-v2.json`、`.log` 中 TC-T5-POINT-006 的
  socket hang up 失败，以及更早 star-http/material-replay 失败证据仍保留；本轮通过不证明根因消除。
  socket hang up、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401 继续 OPEN；T1 IN_PROGRESS，
  全量稳定性门禁不关闭，生产路由接入仍需单独确认。本批及新发现的 P2 测试保护修订等待用户复审。

第二十六批复审关闭（2026-10-23）：用户批准关闭本批及持久作品集合/精确绑定代次 P2 测试保护缺口。
复审重新运行关联七套件，166/166 用例通过、零失败/跳过、退出码 0，37.478 秒；
报告 `/tmp/lms-t1-recovery-before-cleanup-rereview.json`、`.log`。确认首次确认前后均校验落库
完整作品集合和原绑定代次，之后才建立业务基线；未发现新增可确认 P1/P2。
复审未重跑全量，前述 108/108 套件、2094/2094 是实施阶段最终版本的既有全量证据。
本次仅关闭该批评审及该测试缺口，不关闭 T1 或全量稳定性门禁；socket hang up 失败证据和
两项偶发 401 保留，生产接入仍需单独确认。批准不包含提交、推送、部署或真实数据操作。

### 18.30 T1 验收清单归并

状态：文档归并完成；T1 IN_PROGRESS，全量稳定性门禁 OPEN。不属于新增功能批次或生产接入批准。

2026-10-23 按用户要求，将原 35 个未勾选条目（7 条历史汇总/门禁、28 条原始要求）逐项映射到
[T1 验收归并表](./family-self-directed-learning-t1-acceptance-reconciliation.md) A01–A35。
独立服务/client/HTTP 工厂已有实现和测试，正式 homework/resource server 仍装配旧依赖；
二者不能混同。第十批整体门禁、历史 socket hang up 失败及两项偶发 401 不因归并关闭。

归并后只按 R1 稳定性、R2 启用条件、R3 正式装配、R4 正式入口验收四个工作包排期。
额外明确两项原契约证据待补：G1 活动 A 下异 actor B 同 UUID 拒绝再接续；G2 abort 已提交后
丢 HTTP 响应的本地恢复。已有分段证据，但未定位完整组合；不认定为运行时缺陷，不自动新增实现批次，
可先补等价证据链接，确有缺口才最小补测。T2/T7 前端与完整闭环、T8 真实备份/部署不提前并入 T1。

本次仅文档整理，未重跑业务测试。核对既有最终全量 108/108 套件、2094/2094 用例及
第二十六批复审 7/7 套件、166/166 用例报告；历史 v2 的 1 项 socket hang up 失败仍保留。
本机 `/tmp` 报告不是永久发布归档，R4 关闭前须保存版本和持久报告位置。
验收归并表的 A01–A35 数量/顺序、原 35 条保留（7+28）及四项当前入口均校验通过；
本次四份文档共 100 个本地文件链接存在性、显式 T1 锚点及 Markdown 围栏校验通过。
`node scripts/check-family-docs.js` 与 `git diff --check` 均退出码 0；未将普通标题锚点检查或业务回归冒充为本次已执行验证。
未修改代码、启用路由、操作真实数据或执行提交/推送/部署。

### 18.31 R1 稳定性收口

状态：CLOSED（2026-10-23 用户复审通过）；R1 及监听失败清理 P2 关闭。T1 IN_PROGRESS，总门禁仍 OPEN。
本节不覆盖历史失败或追认生产接入。只改测试传输和证据，不改鉴权、业务路由、数据库或真实密钥。

**定位与证据边界**

- 四个历史失败套件（growthTasks、knowledgePoints、growthLogs、familyMedia）都使用
  `request(expressApp)`：Supertest 7.1.0 隐式 `listen(0)`，却用 `127.0.0.1` 作为客户端目的地址。
  在本机 macOS 上，IPv6 通配监听能与 IPv4 回环监听占同一端口；客户端可能进入另一个服务。
- 已在 Node v22.23.3 / darwin arm64 原生环境复现：合成 IPv4 服务与默认通配监听同端口，
  前者返回 401 或销毁连接时，旧方式分别收到 401、`ECONNRESET: socket hang up`；两次目标应用请求计数均为 0。
  修复后两次目标计数均为 1、响应 200，另一服务计数不再增加。
  `/tmp/lms-t1-r1-native-bind-probe.json` 保存脱敏探针结果，退出码 0。
- 历史 growthLogs/media 的失败响应没有目标应用的相应请求/鉴权失败日志，符合串线机制；但旧报告没有
  响应体、目标地址或错误码，**不能倒推出每一次历史失败均由同一个外部进程导致**。
  本次确认并消除了相关套件的地址族错配路径，不虚构旧 401 是签名、nonce 或过期错误。
- 核对 Superagent 9.0.2 默认 `agent: false`，未将问题误判为 keep-alive，也未增加请求重试、延长租约或放宽鉴权。

**最小修复与保护**

- 新增[测试 HTTP 生命周期工具](../../backend/common/test/httpTestHarness.js)：显式绑定 `127.0.0.1`，
  等待 listening 后交给原 Supertest；同一测试内同一 app 共享监听器，app 变体分别管理，`afterEach` 关闭。
  没有替换全局 http、mock 鉴权或修改生产启动逻辑。
- 首先适配四个已失败套件；阶段全量又在 authLogout 暴露相同症状后，扩展至当前家庭回归全部
  36 个原本直接使用 Supertest 隐式监听的套件。其余显式 HTTP 监听保持不变，未扩展到 legacy-only 集合。
  使用 AST 定位请求调用并增加 await/必要的 async，未删改业务、权限、并发及审计预期；
  knowledgePointHistory 的辅助函数返回 Promise 后，原链式 `.expect(status)` 改为响应 status 断言。
  growthLogs TC-T5-LOG-003 和
  media TC-T6-MEDIA-008 同时断言 status/error.code，失败时只显示脱敏分类，不输出 Token、正文或身份信封。
- [9 项传输回归](../../backend/common/test/__tests__/httpTestHarness.test.js)覆盖：显式回环、两个串线负例及修复对照、
  并发单监听/关闭再建、真实 401 原样返回/真实断连向上传播且仅请求一次、多个 app 清理、监听失败与缓存释放。
  跨平台串线夹具显式 `ipv6Only: true` 以稳定复现地址族隔离；本机原生探针不设置该选项。
- 红灯 `/tmp/lms-t1-r1-transport-red.json`：1 失败、2 通过，退出码 1；旧监听收到的本地地址
  为 `::ffff:127.0.0.1` 而非 `127.0.0.1`。绿灯 `/tmp/lms-t1-r1-transport-green.json`：8/8，退出码 0。
- 首轮定向 `/tmp/lms-t1-r1-focused.json`：5/5 套件、99/99 用例，零跳过，退出码 0，20.278 秒。
- 阶段全量 `/tmp/lms-t1-r1-family-1.json`：108 通过/1 失败套件、2102 通过/1 失败用例，
  退出码 1，308.85 秒；失败为 authLogout 的 `returns 204 with no body for an authenticated student`
  报 `socket hang up`。这是从四套件修复扩展到 36 套件的依据，报告保留，不以随后全绿覆盖它。
  该轮与工具 P2 修订有时间交叠，因此不是最终冻结版本证据。
- 独立复审发现工具 P2：`close()` 在某个待启动 app 失败时因 `Promise.all` 提前拒绝，漏关其他已启动 app。
  已增加启动失败与关闭重叠的回归，Node 22 独立探针和 Jest 均先红灯确认；
  `/tmp/lms-t1-r1-cleanup-jest-red.json` 为 1 失败/8 通过、退出码 1。
  改为两阶段 `Promise.allSettled`，所有成功监听都关闭后才传播错误；
  `/tmp/lms-t1-r1-transport-final.json` 为 9/9、退出码 0。没有吞掉启动失败或自动重试。
- 扩展适配时曾将 `close` 误解构为 `closeHttp`，阶段全量 `/tmp/lms-t1-r1-family-2.json` 有
  2 个套件初始化失败、107 个通过，已执行的 2065 个用例通过，退出码 1，291.06 秒。
  该轮不是完整通过，也不是冻结版本验证；32 处已统一为 `close: closeHttp`，没有删除失败套件。
  修订后 authLogout、knowledgePointHistory 和工具定向 `/tmp/lms-t1-r1-adaptation-focused.json`
  为 3/3 套件、18/18 用例、零跳过，退出码 0，10.507 秒。
- 最终验证前保存 `/tmp/lms-t1-r1-code-manifest.json`：748 个 backend JS/JSON 文件的 SHA-256，
  清单摘要 `99c8d987107e85d2e94f81339e71fc975c036431ae9443633486d6c4eeee5740`。
  两轮最终验证分别使用 family-3/family-4，并在每轮前后检查源文件未变；失败则停止，不自动重跑。
  最终报告及自审见下；不把定向通过或过程中的混合版本运行作为全量门禁关闭证据。

**验证入口与回滚**

```bash
# 使用项目验证基线 Node 22；脚本原有 --runInBand 保持不变。
npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r1-family-3.json
npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r1-family-4.json
node scripts/check-family-docs.js
git diff --check
```

计划独立执行两轮全量，不是失败后自动重试；任一轮失败都保留报告并重新定位。
基线 HEAD `79b346155abf4fefd2afdabe12c7e5a87db1448e` 加当前未提交 T0/T1 工作区，不能将报告归因于仅该提交。
测试环境：Jest 29.7.0、Supertest 7.1.0、Superagent 9.0.2、Mongoose 8.14.2、mongodb-memory-server 10.1.4。
回滚只撤回本节新增工具、相应测试适配及文档记录，不回退既有 T1 工作，也不触及真实数据。
保留 `/tmp/lms-t1-confirm-rereview-family.log`、`/tmp/lms-t1-mutation-rereview-family.log`、
`/tmp/lms-t1-material-replay-family.json`、`/tmp/lms-t1-star-http-family.json`、
`/tmp/lms-t1-cleanup-commit-final-family-v2.json` 等历史失败证据；临时报告仍需在 R4 做持久发布归档。

**冻结版本最终验证与自审**

| 验证 | 结果 | 退出码 | 耗时 |
| --- | --- | --- | --- |
| 家庭全量 family-3 | 109/109 套件、2103/2103 用例，零跳过 | 0 | 279.891 秒 |
| 家庭全量 family-4 | 109/109 套件、2103/2103 用例，零跳过 | 0 | 285.875 秒 |
| 源码清单核验及用例比对 | 748 个文件未变；两轮均保留原 2094 个用例，仅新增 9 项传输回归 | 0 | 不作性能指标 |

- 最终原始报告分别为 `/tmp/lms-t1-r1-family-3.json/.log` 和 `/tmp/lms-t1-r1-family-4.json/.log`。
  汇总 `/tmp/lms-t1-r1-final-evidence.json` 包含报告摘要、源码摘要、用例增减及生产隔离结果。
  比对只对三个已知动态标题组规范化日期/UUID：stable media refusal 的 deletedAt、
  noncanonical remote mapping 的 UUID 数组、invalid confirmation 的 operationId；不模糊匹配其他标题。
- 两轮均包含 homework/resource 正式装配隔离的 2 个套件、9 个用例全部通过；新协议仍未挂载生产路由。
- 独立复审及本地自审已检查 36 套件、309 处请求调用：监听就绪 await 不等待整次 HTTP 才发下一请求，
  发星/兑换/邀请/确认的 Promise.all 并发仍保留；未发现 Promise 后继续 `.set/.expect` 的断链，
  未引入 async/done 混用；全部 teardown 注册正确。上述清理 P2 已修复并有红绿证据，复核未发现新可行动问题。
- R1 提交关闭复审：socket hang up（包括本轮 authLogout）、STAB-T1-MEDIA-401、STAB-T1-GROWTHLOGS-401
  均已有统一传输修复及回归证据，但保留历史原因的可观测性限制，不声称已识别旧请求实际进入的外部进程。
  R1、清理 P2 和全量稳定性门禁不自行标记为用户批准 CLOSED；R2/R3/R4 与 T1 仍未完成。
- 最终文档 Gate 与 `git diff --check` 均退出码 0；3 份文档的 55 个本地文件链接、代码围栏、
  A01–A35 行序及四项 R1–R4 待关闭边界检查通过。无提交、推送或部署。

**用户复审关闭（2026-10-23）**

- 用户批准关闭 R1 及监听失败清理 P2；上文 READY_FOR_REVIEW/未批准表述是提交复审时的历史记录。
- 复审重新核对 748 个后端文件与冻结清单完全一致、两轮报告 SHA-256 一致、原 2094 用例无丢失。
  内存反证验证旧清理逻辑漏关监听、当前逻辑正确关闭；未修改仓库进行变异测试。
- 复审新全量 `/tmp/lms-t1-r1-rereview-family.json/.log`：109/109 套件、2103/2103 用例，
  零跳过、退出码 0、286.81 秒；包含 9 个传输测试及 9 个生产隔离测试。
- 历史失败及原因可观测性限制全部保留，关闭修复不追溯删除失败事实。
  R2 进入实施，R3 接入仍需单独批准，R4/T1 总门禁保持 OPEN；临时证据的持久归档仍归 R4。

### 18.32 R2 启用条件与运维接口准备

状态：CLOSED（2026-10-23 用户复审批准，含 §18.32.1 fsync P2）。仅关闭独立运维准备，未挂载生产路由；T1 总门禁 OPEN。以下执行过程与历史待审结论保留，最终裁决见 §18.32.2。

**范围和执行裁决**

- 复用第十八至二十一批的分服务只读预检，不重新定义索引或状态机。
  新增[CLI](../../scripts/completion-operations.js)，homework/resource 各使用自己的 MONGO_URI；
  禁用 autoIndex/autoCreate，连接失败也清理连接，不导入生产 server。
- 新增[resource 运维适配](../../backend/services/resource-service/services/completionOperations.js)，
  顺序检查事务/实际索引/映射、隐私证据及完整引用，再验证存储；成功只报告 productionEnabled=false。
  cleanup 必须显式 --execute、合法 limit 和停写声明，每次重新预检，不自动重试或后台运行。
- 新增[存储检查](../../backend/services/resource-service/services/completionStorageReadiness.js)：
  预建目录、规范绝对路径、当前 UID/0700、完整可信祖先链、sticky 语义和媒体/日志互不嵌套；
  合成文件写入/fsync/硬链接/目录 fsync 探针，失败收尾只删除自身文件，不改真实日志或目录权限。
- 停写声明不是真实锁，COMPLETION_STORAGE_CONFIRMED 是人工持久挂载/备份确认而非自动证明。
  因生产接入未批准，本批不改 Compose/部署配置，不启动真实库检查或清理；挂载示例与停写步骤写入
  [运维说明](../deployment/completion-operations.md)，R3/T8 分别承担实际接入与介质/恢复验收。
- 回滚只撤回新增入口。启用前合成演练验证缺索引阻断、显式建索引、停止检查进程、精确撤回新索引；
  接收新协议写入后必须保留字段、映射、凭证和日志并先停写恢复，不允许旧 writer 继续写。

**测试与自审**

- 新增三个套件：CLI 参数/配置/脱敏/连接收尾/冷加载，存储正反例，真实副本集运维入口与清理恢复；
  resource 正式装配隔离扩展为禁止加载新增运维模块。原业务及 R1 用例不删除。
- 初始缺少模块红灯 `/tmp/lms-t1-r2-red.log`：2 套件加载失败、0 用例，退出码 1，仅证明新入口尚未实现。
- 首次定向 `/tmp/lms-t1-r2-focused.json/.log`：2 通过/1 失败套件，31 通过/1 失败用例，退出码 1；
  原因是 CLI test.each 数组展开误传参数，修正为单数组参数。保留报告，不作为通过证据。
- 修正后 `/tmp/lms-t1-r2-focused-v2.json/.log`：4/4 套件、42/42 用例，零跳过、退出码 0、8.117 秒。
- 自审 P2-1：只验证直属父目录不能阻止高层可写祖先被替换；补完整祖先链与可信 sticky 处理。
  `/tmp/lms-t1-r2-ancestor-red.json/.log`：1 失败/13 通过、退出码 1，旧代码错误放行可写祖先。
  修复后拒绝负向及 sticky 正向均通过。
- 自审 P2-2：原测试只覆盖首次日志发布失败，缺少删除后/部分批次恢复证据；新增两个入口级故障场景：
  正文已删且日志持久后元数据事务失败，再显式重试保留原日志；多条目第二项失败时第一项完成、后项未动，
  重试清理剩余项且不改首次删除审计。不是新建第二套恢复逻辑。
- 最终定向 `/tmp/lms-t1-r2-focused-v3.json/.log`：4/4 套件、46/46 用例，零跳过、退出码 0、11.829 秒。
  两项 P2 已修复且独立只读复核未发现新可行动问题；待本批用户复审，不自动关闭 R2。

**全量验证**

```bash
# 使用 Node 22；原 --runInBand 保持不变，不自动重试失败。
npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r2-family.json
node scripts/check-family-docs.js
git diff --check
```

冻结 `/tmp/lms-t1-r2-code-manifest.json`：756 个 backend JS/JSON 及 CLI/root package 文件，
SHA-256 摘要 `1508a1efabffa9970ba7cb21f80b751b11fc27c7833dd583b749e8988adb9422`。
基线是 HEAD `79b346155abf4fefd2afdabe12c7e5a87db1448e` 加未提交工作区，不将历史提交单独视为测试版本。
最终全量 `/tmp/lms-t1-r2-family.json/.log`：112/112 套件、2142/2142 用例，零失败/跳过，
退出码 0，343.681 秒。Node v22.23.3 / macOS，本批未执行 Linux CI、Compose 实际挂载或真实备份恢复。
报告 SHA-256：`8d601c237e652c4ea92334a2a5057234b48e872c7b933c57d251706502854c41`。

- 运行后 756 个冻结文件无修改/新增/删除；与 R1 复审基线逐项对比，原 2103 个用例无丢失，仅新增 39 个 R2 用例。
  比对沿用 R1 的三个动态标题组规范化，不泛化其他标题；汇总为 `/tmp/lms-t1-r2-final-evidence.json`。
- homework/resource 正式装配隔离 2 套件、9 用例全部通过；没有新增生产监听、生产挂载、真实库操作或 Git 发布。
- 文档 Gate、7 份文档的 135 个本地链接/代码围栏检查及 `git diff --check` 通过。
- 自审结论：两项 P2 已修订并通过负向/恢复测试，独立复核未发现新可行动问题；R2 提交复审，不自行 CLOSED。
  R1 及原监听失败清理 P2 按用户批准保持 CLOSED，历史失败证据完整保留，R3/R4/T1 门禁不提前关闭。

#### 18.32.1 R2 复审 P2：分阶段 fsync 回归保护

状态：CLOSED（2026-10-23 用户复审批准）；原祖先链、部分清理恢复两项 P2 和本次 fsync 测试保护 P2 均已完成复核。
以下保留修订及提交复审时记录；本次批准关闭 R2，不授权生产接入，T1 总门禁 OPEN。

- 复审发现：原 `sync` 故障注入在文件 fsync 即失败，未到达发布后及清理后目录 fsync。
  临时移除两处目录同步仍 14/14 通过，证据 `/tmp/lms-t1-r2-rereview-dir-sync-mutant.json/.log`；
  保留该漏检证据，不将它作为成功门禁。复审定向 9 套件/328 用例通过也不能替代这一负向保护。
- 本轮仅修改 [storage 测试](../../backend/services/resource-service/__tests__/completionStorageReadiness.test.js)，
  不修改运行时、CLI、清理服务或生产装配。原 14 用例完整保留，新增 12 用例：媒体/日志两根目录，
  文件、发布后目录、清理后目录三阶段，各有独立失败及同步等待场景。
- 故障只注入指定根目录的指定阶段，其他文件操作真实执行。断言错误 code/message 脱敏、
  所有打开句柄关闭一次、探针移除、既有日志内容及目录权限不变。
  等待用可释放屏障，不靠定时 sleep；未完成同步前不得返回 ready 或关闭目标句柄，
  同时校验各阶段探针数量。finally 释放屏障并等待操作收尾；删除同步调用时用 entry/completion
  竞争立即报错，避免测试挂死；缺 await 导致真实句柄提前关闭的拒绝保持被观察，不掩盖操作结果。

**负向变异证据（故意失败，不是正常回归失败）**

| 单独变异 | 通过/失败/跳过 | 退出码 | 有效保护 |
| --- | --- | --- | --- |
| 移除文件 fsync | 22/4/0 | 1 | 两根目录的文件失败与等待 |
| 仅移除发布后目录 fsync | 22/4/0 | 1 | 两根目录的发布后失败与等待 |
| 仅移除清理后目录 fsync | 22/4/0 | 1 | 两根目录的清理后失败与等待 |
| 文件 fsync 仅去掉 await | 4/2/20 | 1 | 仅选等待组，两根目录均拦截 |
| 发布后目录 fsync 仅去掉 await | 4/2/20 | 1 | 仅选等待组，两根目录均拦截 |
| 清理后目录 fsync 仅去掉 await | 4/2/20 | 1 | 仅选等待组，两根目录均拦截 |

- 使用临时 Jest transform，在加载 `completionStorageReadiness.js` 时分别移除唯一文件 sync、
  第一个或第二个 directory sync，或仅去掉对应 await；每次只改变一处，执行前断言源中调用数量。
  不改仓库运行时代码，不引入测试开关。驱动 `/tmp/lms-r2-fsync-mutations.cjs`，
  转换器 `/tmp/lms-r2-fsync-mutation-transform.cjs`；汇总 `/tmp/lms-t1-r2-fsync-mutations.json`，
  逐次报告 `/tmp/lms-t1-r2-fsync-mutant-{remove,noawait}-{file,0,1}.json/.log`。
  noawait 变异显式 `--testNamePattern='waits for'`，因此 20 项未选择；正常全量不跳过。
- 首次正常定向 `/tmp/lms-t1-r2-fsync-focused.json/.log`：1 套件/26 用例通过，零失败/跳过，退出码 0。
  最终版本定向 `/tmp/lms-t1-r2-fsync-focused-final.json/.log` 同为 26/26 通过，零失败/跳过，退出码 0。
- 历史 socket hang up、两项偶发 401、R1/R2 既往失败证据均保留，不因本轮测试修订删除或改写。

**最终全量与自审（2026-10-23）**

```bash
# Node v22.23.3 / macOS；不重试失败、不跳过用例。
npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r2-fsync-family.json
npm run docs:family:check
git diff --check
```

- 全量 `/tmp/lms-t1-r2-fsync-family.json/.log`：112/112 套件、2154/2154 用例，
  零失败/跳过，退出码 0，297.017 秒。报告 SHA-256：
  `2f223f2051824a203e7b514fc72de5589b172bc044c795b1a49682a0e9ce2f84`。
- 冻结清单 `/tmp/lms-t1-r2-fsync-code-manifest.json` 含 756 文件，其文件 SHA-256：
  `2e62559b6f52592e9762c520945f8488cac3f093a0985b525a2f5c4cec17c7ab`。
  相比上一轮源码只有本测试变化；本轮测试执行后清单无新增、删除或哈希变化。
  汇总 `/tmp/lms-t1-r2-fsync-final-evidence.json`：沿用原三个动态标题组的限定规范化，
  原 2142 用例完整保留，仅新增 12 用例；存储原 14 用例均保留。
- homework/resource 生产隔离 2 套件/9 用例通过；文档 Gate 与 diff 检查通过。
  未进行真实挂载、真实数据清理、Linux CI、断电或备份恢复演练，不用本轮合成探针替代 R3/T8 验收。
- 自审及独立只读复核未发现新增可行动问题：六种变异命中对应拒绝/等待断言，不是超时、加载错误或
  未处理拒绝导致的假阳性；等待用例失败也释放屏障、等待运行结束，生产实现没有测试专用开关。
  本 P2 修订完成并提交用户复审，不自行标记 CLOSED；R2 仍 READY_FOR_REVIEW，T1 总门禁 OPEN。
  回滚仅撤回本轮新增测试和记录，不涉及运行时或数据变更，也不回滚先前 R2 实现。

#### 18.32.2 R2 最终复审及关闭裁决

- 2026-10-23 用户明确批准关闭 R2 及本次 fsync P2；状态均为 CLOSED。
- 最终复审定向 `/tmp/lms-t1-r2-fsync-review-focused.json/.log`：5 套件/60 用例通过，零失败/跳过。
  六种变异重跑见 `/tmp/lms-t1-r2-fsync-review-mutations.json`，分别删除三处 fsync 各命中 4 项失败，
  分别删除 await 各命中 2 项等待失败；无超时、加载失败或未处理拒绝假阳性。
- 最终复审核对 756 个冻结文件与全量报告哈希一致；112 套件/2154 用例的全量证据沿用 §18.32.1，
  不将定向复审写成重新执行全量。原 2142 用例保留，原目录 fsync 漏检、socket hang up、两项偶发 401
  及其他失败报告不删除、不覆盖；临时证据持久归档仍由 R4 负责。
- R2 关闭仅表明应用启用条件和独立运维接口准备完成，不证明真实存储挂载、备份恢复或客户端已就绪。
  R1 保持 CLOSED；R3 方案待批准，R4 OPEN，T1 总门禁 OPEN。本轮仅文档变更，无 Git 发布或真实库操作。

### 18.33 R3 正式应用装配方案与批准

状态：APPROVED（2026-10-23 用户批准四步方案）。方案见 [R3 接入、兼容与回滚](../architecture/family-self-directed-learning-r3-assembly-proposal.md)。
本节保留方案编制阶段记录，当时只核查现有入口，不装配新路由、不修改运行时代码或部署配置。
获批后的第 1 步实现及验证见 §18.34；R3 整体 IN_PROGRESS，真实部署未授权。

- 拟采用显式运行模式、停写预检及失败阻断；新协议不能在错误后回退旧 writer。
- homework 统一读/完成/确认/编辑/取消归档及材料互斥；resource 按协议分流并按可信媒体归属分派删除。
- 当前旧前端缺新命令版本/UUID，必须保持升级拒绝；后端装配批准不等于真实家庭启用或 T2 客户端交付。
- 新协议写入前可撤回装配；写入后先停写，保留账本/映射/删除证据，以兼容新协议版本恢复或前进修复。
- 用户批准本方案前不开始接入；真实数据迁移、挂载、密钥和部署另批。R4-G1/G2 与 T1 总门禁不提前关闭。

### 18.34 R3 第一步：启动模式与预检门禁

状态：CLOSED（2026-10-23 用户复审批准，第 1 步及本次 P1/P2 同步关闭），R3 IN_PROGRESS / T1 OPEN。只在合成环境验证，不部署真实环境、不扩大前端范围；
旧客户端 `CLIENT_UPGRADE_REQUIRED` 契约不变。下述实现/验证是第 1 步历史快照，当时第 2–4 步未执行；
后续第 2 步记录见 §18.35。

**实现范围**

- [共享启动助手](../../backend/common/services/completionActivation.js)与两个正式 server：
  默认 legacy，显式空/非法模式拒绝；maintenance 认证后阻断任务/媒体/内部引用及签名 content，
  不执行旧 GET 恢复；enabled 要求停写声明与明确 URI，分服务检查，resource 另执行存储探针。
- 当前 enabled 在预检成功后仍返回 `COMPLETION_ASSEMBLY_NOT_READY`，不装配旧 writer、不监听。
  正式工厂直接 enabled 调用也拒绝。新 completion HTTP 业务路由未接入。
- legacy 原生只读检查新协议账本、历史终态、任务持久字段及删除凭证，发现状态或查询不确定则拒绝降级。
  不建库/集合/索引；实际连接禁用 autoIndex/autoCreate。合成索引仅由测试显式创建。
- 凭据先于连接校验，MQ/scanner 先于监听；部分连接、队列、监听失败均尝试本次资源收尾，
  外部注入资源不误关，错误固定脱敏。正式工厂拒绝不属于模型的连接，防止预检与业务错库。

**自审修订与负向证据**

1. maintenance 外层复制 locals 导致内层旧作业路由不可见新队列：改为共享 locals，真实 HTTP 验证。
   `/tmp/lms-t1-r3-startup-locals-red-v2.json/.log`：40 通过/1 失败，退出码 1，准确命中缺失 exchange。
2. homework 媒体凭据未在连接前验证：复用现有配置校验器，注入 app 也不绕过默认校验。
   `/tmp/lms-t1-r3-startup-validation-red.json/.log`：42 通过/1 失败，退出码 1。
3. 独立自审 P1，B 库预检却访问 A 库正式模型：正式工厂与默认启动路径拒绝非模型连接。
   两个真实合成库分别放入历史终态/空数据，修复前 resource 错误启动；homework 返回普通启动失败，
   而非预期的连接不匹配错误，该红版不能证明 homework 已成功监听。
   `/tmp/lms-t1-r3-startup-two-db-red-v2.json/.log`：21 通过/2 失败，退出码 1。
   修复后在 connect/listen 前拒绝，两库快照不变，两个已有连接不关闭；直接工厂同样拒绝。
4. 独立自审 P2，局部 MQ 清理失败被外层改成普通启动失败：固定 code 加入脱敏白名单，
   组合注入 createChannel 与 connection.close 失败，保留清理失败码、仍收尾数据库、不监听。
   `/tmp/lms-t1-r3-startup-review-red.json/.log`：43 通过/3 失败，退出码 1，含上述两服务工厂检查和 MQ 错误码。

初始红灯 `/tmp/lms-t1-r3-startup-red.json/.log`（26 失败），旧测试适配前
`/tmp/lms-t1-r3-startup-focused-v1.json/.log`（36 通过/5 失败）均保留。
维护 HTTP 测试初稿误把已有 server 传给 app harness，执行中断（exit 130，`startup-locals-red.log`）；
已改用显式监听 server 的 supertest。双库初稿全局 disconnect 误关 B 库导致第二例 fixture 失败
（`startup-two-db-red.json/.log`），已限定关闭 A 连接，v2 两例均为有效负向失败。
这些调试/中断证据不计作成功门禁，不覆盖历史 socket hang up、两项偶发 401 或 R1/R2 失败证据。

**验证与范围约束**

- 定向最终 `/tmp/lms-t1-r3-startup-focused-final.json/.log`：6 套件/93 用例通过，零失败/跳过，
  退出码 0，12.217 秒。包含原 homework/resource 生产隔离 2 套件/9 用例；资源侧原 7 用例仅调整
  startSession spy 到正式模型连接，不删除冷加载、凭据或协议拒绝断言。
- 前一版全量 `/tmp/lms-t1-r3-startup-family.log` 因自审修订主动中断（exit 130），不作为通过证据。
  最终全量冻结清单 `/tmp/lms-t1-r3-startup-code-manifest-final.json`：759 文件，SHA-256
  `d289ec5bc6222ba8bd5472a428aeea83d5e6cbb6972c145950a12975475b7201`。
- 最终全量 `/tmp/lms-t1-r3-startup-family-final.json/.log`：114/114 套件、2223/2223 用例，
  零失败/跳过，退出码 0，316.692 秒。报告 SHA-256：
  `09744614e503fa23f59e79cf78dd6229afaa47af8ea5c2d5af90a3a97073f2d1`。
  `/tmp/lms-t1-r3-startup-final-evidence.json` 比对 R2 fsync 全量，原 2154 用例完整保留，新增 69 用例；
  只沿用前述三组动态 UUID/时间标题的限定规范化，不泛化其他标题。759 个冻结文件执行后无变化；
  相对 R2 仅 5 个既有代码/测试文件变化、新增启动助手及 2 个测试文件。
- 执行环境 Node v22.23.3 / macOS；最终命令（无失败重试或用例跳过）：

  ```bash
  npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r3-startup-family-final.json
  npm run docs:family:check
  git diff --check
  ```

  文档 Gate、7 份相关文档的 140 个本地链接/代码围栏及 diff 检查通过。历史证据仍保留，
  `/tmp` 报告持久归档仍归 R4；本次不代表 Linux CI、真实介质、断电或备份恢复验收。
- 独立只读复核确认 P1 连接身份与 P2 MQ 清理码的实现/测试覆盖已闭环，未发现新可行动代码问题；
  其复核未重新执行测试，执行结果以本节定向及最终全量报告为准。
- 回滚仅涉及本批启动助手/server/测试和记录；若已有新协议状态，必须保留门禁和账本/凭证，
  不回退旧 writer。无真实库迁移、存储挂载、部署、前端改动或 Git 发布。
- R1/R2 及获批 P2 保持 CLOSED；本批自审修订提交用户复审，不自行关闭 R3/R4/T1。

#### 18.34.1 第一步最终复审及关闭裁决

- 用户已批准关闭 R3 第一步、正式模型连接一致性 P1 和局部 MQ 清理错误码 P2；上文待审表述为历史记录。
- 复审 `/tmp/lms-t1-r3-startup-review-focused.json/.log`：9 套件/185 用例通过，零失败/跳过，23.702 秒。
- `/tmp/lms-t1-r3-startup-review-mutations.json`：临时移除连接检查、仅移除启动提前检查、移除清理码白名单，
  分别触发 4、2、1 项对应失败；无加载失败或超时假阳性，源码没有改变。
- 759 个冻结文件及全量报告哈希复核一致；沿用 114 套件/2223 用例全量证据，不把复审定向写成全量重跑。
- 历史失败保留；批准继续 R3 第二步 resource 正式组合与删除分派，仅合成环境验证，前端范围不扩大。
  第三、四步和 R4 未完成，真实部署未授权，T1 总门禁 OPEN。

### 18.35 R3 第二步：Resource 正式组合与删除分派

状态：实现提交复审（2026-10-23），R3 IN_PROGRESS / T1 OPEN。第 1 步及 P1/P2 已按 §18.34.1 关闭，
本节不关闭 R3 整体或 T1。仅使用 MongoMemoryReplSet、临时私有目录和显式回环 HTTP/TCP；未部署真实环境。

**实现与范围**

- [resource 正式 server](../../backend/services/resource-service/server.js)在 enabled 分支延迟装配既有 operation、
  privacy、journal 和内部协议分流器，使用同一正式模型连接/事务运行器。预检及必要的 scanner 初始化成功才监听。
  legacy 仍冷加载原路由，maintenance 仍阻断；homework enabled 继续拒绝，等待第 3 步。
- [删除分派](../../backend/services/resource-service/services/mediaDeletionDispatcher.js)先验证实时身份和家庭范围，
  在相同范围内查询 Asset/Tombstone。家长限定当前 childIds，只有 null-child avatar 例外；孩子限定本人和有效令牌代次。
  墓碑优先，完成作品只走整组隐私删除，其余合法 purpose 保持原删除；不按客户端 purpose 或错误回退。
  其他家庭、移出家庭的孩子及不存在媒体统一 404；分类数据库故障固定脱敏 503，写服务再次鉴权。
- enabled 公共 DELETE 拒绝非空 body，成功仍为 204；删除后清理、日志失败重试和丢响应重建重放保留首次审计与精确凭证。
  上传、access、签名 content、PDF purpose/下载限制、安全 profile 保留；无公开 journal/正文路径、后台清理或新前端功能。
- enabled 不接受替代 app/媒体依赖工厂；resource 自定义启动工厂在连接前拒绝，不能返回未装配应用绕过门禁。
  本批不改 complete/confirm 版本契约或 `CLIENT_UPGRADE_REQUIRED`，不把 resource 单服务可用写成完整家庭功能已启用。

**测试与自审修订**

新建 [正式组合套件](../../backend/services/resource-service/__tests__/completionProductionAssembly.test.js)，31 个用例覆盖：
正式启动、全引用集合/精确代次、PREPARED/COMMITTED 删除、旧新分流、实时权限/缺失一致响应、日志失败重试、
清理后墓碑、公开 204 丢响应后重建、首次审计、私有内容、PDF、两种安全 profile 及启动失败收尾。
legacy 隔离套件增加新分派模块的冷加载拒绝断言，不删原用例。自审及独立只读复核处理：

1. 自定义启动工厂可绕过 enabled 正式组合：新增拒绝且工厂不得调用的用例；修复前实际监听，现于连接前阻断。
2. 父母分类只查 familyId，移出家庭孩子的现存媒体/清理后墓碑呈 403，而缺失 ID 为 404：补实时 childIds 过滤；
   真实保留媒体、清理后墓碑、不存在 ID 三类统一 404 且无写入，另保留 null-child avatar 成功用例。
3. 最初缺 secure-production 正式组合证据：补真实启动 PING、clean 上传扫描审计、FOUND/不可用拒绝且无元数据/正文残留，
   PING 失败不监听并关闭本次拥有的连接。使用回环 TCP 协议桩，不宣称真实 ClamAV 或低配置性能已验收。
4. TCP 桩最初把单次 data 当完整请求：改为累计 NUL 命令、完整 INSTREAM 长度帧至零帧后只回复一次，处理 socket error；
   逐字节 PING/INSTREAM 两例要求最后一字节前无回复/无完成记录，后续重复数据不重复回复。
   各扫描成功/失败路径另断言实际到达的请求序列，避免前置失败假阳性。

保留真实红灯和调试记录，不将 fixture 故障写成有效负向保护：

- `resource-red.json/.log` 与 `resource-focused-v1.json/.log`（下同完整前缀 `/tmp/lms-t1-r3-`）因 ConfigManager
  缺测试 MONGO_URI 在加载阶段失败、0 用例，不是有效红灯。补合成配置后，保留第 1 步 enabled 拒绝运行
  `resource-red-v2.json/.log`：15 用例均按装配未就绪失败，退出码 1；这是激活门禁红灯，不声称全部代码先写测试。
- `resource-expanded-red.json/.log`：23 通过/2 失败；一项为工厂绕过，另一项 PDF fixture 默认 object-stream 被既有解析器拒绝。
  PDF fixture 改为既有测试采用的非 object-stream 编码，未放宽生产解析器。
- `resource-scope-red.json/.log`：26 通过/3 失败，新增移出孩子的 403/403/404 命中范围缺陷；另两项为上述工厂/PDF。
- 修订后 `resource-focused-v3.json/.log`：6 套件/118 用例，退出码 0，18.061 秒。
  TCP 分包补强后 `resource-focused-final.json/.log`：1 套件/31 用例，退出码 0，7.336 秒，均零失败/跳过。
- 独立只读复核确认以上修订与测试已闭环，未发现新的可行动问题；其未执行测试，不代替主线程全量结果。

**最终验证与门禁边界**

- 冻结 `/tmp/lms-t1-r3-resource-code-manifest.json`：761 文件，SHA-256
  `3735ca1a9bbdd057ad75a287d9da124f3ce86cbc2062a6f3c1a66210fde42fa1`。
  当前 HEAD `79b346155abf4fefd2afdabe12c7e5a87db1448e`，实现包含未提交文件，故以冻结内容哈希而非 HEAD 单独标识测试版本。
- 全量 `/tmp/lms-t1-r3-resource-family.json/.log`：115/115 套件、2254/2254 用例，零失败/跳过，
  退出码 0，341.652 秒；报告 SHA-256 `a1b4839796a427d1687cd08ea03a8b5f31ad209e8a44f27453a637b16ddd6101`。
- `/tmp/lms-t1-r3-resource-final-evidence.json` 比对第 1 步最终全量：原 2223 用例完整保留，新增 31 用例，
  仅沿用既有三组动态 UUID/时间标题的限定规范化；761 个冻结文件运行后无变化。
  相对第 1 步仅 7 个既有代码/配置/测试文件变化、新增 dispatcher 与正式组合测试；两服务原隔离 2 套件/9 用例仍通过。
- Node v22.23.3 / macOS，命令如下；本轮全量未通过失败重跑或跳过取得成功：

  ```bash
  npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r3-resource-family.json
  npm run docs:family:check
  git diff --check
  ```

  文档门禁通过；7 份相关文档的 144 个本地链接及代码围栏检查通过，diff 检查通过。
  `/tmp` 证据持久归档仍归 R4，不将本地合成测试当作 Linux CI、真实介质、断电或备份恢复验收。

历史 socket hang up、两项偶发 401、R1/R2 和第 1 步失败报告全部保留。
新丢响应测试主动制造且断言的 socket hang up 是预期故障，不是历史偶发失败的替代或删除理由。
不执行真实数据库修复/迁移、密钥变更、挂载、部署、Git 提交或推送。写入新协议状态后不得切回旧 writer，
应停写并保留账本/映射/凭证/journal，再用已验证的兼容版本恢复或前进修复；完整回滚要求仍见 R3 方案 §6。
下一步先复审本批；获批后再做第 3 步 homework 正式组合，第 4 步/R4/T2/T8 不因本批通过而关闭。

#### 18.35.1 第二步复审关闭与 P3 补强

- 2026-10-23 用户复审通过，批准关闭 R3 第二步并继续第三步；本批及非阻塞 P3 状态 CLOSED，R3 整体 IN_PROGRESS / T1 OPEN。
- 复审定向 `/tmp/lms-t1-r3-resource-review-focused.json/.log`：10 套件/190 用例通过，零失败/跳过，退出码 0，25.934 秒。
  761 个冻结文件与 §18.35 全量报告哈希一致；沿用全量证据，不把定向复跑写成全量重跑。
- `/tmp/lms-t1-r3-resource-review-mutations.json`：移除启动工厂拒绝、孩子范围、墓碑优先及加入错误后旧删除回退，
  分别触发 1、1、2、2 项失败，无加载失败假阳性；移除测试桩 replied 保护未被拦截，记录为非阻塞 P3。
- P3 已在首次响应之后、重复整包之前增加 `Buffer.alloc(4)` 输入，要求不重复响应且请求记录只保留一次。
  `/tmp/lms-t1-r3-resource-p3-mutant.json/.log`：仅在运行时移除 replied 保护后 29 通过/2 失败，退出码 1，
  两个失败均命中新增断言，非加载或超时故障。正常源码 `/tmp/lms-t1-r3-resource-p3-final.json/.log`：
  31/31 通过、零跳过，退出码 0，5.502 秒；未修改扫描器生产逻辑。
- 保留所有历史失败和前述报告；本次测试修改不冒充原冻结版本，将纳入第三步新冻结清单与全量验证。
  真实环境部署未授权，前端范围及旧客户端升级拒绝不变；第三、四步与 R4/T1 不随第二步关闭。

### 18.36 T1 R3 第三步：Homework 正式组合

**Status:** IMPLEMENTED / READY_FOR_REVIEW；第 1–2 步及对应 P1/P2/P3 CLOSED，R3 IN_PROGRESS，R4/T1 OPEN。
2026-10-23 用户批准关闭第二步、补齐 P3 并实施第三步；仅合成环境验证，不扩大前端范围、不部署真实环境。

**实现与边界**

- [homework 正式工厂](../../backend/services/homework-service/server.js)在 enabled 分支延迟装配现有完成、确认、
  只读和编辑/取消归档服务，使用正式模型所属连接的真实事务运行器、completion client 与记星 HTTP client。
  本地预检和必要 MQ 初始化完成才监听；enabled 拒绝替代 app、媒体/路由工厂，以及自定义启动工厂。
  legacy 仍冷加载旧路由，maintenance 仍仅拒绝，不通过错误回退旧 writer。
- 新[统一路由](../../backend/services/homework-service/routes/growthTaskCompletionProduction.js)严格创建，GET 使用只读投影；
  PATCH 按是否显式包含 attachmentMediaIds 分派，空数组仍走材料编排；完成/确认和 DELETE 使用既有新服务。
  不复制事务状态机，不跨服务写数据库，不增加公开恢复接口或清理调度。
- 提取最小[家长授权](../../backend/services/homework-service/services/growthTaskCompletionParentAccess.js)和显式转换/校验 helper，
  保留实时家庭/孩子归属、鉴权优先、null 语义、最终 owner/版本 CAS。材料服务开启 completionIsolation；
  材料和普通字段统一发布，pending 恢复同时匹配原有序附件集合和持久普通字段 patch，异正文 409 且零推进。
- 材料 pending 错误仅公开合法的 error.details.resourceId；POST 占位后用该任务 ID 和仅附件 PATCH 恢复，
  原修改用原完整 PATCH 恢复。GET 不恢复、不发星，不暴露内部映射、owner、摘要或未知嵌套字段。
  缺 UUID/所见版本的旧完成/确认请求仍 400 CLIENT_UPGRADE_REQUIRED，不为旧前端提供兼容 writer。

**测试与自审修订**

- 新[正式组合测试](../../backend/services/homework-service/__tests__/services/growthTaskCompletionProductionAssembly.test.js)
  46 项：真实正式 homework/resource 工厂及真实 progress 记星路由在显式回环 HTTP 下组合；
  覆盖严格 POST、内部字段拒绝、混合 PATCH/删空、转换失败/nullable、实时权限优先、孩子写权限、
  旧客户端升级拒绝、只读全库快照、取消/归档、确认竞争、首次审计、账本幂等、媒体与记星提交后丢响应恢复。
  为有界测试共用合成副本集；跨服务命令仍实际走 HTTP，progress 不是正式工厂/Gateway 全链路证据，后者留给第四步/R4。
- 新[正式启动测试](../../backend/services/homework-service/__tests__/services/growthTaskCompletionProductionStartup.test.js)
  使用合成副本集和真实默认 startServer，实际通过预检并监听，完成后关闭。原 legacy 冷加载断言保留并加入新模块。
  共享启动套件增加两个服务连接前拒绝自定义工厂的断言。
- 自审修复：原隔离材料恢复只比较附件 ID，相同附件但新标题可返回 200 旧结果。
  新协议模式先匹配完整原意图，异正文返回 409，测试同时要求数据库快照、媒体调用和记星调用均不变，
  随后原请求恢复成功；旧模式行为未改，既有材料最终 CAS/完整引用集合校验保留。
- 独立只读复核未发现其他可证实 P1/P2；复核覆盖正式工厂/预检、实时权限、字段分派、校验脱敏和 GET 无副作用。
  复核者未运行测试，且不替主进程宣告上述异正文修复关闭；其结论不替代本批实际红绿及全量验证。

真实红灯及调试证据均保留，以下文件均以 `/tmp/lms-t1-r3-` 为前缀：

- `homework-factory-red.json/.log`：47 通过/1 失败，homework 自定义启动工厂拒绝前已发生连接；现已连接前阻断。
  `homework-startup-red.json/.log`：默认正式工厂仍 ASSEMBLY_NOT_READY，1 项失败，是启动装配的有效红灯。
- `homework-startup-focused.json/.log`：111 通过/1 失败，测试误期望 UNAUTHENTICATED，实际稳定契约为 INVALID_IDENTITY_ENVELOPE。
  仅校正测试预期，未改身份认证；此失败不作为生产缺陷证据。
- `homework-red.json/.log`：39 通过/4 失败，其中三项记星断言的 fixture 账本查询类型有误，另一项为异正文 200。
  修正 fixture 后 `homework-business-recheck.json/.log`、`homework-pending-intent-red.json/.log` 均 42 通过/1 失败，
  唯一失败命中异正文应为 409 的断言，不是加载或超时；修复后强化零副作用断言并补两项工厂覆盖拒绝。
- `homework-intent-strengthened.json/.log`：45/45，零失败/跳过，退出码 0，7.439 秒。
  `homework-startup-final.json/.log`：4 套件/112 项，退出码 0，11.101 秒；
  `homework-material-final.json/.log`：3 套件/215 项，退出码 0，12.358 秒，原材料与旧 pending 接续用例保留。
  正式组合业务测试首次运行时装配已完成，不宣称上述全部 45 项均在实现前变红。
- 覆盖核对再补一条正式 legacy 工厂混合材料提交丢响应、无 fence 的旧 pending 接续，使用 enabled 原 PATCH 恢复。
  断言 GET 无副作用、原 operationId 复用、完整有序集合、保留/新增/移除的精确代次、普通字段共同发布。
  `homework-legacy-resume.json/.log`：46/46，零失败/跳过，退出码 0，7.713 秒；原 45 项标题和顺序均保留。

**最终验证与门禁边界**

- 首轮 `homework-family-pass1.json/.log`：117 套件/2302 项通过，退出码 0，309.922 秒。
  运行期间追加上述旧 pending 入口用例，`homework-pass1-evidence.json` 如实记录该测试文件相对冻结清单变化，
  因此首轮不能作为最终源码通过证明；保留报告及 `homework-code-manifest-pass1.json`，重新冻结后运行最终全量。
  这不是失败重跑，不删减旧用例或覆盖历史失败。
- 最终 `/tmp/lms-t1-r3-homework-code-manifest.json` 冻结 765 个代码/配置/测试文件，SHA-256
  `ea1816b1db514b06e552f362c072e15906c3d45a0c0abb4f0d0bb169cac1ab40`。
  HEAD 仍为 `79b346155abf4fefd2afdabe12c7e5a87db1448e`，未提交工作区必须用清单哈希标识，不能仅用 HEAD 证明版本。
- 最终 `/tmp/lms-t1-r3-homework-family.json/.log`：117/117 套件、2303/2303 用例，零失败/跳过，
  退出码 0，309.232 秒；报告 SHA-256 `69a0528f849b2f596da63e8ec01a58ce0a34b7218a104e705cf7f30f0aac83ca`。
- `/tmp/lms-t1-r3-homework-final-evidence.json` 对比第二步最终全量：原 2254 项完整保留，新增 49 项
  （正式组合 46、正式启动 1、两服务启动工厂拒绝 2）；仅沿用既有三组动态 UUID/时间标题规范化。
  765 个文件运行后无变化；相对第二步 12 个既有文件变化、4 个新文件，原两端隔离 2 套件/9 项仍通过。
- Node v22.23.3 / macOS；以下命令退出码均为 0：

  ```bash
  npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r3-homework-family.json
  npm run docs:family:check
  git diff --check
  ```

  文档门禁通过，7 份相关文档的 150 个本地链接与代码围栏检查通过；本批 16 个代码/测试文件语法检查通过。
  自审修订与补测已完成，未发现其他可行动 P1/P2；本批 IMPLEMENTED / READY_FOR_REVIEW，不自行批准第三步。
  `/tmp` 证据持久归档仍归 R4；不将合成副本集/HTTP/临时目录结果当作 Linux CI、真实介质或备份恢复验收。

保留历史 socket hang up、两项偶发 401、各批失败报告及第二步 P3 变异证据。
本批合成丢响应测试中主动制造的 socket hang up 为预期故障，不覆盖或删除历史偶发失败记录。
不修改 Compose/前端，不执行真实修复、迁移、密钥变更、部署、Git 提交或推送；不提前关闭第四步/R4/T1。
回滚沿用 R3 §6：无新状态可撤回代码，已有新状态必须停写并保留账本/映射/凭证/journal，禁止换回旧 writer。

#### 18.36.1 第三步复审 P2：原意图快照绑定

**Status:** FIX_IMPLEMENTED / READY_FOR_REVIEW；本次 P2 与第三步等待复审，R3 IN_PROGRESS，R4/T1 OPEN。

2026-10-23 复审发现：材料入口已校验 A 的有序附件与普通字段，但 resume 按 ID 重读可能接续并返回
另一共管家长的 B。B 仍 pending 时会被 A 推进；B 已稳定时会直接作为 A 的成功结果返回。
最终 CAS 不能修复已经换成 B 的恢复起点。用户授权本次修复，不授权关闭第三步或部署真实环境。

**修订与自审**

- [材料服务](../../backend/services/homework-service/services/growthTaskAttachmentMediaService.js)在 completionIsolation
  模式将恢复绑定到已校验快照：家庭/孩子/任务、版本、状态、operation/phase/kind、未知结果标记、
  完成版本/fence、有序公开及待绑定集合、现有及旧绑定精确代次、普通字段 patch。
  重读不一致返回既有 503 MEDIA_REFERENCE_PENDING；先比较再执行稳定返回、旧 pending 接续或远程调用。
- 自审扩展到同入口的稳定任务初次编辑：其第二次读取也必须匹配首次快照，不能接续后来出现的 B。
  原异正文 409、版本 0 旧 pending 的 CAS 接续、最终 owner/阶段/版本 CAS 和完整引用校验均保留。
  未增加 schema、持久控制字段或对外恢复接口；旧模式行为不改。
- [正式组合测试](../../backend/services/homework-service/__tests__/services/growthTaskCompletionProductionAssembly.test.js)
  原 46 项完整保留，新增四项：A 原 pending 重试及 A 稳定编辑分别遭遇 B pending/B stable。
  仅在测试 query.exec 重读前调度真实共管 HTTP 请求，无生产测试 hook、固定 sleep 或伪造数据库行。
  断言 A 返回 503、十组集合快照不变、媒体/发星调用无增加；B pending 后还能按自己的原请求恢复。

**红绿证据**

以下文件均以 `/tmp/lms-t1-r3-homework-` 为前缀；旧报告保留，不覆盖初次交付证据。

- `review-focused.json/.log`：复审原 8 套件/259 项通过；`review-race.json/.log` 使用临时运行时调度复现
  46 通过/2 失败，应拒绝但实际返回 200。原 `review-mutations.json` 的意图/精确代次/GET 副作用保护证据继续保留。
- 永久用例先于修复加入：`snapshot-red.json/.log` 为 46 通过/2 失败，断言应为 503、实际 200，退出码 1。
  修复 pending 入口后 `snapshot-focused.json/.log` 为 4 套件/263 项通过，退出码 0。
- 稳定入口补测先于第二处修复：`snapshot-stable-red.json/.log` 为 48 通过/2 失败，同样命中 503/200 断言，退出码 1。
  两处均修复后 `snapshot-focused-final.json/.log` 为 4 套件/265 项通过，零失败/跳过，退出码 0，20.668 秒。
  包含原材料、协议分流及隔离的 215 项用例，旧 pending 接续与最终 CAS 未删减。

**冻结全量与自审验收**

- `/tmp/lms-t1-r3-homework-snapshot-code-manifest.json` 冻结 765 个文件，SHA-256
  `2810d6210962a13ceaa004eff9675383fa7b822b1865d589cf9283ed3cb9a09b`。
  `/tmp/lms-t1-r3-homework-snapshot-family.json/.log`：117/117 套件、2307/2307 项，零失败/跳过，
  退出码 0，307.458 秒；报告 SHA-256 `85c06a16607c46c35e3d24adcb4288d3c61a4877629c41bfc1575ca907b60694`。
- `/tmp/lms-t1-r3-homework-snapshot-final-evidence.json` 对比第三步初次交付：原 2303 项完整保留，
  新增恰为上述四项；765 个文件运行后无变化，相对前次冻结仅材料服务和正式组合测试两个文件变化。
  未以 HEAD 或旧 2303 项报告代替本次源码验证。
- `npm run docs:family:check`、`git diff --check` 和两份修改 JS 的语法检查均退出码 0；
  七份相关文档的 152 个本地链接与代码围栏检查通过。

- `/tmp/lms-t1-r3-homework-snapshot-mutations.json`：仅临时 Jest transform 注入变异，仓库源码不变。
  分别移除 pending 入口快照、移除稳定入口快照、将比较移动到稳定返回之后，三轮均为 48 通过/2 失败、
  Jest 退出码 1；各自命中对应两项新增断言（应为 503、实际 200），零运行时加载失败、零跳过。
  变异脚本退出码 0 表示三种退化全部被拦截，不表示变异后的实现通过。
  变异后重新核对冻结清单仍零变化；原始红灯与变异失败报告全部保留。
- 自审完成：已检查校验时点、两个入口、旧 pending 接续及后续 CAS；未发现其他可行动 P1/P2。
  本次 P2 修订 IMPLEMENTED / READY_FOR_REVIEW，不自行标记 CLOSED；本节不替代用户复审批准。
保持旧客户端升级拒绝；不改前端/Compose，不部署真实环境，不提交或推送 Git。
保留所有历史 socket hang up、两项偶发 401 及失败报告；新合成故障注入不能覆盖历史失败。
回滚继续遵守 R3 §6，不因本次局部修复解除已有新状态禁止回退旧 writer 的限制，不提前关闭 T1 总门禁。

#### 18.36.2 第三步复审 P2：空更新最终重读

**Status:** FIX_IMPLEMENTED / READY_FOR_REVIEW；本次 P2 与第三步仍待复审，R3 IN_PROGRESS，R4/T1 OPEN。

2026-10-23 对 §18.36.1 复审时，原 4 套件/265 项及三种变异均有效，但发现空更新分支仍直接
`load(task._id)` 返回：仅提交未变化的附件集合且没有普通字段 patch，另一个家长 B 可在最后一次重读前
写入新意图。B pending 和 B stable 均返回 200，后者甚至返回 B 的不同标题/附件。
没有观察到 A 额外写数据库或调用远程服务，但成功响应未绑定原意图；因此上一轮 P2 未获关闭。
用户授权本次补充修复，不授权真实环境部署或关闭 T1。

**修订与永久用例**

- [材料服务](../../backend/services/homework-service/services/growthTaskAttachmentMediaService.js)仅在 completionIsolation
  空更新分支保存已校验快照，最后一次只读加载后再次比较；消失或快照不匹配时拒绝，不返回替代意图结果。
  比较使用同一 recoverySnapshot，沿用现有 503 MEDIA_REFERENCE_PENDING/resourceId 契约。
  不调用 resume 推进新意图，不新增控制字段、schema、索引或 writer；legacy 行为及后续写入 CAS 不变。
- [正式组合测试](../../backend/services/homework-service/__tests__/services/growthTaskCompletionProductionAssembly.test.js)
  原 50 项标题保留，复用真实 HTTP 共管交错 helper，在空更新的第四次查询（最终重读）前提交 B。
  新增 B pending/stable 两项负向用例，要求 503、十组集合快照不变、媒体/发星调用不增加；B pending 可按原请求恢复。
  另加无竞争空更新正向用例，要求 200 且数据库（含版本）和远程调用零变化；没有生产 hook 或固定等待。
- 旧 pending 版本零接续、未知结果恢复、精确代次及最终 owner/阶段/版本 CAS 均保留。
  仅更新此次设计/API/实施与运维边界说明，不扩前端，旧客户端 CLIENT_UPGRADE_REQUIRED 不变。

**评审、红绿及变异证据**

- 上轮只读复审证据 `/tmp/lms-t1-r3-homework-snapshot-review-summary.json`、`snapshot-review-noop*.json/.log`
  （完整前缀均为 `/tmp/lms-t1-r3-homework-`）继续保留；运行时探针为原 50 通过/新增 2 失败。
- 本次永久用例先于代码修复：`/tmp/lms-t1-r3-homework-noop-red.json/.log` 为 51 通过/2 失败、退出码 1，
  两项均命中应为 503、实际 200；无竞争正向用例已通过，非加载或超时导致红灯。
- 修复后 `/tmp/lms-t1-r3-homework-noop-focused.json/.log`：4 套件/268 项通过、零失败/跳过，退出码 0，21.678 秒。
  包含原材料、隔离及协议分流 215 项，未删减旧 pending 接续或最终 CAS 用例。
- `/tmp/lms-t1-r3-homework-noop-mutations.json`：临时 Jest transform 仅改变运行时源码，不修改仓库。
  移除本次空更新 guard 时 51 通过/2 失败；仅检查 B pending 时 52 通过/1 失败，准确命中 B stable。
  重放前三种变异（移除 pending 入口、移除稳定入口、延后 guard）各 51 通过/2 失败。
  五轮 Jest 均退出码 1，失败均为 503/200 的对应断言，零加载失败/零跳过；汇总脚本退出码 0 表示变异均被拦截。

**最终冻结验证与自审**

- `/tmp/lms-t1-r3-homework-noop-code-manifest.json` 冻结 765 个代码/配置/测试文件，SHA-256
  `1764e6a48a3ae9d7001bec5a4f160fdb84e446b2b9d7c5b1ac66afd4b8fdd527`。
- `/tmp/lms-t1-r3-homework-noop-family.json/.log`：117/117 套件、2310/2310 项，零失败/跳过，退出码 0，
  346.085 秒；报告 SHA-256 `6bb8418aa8ae4f68b92b20ee23221c936faefdc4546cd1ca5fdc9458b05d1ec6`。
  命令：`npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r3-homework-noop-family.json`，Node v22.23.3/macOS。
- `/tmp/lms-t1-r3-homework-noop-final-evidence.json` 核对上一轮 2307 项完整保留，新增恰为两项空更新并发负向
  和一项无竞争正向用例；765 个文件运行后无变化，相对上一轮冻结仅材料服务及正式组合测试两个文件变化。
  此前 §18.36/18.36.1 的报告保留，不冒充本次源码验证。
- `npm run docs:family:check`、`git diff --check`、两份修改 JS 的语法检查退出码均为 0；
  七份相关文档的 154 个本地链接和代码围栏检查通过。
- 自审核对了最终读取比较时点、两类交错、空更新零副作用、旧 pending 接续及其他重读出口的相邻版本/
  operation/阶段/精确代次检查；未发现其他可行动 P1/P2。本次修订 IMPLEMENTED / READY_FOR_REVIEW，
  不自行将 P2 标为 CLOSED；`/tmp` 证据持久归档仍归 R4，合成验证不替代真实环境/介质验收。

保留所有历史 socket hang up、两项偶发 401 和本次红灯/变异失败，不以合成丢响应覆盖历史偶发故障。
仅合成环境验证，不部署真实环境、不改前端/Compose、不提交或推送 Git；回滚遵守 R3 §6，已有新状态不切旧 writer。
本次修订待用户复审，不自行关闭 P2、第三步、R3/R4 或 T1 总门禁。

#### 18.36.3 第三步及空更新 P2 关闭

2026-10-23 用户复审批准关闭本次空更新 P2 及 R3 第三步，授权继续第四步。
**Status:** 第三步及 §18.36.1/18.36.2 材料快照 P2 CLOSED；R3 第四步 IN_PROGRESS，R4/T1 OPEN。
复审重跑 `/tmp/lms-t1-r3-homework-noop-review-focused.json/.log` 为 4 套件/268 项通过，退出码 0，22.285 秒。
`/tmp/lms-t1-r3-homework-noop-review-mutations.json` 五种变异有效：前四种各 51 通过/2 项预期失败，
仅检查 pending 的变异 52 通过/1 项预期失败；均为对应 503/200 断言，无加载失败/跳过。
765 个冻结文件无变化，复审核实原 117 套件/2310 项全量及哈希，未声称本轮重新执行全量。
保留 §18.36–18.36.2 的原状态、红绿报告、全部历史失败，关闭不等于真实启用或 T1 完成。

### 18.37 T1 R3 第四步：正式链路与配置准备

**Status:** IMPLEMENTED / READY_FOR_REVIEW；第三步及空更新 P2 已关闭，第四步待用户复审；R3 整体 IN_PROGRESS，R4/T1 OPEN。
执行范围：Gateway 与三服务正式工厂的 HTTP 链路、身份及内部凭据边界、维护和回滚验证、默认关闭的 Compose/env 配置。
沿用已批准 R3 §6：有新状态后禁止 legacy/旧二进制写入，保留数据库/账本/映射/凭证/journal；回滚前先停写。
裁定：本次配置准备覆盖家庭最小栈及 Ubuntu 栈；学校参考 Compose/Kubernetes 不作为新协议部署入口，保持未启用。
不创建新恢复接口或自动清理，不把 T2 客户端适配或 R4-G1/G2 纳入完成声明。

**实现与审查范围**

- [正式组合测试](../../backend/services/homework-service/__tests__/services/growthTaskCompletionProductionAssembly.test.js)
  复用实际 Gateway、homework/resource 正式工厂，并将原裸记星 router 替换为正式 progress `createApp`。
  原 53 项完整保留，新增 12 项：创建/完成/确认/读取链路、两种旧客户端升级拒绝、JWT/孩子代次/实时家庭边界、
  内部路径不公开、媒体提交/记星提交各一次丢响应恢复、上传/签名内容/隐私删除、维护阻断、实际启动回滚、
  公开完成和确认各一次响应丢失重放。断言持久集合、精确代次、调用次数、首次审计和单条账本，不只断言 HTTP 200。
- [Gateway 边界](../../backend/gateway/identityMiddleware.js)在公开入口剥除客户端 `x-service-token`；
  [代理测试](../../backend/gateway/__tests__/proxyIdentity.integration.test.js)增加认证、普通媒体、签名 content 三条上游实收头检查。
  不新增公开内部路由，不改变 JWT 签名或服务端 client 凭据。现有冷加载测试仅显式限定 legacy，原隔离断言保留。
- 家庭/Ubuntu 两套 Compose 共用 mode/paused 环境变量，默认 legacy/false；resource storage confirmed 默认 false，
  journal 单独命名卷，不给其他服务挂载、不增加内部端口。模板和 Compose 受
  [配置测试](../../backend/common/deployment/__tests__/completionCompose.test.js)保护。
- 文档门禁原来把 Ubuntu 模板所有键当作必填密钥；本次保留密钥精确集合，显式加入三个非密钥开关并校验默认关闭值。
  六项永久负向用例在内存替换模板，分别拒绝 enabled/paused/storage 默认开启、缺控制键、缺密钥和未知键；不改工作区文件。
  另两项检查 backend/Ubuntu 模板默认值。未用跳过门禁或宽泛忽略环境键解决不匹配。
- 同步总体设计、API、装配方案、运维、计划及追踪状态。卷存在不等于存储就绪：runtime UID/0700/完整祖先链、
  独立持久介质、索引及备份仍须操作者核实；不自动创建目录、修权、建索引或真实部署。

**过程证据（不可替代最终冻结结果）**

- `/tmp/lms-t1-r3-step4-config-red.json/.log`：2 套件、5 失败/1 通过，退出码 1；三个凭据透传和两项缺配置的真实红灯。
  后续 `config-green` 为 2 套件/6 项通过；`storage-red` 保留两项缺失 storage confirmed 的预期失败。
- `chain-first` 保留 outsider 403/404 测试预期错误；`chain-green` 虽命名 green，实际因失效孩子代次预期错误而失败。
  权限实现未为测试改动：任务越权 403、孩子代次失效 401、Gateway 过期 JWT 403、媒体越权 404。
- `chain-final` 虽命名 final，实际 78 通过/2 失败：公开丢响应钩子在 mounted router 返回时用被裁剪的 `req.path`，未触发断链。
  改为进入 Gateway 前捕获 `originalUrl`；`chain-recheck.json/.log` 为 5 套件/80 项通过、零失败/跳过，退出码 0。
  两项公开丢响应测试均要求实际连接失败及 lost=true，再验证重放不写库、不增加远程调用；不是模拟错误返回。
- `/tmp/lms-t1-r3-step4-docs-red.log` 保留模板键门禁失败；修订后 `docs-green.log` 退出码 0。
  `config-final.json/.log` 为 2 套件/13 项通过，包含六个配置负向用例及原文档门禁三项，退出码 0。
  随后加强独立媒体卷和 journal 不得挂载其他服务的断言，`config-recheck.json/.log` 仍为 2 套件/13 项通过。
  本段省略前缀的路径均为 `/tmp/lms-t1-r3-step4-`，不删除或覆盖这些失败记录。
- `/tmp/lms-t1-r3-step4-compose.json`：两份 Compose × default/maintenance/enabled 六组 `config -q` 均退出码 0；
  使用合成变量、`--env-file /dev/null`，渲染配置仅在内存检查，不输出密钥。没有 up/build/pull、真实容器或真实数据操作。
- 独立只读审查未发现本轮可行动问题，核对原 53 项保留、真实提交后断链、精确代次/审计和启动回滚边界。
  文档门禁随后补充的默认值检查由作者另行核对，未宣称独立审查覆盖该后续修改。
- `/tmp/lms-t1-r3-step4-interim-family.json/.log` 为 118 套件/2335 项通过、退出码 0；运行期间补充了配置门禁检查，
  因此仅保留为过程证据，不作为冻结源码验证或第二轮稳定性证据。对应旧冻结清单另存 `interim-code-manifest.json`，
  之后重新冻结所有代码/配置/测试并重跑；不以过程全绿代替最终验证。

**最终冻结验证与自审**

- `/tmp/lms-t1-r3-step4-code-manifest.json` 冻结 771 个代码/配置/测试文件（原 765 加新配置测试、四份环境/Compose 和文档门禁脚本），
  SHA-256 `401919b873c445fdaff900ac794dbc44be8761cb364cab7a19b72dfebe20e550`。
  Git HEAD 仍为 `79b346155abf4fefd2afdabe12c7e5a87db1448e`，工作区未提交；以清单而非 HEAD 代表实际验证源码。
- Node v22.23.3/macOS 执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r3-step4-family.json`：
  **118/118 套件、2335/2335 项，零失败/跳过，退出码 0，330.39 秒**。
  `/tmp/lms-t1-r3-step4-family.json/.log` 保留原始结果，JSON SHA-256
  `d727afdf87d2e1684092dc9732d1d878eb891dc33185583c491d87734cf7b0cf`。
- `/tmp/lms-t1-r3-step4-final-evidence.json` 对比第三步最终报告：原 **2310 项完整保留**，新增恰为
  12 项正式链路、3 项 Gateway 凭据边界、10 项配置/门禁测试；771 个冻结文件运行后零变化。
  只沿用既有三个动态测试标题的 UUID/时间归一化，不忽略其他用例名称或删减断言。
- `npm run docs:family:check`、`git diff --check`、七份相关 JS 语法检查通过；相关八份文档内部路径和代码围栏检查通过。
  六组 Compose config 通过只证明配置语法和拓扑，不代表服务成功启动或真实卷合规。
- 自审结论：Gateway 原来透传客户端服务凭据的缺口已被真实上游断言捕获并修复；
  文档门禁的模板分类与默认值保护已同步，测试预期和公开丢响应钩子的错误已纠正，失败报告保留。
  复核默认关闭、完整集合/精确代次、终态重放、首次审计、只读边界及写入后禁止降级，未发现其他可行动 P1/P2。
  独立只读审查结果同样未发现本轮链路可行动问题，但不代替用户复审；不自行关闭第四步、R3 或 T1。

**验证边界及回滚**

合成 JWT 为测试直接签发；没有运行 user-service 登录流程。跨服务命令走真实回环 HTTP，但三个服务共用临时副本集，
不是物理分库/多进程部署验证。实际 startServer 演练复用模型既有连接，不能代替冷连接/所有权收尾专项用例。
无新状态时 enabled → 停止监听 → 受保护 legacy 成功；写入新状态后两服务拒绝 legacy，持久状态和日志保留。
没有通过删除协议数据绕过防降级；旧二进制仍受发布纪律限制，回滚按 R3 §6。
保留历史 socket hang up、两项偶发 401 和全部原红灯。仅合成环境，不扩大前端、不部署、不提交或推送 Git。
R3 第四步提交复审，不自行关闭 R3/R4/T1；R4-G1/G2、证据持久归档、T2 客户端和 T8 真实介质仍待后续验收。

### 18.37.1 R3 第四步复审 P2：控制键唯一性与默认关闭

**Status:** FIX_IMPLEMENTED / READY_FOR_REVIEW；P2 修复提交复审，第四步及 R3 未关闭，R4/T1 OPEN。
本节追加复审发现与修复证据，不覆盖 §18.37 原自审结论或历史失败。仅合成配置验证，无真实部署、数据或前端改动。

**复审发现及修订**

- 原门禁使用键集合及默认行存在性检查，无法拒绝重复声明。追加 `COMPLETION_WRITES_PAUSED=true` 或
  `COMPLETION_STORAGE_CONFIRMED=true` 后，原测试仍通过但 Compose 实际取最后值。原复审证据
  `/tmp/lms-t1-r3-step4-review-defaults.json`、`review-duplicate-tests.json/.log` 保留；后者 10 项通过不构成安全证明。
- [文档门禁](../../scripts/check-family-docs.js)使用已有 dotenv 解析器读取两份模板的实际标量值，并在解析器折叠重复键前按行统计声明。
  backend/Ubuntu 模板三键均须恰好一次，解析后分别严格为 `legacy`、`false`、`false`；不放宽 Ubuntu 密钥精确集合。
  同值重复和错误值在前、安全值在后同样拒绝；本规则限定模板单行控制键，不改变运行时显式启用流程。
- [配置测试](../../backend/common/deployment/__tests__/completionCompose.test.js)原 10 项保留，新增 48 项负向用例：
  两模板 × 三键 × 后置冲突、前置冲突、后置同值、前置同值、export 冲突、前置 export 冲突 CR、缺键、唯一不安全值。
  另新增 4 项引号/空白/注释/export/CRLF/CR 正向格式验证；原两项默认值检查也增强为唯一性和解析值断言。

**红绿、变异及实际配置证据**

- `/tmp/lms-t1-r3-step4-defaults-red.json/.log`：先加入初版矩阵，旧实现 38 失败/18 通过，退出码 1。
  修复后 `defaults-focused.json/.log` 为 2 套件/59 项通过；随后补六项前置 export/CR 顺序用例，最终验证另记，不混用中间结果。
- `/tmp/lms-t1-r3-step4-defaults-mutations.json`：仅在临时 Jest transformer 中分别移除唯一性、默认值守卫，
  62 项中分别 24 项、9 项预期失败，退出码均为 1，无运行时加载错误或跳过；失败均为门禁未抛错断言。
  对应 `defaults-mutant-unique.json/.log` 和 `defaults-mutant-value.json/.log`；仓库源码未被变异修改。
- `/tmp/lms-t1-r3-step4-defaults-compose.json/.log`：两模板 × 两 Compose × 15 种输入，共 **60 组**
  `config -q` 和 JSON 渲染核对通过（辅助脚本退出码 0）。12 组唯一安全模板被门禁接受；48 组重复声明均拒绝。
  包含冲突前后顺序、同值重复、export 覆盖，逐一核对 homework/resource 的实际值，不以 YAML 字符串存在性代替生效值。
  使用临时合成文件、合成密钥，并清除子进程环境中的三个控制键；渲染凭据不写入报告，临时目录收尾删除。
  没有执行 up/build/pull；此证据不是服务启动、真实存储、独立数据库或部署验收。

本段省略前缀的证据路径均以 `/tmp/lms-t1-r3-step4-` 开头。最终冻结全量及自审结论在下方续记。

**最终验证与自审**

- `/tmp/lms-t1-r3-step4-defaults-focused-final.json/.log`：最终两份定向套件 **65/65 项通过**，零失败/跳过，退出码 0，8.152 秒。
  命令：`node node_modules/jest/bin/jest.js --config backend/jest.family-common.config.js --runInBand --runTestsByPath backend/common/deployment/__tests__/completionCompose.test.js backend/common/deployment/__tests__/familyDocumentationGate.test.js --json --outputFile=/tmp/lms-t1-r3-step4-defaults-focused-final.json`。
- `/tmp/lms-t1-r3-step4-defaults-code-manifest.json` 冻结 771 个代码/配置/测试文件，SHA-256
  `52f27d2f1a3a6521ac51c442a661750a67caaeff7d828576d62c8270f0cc2a77`。
  Git HEAD 仍为 `79b346155abf4fefd2afdabe12c7e5a87db1448e`；工作区未提交，清单代表实际受测源码。
- Node v22.23.3/macOS 执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r3-step4-defaults-family.json`：
  **118/118 套件、2387/2387 项通过**，零失败/跳过，退出码 0，331.846 秒。
  `/tmp/lms-t1-r3-step4-defaults-family.json/.log` 保存原始报告，JSON SHA-256
  `f7bb1b5337afb1e6de34c127536c02776675f6047f00032dd74061bf5cea544a`。
- `/tmp/lms-t1-r3-step4-defaults-final-evidence.json` 核对上一轮最终报告：原 **2335 项完整保留**，新增 52 项，
  771 个冻结文件运行后零变化；相较上一轮仅配置测试和文档门禁脚本两个代码文件变化。
  沿用既有三个动态测试标题的 UUID/时间归一化，无其他名称忽略，不将本轮通过重写为历史失败不存在。
- `npm run docs:family:check`、`git diff --check`、两份修改 JS 的 `node --check` 通过；
  四份修改文档的 97 个内部路径及代码围栏检查通过。原定向/全量报告不覆盖，证据持久归档仍属 R4。
- 自审结论：唯一性守卫负责拒绝所有重复声明，解析值守卫负责拒绝唯一但不安全的值，两个守卫均有独立变异证据。
  原精确密钥集合、合法单行格式和失败测试的读文件 mock 收尾保留；Compose 实际生效值已验证，本次范围内未发现新的可行动问题。
  未改运行时业务、权限、旧客户端升级拒绝、写入前后回滚限制，也未增加前端范围。

本次 P2 为修复完成、待用户复审，不自行标记 CLOSED。保留历史 socket hang up、两项偶发 401 和全部原红灯证据。
仅合成环境验证，没有部署真实环境、变更真实配置或数据、提交或推送 Git；R3 第四步、R3/R4 与 T1 总门禁不提前关闭。

### 18.37.2 用户批准关闭控制键 P2 及 R3 第四步

**Status:** CLOSED，2026-10-23 用户复审通过；控制键 P2、R3 第四步及四步装配范围完成，R4 IN_PROGRESS，T1 OPEN。
复审定向重跑 `/tmp/lms-t1-r3-step4-defaults-review-focused.json/.log` 为 2 套件/65 项通过，退出码 0，6.135 秒。
`defaults-review-compose.json/.log` 60 组实际渲染符合预期；`defaults-review-mutations.json` 两种变异分别触发 24/9 项预期失败，无运行时错误或跳过。
复审核验 771 个冻结文件无变化及上一轮 118 套件/2387 项报告哈希，原 2335 项保留、新增 52 项；未宣称复审重新执行全量。
以上省略前缀的路径均以 `/tmp/lms-t1-r3-step4-` 开头。保留 §18.37/18.37.1 历史状态和全部失败证据。
此关闭仅覆盖已批准的后端装配及合成验证，不改变旧客户端升级拒绝，不授权真实部署，不关闭 R4/T1。

### 18.38 T1 R4：G1/G2 正式入口验收及证据归档

**Status:** IMPLEMENTED / READY_FOR_REVIEW；R1/R2/R3 CLOSED，R4 待复审，T1 总门禁 OPEN。
执行范围：补齐归并表 A31/A33/A34 的完整串联证据，复用原事务/故障矩阵及正式链路回归，
保存冻结源码、用例对比和报告；不增加业务接口或前端，不部署真实环境。
裁定：G1/G2 是既有行为的证据缺口，先补测试而不修改生产逻辑；原 A01–A35 保留，分层对应见归并表 §4.3。
仅关闭用户已批准的 R3 和控制键 P2；本节新增自审发现及 R4 均提交用户复审，不提前关闭 T1。

**实现和验收断言**

- [正式装配测试](../../backend/services/homework-service/__tests__/services/growthTaskCompletionProductionAssembly.test.js)保留原 65 项，增加 3 项。
  复用真实 Gateway、homework/resource 正式工厂及 progress app，跨服务走显式回环 HTTP，不替换为 mock client。
- **R4-G1（COMMITTED/ABORTED 两分支）**：孩子 A 使用 UUID X，在真实 prepare/commit 成功响应丢失后保持本地活动 owner；
  同家庭共管家长 B 使用同一 X 返回 503，B 命令数为零，整个模型快照和远程/发星调用数不变。
  同 actor 异正文仍优先返回 409。A 成功/到期失败收敛后，B 用当前版本和同一 X 正常完成，得到独立 remoteOperationId/摘要。
  精确比较三个媒体 ID、field、state、绑定及释放代次、本地完整 mediaId→代次映射、作品集合及两个账本数。
  A 本地终态保持不变；COMMITTED 旧远程记录只允许正常 unbind 的一次 fence 版本/更新时间推进，首次 terminalAt 和其余字段不变。
  A/B 历史重放返回各自结果、无数据库/远程调用变化，未确认不发星。
- **R4-G2**：两媒体真实 prepare 提交后断链；仅在测试副本集中同步设置 operation/引用租约已过期，保持实际正式服务时钟。
  原 PATCH status 后执行真实 abort，等其提交 ABORTED/两引用 released 后在成功 JSON 发送点销毁连接；本地仍保持原 pending/owner/映射。
  关闭旧监听器，对十个模型集合做 BSON 序列化、清空、重建并比较全部数据和索引，再新建 provider/homework/Gateway 工厂。
  重建后 GET 零副作用，原 PATCH 只发一次同 remoteOperationId/摘要及完整集合的 status，409 失败收敛并释放 owner。
  对比失败前任务基线，只允许 owner/pending 清除、引用状态 stable、合法 `__v` 和 updatedAt 推进，作品证据及业务字段不得改变。
  全部远程记录/引用保持精确原值，无新命令/星星；失败重放和迟到 prepare 均不复活引用、不改变数据库快照。
- 提取测试 `startProviders` 仅为正式工厂重建复用；新增丢响应开关每例归零，原材料 commit 和发星断链逻辑完整保留。
  未改变运行时启用门禁、客户端升级拒绝、鉴权、数据库 schema、生产事务或回滚规则。

**过程失败、自审与变异证据**

- `/tmp/lms-t1-r4-first.json/.log` 保留初版 3 失败/65 因名称筛选未运行：actor BSON/string 比较和错误 requestId 跨请求比较不当。
  `/tmp/lms-t1-r4-focused.json/.log` 保留 67 通过/1 失败：旧 COMMITTED 记录正常 unbind fence 的 version/updatedAt 会推进，不能断言完全不变。
  以上为测试预期修正，不冒称生产缺陷的红绿证明；未修改业务实现。
- `/tmp/lms-t1-r4-focused-final.json/.log` 首次 68 项通过；独立只读审查随后指出两项 P2 测试保护不足：
  G1 仅比较代次未锁定完整媒体映射，G2 失败收敛未锁定原任务业务字段。两项均已补精确基线断言，未删减原断言。
- `/tmp/lms-t1-r4-protected-focused.json/.log`：补强后 **1 套件/68 项通过**，零失败/跳过，退出码 0，12.444 秒。
  命令：`node node_modules/jest/bin/jest.js --config backend/services/homework-service/jest.config.js --runInBand --runTestsByPath backend/services/homework-service/__tests__/services/growthTaskCompletionProductionAssembly.test.js --json --outputFile=/tmp/lms-t1-r4-protected-focused.json`。
- `/tmp/lms-t1-r4-final-mutations.json`：六种临时 transformer 分别验证公开 UUID 误用为远程映射、失败后保留 owner、
  恢复重新 prepare 而非 status、ABORTED 被错误发布、错误媒体绑定和失败路径污染业务字段；依次触发 **2/2/1/2/2/1** 项预期失败。
  各次退出码 1，无加载错误；仅筛选三个 `R4-G` 用例，65 项未运行是明确过滤，不是完整回归通过。
  `final-mutant-wrongMedia` 的 G1 ABORTED 分支在完整映射断言失败，`final-mutant-failedEvidence` 在 G2 原任务基线断言失败，
  证明两项审查 P2 保护有效。原四种变异的中间报告 `lms-t1-r4-mutations.json` 保留，不覆盖。

**冻结验证和边界**

`/tmp/lms-t1-r4-code-manifest.json` 冻结 771 个文件，SHA-256
`b0d802b33aaefd0901d6a7e7793057cf273e508f84401ba3a8caa1e14e0ebb4c`。
Git HEAD 仍为 `79b346155abf4fefd2afdabe12c7e5a87db1448e`，未提交工作区由清单标识；最终全量和归档结果在下方续记。
合成 JWT 不是登录验收，三服务共享临时副本集；BSON/同进程应用工厂重建不是进程/数据库重启或真实备份恢复。
测试中的租约变更仅为临时数据夹具，不是运维修复命令。真实介质、物理分库、停机恢复、旧备份恢复仍归 T8。
保留历史 socket hang up、两项偶发 401 及全部原红灯，不扩大前端、不部署、不提交或推送 Git。

**最终全量、自审及归档**

- Node v22.23.3/macOS 执行 `npm run test:family-regression -- --json --outputFile=/tmp/lms-t1-r4-family.json`，
  **118/118 套件、2390/2390 项通过**，零失败/跳过，退出码 0，321.8 秒；原始 JSON/log 同前缀保存。
  JSON SHA-256 `21adb6e63baba0ea3ed0b81cea5b189fac7e0eacf3a53a7c01f312039e8ddb8b`。
- `/tmp/lms-t1-r4-final-evidence.json` 对比上一轮最终报告：原 **2387 项完整保留**，新增恰为 G1 两分支和 G2 一项；
  771 个冻结文件零变化，唯一代码变更为正式装配测试文件。原 65 项装配测试仍在，未修改生产服务或客户端。
- `npm run docs:family:check`、`git diff --check`、修改 JS 的语法检查通过；五份修改文档的内部路径和代码围栏检查通过。
- 自审及独立审查：丢响应钩子位于真实路由成功 JSON、事务提交之后；本地 pending 和远端终态同时核验，
  旧监听器关闭、全部模型 BSON 数据/索引比较及新工厂创建有效。两项 P2 测试保护缺口已补强并被针对性变异拦截。
  修订后的原用例及全量通过，本轮未发现其他可行动问题；独立审查没有替代作者修订后的用户复审。
- 本机持久证据目录：`release-gate-artifacts/t1-r4-2026-10-23/`（Git 忽略，目录权限 0700、文件 0600）。
  `archive-manifest.json` 记录报告、源码和文档的逐文件 SHA-256；`reports/` 复制本机现有全部 `lms-t1-*.json/.log`，
  包括本次过程失败、原 socket hang up/401 证据（以实际仍存在的原文件为准）、历史通过及变异失败，不删除原 `/tmp` 文件。
  `source.tar.gz` 保存冻结代码及当前修改/未跟踪文件快照，覆盖到记录的 HEAD 的独立检出上可重建受测工作区；
  不覆盖当前工作区、不包含 node_modules/真实 `.env` 或 `.git`，依赖需另安装。归档提取到独立临时目录后逐文件复核哈希。
  该归档是本机可追溯证据，不是 Git 提交、远端发布或异地备份；原始报告仅合成环境产生，仍不直接对外发布。

结论：R4 G1/G2 证据补齐并完成本轮自审，新增两项 P2 测试补强和 R4 整体提交复审；不自行关闭 R4/T1。
归并表仍保留原 A01–A35 和历史勾选，最终关闭及真实启用分别等待用户批准。旧客户端升级拒绝和范围边界保持不变。

### 18.38.1 R4 G1/G2 及两项 P2：用户批准关闭

**Status:** CLOSED，2026-10-23 用户确认复审通过，明确批准关闭 R4 G1/G2 及两项 P2 测试保护缺口。
关闭范围为 G1 同 UUID 活动冲突与终态接续、G2 abort 丢响应后的持久映射/重建恢复，
以及完整媒体代次映射、失败前后业务字段不变两项测试保护。此批准不等于 T1 总门禁关闭。

- 独立复审定向重跑 `/tmp/lms-t1-r4-review-focused.json/.log`：1 套件、68 项通过，零失败/跳过，退出码 0，15.215 秒。
- `/tmp/lms-t1-r4-review-mutations.json/.log` 及六份 `review-mutant-*.json/.log`：mapping、owner、reprepare、
  publishAborted、wrongMedia、failedEvidence 分别触发 2/2/1/2/2/1 项预期失败，退出码均 1，无加载错误。
  每次只筛选三项 G1/G2，65 项未运行不得计为全量通过。wrongMedia 命中完整映射断言，failedEvidence 命中原任务基线断言。
- 复审核验旧 2387 项完整保留、新增 3 项；771 个冻结文件未变，原 118 套件/2390 项全量报告及哈希匹配。
  本次关闭记录更新前再核验原归档的 788 个源码/文档、765 个报告和 6 个辅助文件，以及归档权限，结果一致。
  关闭记录更新未重跑业务全量，不将上轮 321.8 秒的运行写成本次新运行。
- 复审确认丢响应发生在真实事务提交后，完整引用集合、精确代次、失败清锁及业务字段基线受到断言保护；
  在已声明的合成验证范围内未发现新的可行动问题。旧失败、变异失败及首次审计证据全部保留。

§18.38 的待审结论作为历史保留，以本节为该范围最新裁决。R1 稳定性已批准关闭，历史 socket hang up/两项偶发 401
不删除、不冒称当时通过，也不因保留历史记录而重新标记为当前未关闭缺陷。R4 工作包中的 T1 汇总关闭步骤仍待批准。

### 18.39 T1 总门禁关闭申请（待用户批准）

**Review material:** READY_FOR_REVIEW。**Decision:** PENDING_USER_APPROVAL。**T1:** IN_PROGRESS / OPEN。

完整评审材料集中在[验收清单归并 §6](./family-self-directed-learning-t1-acceptance-reconciliation.md#6-t1-总门禁关闭评审材料)，
逐组覆盖 A01–A35，区分已批准工程证据、汇总关闭审批和 T2/T3/T4/T7/T8 后续责任。
本次核对在既定 T1 后端、合成环境范围内未发现新的待实现项或待补验收证据；剩余步骤为用户总门禁裁决，
获批后再更新 T1/R4 汇总状态、历史汇总项的关闭索引及相应文档状态校验。本次不预先改为 CLOSED。

沿用 §18.38 的冻结源码和全量报告；本次仅修改五份状态/评审文档。原归档
`release-gate-artifacts/t1-r4-2026-10-23/` 保持不可变；复审报告、此次文档快照、校验结果与逐文件哈希另存于
`release-gate-artifacts/t1-close-review-2026-10-23/`，不覆盖原失败证据，不作为远端发布或异地备份。
补充归档记录本节及归并表的待批状态，批准后的状态必须另行追加记录，不能改写本次送审快照。

批准建议仅限 T1 后端工程总门禁；旧客户端升级拒绝、默认关闭、写入前后回滚限制均保留。
不扩大前端、不接触真实数据、不部署真实环境、不提交/推送，不将合成 JWT、BSON/工厂重建或扫描协议桩称为真实登录、
主机重启、备份恢复或 ClamAV 验收。SL-01 至 SL-07 与后续任务状态不因本次关闭申请改变。

本次文档验证：首次使用 HTML 锚点的三处新链接被现有标题校验拒绝，原失败保存在
`/tmp/lms-t1-close-review-doc-gate.log`、`/tmp/lms-t1-close-review-docs.json/.log`（1 失败/2 通过）。
改用 Markdown 标题锚点后，Node 22 的 `npm run docs:family:check` 退出 0；文档门禁定向测试
`familyDocumentationGate.test.js` 为 1 套件/3 项通过，零失败/跳过，退出码 0，0.45 秒。
最终报告使用 `lms-t1-close-review-doc-gate-final.log` 和 `lms-t1-close-review-docs-final.json/.log`，不覆盖首次失败。
未修改校验器或冻结代码；状态/清单及归档核验结果由补充归档的 `validation.json` 记录。

### 18.40 T1 后端工程总门禁及 R4 汇总：用户批准关闭

**Status:** APPROVED / CLOSED，2026-10-23 用户明确批准。关闭范围严格限定为既定后端合成验收。

| 关闭项 | 裁决 | 依据与边界 |
| --- | --- | --- |
| T1 后端工程总门禁 | CLOSED | A01–A35 已逐组核对；R1/R2/R3 及 R4 G1/G2、两项 P2 已复审批准；沿用 §18.38–18.39 的冻结实现与证据 |
| R4 汇总项 | CLOSED | G1/G2、完整媒体代次映射及失败业务字段基线保护已关闭，总门禁审批现已完成 |
| A01–A05、A07 历史汇总范围 | CLOSED（仅 T1 部分） | 各批实现、装配及稳定性证据已归并，不重开批次；A04 的真实介质、A02 的前端等后续责任仍留原任务 |
| T2–T9 / SL-01–SL-07 | 状态不变 | 不将 T1 后端完成等同完整功能、真实发布或家庭价值验证 |

§18.39 的 READY_FOR_REVIEW / OPEN 是送审时历史状态，原送审快照不改写；当前裁决以本节及 §3 为准。
实施计划只勾选当前 R4 汇总入口；旧分批日志和原 35 条复选框保留历史，由归并表 §6.4 提供关闭索引，
不把含 T2/T3/T4/T7/T8 责任的混合条目全部打勾。

本次同步文档状态校验及其负向测试，不修改生产服务、客户端、环境模板或 Compose 默认值。
旧客户端升级拒绝、默认 legacy/false/false、写入后禁止回退旧 writer 的限制不变；未部署真实环境，未操作真实数据。
保留历史 socket hang up、两项偶发 401 以及各批失败/变异报告，R1 已批准关闭的稳定性问题不重新标为当前缺陷。
此次审批不授权提交、推送、前端扩展或启动 T2；后续开发按计划另行安排。

历史全量证据仍为 §18.38 的 118 套件/2390 项；本次关闭验证针对文档门禁和默认配置保护，不冒称重新执行业务全量。
本轮记录及报告独立保存至 `release-gate-artifacts/t1-closed-2026-10-23/`，关联原 R4 和送审归档的哈希，
不覆盖旧归档；冻结清单仅允许文档校验脚本与其测试发生本次授权变化，运行时实现和启用配置必须保持不变。

**关闭验证（2026-10-23）**

- 文档/配置定向：Node 22 执行 `node node_modules/jest/bin/jest.js --config backend/jest.family-common.config.js --runInBand --runTestsByPath backend/common/deployment/__tests__/familyDocumentationGate.test.js backend/common/deployment/__tests__/completionCompose.test.js --json --outputFile=/tmp/lms-t1-closed-final.json`，
  2 套件/79 项通过，零失败/跳过，退出码 0，8.274 秒，原始日志为同前缀 `.log`。
- 新增 14 项文档状态测试（1 正向、13 负向），原 3 项文档测试及 62 项 Compose/default 控制测试完整保留。
  负向覆盖当前状态回退、重复/冲突 T1 行、合成范围丢失、伪造生产授权、T2 提前关闭，以及计划/归并/R4/导航/运维摘要不同步。
  内存替换文档输入并断言对应错误，不改真实文件。仅当前状态表参与 T1 判定，历史 OPEN 不会被当作当前状态。
- 保留先测试后修订校验器的 `/tmp/lms-t1-closed-red.json/.log`：13 失败/3 通过，退出码 1，
  证明旧校验仍要求 IN_PROGRESS 且缺少关闭边界检查；不是业务运行时失败。后续新增 R4 表格反例随最终 79 项验证。
- 正式装配：Node 22 执行 `node node_modules/jest/bin/jest.js --config backend/services/homework-service/jest.config.js --runInBand --runTestsByPath backend/services/homework-service/__tests__/services/growthTaskCompletionProductionAssembly.test.js --json --outputFile=/tmp/lms-t1-closed-assembly.json`，
  1 套件/68 项通过，零失败/跳过，退出码 0，13.773 秒，包含直接应用/Gateway 旧客户端升级拒绝、G1/G2 和无副作用断言。
- `npm run docs:family:check` 通过；既有 16 个契约探针、35 个价值门禁探针及 388 个契约夹具保留。
  本次合计实际重跑 3 套件/147 项，不代称 118 套件/2390 项业务全量重跑。
- 自审：不放宽产品/家庭隔离/事务契约，不修改默认配置、服务或客户端；当前摘要与批准范围一致，历史待审内容均保留为历史。
  原归档与冻结运行时、链接/围栏、语法及 `git diff --check` 的收尾核验记录在本轮归档 `validation.json`。

## 19. T2-1 基线修复批次验收

**Status:** CLOSED（2026-10-23 用户批准，含空白变体 P2）；T2 总门禁 IN_PROGRESS / OPEN。
以下保留原提交验收时说明；最新裁决为用户答复“批准 T2-1，进入 T2-R”，证据归档不改写。

2026-10-23 用户批准 T2 原设计与补充设计（新增接口、模型、专用凭据、24 小时保留期、默认批次 50），
仅执行 T2-1；详见[执行及评审记录 §8](family-self-directed-learning-t2-execution.md#8-t2-1-基线修复与批次验收2026-10-23)。
两项旧测试按现有中文来源标签和 heading 角色修复，原业务断言保留；校验器同步唯一 T2 IN_PROGRESS 状态，
新增 12 条负向用例；独立评审发现空白变体行漏计 P2 后另补四负向、一正向并修复，不放宽 T1 关闭范围、部署授权或 T3–T9 状态。

本轮前端全量 29/29 suites、183/183 tests；文档门禁最终 34/34，P2 修订后独立复跑 34/34 通过；构建、文档审计和差异格式检查通过。
修复前定向 2 failed / 14 passed、门禁先红 8 failed / 21 passed 及设计阶段全量失败均保留，不覆盖 T1 历史失败。
自查和独立评审结论、命令与归档见执行记录 §8；本批用户验收未批准，不自行关闭 T2-1 或 T2 总门禁。
没有业务代码、默认关闭配置或旧客户端拒绝行为变更。后端业务全量、真实 HTTP E2E、浏览器与真机 QA 本批未执行。
T2-R/T2-G 未实施，原孤儿回收及上传未知结果缺口仍待实现验证；不部署真实环境，不提交或推送 Git。

## 20. T2-R 公开恢复后端批次

**Status:** CLOSED（2026-10-23 用户批准，含 owner/pending 丢失 P2）；T2 总门禁 OPEN。
实现三个 enabled-only 入口：跨日分页待恢复列表、单任务只读发现、原 actor 指定命令显式 POST 恢复。
复用原事务、hash/完整集合/精确代次/终态与 CAS；GET 无写入或远程调用，不公开 remoteOperationId/待发布正文。
自审发现 owner/pending 同时丢失的错误 none/漏列表 P2，已补只读账本反查及永久负向用例，独立复核确认有效。
后端定向两套件 171/171 通过，独立复跑新增 38 项通过；完整家庭回归 118/118 套件、2459/2459 测试通过，零失败/跳过，exit 0。
原始失败及通过报告、本批源快照和独立评审结论归档于 `release-gate-artifacts/t2-r-recovery-2026-10-23/`，不覆盖历史证据。
命令、历史失败与用例映射集中在[执行记录 §9](family-self-directed-learning-t2-execution.md#9-t2-r-公开恢复接口实施)。
本批仅覆盖 R001–004 后端层，UI/CT 层和 R005 留后续前端批次；T2-G 未实施，不部署、不提交、不推送。

上述为本批交付时范围。用户随后明确“批准 T2-R，进入 T2-G”；复审重跑171项和文档门禁通过，归档与当前文件哈希匹配。
T2-R 后端验收关闭，不扩展为 UI/真机或部署验收。T2-G 已授权进入实施，进度见执行记录 §10；D01 和 T2 总门禁仍 OPEN。

## 21. T2-G 孤儿媒体回收实施门禁

**Status:** IN_PROGRESS / PENDING_BATCH_ACCEPTANCE。仅合成验证，未部署、未提交或推送 Git；T2 总门禁 OPEN。
G-A/G-B 限定实现已自查及独立复核；G-C 正式装配、预检、显式运维和重建组合实施中，
不得以旧快照家庭回归或单个helper的通过结果关闭本批。详见 T2 执行记录 §10。

2026-10-23 用户追加批准同专用凭据保护的只读 retirement status 接口，用于精确家庭/孩子/媒体/retirementId核验。
absent/available不是退休许可；预检不调用写退休接口、不递增guard、不改变数据库或自动开放写入。
系统回收保持24小时、每批默认50/上限100、显式开关默认false；上传日志保护在enabled中独立生效。

本批自查/独立评审发现的活动账本孤立、上传未知结果及终态、用户删除竞争、日志等待和存储/预检缺口，
均按红测→修订→针对性复测记录；历史失败保留，不以最终通过覆盖。仍需最终固定源码的家庭回归、
正式配置检查、独立复核和不可变证据归档，然后提交用户批次验收。DEVICE_PENDING 不变。

**保留阻断：**旧用户主动删除日志没有完整终态组及上传身份摘要，现有系统回收恢复 helper 不覆盖这一路径。
用户明确要求先补充版本化日志/恢复设计并评审，再实施。补充设计经两轮独立评审、三项P2设计修订通过，
2026-10-23用户随后批准设计及容量，已进入细分实施A；尚未完成恢复流程，未自动改写历史证据；
T2-G、D01 和 T2 均不得因此提前关闭。
详见 T2 执行记录 §10.4。系统恢复合成通过与用户旧日志恢复未完成必须分别陈述。

设计入口：[用户主动删除版本化恢复](../superpowers/specs/2026-10-23-family-self-directed-learning-t2-user-deletion-recovery-design.md)。
当前实现两项追加P2及固定源码回归另见执行记录 §10.5；仅为检查点，不是T2-G批次关闭依据。
该检查点冻结源码家庭回归134套件/3143项全部通过，零失败/跳过，exit 0；
独立只读复核确认离线SUPERSEDED与时钟回拨轮转两P2修复有效，未发现限定范围新增确证问题。
此结果不覆盖尚未编码的用户删除恢复方案，不改变本节IN_PROGRESS及T2总门禁OPEN。

用户删除恢复增量A已完成纯证据契约及append-only模型、自查和独立复核，未接入正式删除/清理/启动路径。
新定向106+34项通过，独立纯测复跑106项通过；最终固定源码家庭回归136套件/3283项通过，零失败/跳过，exit0。
源码1163项哈希无漂移，归档`release-gate-artifacts/t2-udr-a-2026-10-23/`；原始失败与中断记录保留。
此为A阶段内部增量证据，不代表UDR全流程或T2-G验收；当时B-E待实施，当前进度见下。
T2-G/D01/T2仍OPEN，DEVICE_PENDING不变，不部署、不提交或推送。

增量B事务outbox/v2持久日志及删除清理接续已完成内部实现验收，正式依赖装配未接入；
不得以内部增量结果提前关闭本节。详见执行记录§10.8。
独立评审两项B-P2（外部v2与active旧备份、未变化历史引用终态闭包）经四项红测复现后已修订，
六套件319项通过，两项P2已独立复核关闭；最终固定源码家庭回归138套件3409项通过，零失败/跳过，exit0。
1167受测文件及11个独立复审文件哈希一致，归档`release-gate-artifacts/t2-udr-b-2026-10-23/`。
非阻断规范比较用例精度建议留C；旧全量主动中断exit130、测试屏障超时及PATH选错Git的全量失败证据保留。
后者在保持源码不变、恢复原PATH并仅前置Node22后定向及全量通过，不归因于产品或历史socket/401。
C/D/E仍待实施，T2-G/D01/T2及DEVICE_PENDING边界不变，不部署、不提交或推送。

增量C已开始实现独立受控helper、版本依赖证明及真实BSON回退测试，详见执行记录§10.9。
首轮联合131项通过、追加边界主58项通过；CAS/依赖事实及B保留P3规范比较均有隔离变异验证。
独立代码/QA评审与最终冻结回归未完成，不标记C验收；D/E仍待实施，本节/T2总门禁保持OPEN。

C局部恢复核心后续三项代码P2、五项QA保护缺口及B保留P3已修订并独立复核，
最新定向8套件493项通过，零失败/跳过，exit0；四个核心文件与评审快照哈希一致。
证据归档`release-gate-artifacts/t2-udr-c-checkpoint-2026-10-23/`，是进行中检查点，不是全仓冻结或C验收。
受保护v1/v2预写屏障仍未实施；组合reader设计存在联合预算P2，按原100物理文件/16MiB保守口径修订中。
不得因局部恢复测试通过关闭C、T2-G、D01或T2；默认关闭、DEVICE_PENDING及不部署/Git限制不变。

C-reader联合预算方案后续已独立核对PASS并进入实现；缓存会话绑定、7项真实组合读取恢复、
3项原系统回收接续用例已补充，完整核心2套件208项通过，零失败/跳过，exit0。
reader文件系统测试、独立代码/QA及最终冻结回归仍待完成，详见执行记录§10.9；
本段只记录进展，不关闭C、T2-G/D01/T2，不改变默认关闭、旧客户端拒绝或真实环境限制。

C最终内部增量完成：受保护组合reader及会话绑定已分别通过独立代码/QA复核；
固定1173文件家庭回归141套件3682项全部通过，零失败/跳过，exit0，六个核心文件匹配独立评审快照。
原B测试源码和逐套件用例数未变，新增三套件273项；保留所有历史失败、容量超时与动态标题比对说明。
归档`release-gate-artifacts/t2-udr-c-final-2026-10-23/`，执行记录§10.9和计划C记载详细边界。
非阻断C-CACHE-P3明确留E，不提前声称关闭；D/E、T2-G/D01/T2及DEVICE_PENDING仍未完成。
本节总状态保持IN_PROGRESS；默认关闭、旧客户端升级拒绝、不部署、不提交或推送Git均不变。

D进入实施，用户确认保留正常enabled的历史v1-only兼容、严格恢复拒绝；v2不完整始终阻断。
D1已完成结构检查/显式探针分离，63项自测和独立复跑通过，独立代码/QA PASS，受影响5套件150项全部通过。
仅新增内部只读入口及严格v2目录选项，未改调用方或正式装配；证据见执行记录§10.10与
`release-gate-artifacts/t2-udr-d1-2026-10-23/`。D2-D4及本节总门禁仍开放，不将D1结果当作恢复预检已经完成。

D2a reader流式清单/旧日志读取内部步骤完成，独立代码/QA PASS、独立128项通过，原C65全部保留；
受影响4套件337项通过，零失败/跳过，exit0。bson直接生产依赖准备单独复核PASS、隔离安装/加载通过，
保留初次默认npm cache EPERM失败证据。归档`release-gate-artifacts/t2-udr-d2a-2026-10-23/`。
D2b原生预检和完整模块加载尚未验收，D3/D4及本节总门禁保持开放；不部署、不提交或推送，默认关闭不变。

2026-10-24按用户MVP范围调整在D2b未装配检查点暂停。已启动的定向验证收尾为4套件433通过/1失败/0跳过，
exit1；16MiB依赖预算用例先遭遇MongoDB查询超时，失败保留、不重跑掩盖。独立代码/QA尚未完成，
不进入D3，不关闭本节门禁；源码及证据见`release-gate-artifacts/t2-udr-d2b-deferred-2026-10-24/`。
详细交接见执行记录§10.10，后续以用户新任务安排为准。

## 22. T2 MVP 页面工程验收申请（2026-10-24）

> §22 至 §22.5 保留历次申请及收口记录；当前限定合成范围关闭以 §22.6 为准，旧证据不改写，最新全量失败保留。

用户已恢复并授权完成 T2-2 至 T2-6，不再以高级恢复/新回收阻塞页面。
作品上传、完成、版本审核、孩子回看、跨日期原 actor 恢复及账号/孩子隔离已实现。
当前证据、失败记录、独立复核和逐项验收矩阵见 [T2 执行记录 §12](family-self-directed-learning-t2-execution.md#12-mvp-页面闭环工程交付2026-10-24)。
前端39套件474项、正式HTTP 2套件13项、T2浏览器8项、原Task11/12浏览器4+1项及构建均通过；
后端家庭全量143套件3912项通过，报告success:true；原会话句柄失效无法回读退出码，未伪造exit。
十图精确解绑/文件保留断言P2另补1项定向通过并独立复核关闭；此前D2b容量超时失败仍保留，不将单轮通过当作后置能力验收。
自查修复代录/上传与确认互斥；独立复核关闭切孩子旧列表/弹窗残留P2，新增反例保留。
T2 总门禁 OPEN / IN_PROGRESS，未获用户关闭批准。T2-G/D01、高级恢复D2b/D3/D4/E及C-CACHE-P3保持
REMAINDER_DEFERRED（不是通过）；DEVICE_PENDING、T8真实部署/备份/隔离恢复待办不变。
合成验证使用正式enabled工厂和真实HTTP，保留预检/凭据/上传保护，新回收关闭，v2 writer未装配；
真实默认关闭配置及旧客户端升级拒绝未变。没有部署、真实数据/NAS操作、提交或推送Git。

### 22.1 页面恢复边界 P2 增量（2026-10-24）

T2-PAGE-P2-403 与 T2-PAGE-P2-STORAGE：CLOSED（2026-10-24 用户复审通过并明确批准关闭），不等于 T2 总门禁批准。
当前恢复 403 清空私有详情并阻断操作，保留原命令/operationId；规范命令键支持退出清除损坏正文，
同 actor 重登后只读发现、显式恢复，过期保留和跨身份迟到响应隔离不变。
新增14项永久反例在旧代码12失败/2通过，修复后完整前端40套件488项、正式HTTP 2套件13项及构建通过。
真实浏览器新增损坏命令退出恢复与移除共管家长后403清屏；原正常提交/审核/回看及其他失败边界继续保留。
最终完整浏览器10项通过（0 retries，exit 0），不是只用组件替身验收；文档状态校验及diff检查通过。
详细自审、夹具204断言修正和构建lint失败证据见 [执行记录 §12.5](family-self-directed-learning-t2-execution.md#125-页面恢复边界两项-p2-修订与自审2026-10-24)，
增量归档 `release-gate-artifacts/t2-page-p2-2026-10-24/`；旧报告不替换，不将高级恢复后置视为通过。
T2 总门禁仍 OPEN / IN_PROGRESS，DEVICE_PENDING 和 REMAINDER_DEFERRED 边界不变；仅合成验证，无部署/提交/推送。

### 22.2 T2 工程验收及限定范围总门禁关闭申请

后续裁决：本节是独立全流程评审前的申请快照。三项新P2修订及验证见§22.3；旧材料不再表示当前无阻断项。

**Status:** PENDING_USER_APPROVAL。用户本次仅批准两项P2关闭及准备材料，未批准关闭 T2。
完整退出条件、证据限制、设备/T8/后置义务及拟审批内容见 [执行记录 §13](family-self-directed-learning-t2-execution.md#13-t2-工程验收及总门禁关闭评审包待批准)。
复审实际重跑前端40套件488项、正式HTTP 2套件13项和关键浏览器2项均通过；未发现新增缺陷。
受测172文件及构建哈希匹配，原完整浏览器10项和失败证据保留。复审归档：`release-gate-artifacts/t2-page-acceptance-review-2026-10-24/`。
当前页面范围无已知未解决阻断项；T2-2至T2-6工程汇总验收与总门禁关闭须等待用户批准。
拟关闭仅限正式enabled合成页面工程范围，不代表真机、真实发布、高级恢复、新回收或SL-01整体已完成。
唯一T2 IN_PROGRESS行及现有状态校验器保持，T1 CLOSED、T3–T9 NOT_STARTED不变，不扩大授权。

### 22.3 独立全流程评审三项 P2 修订

T2-P2-JWT、T2-P2-SNAPSHOT、T2-P2-BODY-SYNC 已逐项核实成立，先记录聚焦方案与自审通过，再补红灯并实施。
修订与证据见 [执行记录 §14](family-self-directed-learning-t2-execution.md#14-独立全流程评审三项-p22026-10-24)。
当前三项 P2 已独立复审通过并获用户批准 CLOSED，最新裁决见 §22.6；以下保留开发自审时的验证快照，不覆盖 T1 及原两项 P2 的关闭历史。
前端40/490、正式HTTP2/14、定向3/37、真实页面14、Task11/12各4/1通过。
家庭全量143/3926中1项旧JWT403断言失败，其余3925通过；精确同步401及错误码后完整装配套件106通过。
该开发轮没有第二轮全仓报告，不以定向报告伪称全仓全绿；后续独立全量 3926/3926 证据见 §22.4。原失败及后置D2B历史证据保留；原归档 `release-gate-artifacts/t2-three-p2-2026-10-24/` 不改写。
范围仍是enabled合成环境；DEVICE_PENDING及高级恢复/新回收REMAINDER_DEFERRED不变，不部署/提交/推送。

### 22.4 用户批准与 T2 合成工程关闭（2026-10-24）

> 历史收口快照。该裁决曾由 §22.5 待批准要求覆盖，当前授权以 §22.6 为准；三项 P2 仍 CLOSED，不用本节旧绿灯覆盖最新失败。

用户直接指令：“先一次性完成 T2 的缺陷／证据／文档与批准收口”。此前独立复审通过，本次据此批准并关闭
T2-P2-JWT、T2-P2-SNAPSHOT、T2-P2-BODY-SYNC，以及 T2-2 至 T2-6 / T2 工程总门禁，范围仅 ENGINEERING_SYNTHETIC_ONLY。
总体设计的当前状态滞后 P3 同步修正；T1、T2-1、T2-R 及原两项页面 P2 已关闭裁决不变。

最终独立复审实际执行：后端 143 suites / 3926 passed，前端 40 / 490，正式 HTTP 2 / 14，定向 3 / 37，
T2 浏览器 14 passed / 0 retries，原 Task11/12 浏览器 4/1，构建通过，均 exit 0；四种 sync/await 变异预期 exit 1，非运行错误。
180 项候选源码哈希及构建哈希已核对。本次归档复用上述复审结果，不声称本次文档更新重跑全部业务测试；
开发轮旧 JWT403 断言失败及 D2B 历史失败保留，不删除或改绿。

完整裁决、批次与缺陷映射及保留义务：[执行记录 §15](family-self-directed-learning-t2-execution.md#15-t2-合成范围工程验收与关闭裁决2026-10-24)。
本地证据归档及本次文档状态验证：[归档索引](evidence/t2-synthetic-2026-10-24/README.md#历史独立验收)；可纳入版本管理的[用户批准记录正本](family-self-directed-learning-t2-closure-approval.json)供文档门禁读取，不依赖 Git 忽略的本地归档。
DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、T2-G/D01、D2b/D3/D4/E、C-CACHE-P3 的 REMAINDER_DEFERRED 保持；SL-01 至 SL-07 仍 PLANNED，T3–T9 NOT_STARTED。

### 22.5 三项 P2 关闭及总门禁待批准（2026-10-24）

> 历史申请快照；当前批准见 §22.6。本节全量失败仍为最新证据，不能替换为旧绿灯。

最新用户明确批准关闭 T2-P2-JWT、T2-P2-SNAPSHOT、T2-P2-BODY-SYNC，并要求补跑全量、更新材料，“待我批准后再关闭”。
三项 P2 为 CLOSED；T2 工程总门禁 OPEN / IN_PROGRESS，T2-2 至 T2-6 汇总验收 PENDING_USER_APPROVAL。
§22.4 与执行记录§15保留此前收口原文及证据，不再作为当前关闭授权；结构化裁决保留 previousDecision，当前校验严格保护待批准状态。

本轮实际 `npm run test:family-regression`：143 suites，142通过/1失败；3943项，3942通过/1失败/0跳过，exit1。
唯一失败为后置 `D2B-05` 的 mediareferences 查询 code50；未接入正式启动/页面链路，保持 REMAINDER_DEFERRED，未修复或重跑掩盖。
旧 JWT403 断言现已通过；此前3926项报告与本轮差17项均为既有文档门禁反例（34→51）。不把原绿灯或后置裁决替代最新全量结果。
后续仅更新文档/状态校验及2项反例，另跑公共模块；产品源码和真实配置不变，原失败报告/批准快照不改写。

工程验收条件、缺陷关闭表、最新证据与待批准事项见[执行记录 §16](family-self-directed-learning-t2-execution.md#16-三项-p2-批准关闭与工程验收再申请2026-10-24)；
[本轮证据](evidence/t2-synthetic-2026-10-24/README.md#最新全量失败)单独保存全量失败和文档验证，不能称全量全绿。
拟关闭仅 ENGINEERING_SYNTHETIC_ONLY，需用户知悉本轮后置失败后另行裁决；DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、REMAINDER_DEFERRED 保持。
不部署、不提交或推送Git，不自动开始T3–T9，不关闭D01/T2-G或高级恢复验收。
真实默认关闭、旧客户端拒绝、权限/日志/上传 guard/索引/预检均不变；无真实数据/NAS、部署、Git 提交或推送。

### 22.6 T2 限定合成工程批准关闭（2026-10-24）

> 本节为原批准快照，下述“最新”指该次批准时点；不随 §22.7 的查询缺陷关闭或后续 CI 成功改写。

**Decision:** APPROVED / CLOSED。用户明确批准 T2 限定合成范围工程验收及总门禁关闭，并要求保留本轮 D2B-05 失败、不写全量全绿。
T2-2 至 T2-6 CLOSED；T2-1/T2-R、三项 P2 和 T1 原关闭保持。
批准原文、退出条件与保留义务见[执行记录 §17](family-self-directed-learning-t2-execution.md#17-t2-限定合成范围批准关闭2026-10-24)，
正本为[批准记录](family-self-directed-learning-t2-closure-approval.json)；§22.5 待批准裁决保留为历史，最新失败仍有效。

最新家庭后端全量仍 **FAILED / exit1**：143 suites（142通过/1失败），3943 tests（3942通过/1失败/0跳过）。
D2B-05 code50 继续 REMAINDER_DEFERRED，未修复、未关闭；原报告不改写，不用旧绿灯替代。
本轮仅文档/校验器状态同步及对应公共模块验证，证据见[关闭验证归档](evidence/t2-synthetic-2026-10-24/README.md#限定范围关闭验证)。
本轮文档59项、公共模块41套件662项通过（exit0）；文档门禁、语法、diff及本地链接检查通过。状态切换时旧校验器红灯及空白正例夹具遗漏导致的失败均另行保留，详见执行记录§17.2。

关闭范围仅 ENGINEERING_SYNTHETIC_ONLY；DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、高级恢复/新回收 REMAINDER_DEFERRED 保留。
不关闭 D01/T2-G 或高级恢复验收，不自动启动 T3–T9，不将 SL-01 标为整体 COVERED。
默认关闭、旧客户端升级拒绝和全部现有安全运行依赖不变；仅合成验证，不部署、不提交或推送 Git。

### 22.7 D2B-05 查询超时批准关闭（2026-10-24）

**Decision:** APPROVED / CLOSED。**Scope:** QUERY_ONLY。
用户明确批准复审通过，关闭 D2B-05 查询超时，更新门禁及评审记录，验证后提交/推送当前分支并同步 PR #27；不合并、不部署。
此次关闭仅针对 `userDeletionRecoveryReadiness` 重复展开引用查询导致的 MongoDB code50，不是 D2B 整批、高级恢复或新回收的验收关闭。

修复提交 `e744cba13c303852515e599e7617269819d8d615`：按组提取共同条件，保留完整代次、媒体槽位、ObjectId/字符串异常见证及最终家庭/孩子校验；没有增加超时、放宽断言、删减测试或改变默认开关。
[CI 40099315976](https://github.com/mflyn/LMS/actions/runs/40099315976) 成功：后端143套件3958项、前端40套件490项，Task 11/12 集成、5项浏览器测试、构建和合成 Compose 门禁通过。
CI 的临时合并测试提交 `72d1878df8ef52ffdd5ff1fd176ca648ddf7165d` 不是实际合并；本轮也不设置自动合并。
复审另行无名称筛选重跑相关套件139项通过，文档门禁通过；未发现新增正确性/安全问题。查询仍可使用 COLLSCAN，合成耗时不作为任意规模的性能保证。

原 §22.6、[批准正本](family-self-directed-learning-t2-closure-approval.json)、3943项历史失败、上次CI的3951项中1项失败，以及修复过程中13项文档锚点失败均保留，不拼接成“历史全绿”。
新增关闭记录与本轮状态验证见[执行记录 §18](family-self-directed-learning-t2-execution.md#18-d2b-05-查询超时复审与批准关闭2026-10-24)；原修复证据见[证据索引](evidence/t2-synthetic-2026-10-24/README.md#d2b-05-查询缺陷关闭)。
DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、D01/T2-G、D2b剩余/D3/D4/E、C-CACHE-P3 的 REMAINDER_DEFERRED 不变；不启用 cleanup/restore，不修改产品代码或真实数据，不自动启动 T3–T9。

### 22.8 Ubuntu QA 后修订交接（2026-10-25）

新增QA-T2-FOCUS-001、QA-T2-WEBKIT-FIXTURE-001、QA-T12-INVITATION-WAIT-001已修订并本地验证，IMPLEMENTED / READY_FOR_QA。
QA-T2-D2B-BUDGET-001的闭包去重及键查找优化已实现，IMPLEMENTED / SERVER_VALIDATION_PENDING；原Ubuntu2CPU/3GiB的120秒预算仍须复验，不用本机通过关闭。
[修订及独立代码评审](family-self-directed-learning-t2-qa-p2-review.md)和[隔离测试步骤](family-self-directed-learning-t2-server-test.md)作为本轮交接入口。
原批准快照、历史失败及QUERY_ONLY关闭不变，DEVICE_PENDING、高级恢复/新回收REMAINDER_DEFERRED保持。
用户授权提交推送当前专用分支、同步PR #27并检查CI；不合并、不部署、不自动开启后置功能。新CI按新提交单独记录，不覆盖旧失败。

2026-10-25续项：固定4dff6871的Ubuntu完整readiness出现明确120000ms超时（141通过/1失败），
QA-T2-D2B-BUDGET-001保持OPEN；不得用其后的家庭全量或单例通过覆盖。
[同限额测量及聚焦修订](family-self-directed-learning-t2-d2b-budget-followup.md)在新目录单独留证，
开发自测不代替独立QA关闭。本续项没有新的Git写入、合并或部署授权，其他保留边界不变。

### 22.9 D2B 预算及隔离 P3 批准关闭（2026-10-25）

**D2B budget:** APPROVED / CLOSED / SYNTHETIC_ONLY
**D2B isolation P3:** APPROVED / CLOSED
**D2B retained:** HISTORICAL_FAILURES_PRESERVED / DEVICE_PENDING / REMAINDER_DEFERRED / T8_PENDING / NOT_AUTHORIZED

§22.8 为当时待验收快照；用户本次批准复审通过，关闭 QA-T2-D2B-BUDGET-001 及组合结果双向隔离 P3 测试保护缺口。
证据及复审见[预算续项 §6](family-self-directed-learning-t2-d2b-budget-followup.md#6-复审通过及批准关闭2026-10-25)和[评审记录 §4](family-self-directed-learning-t2-qa-p2-review.md#4-d2b-预算及隔离-p3-批准关闭2026-10-25)。
Ubuntu同限额完整readiness142项、家庭144套件3972项、正式HTTP14项通过；最终P3断言补验6项，复审331项及别名/浅拷贝变异有效。
原批准快照和固定4dff6871预算失败不改写；最终断言补验不冒充全量重跑，源码和证据范围以归档轮次为准。
仅关闭上述缺陷，不关闭 D01/T2-G、D2b剩余/D3/D4/E、C-CACHE-P3 或高级恢复/新回收验收。
保留 DEVICE_PENDING、默认关闭和旧客户端升级拒绝，真实启用仍需 T8；本次不提交、推送、合并或部署。

关闭校验：文档门禁、80项状态测试（原64项加16项反例）、受影响校验器/测试lint及diff检查通过；54份归档与原批准快照不变。
命令及范围见[本轮验证](family-self-directed-learning-t2-d2b-budget-followup.md#61-本次关闭记录验证)，不据此声称业务全量重新执行。

### 22.10 三项独立 QA 关闭与合并条件（2026-10-25）

用户批准同步 QA-T2-FOCUS-001、QA-T2-WEBKIT-FIXTURE-001、QA-T12-INVITATION-WAIT-001 为
VERIFIED_CLOSED / AUTOMATED_SYNTHETIC_ONLY；§22.8 的 READY_FOR_QA 保留为历史交接状态。
固定4dff6871独立复评的85份归档核对一致，相关前端及浏览器源码至07ffca67未变。
逐项结论、可携带证据指纹及环境边界见[评审记录 §5](family-self-directed-learning-t2-qa-p2-review.md#5-三项独立-qa-关闭与条件合并授权2026-10-25)。
原独立R1的D2B超时和原批准失败不回写；预算缺陷后续关闭与三项自动化QA关闭分开记录。
本次仅授权文档验证后提交推送，等待新提交CI通过再将PR #27转为Ready并以merge commit合并main，随后核对main的CI；不是部署授权。
DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED及全部REMAINDER_DEFERRED保持；不关闭高级恢复/新回收，不更改默认开关或旧客户端拒绝策略。

### 22.11 四项独立 QA 最终收口与合并暂停（2026-10-25）

**Current independent QA:** VERIFIED_CLOSED_FOR_AUTOMATED_SCOPE（四项，非产品/真机/发布批准）
**Current authorization:** COMMIT_PUSH_PR_SYNC_ALLOWED / NO_MERGE_DEPLOY

FOCUS、WEBKIT-FIXTURE、INVITATION-WAIT三项由R1独立复评关闭，D2B-BUDGET由R2最终九文件候选的同限额独立回归关闭。
根因、候选映射、完整计数、原始/归档SHA-256及历史失败链见[评审记录 §6](family-self-directed-learning-t2-qa-p2-review.md#6-四项最终独立-qa-与本地收口2026-10-25)。
R2家庭144套件3972项从始至终使用最终深隔离断言；后续CI3988项另含16项文档状态反例，不能混称同一轮或同一九文件候选。
§22.10的条件合并授权已由用户“仅本地修改，暂不合并”取代。2026-10-25四项文档收口复审通过后，用户另授权验证后提交推送当前分支、同步PR #27并检查CI；不转Ready、不合并、不部署，不设置自动合并。a9e21fe6此前已推送，不回滚或改写。
复审核对R1/R2身份、计数与哈希、开发/独立证据区分及历史失败无新增问题，详见[复审通过记录 §6.2](family-self-directed-learning-t2-qa-p2-review.md#62-四项文档收口复审通过及提交授权)。新提交CI独立留证，不用既有CI成功代替。
原批准失败、R1超时、开发红灯与旧QUERY_ONLY关闭保持；DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED和全部REMAINDER_DEFERRED不变。

## 23. T3 独立求助实施与工程验收（2026-10-25）

本节为用户独立授权的 T3 本地实施记录，不改写 T2 批准时快照或历史失败。
实施基线 `301edf7e`（PR #27 merge）；代码、文档均为未提交本地增量。
当前 IN_PROGRESS / OPEN / PENDING_USER_APPROVAL，仅 ENGINEERING_SYNTHETIC_ONLY。
初次工程交付曾为 READY_FOR_USER_ACCEPTANCE；后续复审发现详情拒绝清理缺口，修订状态及最新证据见 §23.6。
§23.6 的开发修订保留其时点状态；后续独立全面复评发现家长列表拒绝、慢读接管两项 P2，最新核实/修订见 §23.7。
T3 仍 IN_PROGRESS / OPEN / PENDING_USER_APPROVAL，
不是已经获得关闭批准，不改变 T2 的限定范围。§23.3/§23.4 保留初次交付时的候选和结果。

### 23.1 范围与实施

1. 后端：GrowthTask 加法字段 helpRequest/helpVersion；growthTaskHelpService 通过真实身份、家庭/孩子
   权限与事务内最终状态/版本 CAS 更新当前求助。enabled 正式工厂挂载 PATCH help，详情和列表只读投影，
   helpStatus 沿用任务分页。未新增跨服务账本、集合、队列或索引，未执行真实迁移。
2. 前端：TaskHelpPanel 复用现有会话快照、任务详情及 API；孩子请求/更新卡点、家长代录和回应、孩子回看。
   新请求和回应分别携带实际所见 helpVersion；未知结果保留原命令，409 重读且不自动升级版本重发。
   家长 Today 提供跨日期待处理入口，TasksPage 提供筛选、分页及任务求助详情。
3. 验收：权限/并发反例、组件/API、正式 Gateway HTTP、真实浏览器、T2 回归、构建与聚焦独立评审。
   暂不批准总门禁关闭；最终运行结果追加于本节，不以计划或局部通过冒称全量通过。

### 23.2 设计与回滚边界

采用 API §14.3 的一条当前记录，NFC+trim 后最多 200 Unicode 码点，旧缺失版本只读为 0。
仅 pending 可新求助；pending/completed/confirmed 上已有求助可处理；取消/归档只读。
完成时 needsHelp 与独立求助不互相覆盖。实际 actor 和时间由服务端填写，正文白名单拒绝伪造。
求助只更新自身字段及任务写入元数据，不触发完成、确认、媒体操作、发星或掌握度变化。
回滚时移除求助入口/路由并保留已有字段，不删记录、不回退 T1/T2 启动保护或媒体协议。
DEV/QA 仅用临时副本集、回环 HTTP、合成账号及临时存储；保留 enabled 所需凭据/预检和 cleanup=false。

### 23.3 自查、独立评审与失败记录

- 后端实现前定向 RED 为 39 项失败；实现并新增精确竞争及回滚/未知提交后为 44 项通过。
  竞争测试在求助读快照与最终写入之间暂停，先提交完成、取消、归档或新问题，再恢复旧写入。
- 组件新增前先记录缺失组件/入口的 RED；首次全量为 43/44 套件、516/521 用例通过。
  失败位于 ChildTodayTasks 的顺序型 GET mock，被新增独立求助读取提前消耗；改为随业务动作推进的
  服务端状态夹具及实际多读取计数，保留完成字段、零值、冲突、恢复、身份隔离断言，不删测试。
  ChildTaskCompletion 的会话事件夹具改为广播所有订阅者，原私有界面清理断言保留。
- 首次 CI=true 构建因新增混合逻辑表达式缺少括号失败；补括号后通过，未放宽 lint。
- 首次新增 HTTP 验证 3/4 通过，匿名用例误用了不存在的 runtime.api.patch；改为真实无凭据 fetch。
  随后 T2/T3 正式 HTTP 3 套件/18 项通过，无成功响应替身。
- 浏览器初次 3 项均因 macOS Mach 端口沙箱拒绝未启动；授权提升执行环境后 2/3 通过。
  失败为丢响应测试在按钮仍 busy 时过早截取快照，补等待 enabled、实际丢弃200响应及已持久版本断言，
  保留整库/文件快照等价断言，修订后重新验证，不把该旧失败标为通过。
- 独立评审发现 T3-HELP-P2-UPDATE：待处理求助缺少更新卡点入口；补 pending 更新入口及所见版本反例。
- 独立评审发现 T3-HELP-P2-LIST：取消/归档后求助筛选未刷新；补重新查询、总数和空末页回退及两类反例。
  修订前上述三个新反例全部失败；修订后组件/API 全量通过，独立复核确认这两项修复有效。
- 独立复核进一步发现 T3-HELP-P2-REFRESH：完成区刷新后，独立求助区仍可能显示旧状态/回应。
  ChildTaskPage 向仍挂载的面板提供通过身份/归属校验的详情快照，按 helpVersion 防止旧读取覆盖，
  写入期间延后同步；不清空未知原命令、不替换其版本或正文。新 request 同时受当前任务状态限制。
  “同页刷新显示家长新回应”反例先为 1 failed / 18 passed，修订后与面板测试合计 37 项通过；
  “未知求助跨完成刷新仍原文重试”继续通过。真实浏览器同时验证点击刷新详情和整页 reload。
  另补首次 GET 失败后成功重读清除旧错误的先红后绿反例。
- 独立复核者 Poincare（`01a172c8-0abc-74f3-9d47-72d55a6aecb8`）最终只读复核确认三项 P2
  均已闭环，未发现可确认的新回归；另在内存中验证新快照后旧 GET 迟到，以及 busy 期间快照延后、
  未知原命令原样重试。此独立局部复现与开发全量结果分开记录，不冒称复核者重跑全部套件。
  非阻断建议：将这两类额外时序补成永久组件用例，登记为 T3-P3-SNAPSHOT，后续加固时处理，
  不作为当前工程验收前置条件，不冒称已经补测。工程问题关闭不等于用户批准 T3 总门禁。
- 一轮 Chromium 为 16/17 通过：既有跨标签隔离用例假定页面仅一个 alert，新增求助拒绝提示使定位器
  出现两个匹配。改为分别断言完成区和求助区的具体拒绝提示，原私有图片/迟到响应断言全部保留。
- 原始 `npm run lint` 为 4 项解析错误，均在 git-ignored 的历史 T2-1 证据副本 JSX；未删除副本、
  未修改 ESLint 规则或 ignore 配置。使用 Git 的非忽略源码清单执行同一 ESLint，1069 文件通过。
  该源码检查不把原始命令的失败改写为成功。

### 23.4 验证命令与证据

下列命令使用 Node 22（本机 PATH 前置 `/tmp/lms-qa-node22-bin`），全部为本地合成数据。
报告归档在 `release-gate-artifacts/t3-engineering-2026-10-25/`，源码候选及证据 SHA-256 见 manifest.json。
归档为本地 ignored 证据，不代表已提交或远程 CI；原 T2 批准失败及 D2B 历史证据均未改写。

| 验证 | 实际命令 | 结果 |
| --- | --- | --- |
| 求助权限/事务/竞争/重放 | `npx jest --config=backend/services/homework-service/jest.config.js --runInBand --coverage=false --runTestsByPath backend/services/homework-service/__tests__/services/growthTaskHelpService.test.js` | 1 套件 / 44 项通过 |
| 正式 T2/T3 HTTP | `npx jest --config=backend/tests/t2/jest.config.js --runInBand` | 3 套件 / 18 项通过 |
| 家庭后端完整回归 | `npm run test:family-regression -- --json --outputFile=/tmp/t3-family-full.json` | 145 套件通过，4035 项通过 / 1 项既有环境条件跳过 / 0 失败；退出码 0 |
| 前端完整相关回归 | `CI=true npm run test:ci --prefix frontend/web -- --runInBand` | 44 套件 / 527 项通过 |
| 前端生产构建 | `CI=true BUILD_PATH=/tmp/lms-t3-web-final npm run build --prefix frontend/web` | 通过；Browserslist 数据陈旧提示保留 |
| Chromium 正式页面 | `T2_WEB_BUILD=/tmp/lms-t3-web-final T2_BROWSER_OUTPUT=/tmp/lms-t3-browser-final npx playwright test --config=playwright.t2.config.js` | 17 项通过，包含既有 T2 14 项、新 T3 3 项 |
| WebKit 求助页面 | `T2_WEB_BUILD=/tmp/lms-t3-web-final T2_BROWSER_OUTPUT=/tmp/lms-t3-webkit-final npx playwright test --config=playwright.t2.config.js --browser=webkit help.spec.js` | 3 项通过；不等同真实 iPad |
| 源码 lint | 对 `git ls-files -co --exclude-standard -z` 的 JS/JSX/CJS/MJS 文件逐批执行 `eslint --no-warn-ignored` | 1069 文件通过；根目录 lint 历史副本失败单独保留 |
| 文档门禁反例 | `npx jest --config=backend/jest.family-common.config.js --runInBand --runTestsByPath backend/common/deployment/__tests__/familyDocumentationGate.test.js` | 1 套件 / 84 项通过 |
| 文档状态与空白 | `npm run docs:family:check`、`git diff --check` | 通过 |

家庭全量中的跳过为未修改的 `TC-T5-DEPLOY-002 Secret dry-run`：既有测试以
`kubectl version --client` 可用性决定是否执行，本机探测失败。已与 HEAD 核对，非本轮新增跳过；
不把它算作通过，不宣称 Kubernetes 发布验收或所有历史工程检查全绿。
浏览器对 768×1024、1024×768、390×844、1280×800 检查内容可见与无横向溢出，
并人工检查最终孩子纵向与家长窄屏截图。截图仅合成身份和内容。

HTTP/浏览器使用正式 enabled Gateway、user/homework/resource/progress/analytics/notification 应用工厂、
真实 loopback HTTP、临时 MongoDB 副本集与私有媒体目录。请求丢响应由测试代理在实际提交后丢弃；
不使用 mock 成功响应、legacy 模式或真实服务。组件/API 单测使用 mock，不能冒充正式链路证据。
新孤儿回收关闭；专用凭据、UploadGuard、日志目录、索引和启动预检保留。
媒体采用既定 trusted-local 安全 profile，未启动或声称验证 ClamAV；各服务使用同一隔离数据库，
跨服务命令仍走 HTTP，未声称不同物理主机/数据库的部署验证。

### 23.5 未关闭事项

DEVICE_PENDING：真实 iPad 验证触控选择卡点、可选短说明、刷新/切换账号、家长回应与横竖屏。
本轮浏览器视口验证不等于真机。T8_PENDING / NOT_AUTHORIZED；不访问真实家庭、Ubuntu 或 NAS，不部署。
高级恢复、新孤儿回收、D01/T2-G、D2b 剩余/D3/D4/E、C-CACHE-P3 保持 REMAINDER_DEFERRED。
T4–T9 不自动启动。T3 工程材料完成后提交用户验收，未批准前总门禁仍 OPEN。

### 23.6 T3-HELP-P2-DENIAL：详情拒绝后的私有求助清理（2026-10-25）

**修订状态：** IMPLEMENTED_SELF_CHECKED / PENDING_REVIEW。用户授权修复及自查，不等同批准问题或总门禁关闭。

复审确认原 UPDATE/LIST/REFRESH 三项修复有效，但另发现：孩子页刷新详情收到真实
`403 CHILD_ACCESS_DENIED` 后，完成区按普通 error 处理；仍挂载的求助面板忽略空快照，
继续显示旧说明和更新入口。临时家庭撤销归属后的真实 Gateway/Chromium 复现及截图保留，
不把此前 527 项前端通过、17 项浏览器通过写成已覆盖这一拒绝路径。

修订仅在 `useTaskCompletion.read` 分类当前身份的 401/403：进入既有 awaiting_auth 状态，
清空 task/recovery/message，但保留原完成/确认 command 和持久存储，不判定原写入是否成功。
ChildTaskPage 的既有分支卸载求助面板，面板既有清理中止请求、递增 generation、标记 live=false，
旧 GET/PATCH 即使迟到成功也不能重新填充。未修改后端协议、家庭权限、会话层或 T2 恢复协议。
普通 loading、断网和 5xx 不走拒绝分支，不卸载求助面板，不改写未知求助的原正文或版本。

永久测试与先红后绿证据：

- ChildTodayTasks 新增 6 项：明确拒绝清除说明及家长回应；迟到读取/写入两类成功；
  普通刷新成功、断网、503 三类仍显式重试同一个原命令对象且不自动重发。
- useTaskCompletion 新增 4 项：孩子完成/家长审核分别遇到详情 401/403，私有状态清空、
  原命令对象及 sessionStorage 不变，不增加完成/确认调用。
- 上述两套首次完整 RED 为 7 failed / 37 passed，修订后 44/44 通过；
  3 个普通刷新用例修订前即通过，属于防回归，不冒称先前失败。
- 正式浏览器新增真实授权失效后，分别放行旧 GET/PATCH 成功响应的两条永久反例。
  修复前构建为 2 failed，失败均为求助 region 未清除；修复后不再显示旧内容和操作入口，
  等待拦截响应释放结束及浏览器渲染帧后再断言，核对数据库/文件快照无额外业务副作用。
- T2 既有跨标签兄弟姐妹用例改为断言明确拒绝、求助区消失及刷新按钮禁用，
  替代旧普通加载错误/求助错误文案；原身份隔离、私有图片、迟到响应及 operation 数量断言全部保留。

本次自查：确认只处理经 current(run) 校验的当前身份拒绝；未清除持久命令，未生成新 operationId，
未把普通空快照当作撤权；共享 hook 的家长及孩子调用方均纳入完整前端和 T2 浏览器回归。
在本次范围内未确认其他新问题；这是开发自查结论，不冒称用户或独立复审已批准。

| 本次验证（Node 22） | 实际命令 | 结果 |
| --- | --- | --- |
| 定向反例 RED/GREEN | `CI=true npm run test:ci --prefix frontend/web -- --runInBand --runTestsByPath src/__tests__/child/ChildTodayTasks.test.js src/__tests__/shared/useTaskCompletion.test.js` | 修订前 7 failed / 37 passed；修订后 2 套件 / 44 项通过 |
| 完整前端 | `CI=true npm run test:ci --prefix frontend/web -- --runInBand` | 44 套件 / 537 项通过，未新增跳过 |
| 正式 HTTP | `npx jest --config=backend/tests/t2/jest.config.js --runInBand` | 3 套件 / 18 项通过 |
| 构建 | `CI=true BUILD_PATH=/tmp/lms-t3-denial-fixed npm run build --prefix frontend/web` | 通过，保留 Browserslist 陈旧数据提示 |
| Chromium | `T2_WEB_BUILD=/tmp/lms-t3-denial-fixed T2_BROWSER_OUTPUT=/tmp/t3-denial-browser-final npx playwright test --config=playwright.t2.config.js` | 19 项通过（T2 14 + T3 5）；旧构建新增两项反例均失败 |
| WebKit | `T2_WEB_BUILD=/tmp/lms-t3-denial-fixed T2_BROWSER_OUTPUT=/tmp/t3-denial-webkit-final npx playwright test --config=playwright.t2.config.js --browser=webkit help.spec.js` | 5 项通过，不代表 iPad 真机 |
| 文档门禁反例 | `npx jest --config=backend/jest.family-common.config.js --runInBand --runTestsByPath backend/common/deployment/__tests__/familyDocumentationGate.test.js` | 84 项通过 |
| 源码 lint | 沿用 §23.4 非忽略源码清单，对每个文件执行既有 ESLint | 1069 文件通过，未改规则；根 lint 历史证据副本错误不改写为全绿 |
| 状态和空白 | `npm run docs:family:check`、`git diff --check` | 通过 |

本次没有改后端实现，未重复家庭后端全量；§23.4 的 145 套件、4035 通过/1 条件跳过仍是前一候选的
历史结果，不当作本次新跑全量。没有删除/跳过测试或增加超时；错误文案断言调整与原因已在上方单列。

当前证据独立归档于 `release-gate-artifacts/t3-help-denial-2026-10-25/`；不覆盖初次 T3 manifest、
复审复现、D2B 及其他历史失败。当前源码与证据哈希见该目录 manifest.json。
真实服务/替身边界沿用 §23.4：enabled 正式应用、loopback HTTP、临时副本集及媒体目录；
仅组件/API 单测使用 mock。浏览器撤权只改临时合成家庭，后端仍真实返回 403。
DEVICE_PENDING、REMAINDER_DEFERRED、T8_PENDING / NOT_AUTHORIZED 和 T3 OPEN 不变；不提交、推送或部署。

### 23.7 T3 独立复评两项 P2：家长列表拒绝与慢读接管（2026-10-25）

**修订状态：** IMPLEMENTED_SELF_CHECKED / PENDING_REVIEW。T3 总门禁 OPEN；独立评审 NEEDS_FIXES 的两项问题尚未独立关闭。

核实基线为 `301edf7ec067a66719784d2766731e8acdbd1bad` 加 33 文件本地增量，
独立候选 digest `f807b0ea940e95f183c3a032fd23d9e5b4322786d0aa308f3f7212aa59ef3ceb`。
实施前逐文件 SHA、git status 和 binary diff SHA 与独立 candidate.json 一致；没有覆盖后续修改。
独立 REPORT/findings/verification/candidate 及冻结证据保持只读：
`$LOCAL_REVIEW_ROOT/t3-independent-review-2026-10-25/`（公开路径脱敏；原始位置保留在本地历史证据）。
该次独立回归通过不覆盖这两条新失败，也不是本轮修复后的新结果。

核实结果：

- **T3-HELP-P2-PARENT-DENIAL**：后端撤销成员后正确拒绝列表 GET；TasksPage 未将该拒绝传播给
  helpTask 弹窗，已成功的迟到 PATCH 触发列表重载后仍可留下私有求助。属于客户端视图清理，不是后端越权。
- **T3-HELP-P2-LOADING**：独立详情快照先到、求助 GET 仍慢时允许提交；submit 接管 generation 并中止旧 GET，
  旧 finally 不再有权清 loading，而新写者未接管该状态。真实成功或丢响应后都可残留 loading。
- 新永久组件反例修复前为 6 failed / 26 passed：家长 401/403、迟到读/写共四例失败；慢读后成功/丢响应两例失败。
  正常慢读和普通列表成功/断网/503 对照通过，不能将对照冒称原失败。

#### 方案与实施前自审

仅修改 TasksPage、TaskHelpPanel 及相关测试/记录，不改变 API、权限策略、模型、密钥或服务装配。

1. TasksPage 使用 useChildResource 已校验当前请求/孩子 scope 的明确 401/403：同次渲染就不挂载求助弹窗，
   effect 清空 helpTask，防止后续 loading/成功清掉 error 后复活旧弹窗。不把普通 loading、网络错误、5xx 当作撤权。
2. TaskHelpPanel 的 submit 接管旧 GET 时将 loading 置 false；writing/busy 在写操作全过程仍负责互斥。
   保留按钮 disabled 条件、generation/live/session 校验、精确原命令和 expectedHelpVersion，不放开重复提交。
3. 仅销毁已拒绝范围的求助 UI，不清 sessionStorage、不调用完成/确认命令清理或媒体删除。
   旧 GET/PATCH 即使忽略取消也须被生命周期/代次拒绝，不影响 T2 未知命令。
4. 回滚仅反向撤销本轮两个组件的局部修复及对应记录，不重置整个工作区、不回退既有 T3/T2 工作；
   无数据/schema 变更。回滚会重新暴露这两项 P2，需恢复 NEEDS_FIXES、保持 T3 OPEN，不能当作可发布版本。

**方案自审：PASS（开发自审，非独立批准）**。依据：useChildResource 已有 active-request/childScope 校验，
TasksPage 按 family/child/actor/session revision 重建；渲染条件即时卸载＋effect 清状态覆盖拒绝后再重载；
loading 的新所有者与既有 writing/busy 同步，不借用 stale GET 的 finally；T2 命令存储无写入路径。
先组件/浏览器红灯，再最小修复及完整前端、正式 HTTP、当前构建、Chromium/WebKit T2/T3、文档/源码 lint。
本轮不改后端逻辑，不机械重跑家庭后端全量；独立 145 套件/4035 通过/1 条件跳过只作历史基线。

本轮新证据使用独立目录 `release-gate-artifacts/t3-help-followup-2026-10-25/`；保留之前全部红灯与失败证据。
DEVICE_PENDING、高级恢复和新回收 REMAINDER_DEFERRED、T8_PENDING / NOT_AUTHORIZED 不变。
不提交、推送、合并、部署或启动 T4–T9；修复最多记 IMPLEMENTED_SELF_CHECKED / PENDING_REVIEW，等待独立复评。

#### 实施、自测与交接

两处生产修复已落实：TasksPage 派生当前列表的 helpAccessDenied，同次 render 隐藏求助弹窗并在 effect
清空 helpTask；TaskHelpPanel 写操作获取 generation/AbortController 后清 loading，busy/writing 继续互斥。
仅两处前端实现变化，没有后端/API/数据权限、共享会话或命令存储实现变化。

永久反例新增 10 项组件测试及 4 项正式浏览器测试：

- 家长回复成功后列表 401/403 清除私有说明和回应；独立列表拒绝时分别放行迟到 GET/PATCH，确认中止信号、
  不复活弹窗、再次列表成功也不重开旧弹窗，T2 已校验的 uncertain 完成和确认命令及存储不变。
- 普通列表 loading、成功、断网和 503 不清原求助命令，显式重试使用同一个正文对象和 expectedHelpVersion。
- 快照先到、面板初始 GET 慢：成功/未知写结果均接管 loading，双击不增加写；旧 GET 即使返回较高版本也无权回填，
  写仍在途时恢复按钮保持禁用；写结束才允许精确重试，新编辑从真正发布版本开始。无快照慢读保留正常 loading。
- 正式浏览器通过 owner 成员删除 API 撤权，等待真实列表 403；验证回复成功后拒绝，以及另有迟到 GET/PATCH 的拒绝。
  慢读反例先拿真实 PATCH 200、验证 helpVersion=1 已落库，再 abort 浏览器交付；重试请求正文相同，首次审计与全库/文件快照不变。

本轮开发验证（Node 22，退出码见新归档 commands.json）：

| 范围 | 命令摘要 | 结果 |
| --- | --- | --- |
| 定向组件先红后绿 | `npm run test:ci --prefix frontend/web -- --runInBand --runTestsByPath ...TaskHelpPanel.test.js ...TaskHelpPages.test.js` | RED exit 1：6 failed/26 passed；GREEN exit 0：32 passed |
| 旧构建正式反例 | `playwright test --config=playwright.t2.config.js help.spec.js --grep 'parent list denial\|write superseding'` | exit 1：4 failed，分别失败于弹窗未清和原重试按钮 disabled；不以错误注入未生效充当证明 |
| 完整前端最终 | `CI=true npm run test:ci --prefix frontend/web -- --runInBand` | exit 0：44 套件/547 passed；含最后增强的真实命令存储断言 |
| 正式 T2/T3 HTTP | `npx jest --config=backend/tests/t2/jest.config.js --runInBand` | exit 0：3 套件/18 passed |
| 当前源码构建 | `CI=true BUILD_PATH=/tmp/t3-help-followup-green-web npm run build --prefix frontend/web` | exit 0；Browserslist 陈旧提示保留 |
| Chromium 完整 T2/T3 | `T2_WEB_BUILD=/tmp/t3-help-followup-green-web npx playwright test --config=playwright.t2.config.js` | exit 0：23 passed（T2 14、T3 9），0 重试/跳过 |
| WebKit 完整 T2/T3 | 上行加 `--browser=webkit` | exit 0：23 passed（T2 14、T3 9），非 iPad 真机 |
| 源码 ESLint | 归档 `lint.cjs` 使用现有 ESLint 配置校验 Git 源码清单 | exit 0：994 实际非 ESLint-ignore 文件，0 error/warning；另 75 个 mobile/legacy 文件沿用既有 ignore，无规则修改 |
| 文档状态、门禁与空白 | `npm run docs:family:check`；`familyDocumentationGate.test.js`；`git diff --check` | 最终结果见本轮 commands.json、docs.log、docs-gate.json、diff-check.log，不沿用旧运行作为本轮结果 |

计数口径补充：历史 1069 为源文件发现总数；本轮明确区分 994 个实际 ESLint 检查与 75 个既有忽略项，
不将忽略项算作 lint 通过，也不修改历史原始报告。初次组件 GREEN 后，开发自查将普通 storage 哨兵
加强为真正的完成/确认 command store 数据，随后完整前端再跑 547 项通过；早期日志保留，不覆盖。

**开发自查：PASS（待独立复评）**。检查了即时拒绝渲染与后续清状态、作用域重建、旧请求失效、
原命令保留、busy 互斥、版本与审计，以及所有新增测试的真实失败点。无新增确认问题；没有以开发自测替代独立关闭。
本轮在独立候选上只改变 8 个文件（2 实现、3 测试、3 记录），没有改后端；未重复家庭后端全量。
原独立 145 套件/4035 通过/1 kubectl 条件跳过仍为历史基线。真实验证仍为 enabled 正式应用、
loopback HTTP、临时副本集和媒体目录；扫描 profile 为 trusted-local，不宣称 ClamAV/Ubuntu/真机验收。

归档 `candidate.json` 固定全部 33 个未提交候选文件 SHA、相对独立候选的 8 文件清单和候选摘要；
`candidate-source/` 与 `candidate.patch` 保存当前源码，`manifest.json` 记录全部证据 SHA；
`commands.json` 区分历史红灯、本轮红绿、初次与最终测试、退出码及未运行范围。
原独立冻结目录和之前开发 manifest 的哈希链单列，不复制改写独立结论。
这只是开发交接：两项 P2 仍待独立复评，T3 OPEN、DEVICE_PENDING、REMAINDER_DEFERRED 不变。

### 23.8 T3 独立复评与限定工程关闭（2026-10-25）

**当前裁决：APPROVED / CLOSED / ENGINEERING_SYNTHETIC_ONLY。** 用户明确同意四步收尾：
专用分支及 Draft PR、最后两项 P2 独立复评、通过后批准限定合成工程验收、最新 CI 通过后 merge commit，
再核对 main CI 并同步本地。此处记录已满足的复评/工程条件，不冒称后续合并已执行。
Git 和合并授权取代此前“仅本地”快照；禁止部署、真实数据/NAS 操作的限制不变。

- 固定生产候选 `0b7c40fca678cd5b7fc1e6bd821d03f653d7f909`，基线 `301edf7e`，
  PR [#28](https://github.com/mflyn/LMS/pull/28)，独立评审员 Averroes。
- `T3-HELP-P2-PARENT-DENIAL`、`T3-HELP-P2-LOADING` 均独立 PASS / CLOSED；
  前一轮孩子详情 403 保护也通过回归。独立验证含 32 组件、44 孩子/控制器、6 额外时序探针、
  18 正式 HTTP、独立构建和 9 Chromium 求助用例；不把开发者 547 项回归冒称独立重跑。
- 独立首次 WebKit **8 passed / 1 failed，exit 1**，整体当时 HELD；错误来自测试仅等登录 URL 后
  立即硬导航，Today 初始 XHR 在旧文档卸载时触发原生 pageerror。诊断请求未到 Gateway，
  没有相应服务端 401/403；不据此放宽权限或忽略所有 CORS 错误。
- `T3-QA-WEBKIT-NAVIGATION`（P3）仅改生命周期测试的导航同步：登录前注册两个精确 GET，
  检查 200、等待 response.finished()，再导航。保留 pageerror、版本、账本/媒体和全部业务断言，
  不加固定睡眠、重试或超时。修订测试 SHA-256 为 `9bc1136cc39843c3681f69322d9706f4e8819d1bbb8c5d753443f86143643004`。
- 修订后开发线程完整 Chromium **23/23**、WebKit **23/23**，均 exit 0、无重试/跳过/flaky；
  追加独立复评核验这些结果，另独立执行该生命周期用例预设 3 次 **3/3**，结论 PASS，P3 CLOSED。
  完整 23 项是开发线程运行，不混称独立运行；原 WebKit 失败和工具启动/选择失败均保留。

证据分层及批准记录：

- [提交时快照](evidence/t3-synthetic-2026-10-25/delivery.json)保持原 OPEN/NEEDS_FIXES，
  不因当前关闭而改写；开发归档 112 项、独立初次 89 项、追加复评 45 项均有哈希。
- [独立复评汇总](evidence/t3-synthetic-2026-10-25/independent-review.json)明确固定生产提交、
  测试修订 SHA、开发与独立执行来源、原失败、原始报告和 manifest 哈希。
  原始归档在本地，汇总入 Git，不声称 Git 包含全部原始日志或截图。
- [条件授权及限定关闭](evidence/t3-synthetic-2026-10-25/approval.json)绑定上述汇总哈希，
  文档门禁检查唯一 CLOSED 状态、独立 PASS、精确两项 P2、历史失败和保留边界。
- 首个提交 CI [40201539415](https://github.com/mflyn/LMS/actions/runs/40201539415)通过：
  测试 PR 合并引用 `52380228`（head `0b7c40fc`），家庭后端 **145 suites / 4036 passed**，
  前端 **44 suites / 547 passed**，Task11/12 集成、浏览器及 Compose smoke 通过；部署 job 未执行。
  该结果不是随后关闭记录提交的 CI；合并必须另外确认最新 SHA，合并后还须确认 main CI。

状态同步覆盖本 Gate、计划、架构实施状态、导航、需求追踪及 `check-family-docs.js`。
关闭记录验证：`npm run docs:family:check` 通过；`familyDocumentationGate.test.js` **104/104**，
包括缺失/矛盾状态、伪造批准、证据哈希改动、历史失败抹除及扩大真机/后置范围的负向检查；
相关 JS ESLint、`git diff --check` 通过。前置红灯 **16 failed / 80 passed** 是尚未添加批准记录和
关闭状态时的测试准备结果，不冒称为业务缺陷或全部变异证明。红绿及独立证据复制归档到
`release-gate-artifacts/t3-closeout-2026-10-25/`，复制前逐项验证初次 89 项、追加 45 项哈希。
只关闭 T3 的独立求助、家长处理、孩子回看和相应工程边界；SL-02 仍 PLANNED，T7 集成未完成。
DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、REMAINDER_DEFERRED、D01 未关闭和全部历史失败保留；
T4–T9 NOT_STARTED。没有部署、访问真实孩子数据、操作 NAS 或扩大高级恢复/新回收。

### 23.9 WebKit 静态 manifest P3 修订交接（2026-10-26）

`QA-T3-WEBKIT-MANIFEST-001` **交接时历史状态：IMPLEMENTED_SELF_CHECKED / PENDING_INDEPENDENT_REVIEW / OPEN**；当前批准关闭见 §23.10。
基线 `4c1da2265ec8b38a5c92fa40c4174f3cf410ce90`，本轮为未提交补丁，不改变 §23.8 的历史批准。
独立 SSH 回归的前后健康检查均失败、完整套件 23/23 通过仍分别保留，整体 FAIL 不改绿；
`QA-T3-WEBKIT-TRANSPORT-003` 已独立关闭，不因本静态文件问题重开。

**核实及方案自审：PASS（开发自审）**。index.html 引用 manifest；源码仅一个空格，CRA 原样复制。
旧源码新构建及本机正式合成 runtime 的真实 HTTP GET 均确认 200/application-json、1 字节、
SHA256 `36a9e7f1c95b82ffb99743e0c5c4ce95d83c9a430aac59f84ef3cbfab6145068`，JSON 解析失败，
与冻结 Ubuntu HTTP 证据一致。保留链接，仅补有效 JSON：name/lang/theme_color 对齐既有页面元数据，
start_url/scope 为同源 `./`，display 为 browser；不引用不存在的图标，不加入私有标识、service worker、
离线缓存或新的 PWA 功能，不顺带调整旧页面品牌文案或图标链接。回滚仅撤销该静态文件修订，但会重新暴露原缺陷。

**开发验证与自查：** 新增 PublicManifest.test.js，旧版本 4 项因 JSON 解析失败；修复后 4/4 通过。
前端完整 `CI=true npm run test:ci --prefix frontend/web -- --runInBand` 45 套件/551 项通过。
初次 lint 报测试中的 require/__dirname 未声明，改为显式 ES 模块导入并复验，不修改规则；原失败日志保留。
Node 22 下新旧 `CI=true BUILD_PATH=... npm run build --prefix frontend/web` 均成功，保留 Browserslist 陈旧提示；
8 个构建文件逐项比较仅 manifest 变化。新真实 HTTP 返回 180 字节合法 JSON，
SHA256 `ff7923e959200fe2ca0e6450a39002ae26e9d62e0ef69c40186ebe172835fa76`，
校验构建内容、页面元数据、同源入口及作用域；临时 runtime 正常关闭。未将本机 HTTP 探针当作 WebKit 或 Ubuntu 独立验收。

开发红绿、构建、HTTP、最终 lint/回归、补丁和文件 SHA256 归档于
`release-gate-artifacts/t3-manifest-fix-2026-10-26/`；commands.json 记录实际命令及退出码，candidate.json 标明未提交补丁。
归档交接见同目录 HANDOFF.md；candidate.patch 包含两个已跟踪文件和新增测试，candidate.json 固定基线及三个文件的 SHA256。
manifest.json 覆盖归档内全部文件（不包含自身）；归档为本地忽略目录，不声称已进入 GitHub。
commands.json 区分此前执行记录与本轮归档复验；旧定向红绿测试先于测试导入语法修订，最终完整回归使用修订后的测试。
独立复验须绑定该未提交补丁和文件哈希，不能将基线提交当作已经包含修复的候选。
只读核验独立 SSH 回归 79 项、原 Ubuntu 失败 130 项、传输诊断 6 项，全部哈希不变。
交由评审/测试线程使用原健康 spec/config 和零警告断言独立重建、复评后决定关闭；本轮不修改它们、不操作服务器，
不提交/推送/合并/部署。DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、REMAINDER_DEFERRED 均保持。

### 23.10 Manifest P3 独立复评与批准关闭（2026-10-26）

**当前状态：QA-T3-WEBKIT-MANIFEST-001 / APPROVED / CLOSED / SYNTHETIC_ONLY。**
用户确认复审通过并明确批准关闭。依据见[批准关闭记录](evidence/t3-manifest-p3-2026-10-26/closure.json)；
[独立复评快照](evidence/t3-manifest-p3-2026-10-26/review.snapshot.json)和[受测补丁（无损 gzip）](evidence/t3-manifest-p3-2026-10-26/candidate.patch.gz)保存原始证据，解压后补丁逐字节不变，不改写受测时 OPEN 状态。

受测身份是基线 `4c1da2265ec8b38a5c92fa40c4174f3cf410ce90` 加未提交补丁，非新的提交。
补丁 SHA256 为 `6e518b8c091fc869357b26a69a260f4b2a6dfdb2a7a42e7846578d4e9656f8b4`，
6978 字节，绑定 manifest、静态回归测试及当时的门禁文件。关闭记录新增后，当前整体 diff 和门禁文件
不再等于原受测补丁；产品 manifest 与测试文件保持受测 SHA256，不重制历史补丁来伪称重新受测。

独立只读审查者 Godel 核验代码和归档无新增 P0–P3 问题；本轮另行执行复验，来源分别记录。
Ubuntu R2 使用 Node 22.23.4、临时 Mongo 7.0.14、2 CPU / 3 GiB / 无 swap、非 root，
正式应用工厂通过认证 SSH 同源回环连接 Mac WebKit。新构建通过，8 个产物仅 manifest 改变；
原桥接契约 5/5、原前置健康 1/1、原完整 T2/T3 WebKit 23/23、原后置健康 1/1 全部通过，
各阶段 exit 0，浏览器 0 failed/skipped/flaky。原 spec/config、零 console warning/error、Linux 平台、
业务断言、超时及 retries=0 均保留；不以本机运行或 mock 替代 Ubuntu 结果。
实际 HTTP manifest 为 200/JSON MIME、180 字节，SHA256 与源码一致。
本机独立构建、4 项定向测试、23 项 WebKit 回归及文档/lint 校验也通过；开发历史 45/551 仅核验，非本轮重跑。

独立复验原始归档位置和哈希见 closure.json：173 项证据，清单 SHA256
`072c51757f597f0fec3b7ba5942bbb618f198f1e5824e588238f9821124eeaab`。
原始日志、截图及完整清单仍在本地归档，仓库只保存批准记录、复评快照及受测补丁，不声称全部原始证据已进入 GitHub。

历史失败保留：原 Ubuntu manifest 健康失败/整体 FAIL；本机沙箱 WebKit 启动失败及中断后未执行项；
本机原健康测试的 Linux 平台拒绝；Ubuntu R1 的 ESLint 缓存 EROFS 构建失败；首次动态转发取消及收尾审计失败。
R2 仅增加独立可写构建缓存；最终按原 port-0 请求取消转发。以上失败不因本次关闭改绿。
原冻结 79 + 130 + 6 项证据哈希不变。26 个页面租约全部关闭，临时容器、浏览器、桥接及专用 SSH 均退出；
原有 10 个服务的身份、启动时间、挂载和配置哈希未变，原前端仍 HTTP 200。

本次仅关闭该静态资源 P3，不重开或扩大 T3 原限定工程关闭，不代表全量历史全绿。
DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、高级恢复及新回收 REMAINDER_DEFERRED、D01 未关闭保持。
无提交、推送、合并、部署或真实数据/NAS 操作授权。

关闭记录校验：`npm run docs:family:check`、现有 `familyDocumentationGate.test.js`（1 suite / 104 tests）
及 `git diff --check` 均通过。另行核验当前关闭状态、冻结复评快照、受测补丁、产品文件哈希，
以及独立复验 173 项、开发归档 58 项证据，均一致。该专项状态核验是本次本地关闭审计，
不是新增的永久 CI 门禁；结果位于 `release-gate-artifacts/t3-manifest-closeout-2026-10-26/`。
中止前未完成的测试未计为通过；续跑直接使用仓库本地 Jest，原断言和配置不变。

### 23.11 Manifest P3 专用分支提交授权（2026-10-26）

用户明确授权核对范围、敏感信息和证据后，提交推送专用分支、创建 PR 并检查 CI。
此次授权仅取代 §23.9、§23.10 及冻结快照中的本地 Git 操作限制，不修改当时的审批事实，
不授权合并或部署。`review.snapshot.json` 和受测补丁的原字节与哈希保持不变；
`closure.json` 仅补充补丁无损包装元数据，原审批、候选身份和独立证据绑定不变。

范围限定为 `frontend/web/public/manifest.json`、`PublicManifest.test.js`、本门禁记录及
`evidence/t3-manifest-p3-2026-10-26/` 下的三份候选/复评/批准文件，共六个文件。
原始证据仍为本地归档，未纳入此次提交；PR/CI 的新结果不覆盖历史失败或旧受测补丁身份。
DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、REMAINDER_DEFERRED 和 D01 未关闭保持不变。

提交前暂存区检查发现原 `candidate.patch` 的删除行含旧 manifest 的空格，触发
`git diff --cached --check`（exit 2）。不改写原补丁、不放宽空白规则：仓库改存
`candidate.patch.gz`，解压后仍为 6978 字节及 §23.10 的原 SHA256；压缩文件的长度与 SHA256
另记于 `closure.json`。原补丁及失败记录留在本地，冻结复评快照仍引用其原始文件名。

## 24. T4 短清单与基本分龄实施

### 24.1 设计对齐与验证边界

状态：DESIGN_SELF_CHECKED / INDEPENDENT_DESIGN_REVIEW_PASSED；T4 总门禁 OPEN。
基线为 main `0ba4ef2b3dbb974b6f9437e3fc6b25949db87e69`。用户授权连续实施 T4，
不授权 Git 写入、部署、真实数据/NAS 操作或关闭总门禁。历史失败、DEVICE_PENDING、
T8_PENDING / NOT_AUTHORIZED、REMAINDER_DEFERRED、D01 未关闭保持。

1. 复用任务 POST/PATCH 和 completion 协议。清单输入严格验证数组、0--5 项、对象白名单、
   非空 itemId（沿完成命令最多 100 字、大小写敏感）、trim 后 1--100 字 label、可选布尔 required；
   拒绝 null、稀疏项、重复 ID 和隐式类型转换。不重写 itemId；缺省 required 规范为 false。
   创建缺省/空清单版本 0，非空版本 1；历史读取仅投影，不迁移/回填。
2. 清单 PATCH 必须同时给出 expectedChecklistVersion（非负安全整数，且下一版可安全表示），
   不接受客户端 checklistVersion。每次有效清单写入递增一次，即使正文相同；冲突重新查看，
   不提供新的 PATCH 恰好一次承诺。前端无清单变化不发送该字段及期望版本。
3. 普通修改在既有事务中先验证当前家长/家庭/孩子，再校验正文，最后以 pending、__v、
   completion/checklist 版本及完整 owner/引用锁 CAS 写入。期望版本不符为 VERSION_CONFLICT，
   非 pending 为 TASK_STATE_CONFLICT，活动引用/完成意图仍为 MEDIA_REFERENCE_PENDING。
4. 混合材料修改保留原 material owner/phase/快照比较。服务器把 checklistSnapshot 与由期望
   版本计算的 checklistVersion 写入 mediaPendingTaskPatch，claim 时不改公开清单；发布时与
   材料集合原子写入。binding 阶段使用原版本 fence；unbinding 阶段允许且只允许该持久 patch
   的目标版本，completionVersion 不变。发布未知、重建、精确代次解绑和终态重读均核对原
   owner/阶段、__v、目标正文与版本，不能接受另一份相似结果。准备拒绝保留旧公开字段；
   发布后清理失败则保留整份新快照及 pending 锁，不虚构已经回滚远程发布。
5. 保留 complete 的历史命令优先查找、原 UUID/actor/hash、版本比较和最终 CAS；新清单写入口
   不能解锁活动完成意图。重点项未勾只提醒，仍可明确提交或独立求助，不增加星星。
6. 家长 TasksPage 增加短清单编辑，稳定 itemId；未知结果冻结本次编辑，显式重新读取后再编辑，
   材料 pending 按原请求接续，不覆盖原意图。孩子复用 TaskCompletionEvidence，展示真实
   submittedByActor 角色（自己提交/家长代录，不新增姓名查询）。保持原作品版本审核。
7. 年级仅作 UI 提示，不作权限依据。使用既有登录响应 grade，允许有效 1--6 整数，旧会话缺省
   为未知；家长修改后孩子下一次登录获取新年级，当前会话不后台轮询。会话切换同步清理。
   一年级默认收起可选数字/备注，四年级提供自检提示和既有预计用时，其余/未知使用简洁通用
   页面；同一组件、同一业务字段。清单长度建议不生成强制项，不实现 T5 估时存储或日计划。

设计自查：不增加端点、微服务、调度器或通用恢复框架；无索引迁移和真实写入。回滚只撤回本批
代码及页面，合成数据可丢弃；已有非零清单/新 pending 记录不得交给不识别其版本的旧写服务，
回滚合成环境应先停止写入并完成/隔离本批 pending，保留原数据库快照，不改真实默认模式。

### 24.2 批次及永久验证矩阵

| 批次 | 交付与自查/独立评审 | 永久验证 |
| --- | --- | --- |
| T4-1 | 严格输入、创建/更新、材料混合意图和正式路由 | 0/1/5/6、空/重复/大小写/类型/null、旧任务0、两家长竞争、complete双向竞争、取消归档、owner CAS、混合拒绝/未知/重建/解绑 |
| T4-2 | 家长编辑、稳定ID、刷新和冲突 | 清空/重排、不变项ID、共管冲突、丢响应重读、403清私有状态、迟到响应 |
| T4-3 | 年级传递、少字段、自检和代录 | 一/四/未知年级、重登更新、切账号/跨标签、未勾全提交/求助、原UUID恢复、提交者与审核版本 |
| T4-4 | 正式HTTP/浏览器及回归收口 | enabled真实服务合成闭环、权限拒绝、图片/PDF不回退、原T2/T3反例、前端构建、家庭回归、真机待验证清单 |

使用既有 Jest、Playwright、release gate 和本地忽略的证据归档；每批修复补永久反例并复评。
不以模型单测代替正式路由，不把测试替身当真实 HTTP，不删除旧测试或放宽超时/断言。
独立评审和实施结果在本节增量记录；当前尚无 T4 开发/测试通过声明，SL-03 的 T7 责任不关闭。

设计独立评审：Carver（01a17687-0900-7c82-b004-eeec5ec0e63d）只读核对 §24.1--24.2、
计划、API 和当前实现，未发现阻断实施问题。该结论不是实现或测试通过。实施重点包括原请求
在目标版本发布后接续、有/无移除两种终点、最终 CAS 的原 fence/目标版本组合、终态正文与
精确代次核对，以及两个正式 PATCH 分流的权限拒绝。T4-1 开始实现，整体尚未验收。

### 24.3 T4-1 后端实现与独立复评（2026-10-26）

状态：BACKEND_BATCH_REVIEW_PASSED；T4-1 后端批次已验证，T4 总门禁 OPEN。
实现严格清单解析、enabled 创建与两条 PATCH 分流、普通事务版本 CAS、材料混合原/目标版本
持久化及恢复；legacy 解析继续拒绝新清单字段。未改变默认启动模式，未执行 Git 写入或部署。

开发验证：既有 Jest homework 配置，`--runInBand --runTestsByPath` 运行 checklist、attachment
service、completion attachment isolation、mutation、production assembly 五套件；初始 402 项
通过。独立评审 Carver 另外复现三项 P2（直接修改临时数据库、不增加 __v 的故障注入，不代表
正常公开 API 已能绕过锁）：

| 发现 | 修订与永久反例 | 独立复评 |
| --- | --- | --- |
| T4-P2-PUBLISHED-CAS | 最终清锁 CAS 纳入公开目标正文、材料集合和绑定代次；解绑途中改正文/IDs/代次必须保留 pending | CLOSED |
| T4-P2-REFERENCE-SET | 重建及发布丢响应接纳前验证完整有序目标集合和精确代次；不一致不得调用解绑 | CLOSED |
| T4-P2-EXPLICIT-NULL | 以原 patch 完整键集保留 null，最终 CAS 额外要求字段存在；description/estimatedMinutes 的直接终态及重建反例 | CLOSED |

修订后开发五套件 **411/411、5/5 suites、exit 0**，原测试保留。独立评审者重新运行同五套件，
**411/411、零跳过、exit 0（41.153 秒）**，并用临时 MongoDB/真实 Mongoose/合成材料客户端
复验 **10/10** 个独立探针，包括显式 null 被 unset 的拒绝及合法 null 的原请求恢复；三项可关闭，
未发现本次后端复核范围内的新阻断。独立来源为 Carver `01a17687-0900-7c82-b004-eeec5ec0e63d`，
与开发自测区分；不据此关闭 T4 总门禁或宣称页面完成。

正式 HTTP 使用真实 homework/resource/progress 应用工厂、回环 HTTP 和临时副本集，故障注入
中间层仅销毁真实提交后的响应。新用例覆盖清单初始版本、两路权限/错误、部分勾选完成图片、
按所见版本确认和孩子回看、单账本、混合材料原请求重建恢复；未把此证据写作浏览器验收。

本地证据：`release-gate-artifacts/t4-1-2026-10-26/` 下 `backend-tests.json`（402）和
`backend-tests-p2-fixed.json`（411）及对应日志；独立结论来自本线程独立评审消息，不冒充为开发
生成的独立日志。文档门禁 `npm run docs:family:check`、原有文档状态测试 **106/106** 通过。
状态校验只允许 T4 IN_PROGRESS/OPEN，T5--T9 仍 NOT_STARTED，原批准快照不改写。

扩大验证：`node node_modules/jest/bin/jest.js --config=backend/services/homework-service/jest.config.js
--runInBand --json --outputFile=release-gate-artifacts/t4-1-2026-10-26/homework-full.json`，
按当前配置运行 homework 全套 **29 suites / 1250 tests / 零跳过 / exit 0**。这不等于家庭所有
服务完整回归。受测代码以同目录 `source-hashes.json` 绑定 main 基线及变更源码哈希，
`tracked-source.patch` 和 `new-source.tgz` 保存已跟踪差异及两个新增文件，`SHA256SUMS`
绑定源码与开发测试 JSON；不把本地证据归档当作 Git 提交。

### 24.4 T4-3 分龄呈现子集进度（未作为整批验收）

孩子会话仅保留有效 1--6 整数 grade，缺省/非法走通用界面；下一次登录读取更新年级。复用完成
组件：一年级默认折叠可选数字及备注（不丢值），四年级自检提示，重点项未勾提醒但允许提交，
已有独立求助入口保持；提交者仅由后端 submittedByActor 角色显示。没有新增权限依据或命令字段。

前端完整 `CI=true npm test --prefix frontend/web -- --runInBand` 修订后 **45 suites / 566 tests / exit 0**，
`CI=true npm run build --prefix frontend/web` 通过。首轮新增页面测试未等待求助组件异步更新，
触发原零 console.error 门禁；修复为 async act 等待，未抑制警告。失败 `frontend-tests.log` 保留，
成功证据为 `frontend-tests-fixed.json/.log`，构建为 `frontend-build.log`。

分龄子集独立复核：同一独立评审者只读检查六个前端变更文件，运行会话/完成组件/Context/
完成 Hook/恢复/求助 **7 suites / 109 tests / 零跳过 / exit 0（7.374 秒）**，未发现阻断项。
独立内存探针验证 grade 更新重登不改写原命令字节、跨标签更新，以及切孩子清理原身份命令；
未执行浏览器或重新运行开发全量，不将其作为真机、布局或家长编辑页面的验收。

根目录 `npm run lint` exit 1：本地历史证据目录中的 13 份 JSX 源码快照触发解析错误，记录于
`lint.log`；本次全部变更 JS 文件按现有 ESLint 规则校验 exit 0（`changed-lint.log`）。未删除历史
证据或放宽规则，不将根目录 lint 声称全绿。家长清单编辑与未知结果界面、T4 浏览器闭环、
家庭后端完整回归及最终交付仍待完成。DEVICE_PENDING、REMAINDER_DEFERRED、D01 未关闭保持。

### 24.5 T4-2 家长编辑及浏览器闭环推进（2026-10-26，尚未整体验收）

家长沿现有任务编辑框管理 0--5 项清单，改名/重排保留 itemId，未改清单省略版本字段；
冲突冻结编辑并显式重读，已知材料 pending 使用原正文接续，不重定基线。写入可能已经绑定的
上传不再按未提交草稿删除；切账号停止旧身份草稿清理。列表或恢复读取 401/403 清空私有
编辑及作品/求助视图，编辑代次拦截迟到成功响应。旧任务缺省/null 可选值映射为受控空表单。

开发自查修订及永久反例：图标不参与“添加检查项”的无障碍名称；重读的 undefined/null 不把
受控输入变为非受控；用预建 ID Set 消除循环闭包 lint。保留原失败日志，不抑制 React 警告。
五套件家长/求助/作用域/草稿测试 **52/52、exit 0**；前端完整 **46 suites / 583 tests / exit 0**；
`CI=true npm run build --prefix frontend/web` 修订后 exit 0；相关变更文件 ESLint exit 0。
根目录历史证据源码导致的 lint 失败仍见 §24.4，不将其改写为全绿。

沿用 `playwright.t2.config.js` 和正式合成运行器新增 checklist.spec.js，无新测试框架。
真实页面一年级/四年级两条部分勾选、独立求助、图片提交、家长审核及刷新回看，以及共管
清单冲突/丢响应重读三条用例通过 **3/3、exit 0**。新求助反例逐字段对比除求助/更新元数据
外的数据库任务，并核验 API 完成版本 0；不要求数据库缺省版本被回填。首次错误地断言
数据库显式版本 0 的失败保留，修订提高为完整业务字段不变与 API 投影的双重检查。

证据目录 `release-gate-artifacts/t4-2-2026-10-26/`：`parent-targeted.log`、
`frontend-build.log` 保留失败；`parent-targeted-expanded.log`、`frontend-full.log`、
`frontend-build-fixed.log` 为上述成功证据。`checklist-browser-built.log` 为 Chromium 沙箱
MachPort 启动失败；获准沙箱外回环执行的 `checklist-browser-permitted.log` 保留版本断言失败；
`checklist-browser-projection.log` 为三条成功。截图暂存 `/tmp/lms-t4-browser-projection/`，
覆盖 390/768/1280 宽度，开发已目视核对一年级表单和窄屏家长审核，不代表真实 iPad。
无 Browser 专用 skill，复用既有 Playwright；没有真实部署或外部数据访问。

本节仅为开发进度：独立家长代码复核、扩大浏览器/正式 HTTP/家庭后端回归及最终证据绑定
仍在进行，不关闭 T4。DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、REMAINDER_DEFERRED、
D01 未关闭及历史失败保持。

### 24.6 T4-2 独立评审及修订中记录

独立评审 Carver（`01a17687-0900-7c82-b004-eeec5ec0e63d`）只读复核家长页面、清单控件、
草稿 Hook 与相关测试，独立选集 **5 suites / 46 tests / exit 0**，另用合成探针发现：

| ID | 问题与影响 | 修订/永久反例 | 当前状态 |
| --- | --- | --- | --- |
| T4-P2-UNKNOWN-MATERIAL | 网络/无语义 5xx 丢失材料 pending 错误码，GET 旧公开快照不能证明原意图已结束；原实现会丢弃正文解冻编辑 | 有 taskId 且实际请求携带材料字段的未知写入保留原正文供显式接续，GET 不重定基线；无 response 和 502 两反例核对完整原正文 | CLOSED_AFTER_INDEPENDENT_REVIEW |
| T4-P2-EDITOR-UPLOAD | 沿用的材料回调缺少编辑器代次，A 关闭后的迟到上传会进入 B 表单 | 回调绑定当前编辑代次/会话；真实媒体控件迟到上传反例；上传中禁止保存，旧 finally 不能解锁新上传 | CLOSED_AFTER_INDEPENDENT_REVIEW |
| T4-P2-STALE-MATERIAL | 共管家长仅更新材料后，旧编辑器无条件提交旧材料列表，会造成非预期覆盖，且本地未改变判断漏掉未知材料意图 | 未变材料字段省略；实际请求携带材料字段时未知结果保留原请求；新增组件红绿及真实 HTTP 旧快照反例 | CLOSED_AFTER_INDEPENDENT_REVIEW |

三个复现用例修复前 **3 failed / 15 passed / exit 1**（`parent-review-p2-red.log`）；修后五套件
**55/55 / exit 0**（`parent-review-p2-green.log`），另新增旧上传 finally 不能解锁新上传反例，
后续完整验证单列。迟到媒体不自动隐私删除、不加入新编辑的草稿；新孤儿回收继续后置。
现有普通任务说明/数量/单位清空后 PATCH 省略而非清除的限制属既有行为，不将本次受控空值
重读修正声称为支持清空服务端值，不据此扩大清单契约。

修订前候选 `browser-full.log` **26/26**、`http-full.log` **3 suites / 18 tests** 均 exit 0。
这些是开发证据，不是独立评审，也不代替两项 P2 修订后的当前候选验证。新增真实混合材料
“远程 commit 丢响应 + 公开 503 再丢响应”用例检查 GET 无写、原正文接续、目标版本及引用集合。
该轮历史快照：当时等待修订后验证与独立复评，T4 总门禁 OPEN；不改历史失败、真机和后置范围。

独立复评已运行 checklist 浏览器 **4/4（32.6 秒）**、代录增强 **1/1（11.5 秒）** 和 unknown
create 组件 **2/2**，确认既有双丢响应证据有效，但指出本地材料未改与服务端材料未改不能
等同，STALE-MATERIAL 在该轮快照中保持未关闭。开发补永久用例修复前 **1 failed / 21 passed / exit 1**
（`parent-stale-material-red.log`）；修订不增加 API，只将未改材料从 PATCH 省略。
代录测试同时补确认后原 submittedByActor 精确 ID 比较，不止验证“家长代录”文案。

最终父页独立复评：同一独立来源确认三项 P2 可关闭，运行 TaskChecklistPages、
Task9TodayTasks、TaskHelpPages、TaskCompletionScope、useDraftMedia、
PrivateMediaCollectionField **6 suites / 63 tests / exit 0**，另 **8/8** 个内存探针覆盖四类材料
基线、显式清空后的未知恢复、无材料字段但明确 pending 的原请求，以及重读共管新材料后不
回传材料的行为。没有修改源文件；未发现本次复核范围内新阻断。独立浏览器旧候选 4+1 条
通过与新版两处源码评审分开记录，不把当时开发正在运行的 28 条结果冒称独立通过。

### 24.7 T4 限定合成范围工程验收申请（2026-10-26）

状态：ENGINEERING_READY_FOR_REVIEW；T4 总门禁 **OPEN**，须用户批准后关闭。以下为当前
候选开发验证与已记录的独立复评汇总，不代表真实家庭、iPad 或 T7/T8/T9 验收。

| 范围 | 当前证据及结论 |
| --- | --- |
| T4-1 清单契约及并发 | §24.3 后端 411 项定向、1250 项 homework 全套及独立复评；当前家庭后端回归再次覆盖。0--5 项、稳定 ID、版本初值、旧数据只读投影、pending 写入、最终 CAS、完成竞争、材料混合恢复及精确代次均有永久用例 |
| T4-2 家长清单编辑 | 创建/删除/清空/重排、无变化省略字段、共管版本冲突、未知请求冻结/原正文接续、403 清私有视图、上传生命周期隔离；三项 P2 独立复评关闭见 §24.6 |
| T4-3 分龄及真实代录 | 一/四年级和未知年级、重登获取年级、同一组件、重点项未勾仍可提交/独立求助、实际 actor、审核版本及孩子回看；前端完整与正式浏览器覆盖，分龄独立子集见 §24.4 |
| T4-4 闭环与兼容 | 当前构建真实 Gateway/user/homework/resource/progress 工厂、临时副本集/存储；原 T2/T3 与 T4 全部浏览器 **28/28** 通过，保留作品权限、过期 JWT/原命令恢复、丢响应、十图、隐私删除、旧审核版本拒绝及求助零副作用；组件回归继续覆盖任务材料和错题图片/PDF |

最终开发命令（Node 22；测试期间使用合成身份，前端构建 source map 与六个 T4 页面/会话/Hook
源码逐字核对一致；无测试替身伪造最终成功）：

| 命令 | 结果 | 证据文件（§24.5 目录） |
| --- | --- | --- |
| `CI=true npm test --prefix frontend/web -- --runInBand` | 46 suites / 590 tests / exit 0 | `frontend-full-stale-fixed.log` |
| `CI=true npm run build --prefix frontend/web` | exit 0 | `build-stale-fixed.log` |
| `npm run test:family-regression` | 146 suites / 4147 passed / 1 skipped / exit 0，830.805 秒 | `family-backend-full.log` |
| `node node_modules/jest/bin/jest.js --config=backend/jest.config.js --selectProjects family-common --runInBand --runTestsByPath backend/common/deployment/__tests__/task5Deployment.test.js` | 18/18 / 零跳过 / exit 0 | `deployment-dry-run-supplement.log` |
| `npm run test:t2:integration` | 3 suites / 18 tests / exit 0 | `http-full.log` |
| `T2_WEB_BUILD=<当前前端绝对构建路径> npm run test:t2:e2e` | 28/28 / 无重试 / exit 0，2.7 分钟 | `browser-full-stale-fixed.log` |

后端全量原 PATH 未包含 `/usr/local/bin`，现有 kubectl 可用性检测触发了 Secret dry-run 条件
跳过；补验 PATH 包含该目录后，原测试不变且实际执行通过。原全量仍记录 1 skipped，不能
把两次不同运行合成“原全量零跳过”。未部署、未连接集群、未创建 Secret。
根目录历史归档源码 lint 失败仍保留；变更源文件的 ESLint、文档状态与 diff 校验另存最终日志。

失败与修订链保留：最初组件/构建失败、Chromium 沙箱启动失败、数据库版本投影误断言、
材料 bound 与完成 stable 的测试状态混淆、三项 P2 的红绿证据均不删除或改写。
`browser-full-p2.log` 的 1 failed / 26 passed 保留；修正材料状态并增加远程/本地精确代次断言后
定向 4/4，通过共管反例扩充后的当前完整浏览器才记录 28/28。不靠提高超时或跳过用例通过。

最终证据以 `final-code-hashes.json`、`final-code.patch`、`final-new-code.tgz` 和
`SHA256SUMS` 绑定本地候选；`final-doc-hashes.json` 绑定文档快照。源码基线仍为
`0ba4ef2b3dbb974b6f9437e3fc6b25949db87e69`，无 Git 写入。同期 AI/K12 路线文档修改属于其他
工作，保留但不计入 T4 交付。浏览器截图按合成场景归档，不将开发日志冒充独立评审日志。

最终材料独立复核：Carver（`01a17687-0900-7c82-b004-eeec5ec0e63d`）只读对照需求、
实现与日志，未发现新的 P1/P2 阻断或必须工程项遗漏，可提交用户验收。复核逐项确认
27 份代码/测试和 5 份文档哈希、归档 SHA256SUMS、六个前端模块与构建源码一致；
该轮读取完整回归日志，不冒称独立重跑全量。唯一 P3 文案建议已将历史等待/未关闭措辞
明确标为当轮快照，保留原结论；仅此文档澄清及复核记录追加后重新生成文档哈希并校验。
工程申请仍为 ENGINEERING_READY_FOR_REVIEW，总门禁 OPEN，用户关闭审批尚未获得。

剩余边界与回滚：
- DEVICE_PENDING：真实 iPad Safari 验证选择/拍摄图片、触控/旋转/滚动、后台切换与重登恢复、
  一年级无需长文本、共用设备切孩子不残留私有图像；浏览器尺寸模拟不能替代真机。
- T4 总门禁用户审批、SL-03 的 T7 产品集成、T8 真实部署/备份恢复和 T9 价值验证均未关闭。
- 高级恢复、新孤儿回收、D01 继续原后置/未关闭状态；迟到上传不进入另一编辑器、不自动删除。
  既有普通任务可选字段清空后省略而非清除的限制未在 T4 顺手扩展；本批只保证空值正确显示。
- 合成回滚先停止写入，完成或隔离 pending 意图，保留合成数据库快照，再撤回本批代码；
  不让旧写服务处理非零清单版本或新 pending。真实环境从未启用，不执行真实迁移或回滚。

### 24.8 QA-T4-HELP-PROJECTION-001 修订与复评交接（2026-10-26）

本节复评时裁决：P2 INDEPENDENT_REVIEW_PASSED / PENDING_CLOSE_RECORD，T4 总门禁 OPEN。
最新关闭记录见 §24.9；本节候选、失败与复评证据保留为历史快照。
§24.7 是此前候选及检查范围的历史结论，不覆盖本次独立组合反例的 NEEDS_FIXES。
独立评审线程 `019ed96b-6785-7492-bf22-9f7fd60fbfb5` 的冻结证据位于该线程
`t4-full-review-2026-10-26/r1`，候选 digest
`af848a65c6b7fbf53d231588fc92ad9076aae18e67496dda18d418f79bdd794c`；不修改其失败日志或 manifest。

核实：清单-only PATCH 正确省略未变材料后进入 mutationService，本地重复 DTO 漏掉
helpVersion/helpRequest。数据库仍保留求助，但前端整体替换列表项后提醒消失。
聚焦方案及实施前自查：复用既有 taskView 的显式嵌套白名单；无循环依赖，不改权限、CAS、
写入或前端状态合并。取消/归档共用该响应，纳入安全投影与业务字段不变测试。
继续省略未变化材料，不用旧 help 盲合并、额外 GET 或恢复旧材料字段绕过缺陷。

永久反例：真实 HTTP 覆盖 pending/resolved 求助、清单-only 与 GET/材料分流投影一致、
取消/归档响应、嵌套私有哨兵不暴露及求助/作品/星星不变；组件用明确公开 DTO 验证权威
pending/resolved 提醒而非合并旧对象；浏览器孩子求助→家长仅改清单→无需刷新仍有提醒→
处理求助→孩子回看，同时保留共管 stale-material 用例。

开发红灯：有效请求下四项 HTTP 反例在 helpVersion 缺失处失败，exit 1；浏览器在 PATCH 200
后的原提醒可见性断言失败，exit 1。两轮 HTTP 准备错误（枚举、额外 operationId）分别保留，
不算产品缺陷证据；独立线程首次缺少 subject/area 的准备失败亦不与其有效页面红灯混淆。
修订后定向：HTTP/修改服务 2 suites / 191 tests、前端 4 suites / 57 tests、浏览器 2/2
均 exit 0。homework 全套 **29 suites / 1254 tests / 零跳过 / exit 0**（153.85 秒）；
文档状态 **106/106 / exit 0**，四个变更 JS 文件 lint 与 diff 检查通过。前端生产源码未改，
浏览器复用已核验的同一构建；不把本次定向结果写成重跑了前端全量或家庭后端全量。
修订后自查：新代码仅替换公开投影，存储与鉴权未改；新增用例检查权威返回值而非旧对象
盲合并，且保存后不触发额外 GET。独立复评结果另补，不据此独立关闭 P2。

相对独立 r1 的修订候选（4 份代码/测试文件）digest：
`d46c962d81cf2d79ba7efd653602739e3cbe69016c0e55ae165f76f3d12eac43`，
文件哈希见新目录 candidate.json；fix-vs-independent-r1.patch 只含本次增量，不混同 main 的
全部 T4 差异。此前 27 份代码/测试中其余 23 份未变；同行文档 AI/K12 修改不在本次修复范围。

本次证据使用独立目录 `release-gate-artifacts/t4-help-projection-2026-10-26/`，不刷新或覆盖
此前 44 项归档及旧候选哈希。DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、
REMAINDER_DEFERRED、D01 未关闭保持；无 Git 写入、部署、真实数据/NAS 或高级恢复/新回收启用。

独立修订复评：Carver（`01a17687-0900-7c82-b004-eeec5ec0e63d`）开始/结束均核验上述
四文件候选 hash/digest。ProductionAssembly、MutationService、ReadHttp **3 suites / 229**，
前端相关 **4 suites / 57**，Chromium 新求助闭环及 stale-material **2/2**，补充内存 HTTP
探针 **5/5**，均 exit 0；无新阻断，确认本 P2 修复成立、具备关闭依据。原红灯由开发执行、
独立核读，不冒称本轮独立重跑旧实现；探针名称筛选排除 117 条，已由其前序完整装配套件覆盖。
源码未因复评再改，当前仅提交关闭记录确认，不自动关闭 T4 总门禁。

非阻断覆盖建议：resolvedByActor 私有哨兵、confirmed-awarded 归档及重复 remove 与完整 DTO
组合已由独立临时探针验证，但未全部固化为新增永久测试；保留为后续相关模块测试维护项，
不冒称永久覆盖、不扩大本次后端范围。独立 229/57/2 的结果保留在评审对话及命令工具输出，
未另存控制台日志；仅补充探针有独立日志文件。归档明确区分该限制，不用开发 green 日志
替代独立输出，浏览器输出目录也不冒充运行日志。

### 24.9 求助投影 P2 批准关闭与完整候选提交（2026-10-26）

用户批准补齐最新 P2 关闭记录、冻结完整 T4 测试候选，并提交推送专用分支、创建 PR 和检查 CI。
`QA-T4-HELP-PROJECTION-001` 现为 **APPROVED / CLOSED**，仅关闭已独立复评通过的求助投影缺陷。
依据为 §24.8 的四文件修订候选及独立 229/57/2 和 5 项补充探针；原始失败及证据限制不变。
本次不重新解释历史失败、不将开发日志标为独立证据、不声明新的业务全量已通过。

T4 功能开发及本地合成工程验证已完成，**T4 总门禁仍 OPEN**，等待后续验收批准。
本次授权不包括合并、部署或执行服务器测试。服务器测试须使用完整候选的固定提交 SHA，
不能只使用四文件修复补丁，也不能使用尚不包含 T4 的 origin/main。

[可携带交接索引](evidence/t4-synthetic-2026-10-26/README.md)记录完整 T4 代码/文档哈希、
P2 关闭依据及历史证据清单。共享设计、计划与导航仅选取 T4 差异；AI/K12 规划修改留在本地，
不覆盖、不提交。原始日志/截图继续留在本地忽略归档，入库摘要不是完整证据备份。
新 PR 的 CI 是独立运行，不能覆盖历史家庭后端全量的 1 项条件跳过或历史失败。

DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、REMAINDER_DEFERRED 和 D01 未关闭保持不变。
默认关闭配置、旧客户端升级拒绝及高级恢复/新回收后置不变；回退本候选只需不合并该专用分支，
不涉及真实数据迁移或删除。

### 24.10 固定候选服务器独立 QA 核实与人工交接（2026-10-26）

独立测试线程 `019ed96b-6785-7492-bf22-9f7fd60fbfb5` 已完成获授权的服务器隔离测试。
本节补充 §24.9 之后的执行事实，不改写原提交时“尚未执行”或旧批准/失败记录。
固定候选为 `c52bed5a439aae6bbffdee6185fdaa7726382e26`，tree
`bb195343802112f7a4d15fb43b7f7179175a6be2`，Draft PR #30。

开发线程在接收报告后只读核对：候选 1726 个 Git blob 的字节/哈希匹配；冻结 QA manifest
227 项、归档输入 210 项双 SHA、远程原始清单 176 项、历史冻结证据 367 项全部匹配。
从阶段原 JSON 重算通过/失败/跳过及用例名称、状态、耗时，6562 条执行记录与明细一致；
这些记录有重复上下文，不能相加成唯一用例数。57 项自动化矩阵均关联实际证据。
这次是对独立证据的核实，不是开发线程重新执行整轮服务器测试。

| 独立有效验证 | 结果 |
| --- | --- |
| T4 定向后端 / 正式 HTTP | 5 suites / 415 tests；3 suites / 18 tests，均 exit 0，无失败/跳过 |
| 完整家庭后端 / 前端 | 146 suites / 4152 tests；46 suites / 592 tests，均 exit 0，无失败/跳过；前端采用独立完成的 R2 结果 |
| Chromium / WebKit | 各 29/29（T4 6、T2 14、T3 9），零重试/跳过；前后健康共 4 次通过，零 console warning/error 与 pageerror 原断言不变；桥接各 5 项通过 |
| 文档 / lint / 新构建 | 文档通过；源码 lint 1000 文件零错误/警告，75 个既有 ignored 明列；Linux 新生产构建成功 |
| D2B-05 真实大图预算 | 完整 family 上下文 PASS，Jest duration 109475ms；120000ms 用例预算与 5000ms 查询上限不变，duration 含 hooks，不推算精确余量 |

求助投影 P2 的 pending/resolved HTTP、组件及双引擎不刷新闭环通过，维持 §24.9 已关闭结论；
无新增业务缺陷。不用本次结果覆盖历史全量 1 项条件跳过、原 P2 红灯或 D2B 失败。

环境边界：Ubuntu 宿主机上的官方 Debian Node 22.23.4 固定容器，非 root、2 CPU/3 GiB/swap0，
临时 Mongo 7.0.14/存储及 Linux 新构建；Mac Node 22.15.0 + Playwright 1.61.1 提供浏览器客户端，
经 SSH 同端口回环访问。不是裸机 Ubuntu、Linux WebKit、iPad Safari 或整机性能认证。

QA 基础设施三项均已核实为 RESOLVED_AND_VERIFIED，不是产品修复：
- `QA-T4-HARNESS-LOGDIR-001`：只读源码下日志目录 EROFS，R1 298 断言通过但 1 套件未加载；仅加 QA 可写日志挂载。
- `QA-T4-HARNESS-TMPMODE-001`：R2 临时目录 775 被正式预检正确拒绝，定向 414/1、HTTP 1/17；新目录显式 0700，775 负对照/700 正例及 enabled 启停通过，再重跑受阻范围。
- `QA-T4-CLIENT-SANDBOX-001`：初次 Chromium 在业务测试前受本机 MachPort 权限阻断，并导致桥接配置缺失；经正常授权启动后原全套通过。不是 T4/Safari 业务故障。

R1/R2 的 RUNNING/未完成快照及人工停止 exit 137 保留，不改成成功或臆断 OOM。
`OBS-T4-BROWSERSLIST-001` 为非阻断维护观察：构建数据陈旧但编译成功；不在此升级依赖。
bootstrap 三命令 exit 0 及 PASS 已记录，但未单独保存该容器 docker-wait；不得补造退出值。
R3 和全部浏览器容器实际 wait exit 0 有据；原 10 服务和配置未变、HTTP 200、候选未变，
客户端/容器/转发/私有配置/SSH 已收尾。本线程核对的是冻结收尾证据，没有重新访问远端或确认当前实时状态。

[独立证据索引](evidence/t4-synthetic-2026-10-26/ubuntu-independent.json)与
[归档哈希](evidence/t4-synthetic-2026-10-26/ubuntu-artifacts.sha256.json)为可移植摘要；
冻结原报告/日志/截图仍在独立测试线程归档，不修改、不复制其中服务器地址、凭据或部署配置到仓库。
[人工交接](evidence/t4-synthetic-2026-10-26/manual-handoff.md)列出 M01–M08 准备、依赖和负责人待确认项。

当前为 **AUTOMATED_ENGINEERING_PASS / T4 总门禁 OPEN**，M01–M08 保持
MANUAL_PENDING / DEVICE_PENDING。T8_PENDING / NOT_AUTHORIZED、REMAINDER_DEFERRED、D01、
T7/T9/AI 状态不变；T5 仍 NOT_STARTED，不能凭自动化报告自动开始下一业务任务。
本轮仅授权本地证据/文档收口，不新增 Git/PR 写入、合并或部署，不重启旧测试入口。
后续由用户确认人工测试安排及验收/下一阶段授权；自动化通过不代表产品价值或四周学习效果批准。

本轮文档自查：仅六份文件/限定段落，业务源码未改；原五份 AI/K12 修改保留。文档检查、
106 项状态测试、相关相对链接/锚点和 diff 检查通过；独立 QA 原归档未变。
文档独立复评由 Dirac（`01a1786d-6c38-7b52-9604-04fa1d44a818`）执行，实际重核原始 JSON、
1726 候选文件及 227/210/176/367 项证据，未发现新增 P1/P2/P3 问题。该复评仅针对本轮
交接文档，不是原 QA 线程对新文档的批准，也不代替用户验收。未提交、推送、PR 写入或部署。

### 24.11 已完成工程合并授权（2026-10-26）

用户明确要求“人工测试后续再做，先把已完成的内容合并提交掉”。本次授权提交并推送
已复评的 T4 服务器 QA 交接文档，更新 PR #30；核对最新 SHA 和 CI 后转 Ready，
以 merge commit 合并至 main，并检查合并后 CI。此授权取代 §24.9–24.10 当时的
Git/合并限制，不改写原批准、独立 QA 候选或历史失败，不授权部署。

本次新增提交仅为文档，受测产品代码仍是 `c52bed5a`；服务器自动化证据不冒称对新代码的证明。
AI/K12 五份无关未提交修改继续留在本地，不能随本次 PR 混入或被清除。
人工验收 M01–M08 后续另行安排，保持 MANUAL_PENDING / DEVICE_PENDING；合并工程不等于
真机、产品价值或学习效果验收。T4 总门禁仍 OPEN，T5 NOT_STARTED，T8_PENDING / NOT_AUTHORIZED、
REMAINDER_DEFERRED、D01 及高级恢复/新回收关闭边界均不变；不自动开启后续任务。

## 25. T5 今日计划开发授权与阶段记录（2026-10-26）

**T5:** CLOSED
**T5 gate:** CLOSED
**T5 approval:** APPROVED
**T5 scope:** LOCAL_SYNTHETIC_ONLY
**T5 closure:** APPROVED / CLOSED / ENGINEERING_SYNTHETIC_ONLY
**T5 historical failures:** PRESERVED
**T5 nonblocking:** T5-NB-001 OPEN_NONBLOCKING / T5-NB-002 OPEN_NONBLOCKING
**T5 device:** DEVICE_PENDING
**T5 deployment:** T8_PENDING / NOT_AUTHORIZED
**T5 deferred:** REMAINDER_DEFERRED
**T5 Git:** BRANCH_PR_ONLY / NO_MERGE / NO_DEPLOY

用户新目标已授权完整开发 T5 今日计划、排序与可选估时，接续 T4 已完成工程基线；
该开发授权不关闭 T4 或 T5 总门禁，关闭仍需用户批准。§24.10–24.11 及计划 T4 段的
T5 NOT_STARTED / 依赖与单独授权尚未满足是当时的历史记录，保留而不阻塞本次已授权开发。
实现与错误语义以 [API §14.4](../api/family-learning-tracker-api.md#144-sl-04每日学习计划) 为准，
复用现有模型、服务、页面及 Gate，不新增审批层级、测试框架或另一套契约。

| 批次 | 当前状态 | 范围与尚待证据 |
| --- | --- | --- |
| A 基线/设计核对 | 基线与契约核对，评审问题跟进 | 家庭日期、完整替换、CAS、任务状态竞争、实际输入者与未知结果重试沿既定契约；独立发现的问题修复后须复评，不以开发自查代替独立批准 |
| B 后端闭环 | IN_PROGRESS | 模型/服务/路由/精确代理及权限边界实施中；主线程提供后端 46 passed 阶段结果，Gateway 清洗 P2 独立评审发现由另一 agent 修复，尚未闭环 |
| C 前端闭环 | IN_PROGRESS | 孩子安排、家长代录、分页、分龄、冲突与身份隔离实施中；主线程提供前端 605 passed 阶段结果，不能替代正式端到端验收 |
| D 集成与交付 | PENDING_ACCEPTANCE | 正式 HTTP、浏览器、最终独立复评及工程验收材料尚未完成；不勾选全部完成，不宣称 T5 合成工程已验收 |

46/605 是本次交接时主线程提供的阶段快照，不是本节作者重跑结果，也不证明后续修订已验证；
后续记录须绑定实际候选、命令与日志，保留原失败及 Gateway P2，不把修复中记为已关闭。
本轮只使用本地合成家庭、临时数据库/存储；无提交、推送、合并、PR 写入或部署授权，
服务器隔离测试和真实家庭启用另行授权。真机仍 DEVICE_PENDING，T4 总门禁仍 OPEN。
T6–T9 仍 NOT_STARTED；T7 综合验收、T9 四周价值和 AI/K12 不由本次启动。
T8_PENDING / NOT_AUTHORIZED、高级恢复/新回收默认关闭、D01/T2-G 的 REMAINDER_DEFERRED 均保留。

### 25.1 实施、自查与独立复评检查点（2026-10-27）

本节为 §25 初始快照后的进展，不改写旧失败；T5 IN_PROGRESS / 总门禁 OPEN，仍待完整工程验收。
当前已实现孩子/家长今日计划、精确日计划 API、版本与家庭日期校验、实时 scope、估时输入者、
其他待办分页、原请求重试与显式采用最新版本，复用既有任务详情/审核组件。
日计划仅保存顺序与可选估时，不更改任务 dueDate、家长 estimatedMinutes、教学状态或奖励。
页面内读取保留草稿/未知请求；整页刷新和重登读取服务端已保存计划，不跨身份恢复私有草稿。

| 发现 | 修订和永久保护 | 当前复评状态 |
| --- | --- | --- |
| Gateway 清洗将非法数值/非法键改成合法 PUT | 精确日计划路径保存原始校验结果；真实 Gateway→正式 homework 原始 JSON 反例，计划/任务不变 | 独立复评确认原输入拒绝有效；后续限流问题另列，不声称整个后端已通过 |
| 未保存的家长估时仍标孩子输入 | 草稿分钟变化显示待保存实际角色，恢复原分钟保留原审计 | 开发自查和永久组件反例通过 |
| 跨午夜打开新计划失败误启用旧日期保存 | 成功新日期才清过期状态；submit 前重新采样家庭日期；成功/失败切日及轮询前提交反例 | Meitner 独立复评通过，工程问题已修复；不代替 T5 用户验收 |
| 未知结果未比较原请求内容 | 比较有序 taskId/分钟，明确内容相同需核对采用、不归因原请求；显式采用后无编辑不再次保存 | Meitner 独立复评通过；刷新和 409 重读永久反例、真实丢响应浏览器验证 |
| 构建中 unique 索引误判 ready | Dirac 真实暂停索引构建复现同 scope 两空计划均 version 1，随后索引构建 11000 | OPEN / 修复中；不能用普通唯一索引测试覆盖 |
| 清洗前拒绝绕过默认限流 | Dirac 用 max=1 真实 Gateway 复现多次非法 JSON 正文均 400 而不计限流 | OPEN / 修复中；保持 JWT 错误优先和原输入拒绝，不全局停用中间件 |

前端独立评审人 Meitner（`01a178df-d762-71b3-9fc2-881903217b6c`）实际执行修订复评
10 suites/115 tests（包含 14 项独立 probe），后又独立执行实际请求包装的 API 文件 10/10。
独立 probe 与永久测试有交集，不相加为独立覆盖数。前端两项 P2 已复评通过；
其审阅开发浏览器日志的行为不冒称独立启动浏览器。后端评审人 Dirac
（`01a1786d-6c38-7b52-9604-04fa1d44a818`）给出 NEEDS_FIXES，两项新 P2 尚未关闭。

开发侧当前证据：前端全量 49 suites/624 tests；严格 CI 构建通过；正式 HTTP 4 suites/22 tests；
固定构建完整浏览器 33 passed，再补计划入口到真实审核版本竞争/confirmed 回看的定向 5 passed。
33 与 5 部分重叠，不相加；浏览器不是 iPad。永久包装层新增 parent/student PUT 迟到成功/401/403
六种反例、跨标签 storage 换孩子、scope 绑定详情导航均已覆盖。所有运行使用合成环境。

已定位并保留测试失败：首次 HTTP 测试误用不存在的日期 helper；首次构建的 ESLint 括号；
浏览器启动 sandbox 拒绝；丢响应用例过早检查提交；旧求助用例读取被构建移除的 index.html；
新增审核回看用例的 label 同时命中 section/textarea。分别修正调用、代码、运行权限、等待条件、
固定构建副本和精确 textbox 定位；没有放宽业务断言、增加超时或跳过用例。
第一次家庭后端全量为 1 failed/147 passed suites、64 failed/4210 passed tests，
失败来自文档状态与检查器 RED 中间版本；此失败快照保留，不能用后续定向通过替换。
统一状态后的全量仍在运行，且后端新 P2 需修复后重新验证，不写为全量全绿。

候选及人工边界见 [T5 合成材料](evidence/t5-synthetic-2026-10-26/README.md)，
SL-04 映射已追加到需求追踪，整体仍 PLANNED，T7 综合验收义务保留。

### 25.2 T5 本地合成工程提交验收（2026-10-27）

**工程结论：READY_FOR_ACCEPTANCE；T5 仍 IN_PROGRESS / 总门禁 OPEN / approval REQUIRED。**
本节是 §25–25.1 阶段快照的后续，不覆盖原失败或原评审结果；不关闭 T4、T7、T8 或 T9。
仅本地合成，不提交/推送/合并、不访问服务器、不部署；DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、
D01/T2-G 及高级恢复/新回收的 REMAINDER_DEFERRED 与默认关闭边界保留。

A 设计/契约核对、B 后端、C 前端、D 正式集成及关键实现独立复评已完成工程范围工作。
孩子选择、排序、可选估时并保存，家长查看/代录，刷新/重登回看；分页可达、任务详情与原审核
版本保护、实际输入者、家庭日期、CAS、原请求重试与身份隔离均有永久反例及正式链路证据。
没有新增周计划、AI、通用恢复或后置回收能力；SL-04 的 T7 综合验收仍未完成。

| 评审问题 | 最终修订及独立证据 | 工程状态 |
| --- | --- | --- |
| Gateway 原始输入被清洗改写 | 原始校验结果保留到普通限流与 JWT 之后；独立真实 Gateway 原始 JSON 反例、旧路由回归通过 | FIX_VERIFIED |
| 未完成唯一索引放行首次并发 | raw listIndexes 保留 buildUUID，拒绝构建中/prepareUnique 等非完整索引，游标 finally 关闭；原真实暂停构建探针两次 503、零写，释放后成功 | FIX_VERIFIED |
| 提前输入错误绕过限流 | 私有 Symbol 暂存错误而非提前 next(error)；原探针及合法/非法 JWT 对照、永久 authenticated/missing/invalid 三组限流反例通过 | FIX_VERIFIED |
| 午夜切日失败启用旧保存 | 成功读取才更新过期状态，提交前即时复核；失败切日和轮询前保存永久反例及独立 probe 通过 | FIX_VERIFIED |
| 未知结果缺少完整内容核对 | 比较有序 taskId/分钟，不推断原请求成功；保留显式采用、未编辑不重复保存；不同内容对照及原请求重试通过 | FIX_VERIFIED |

后端独立复评 Dirac：原索引和限流探针、6 suites/87 passed，时区 suite 另有 9 项按名称过滤；
315 文件前后候选摘要一致 `8711d479567f50fa4c1630d65f2aa01b47b34227528c67495a225c1801632f0e`。
前端独立复评 Meitner：最终候选 10 suites/121 passed（32 永久 T5、14 独立 probe、75 既有回归），
19 文件前后哈希一致。两者均未发现新的阻断项；前端独立评审未独立跑浏览器，不冒称独立端到端。

开发最终验证：家庭后端 149 suites/4290 passed；前端 49 suites/624 passed；CI 构建成功；
正式 HTTP 4 suites/22 passed；完整固定构建浏览器 34 passed；完整文件清单隔离副本 lint 通过；
文档状态 162 passed。证据包含命令、执行者、候选范围、失败和当前结果，重叠运行不累加。
第一次后端全量 64 failed/4210 passed、其他历史失败全部保留，不把历史过程写为全绿。

候选哈希、逐项需求证据、独立报告和原始日志位置见
[T5 工程材料](evidence/t5-synthetic-2026-10-26/README.md)。本次材料只提交用户验收，
不代用户批准；人工 iPad、服务器隔离与真实启用均需后续安排和授权。

### 25.3 数字输入 P2 与冲突图 P3 修订待独立复评（2026-10-27）

§25.2 为当时的工程提交验收快照；后续独立 QA 发现 QA-T5-NUMERIC-INPUT-001 和
QA-T5-DESIGN-CONFLICT-002，本节记录其开发修订，不能沿用旧结论关闭新发现。
两项当前 **FIXED_PENDING_INDEPENDENT_REVIEW**，T5 IN_PROGRESS / 总门禁 OPEN / approval REQUIRED。

数字输入增加按任务保存的原生 badInput、就地提示、按钮及正文构造前校验；未完成数字不再
误清空持久估时/输入者。真正清空仍合法，排序、纠正、身份隔离和原命令保持原契约。
系统设计 §9.1 对齐标准 409 后独立 GET、完整内容核对、显式采用及拒绝清理，不改变 API。

开发红灯：组件 3 failed/21 passed，新增浏览器 2 failed/2 passed；原孩子探针 1 failed，
原家长探针 1 failed、两个合法对照 passed。全部保留，不用修订后通过覆盖。
开发修订后：组件 24 passed，前端 49/628，固定构建通过，T5 正式浏览器 9 passed，
原探针 1+3 passed（仅改路径，属于开发复跑，不是独立复评）；文档状态 162 passed。
正式 HTTP、最终文档命令与候选哈希以[修订交接材料](evidence/t5-numeric-fix-2026-10-27/README.md)为准。
独立 r1 和旧开发归档保持原样；只将本次增量和证据另行冻结供独立复评。
DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、T7/T9、D01/T2-G、高级恢复与新回收
REMAINDER_DEFERRED 及默认关闭不变；仅本地合成，无 Git 提交/推送/合并或部署。

### 25.4 两项修订批准关闭与总门禁待批准（2026-10-27）

用户已明确批准本次复审通过，并授权关闭 QA-T5-NUMERIC-INPUT-001（P2）和
QA-T5-DESIGN-CONFLICT-002（P3）。两项状态 **CLOSED**，取代 §25.3 当时的待复评状态；
§25.3、原红灯和失败快照保留。此批准仅关闭两项问题，不是 T5 工程总门禁批准。
T5 保持 IN_PROGRESS / 总门禁 OPEN / approval REQUIRED；工程关闭材料 READY_FOR_APPROVAL。

绑定冻结候选 entries SHA256 `44f7011d0118108e9660e4b8ab6698e2968c65318d9bacb0ff0f882c34997b8e`，
增量补丁 SHA256 `acdbdccae9267335dbcd46800f7d120af83318597e78716aedb144fd3425f119`。
复评执行：组件/API 2 suites/34 passed，冻结构建正式浏览器 9 passed，原探针 1+3 passed，
文档及 diff 校验通过；Gauss 提供独立静态审阅，运行由复评主线程执行，二者不混称。
复评未重跑完整前后端或重建；42 候选、182 新归档、108 原独立及 364 旧开发证据核验一致。
复评证据已从临时目录原样归档到 `release-gate-artifacts/t5-numeric-fix-2026-10-27/review-r1/`。

两项非阻断补测建议仍 OPEN_NONBLOCKING：T5-NB-001 无效输入后点击 5/15/30 快捷值，
T5-NB-002 保存函数内部第二道校验的独立反例。当前实现无已知对应缺陷；不伪造已覆盖，
不扩大本次修复或自动启动补测。后续修改相关输入/保存逻辑时优先补齐。

完整关闭申请、证据分层、剩余验收及限制见
[T5 关闭评审材料](evidence/t5-numeric-fix-2026-10-27/closure-review.md)。
本次只有记录变化，冻结源候选不重签、不覆盖；现行文档变化由 closure-verification.json 单独列出。
DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、SL-04 的 T7 综合验收、T9 价值验证和
D01/T2-G、高级恢复/新回收 REMAINDER_DEFERRED 均保留；没有 Git 或部署授权。

### 25.5 T5 限定合成工程总门禁批准关闭（2026-10-27）

用户明确批准关闭 T5 限定合成范围工程总门禁，当前 APPROVED / CLOSED /
ENGINEERING_SYNTHETIC_ONLY。本节取代 §25–25.4 的开发、待复评及待总门禁批准快照；
旧记录和历史失败原样保留，不将先前过程改写为全部通过。
关闭绑定的冻结候选、补丁与复验证据沿 §25.4，不因状态修改重新声称测试了另一份业务代码。
本轮只修改文档和状态校验，批准及验证索引见
[T5 总门禁批准记录](evidence/t5-numeric-fix-2026-10-27/approved-closure.md)。

数字输入 P2 和冲突图 P3 保持 CLOSED；T5-NB-001/002 保持 OPEN_NONBLOCKING，未补测。
DEVICE_PENDING、T8_PENDING / NOT_AUTHORIZED、T7/T9 义务、SL-04 总体 PLANNED、
D01/T2-G 及高级恢复/新回收 REMAINDER_DEFERRED 不变。T4 状态不因本次批准改变，
T6–T9 不自动启动；没有 Git 提交、推送、合并、服务器操作或部署授权。

### 25.6 T5 专用分支与 PR 交付授权（2026-10-27）

用户在 §25.5 关闭批准后另行授权：核对完整 T5 范围、敏感信息及归档，验证后提交推送
专用分支并创建 PR、检查 CI。仅更新 Git 交付权限，不授权合并或部署；§25.5 及此前
禁止 Git 的文字保留为当时快照。DEVICE_PENDING、T5-NB-001/002 OPEN_NONBLOCKING、
历史失败和 REMAINDER_DEFERRED 不变，不自动关闭 T4 或启动 T6–T9。

交付从已合并 T4 的 origin/main 建立隔离工作树，保留全部 T5 代码、测试和关闭记录，
排除原工作区 AI/K12 文档改动。原冻结候选与增量补丁不改写，不冒充本次完整提交候选；
范围分离与新验证见 [T5 PR 交付记录](evidence/t5-delivery-2026-10-27/README.md)。

### 25.7 PR #31 两项 CI 修订（2026-10-27）

用户已授权修复并提交推送当前分支，不合并、不部署。首轮 CI `40436134961` 在
Task 11 浏览器阶段 2 failed / 2 passed；后端 149/4308、前端 49/628 与构建通过，
后续门禁未执行，原失败日志及截图保留，不把整轮写为通过。

任务链接现在限定在“今天的任务”区域，并断言“今日计划”同名链接独立唯一且 href 一致。
PIN 提示缺失根因是旧页面已处理 401 后再刷新，React 内存错误丢失；现从既有非秘密
expired 变更原因恢复匿名提示，不恢复身份或令牌，不更改权限、存储格式、退出清理或迟到响应 CAS。

永久组件反例先红后绿；浏览器保留原四个用例及全部原断言，在已退出后增加第二次刷新、
私有导航缺失、旧 PIN 拒绝及新 PIN 登录检查。临时撤回初始化修复再次触发原过期提示断言失败；
恢复后四个用例通过。初版新增请求拦截测试的取消请求/共享限流失败也保留；最终复用原家庭夹具，
不拦截响应、不增加超时、不修改限流或跳过条件。

本地前端 50 suites / 634 passed，Task 11 浏览器 4 passed，T5 正式构建浏览器 9 passed，
lint、构建通过；Nash 独立静态复核无新发现，不冒充独立运行测试。代码自查及交付证据见
[CI 修订记录](evidence/t5-ci-fix-2026-10-27/README.md)。本节是本地修订快照，PR 完整 CI
以新提交 Actions 结果为准，不提前声明可合并。T5 限定工程批准、DEVICE_PENDING、两项
OPEN_NONBLOCKING、历史失败、T8_PENDING / NOT_AUTHORIZED、REMAINDER_DEFERRED 均保持。

### 25.8 合并后独立 QA 两项 P2 收口候选（2026-10-27）

本节保留批准前的候选与失败快照；当前关闭状态以 §25.9 为准，不改写以下历史 OPEN / 待复评记录。

PR #31 与文档 PR #32 已合并，不改写 §25.5 的限定工程批准及此前 Git 授权快照。
后续 Ubuntu 独立 QA 在 `3858093e` 上记录 Chromium 完整 37 passed / 1 failed、
WebKit 完整 37 passed / 1 failed；失败不同，原报告 NOT_PASS 和冻结证据必须保留。
用户现授权优先处理 T5 收口，T6 暂不推进；本轮仅本地合成验证，不提交、推送、合并或部署。

- `QA-T5-E2E-LINK-001`：待独立复评。T2 用例全页定位同时匹配两个合法入口；
  新反例在两引擎均重现，修订为限定“今天的任务”，并断言两个区域各唯一且 href 一致。
- `QA-T5-WEBKIT-PAGEERROR-002`：保持 OPEN，提交测试导航修订候选，不声称引擎缺陷已修复。
  真实日计划对照确认：旧文档在替换期间发起新 XHR，可产生 access-control pageerror，
  新请求未到服务端。业务用例改走已有家长导航，保留原重登、reload、零错误与业务断言；
  新增 pending/已完成响应两种永久导航用例。独立 QA 仍需判断修订是否满足原问题关闭条件。
  收尾修复后的完整 WebKit 43 passed / 1 failed 又在清单孩子硬跳转处记录相同类型错误；
  该文件两个孩子业务入口已补真实待办链接及文档身份保护，原失败/源码快照保留，重新验证独立记账。
- 开发候选静态复核另发现异常收尾 P2：unroute/attach 抛错可能跳过 stop；
  已补三组失败注入反例及关闭等待测试，收尾逐步 await 并保留全部错误，不以忽略错误换取通过。
  该项修复及独立静态复核记录与两项原问题分开，不冒充 Ubuntu 运行验收。

最终本地候选 WebKit / Chromium 各 44 passed（原 38 + 导航 2 + 收尾 4），无跳过或重试；
代码静态复审未发现新问题，文档校验和受影响测试 lint 通过。原 WebKit 43/1 失败及
源码快照、原独立 QA 37/1 两套失败均保留；这些本地结果不关闭两项原 P2。

修订、自查、原始失败、验证结果及候选绑定见
[T5 合并后 QA 修订交接](evidence/t5-postmerge-qa-2026-10-27/README.md)。
本地通过不替代 Ubuntu 2 CPU / 3 GiB / 无 swap 的固定候选独立全套复验；不套用历史计数。
历史失败、8 项真机 DEVICE_PENDING、T5-NB-001/002 OPEN_NONBLOCKING、T7/T9、
T8_PENDING / NOT_AUTHORIZED、D01/T2-G 和高级恢复/新回收 REMAINDER_DEFERRED 保持。

### 25.9 合并后 QA 修订复审通过与批准关闭（2026-10-27）

**T5 postmerge review:** APPROVED
**T5 postmerge link:** CLOSED
**T5 postmerge navigation:** CLOSED / TEST_NAVIGATION_ONLY
**T5 postmerge cleanup:** CLOSED
**T5 postmerge Docker audit:** INCOMPLETE_FAILED
**T5 postmerge Git:** NO_COMMIT / NO_PUSH / NO_MERGE / NO_DEPLOY
**T5 postmerge next task:** T6 NOT_STARTED

用户明确批准本次复审并授权关闭以下三项；只更新记录，不沿用 §25.6–§25.7 的历史提交/PR 权限。

| 问题 | 当前状态 | 关闭依据与边界 |
| --- | --- | --- |
| QA-T5-E2E-LINK-001 双入口定位 | CLOSED | 两个合法区域各唯一、精确 href 一致；保留原入口点击及完整业务断言 |
| QA-T5-WEBKIT-PAGEERROR-002 测试导航 | CLOSED / TEST_NAVIGATION_ONLY | 家长/孩子真实导航及 pending/完成响应永久用例通过；不声称原生 WebKit 引擎或任意硬跳转已修复 |
| 异常收尾 P2（Zeno 静态复核） | CLOSED | unroute/attach/stop 逐项 await、错误聚合；四项永久用例通过，独立去 await 变异命中原等待断言 |

绑定基线 `d28a30c0199428f5d193fe97cb1747e37934f780` 与冻结补丁
`dba6c4cf9cd14f30f5624c0281173e804aac06f1753885d5ffa5892d82bf2160`。
本线程已批准的串行依据为 `t5-independent-review-20261027-serial-r2`：Ubuntu 服务按 2 CPU / 3 GiB / swap 0
串行复验，WebKit、Chromium 各 44 passed（原 38 + 新增 6，均无跳过、flaky、unexpected），
原健康脚本四次全部通过。原单 worker、零重试及 120000/10000/15000 预算不变；浏览器客户端
实际在 Mac，经 SSH 回环访问 Ubuntu 正式合成服务，不冒称 Linux 浏览器或 iPad 真机。
完整证据路径、375 项清单及报告/摘要 SHA256 见
[批准关闭与证据绑定](evidence/t5-postmerge-qa-2026-10-27/README.md#批准关闭与最终串行证据)。

**T5 postmerge independent QA:** PASS_R2_LIMITED_ENGINEERING_SYNTHETIC

测试／评审线程随后同步另一份最终独立 R2：在本线程资源全部退出后，使用全新 QA 目录和同一冻结
候选自行复验，未使用上述 375 项归档替代实测。该线程 Chromium/WebKit 各 44/44、原健康 4/4
通过；六项旧全页点击/旧 goto 反例均命中预期断言，原生机制见证实际复现且新 API ingress 为 0，
15 个阶段前/中/后隔离守卫通过。实际限额、原预算及零错误断言不变，结论为
PASS_R2_LIMITED_ENGINEERING_SYNTHETIC；两原 P2 及异常收尾关闭状态与本节一致。
其独立 R2 的 325 项冻结清单、报告与验证摘要 SHA256 见
[测试／评审线程最终独立 R2](evidence/t5-postmerge-qa-2026-10-27/README.md#测试评审线程最终独立-r2-补充绑定)。
两个线程和轮次分别记账，不累计重叠覆盖数、不拼接绿灯；本次只补充文档引用，不重跑测试。

串行轮次独立于开发运行及首轮并行 QA，不拼接绿灯。原独立 37/1 两套失败、开发 43/1、
首轮并行负载与容器集合审计失败、另一 QA 的 Bridge RPC timeout 均保留。
测试／评审线程 R1 的 326 项归档保持 NOT_ACCEPTED，健康桥接超时在其新 R2 未复现，
不声称准确根因已完全定位，也不直接归因于并发；原 413/428/326/375 项冻结记录均不改写。
追加 Docker 历史事件回溯无法覆盖完整时段，保持 INCOMPLETE_FAILED，不改绿；
串行依据为授权协调、另一批完成/idle 确认与八阶段前后守卫，不声称完整事件审计或独占主机性能基准。
原十个常驻服务及 1764 份候选文件一致，本轮临时资源与专用 SSH 已收尾。

本次只是上述问题的批准关闭，不扩大 §25.5 的 ENGINEERING_SYNTHETIC_ONLY 总门禁范围。
历史失败 PRESERVED、DEVICE_PENDING、T5-NB-001/002 OPEN_NONBLOCKING、T8_PENDING /
NOT_AUTHORIZED、T7/T9 义务、D01/T2-G 及高级恢复/新回收 REMAINDER_DEFERRED 保持。
不提交、推送、合并或部署，不启动 T6；冻结候选、原复审报告和证据清单保持原字节，
本节及交接记录的批准后文档增量不冒称为已冻结测试候选的一部分。

### 25.10 收尾 Git 交付授权（2026-10-27）

用户在 §25.9 记录完成后明确授权“合并提交推送掉”。本次允许将四份已复审测试文件与
两份关闭记录提交至 `codex/t5-postmerge-qa-closeout`，在最新候选 CI 通过后以 merge commit
合并 main，并核查合并后 CI。§25.9 的 NO_COMMIT 等标记保留为当时授权快照，不代表当前禁止交付。
本授权不修改冻结测试证据，不扩大 ENGINEERING_SYNTHETIC_ONLY 范围；历史失败、Docker
INCOMPLETE_FAILED、DEVICE_PENDING、T5-NB-001/002 OPEN_NONBLOCKING 及 REMAINDER_DEFERRED
全部保留。不删除分支、不部署、不启动 T6。

## 26. T6 人工错题、订正与复习连接（2026-10-27）

**T6 status:** CLOSED
**T6 gate:** CLOSED
**T6 scope:** ENGINEERING_SYNTHETIC_ONLY
**T6 Git:** BRANCH_PR_ONLY / NO_MERGE / NO_DEPLOY
**T6 approval:** APPROVED
**T6 historical failures:** PRESERVED
**T6 device:** DEVICE_PENDING
**T6 Docker audit:** INCOMPLETE_FAILED
**T6 nonblocking:** T5-NB-001 OPEN_NONBLOCKING / T5-NB-002 OPEN_NONBLOCKING
**T6 deferred:** REMAINDER_DEFERRED
**T6 deployment:** T8_PENDING / NOT_AUTHORIZED

当前状态以本节头部和 §26.6–26.7 为准；§26.1–26.5 保留批准前执行、复审和待审批检查点，
其中 OPEN / READY_FOR_REVIEW / READY_FOR_APPROVAL 为历史状态，不回写冻结证据。

用户随后以完整 T6 目标授权自主实施，取代此前“不启动 T6”的历史限制；不沿用 T5 Git 授权。
起点 `62cedfa35dc581c494179f7edda82aba0754b94e`，工作区无未提交修改。
设计见 [T6 设计](../superpowers/specs/2026-10-27-family-self-directed-learning-t6-design.md)。
T6-1 设计自查与 Hilbert 独立设计评审已完成，已补充来源 subject 缺省、媒体未知结果保留、
跨身份页面隔离及故障分类约束；不新增业务能力或审批层级。T6-2 来源协议测试已先编写，首次执行因
尚无 learningSource 模块失败（0 个用例运行），仅记为缺实现红灯，不冒称行为反例或实现通过。
T6-2 开发自测：analytics attachments 3 suites/60 tests、family 2 suites/13 tests 通过；
homework 来源定向 1 suite/3 tests 通过。初轮夹具用户名/签名错误、standalone 不支持事务及
每请求 requestId 不同导致的断言失败均不冒称业务反例；来源未实现时 3 个行为反例失败已经复现。
共同来源 reader 独立复评发现输入通用字符串转换和依赖 AppError 脱敏两项 P2；Hilbert 修复、
补反例后由 Nash 独立只读复评及 36/36 运行验证无新发现，工程缺陷状态 VERIFIED_FIXED。
仅明确的空查询/合法 404 降级为不可用；依赖伪 AppError 统一脱敏 503；真实 ObjectId 与严格输入兼容。
正式 HTTP 首轮订正与到期提醒、隔离零写两项通过；PDF 夹具使用不受支持的对象流被原校验拒绝，
已按现有合法 PDF 夹具方式修正并复验，不放宽媒体校验。
T6-3 页面、T6-4 复习、T6-5 合成工程验证已完成，最终结果见 §26.2；提交工程验收，不关闭 SL-05/T7 产品集成责任。
T4 状态、历史失败、Docker INCOMPLETE_FAILED、DEVICE_PENDING、两项非阻断补测、
高级恢复/新回收 REMAINDER_DEFERRED 保持；不操作真实数据/家庭服务器/NAS，不提前关闭本门禁。

### 26.1 开发中的验证与复评（非关闭记录）

SL-05 的 T6 工程实施见本节，原产品级 PLANNED 追踪仍保留 T7 综合验收责任，不凭开发进度改绿。

- homework 受影响回归 7 suites / 378 tests 通过；Nash 独立静态评审未发现新增实现缺陷，
  提出远程来源详情故障、来源与材料 pending 恢复两项 P2 组合测试缺口。补测后两个文件
  125/125 通过，并以内存 transformer 分别移除 reader 注入和来源投影，确认新断言失败。
  后续复评完成前不将本记录作为总门禁关闭。
- 真实 Gateway/user/homework/resource/progress/analytics/notification 合成 HTTP 四项通过：
  三种来源关系、订正完成丢响应重放与单次发星、到期人工复习、跨 scope 零写拒绝、
  图片/PDF 及错误 purpose 拒绝、材料创建成功丢响应后的原对象读取。共享临时数据库，
  跨服务来源和媒体操作走真实 HTTP；未运行回收或恢复部署。
- 本轮家庭全量首轮为 3 failed / 149 passed suites、5 failed / 4380 passed tests，失败保留：
  文档状态反例仍要求 T6 NOT_STARTED；执行 PATH 误选不兼容 Git 二进制；legacy 工厂白名单未纳入
  只读 sourceReader。已更新启动状态、精确工厂名单及 reader 函数断言，原完成协议冷加载排除不减项。
  正常 PATH 下门禁定向 184/184、隔离定向 2/2 通过，修订全量运行中，不以定向冒充全量。
- 发布脚本复用既有 `test:t2:integration` 与 `test:t2:e2e` 入口；当前发现列表包含
  新来源 HTTP 文件和三条浏览器候选测试（浏览器总计 47 项）。发现成功不等于已执行通过。
- 正式 HTTP 全部五套件 26/26 通过；浏览器 T6 三项已通过，覆盖任务作品、带图错题、订正审核、
  孩子回看、提醒到人工复习及非默认孩子丢响应后媒体保留。完整页面回归运行中。
  首两次浏览器失败分别为测试缺少必填截止日期、反馈 region/textbox 同名定位，补正确操作后通过；未放宽断言。
- 前端作者首个稳定候选 52 suites / 663 tests、构建、16 文件 lint 通过；Hilbert 独立运行
  29 项通过后用额外内存探针发现 P2：孩子详情 GET 重建全部行，清除其他草稿并提前解除未知结果保护。
  已安排永久反例及修复，修复后复评通过前不关闭该问题，也不以此前全绿代替修订验证。
  随后补四条永久用例，原代码 3 failed / 20 passed（403 原本即通过）；修复后前端 52 suites /
  667 tests 通过。Hilbert 非作者复评首尾哈希一致，独立运行 43/43 并核实原红灯有效，P2 为
  VERIFIED_FIXED；不等于用户已批准关闭 T6。来源隐藏改为独立集合，未重建其他行、未放宽身份检查。
  最新构建成功，Task11 真实页面 4/4 通过；最终构建的完整 T2–T6 浏览器回归仍在运行。
- Nash 后端最终静态评审无新增生产逻辑缺陷；Gateway 内部路径测试改为 tasks/mistakes 均精确 404。
  Kubernetes 清单尚缺来源服务配置，登记 T8 发布前准备项，不宣称该部署目标已就绪；本轮只验证本地正式工厂
  和四套 Compose 的静态解析，不运行 Kubernetes 或真实部署。

### 26.2 限定合成工程交付（待用户批准关闭）

**T6 engineering:** READY_FOR_REVIEW

§26.1 保留开发中检查点，最终本地候选以
[验证索引](./evidence/t6-engineering-2026-10-27/README.md)、
[评审记录](./evidence/t6-engineering-2026-10-27/review.md)、
[候选及证据哈希](./evidence/t6-engineering-2026-10-27/validation.json) 为准。

- 修订后家庭后端 152 suites / 4388 tests、正式 T2–T6 HTTP 5 suites / 26 tests、
  内部来源精确 404 补强后 HTTP 4/4、原 Task11 HTTP 4 suites / 6 tests 通过。
- 最终前端 52 suites / 667 tests、构建、受影响 lint 通过；原 legacy 前端排除保持既有策略，未新增排除。
- 最终 P2 构建 Chromium 47/47，既有 Task11 页面 Chromium 4/4；早期构建 47/47 单独保留，
  不冒称覆盖后续 P2。本轮无 WebKit、真实 iPad 或服务器限额验证。
- 状态门禁 184/184，文档校验、四套 Compose 静态解析和源码 diff 检查通过。
- 已跑通作品 -> 人工带图错题 -> 订正任务 -> 孩子完成 -> 家长版本审核 -> 孩子来源回看 ->
  提醒定位 -> 家长人工复习。任务确认不自动改错题状态，不重开原任务或重复发星。
- 创建结果未知时保留已提交附件，核对列表或按原 resourceId 读取恢复，不自动再次 POST；
  没有新增全局创建幂等承诺。孩子详情来源隐藏与草稿/未知写入锁分离的 P2 已独立 VERIFIED_FIXED。

发布脚本已接入现有 T2 HTTP/浏览器入口；本轮没有执行完整含 Docker 的发布脚本，也没有远程 CI 或部署结果。
T6 status 仍 IN_PROGRESS、总门禁 OPEN；仅工程实现和本地合成验证完成，不擅自作用户关闭批准。
DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、T5 两项 OPEN_NONBLOCKING、T4 现状、
高级恢复/新回收 REMAINDER_DEFERRED、T7/T8/T9 责任不变。Kubernetes 来源配置仍属部署前未完成项。

### 26.3 孩子无 ID 未知创建 P2 修订（待复评）

用户授权修复本次独立复审发现的 P2：关闭表单会丢失未知创建保护，且提示核对列表但没有实际重读。
原 §26.2 冻结候选和失败证据保留；本节修订及其新增证据单独记录，不能把原 667/47 结果称为本次源码验证。

- 显式 GET 列表等待真实返回；失败保留未知状态和重试，不调用 POST。成功读取不自动解锁，用户需明确核对。
- 创建前保留按家庭/孩子隔离的 sessionStorage 单一未知位；不存题目、附件或 token；关闭/刷新/退出切回保护仍在。
  当前 403 清理私有界面；旧会话响应不能更新新身份或删除原未知标记；既有 retainSubmitted 保留已提交附件。
- 自查补强：列表只发现新行，保留其他错题草稿和未知 PATCH 锁；反例首次 1 failed / 30 passed，修复后纳入全量。
- 非作者静态复核另发现同身份迟到列表重新加入刚掌握旧行的竞态；永久反例 1 failed / 31 passed，
  已同时排除读取开始时已有 ID 与当前 ID，不恢复读取期间已移除的旧行。
- 本次修复、测试和候选证据见 [P2 修订与评审记录](./evidence/t6-unknown-create-p2-2026-10-27/README.md)。
  实现状态 READY_FOR_REVIEW，尚未取得用户关闭批准；T6 status IN_PROGRESS、gate OPEN 不变。
- 最终前端 52 suites / 676 tests、构建、正式 HTTP 5 suites / 27 tests、T6 Chromium 4/4、
  文档状态与定向门禁 183/183、受影响 lint 通过。Parfit 最终非作者静态复核无新增具体发现，
  未冒称独立重复运行。两次自查/复核红灯及浏览器 GET 故障夹具错误失败均保留。

保留历史失败、Docker INCOMPLETE_FAILED、DEVICE_PENDING、T5-NB-001/002 OPEN_NONBLOCKING、
高级恢复/新回收 REMAINDER_DEFERRED；仅本地合成验证，不提交、推送、合并或部署。

### 26.4 普通重新加载拒绝优先 P2（用户批准关闭）

**T6 reload-denied P2:** CLOSED_APPROVED

2026-10-27 用户在复审通过后明确批准关闭本项。冻结候选为
`42d785fd363232f1888122199bcac8ff99e89f499420d9e1b4cf03e7bd47ecb9`；
复审全前端 52 suites / 678 tests、候选构建、正式服务 Chromium 4/4（27.6 秒）通过。
仅临时副本撤回修复后 2 failed / 32 passed，恢复候选后 34/34 通过；仓库实现未被复审修改。
首尾 55 个候选文件与 156 份历史/开发证据一致。新增复验证据绑定见
[P2 关闭记录与 T6 总门禁评审材料](./evidence/t6-reload-denied-p2-2026-10-27/closure-review.md)。
下文保留修订时检查点，READY_FOR_REVIEW 是历史状态；本段 CLOSED_APPROVED 为该 P2 当前状态。
此批准不等于 T6 总门禁、真机或部署批准。

§26.3 的后续独立复审发现：manualList 提前返回会吞掉普通重新加载的当前 403，保留私有错题和核对按钮。
独立临时探针 1 failed / 32 passed，原冻结候选、原红灯和已通过证据均保留，不覆盖为关闭状态。
本次依据用户授权，只将资源 effect 改为先确认当前身份并处理拒绝，再对普通成功数据应用 manualList。
不放开旧行覆盖，不改变原未知标记、媒体保留或后端协议。

- 两条永久反例覆盖普通重新加载 403 清理、拒绝后显式重读迟到成功隔离，以及重新挂载后未知标记仍在。
  旧实现为 2 failed / 32 passed；修订验证、候选和证据见 [本次 P2 记录](./evidence/t6-reload-denied-p2-2026-10-27/README.md)。
- 本次实现状态 READY_FOR_REVIEW，不替代用户关闭批准；T6 IN_PROGRESS / OPEN 不变。
  修订后前端 52 suites / 678 tests、构建、T6 Chromium 4/4（29.5 秒）、状态门禁 183/183、
  文档检查、受影响 lint 和 diff 检查通过；开发自查无新增发现，待后续独立复评。
  历史失败、Docker INCOMPLETE_FAILED、DEVICE_PENDING、两项非阻断补测和 REMAINDER_DEFERRED 保留。
  仅本地合成验证，不提交、推送、合并或部署。

### 26.5 T6 总门禁关闭评审准备

**T6 closure review:** READY_FOR_APPROVAL

已核对计划 T6 的来源契约、权限隔离、任务到错题/订正导航、媒体 purpose、来源回看、
人工到期复习和异常/部分成功七项工程条件。未发现仍需编码修复的限定合成工程阻断；
完整验收矩阵、证据版本边界和未完成责任见上述关闭评审材料。

本次只关闭 §26.4 P2；T6 status IN_PROGRESS、gate OPEN、NO_COMMIT / NO_PUSH / NO_MERGE / NO_DEPLOY 保持。
用户批准 T6 限定合成工程总门禁后，才同步修改总状态、计划/导航和既有状态校验；本次不提前放开状态反例。
SL-05 产品追踪仍 PLANNED，保留 T7 综合验收；DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5 两项 OPEN_NONBLOCKING、T4 既有状态、T8/T9 和高级恢复/新回收 REMAINDER_DEFERRED 不变。

### 26.6 用户批准 T6 限定合成工程总门禁关闭

2026-10-27 用户明确批准关闭 T6 限定合成范围的工程总门禁，授权同步门禁、评审记录、实施计划和状态校验。
本次关闭 T6-1–T6-5 的既定工程范围，接受已复审的来源、错题、订正、人工复习和失败恢复证据链。
普通重新加载拒绝优先 P2 已在 §26.4 批准关闭；此前中间候选与红灯按原版本归档，不改写为全绿。

最新评审及批准记录见 [T6 工程总门禁关闭记录](./evidence/t6-reload-denied-p2-2026-10-27/engineering-closure.md)。
复审前端 52 suites / 678 tests、构建、Chromium 4/4，撤回修复 2 failed / 32 passed、恢复后 34/34，
与此前正式 HTTP 27 项、后端 4388 项按候选版本分别绑定，不冒称本次重跑所有业务或发布测试。
本次仅更新文档和状态校验并运行其反例；真实 iPad、Docker 审计和 T7/T8/T9 等责任保持未完成。
SL-05 仍 PLANNED；不关闭 T4，不自动启动 T7，不沿用或新增 Git、真实数据、服务器或部署授权。

### 26.7 用户批准 T6 专用分支和 PR 交付

2026-10-27 用户授权核对完整 T6 提交范围、敏感信息和证据归档后，提交推送专用分支、创建 PR 并检查 CI。
仅在 CI 通过后提供固定 SHA 和服务器隔离测试步骤；本次不执行服务器操作，不合并、不部署。
本授权取代当前 Git 禁止状态，不回写 §26.6 及 engineering-closure.md 中批准当时的冻结快照。
T6 CLOSED / ENGINEERING_SYNTHETIC_ONLY 不变；历史失败、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING、REMAINDER_DEFERRED 和 T7/T8/T9 责任全部保留。
交接与服务器边界见 [T6 GitHub 与隔离测试交接](family-self-directed-learning-t6-github-handoff.md)。

### 26.8 T6 独立服务器合成回归记录（不扩大门禁）

独立测试固定 `a3aa01cf2f2fee99df654592b07f37b901ad2c46`，判定 PASS_T6_SERVER_SYNTHETIC_REGRESSION。
本线程只读核验封存 367 项及源码 1791 文件，实际 JSON 计数与摘要一致；完整结果和失败分类见
[独立服务器验收记录](evidence/t6-server-synthetic-2026-10-27/README.md)。
家庭后端 152/4455、前端 52/678、正式 HTTP 5/27；Mac Chromium/WebKit 经回环访问 Ubuntu 合成服务，
各 48 项、健康 4 项、真实 403 探针 2 项通过；专项及独立组件探针分列，不重复累加。
容器 2 CPU/3 GiB/cgroup swap0，不称宿主无 swap；13 阶段快照不等于全时段 Docker 审计。
三项 QA 工具/归档观察失败原样保留，不归为产品缺陷或覆盖历史失败。
既有 CLOSED / ENGINEERING_SYNTHETIC_ONLY 及当前 Git 标记不扩大；本次只做本地文档记录，不新增提交、
推送、PR 写入、合并或部署。M01–M08 MANUAL_PENDING/DEVICE_PENDING、D01–D04、T4 状态、
Docker INCOMPLETE_FAILED、两项 OPEN_NONBLOCKING、REMAINDER_DEFERRED 及 T7/T8/T9 责任保持。

## 27. T7 周复盘导航与完整数学闭环

当前权威状态（2026-10-30 用户明确批准，关闭依据见 §27.42；下方日期化过程记录保留当时状态）：

**T7 engineering gate:** CLOSED
**T7 approval:** APPROVED
**T7 scope:** ENGINEERING_SYNTHETIC_ONLY
**T7 candidate:** 0bddeb7e18200d3fd9e5879c096dd7229df538a2
**T7 Git:** MERGED / NO_DEPLOY
**T7 deployment:** T8_PENDING / NOT_AUTHORIZED
**T7 device:** DEVICE_PENDING
**T7 Docker audit:** INCOMPLETE_FAILED
**T7 nonblocking:** T5-NB-001 OPEN_NONBLOCKING / T5-NB-002 OPEN_NONBLOCKING
**T7 deferred:** REMAINDER_DEFERRED
**T7 historical failures:** PRESERVED

### 27.1 授权范围与设计（2026-10-28，历史快照）

用户已授权自主推进 T7 实施、自查、独立评审和合成验证；未授权提交、推送、合并或部署，
T7 总门禁 OPEN。基线为 main `7d519d20`，T6 已随 PR #34 合并；§26 旧 Git 限制保留为历史快照。
T4 当前仍 IN_PROGRESS / OPEN：已查 §24.9–24.10，仅有缺陷关闭和自动化结果，没有总门禁关闭批准。
T4 不阻止本轮开发，但必须保留在最终验收剩余项中。所有历史失败、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、REMAINDER_DEFERRED 不变。

方案选择：复用 GrowthLog 和 WeeklyReport，而非新建周反思模型或复制家长页面给孩子。
新增轻量孩子反思路由，Today 提供入口；家长 ReportsPage 同周展示反思、提供代录入口，
成长记录页展示反思并链接周报。复用一个按角色/家庭/孩子隔离的反思组件，保持现有普通记录功能。
不新增 API、索引、后端幂等协议、结构化周报、自动评分、AI、回收或恢复装配。

- 日期采用家庭 LocalDate，按周一至周日查询并分页；切换周次不将旧列表或响应展示为新周数据。
- 优先选择现有成长记录，只 PATCH childReflection（最多 500 字，允许显式清空）；不覆盖记录正文、
  时长或家长备注。新建要求选择日期并填写非空 content 和 childReflection，dimension 默认 academic，
  subject 默认数学，可明确选择其他维度；不自动复制时长、不强制每周唯一、不隐藏其他维度记录。
- 家长请求使用真实家长会话和 childId；孩子 API 从当前会话绑定本人。审计沿用 createdBy/updatedBy；
  UI 标明家长代录方式，不把家长输入描述为孩子独立完成。周报反馈仍仅由家长填写。
- 每次写前持久化最小不确定标记（role/actor/family/child、create 或 logId），无正文、token 或图片。
  标记保存失败则不发送写请求。明确成功/明确业务拒绝才清除；无响应、5xx及无法确定结果继续锁定。
  同一组件保留原输入，关闭/刷新/重登后保留非正文保护标记，必须显式完整重读并人工核对；
  读取失败或空列表不会自动解锁，不自动 POST/PATCH。核对后结束旧编辑，重新选择当前记录才能再写，
  不把未知 PATCH 原正文无条件重放到后来版本。此保护不是服务端幂等或跨设备唯一性承诺。
- 退出/换身份清除私有视图与内存草稿；角色/会话/孩子/周次作用域和请求代次阻断迟到成功及 finally。
  当前身份任意 401/403 优先清理私有视图并使其他请求失效；普通网络错误保留当前草稿和锁。
- ReportsPage 的反馈读写同样绑定实际 reportId、孩子和周次；未知反馈 PATCH 先重新读取/核对再编辑。
  已结束周统计冻结，反思是可变成长记录，不写入统计快照；新反思可能按既有规则增加当前周记录天数，
  但不虚构时长、任务完成或奖励。回滚只撤销本轮页面入口和代码，不删除既有记录，无数据迁移。

### 27.2 批次与验证映射

| 批次 | 交付 | 验证和退出材料 |
| --- | --- | --- |
| T7-1 | 本设计、最小契约映射、T4/T6 状态核对 | 自查与独立设计评审；状态校验同步真实进度，不关闭门禁 |
| T7-2 | childApi、孩子反思组件/路由/Today 入口 | API/组件红绿；输入限制、清空、刷新、未知写入、读取失败、拒绝及迟到响应 |
| T7-3 | 家长同周反思、代录、记录/周报导航 | 共管真实 actor、孩子/周次切换、反馈未知结果、历史统计冻结 |
| T7-4 | 正式 HTTP 和真实页面全数学链路 | 两家庭/三孩子/两家长；可控日期复习；版本/奖励/权限/媒体保护；全量相关回归、构建和 release Gate |

现有 test:family-flow:* 保留；新增综合场景进入 test:t2:* 的 enabled 正式装配，不新建测试框架。
SL-01–05 复用既有永久反例并补跨阶段集成；SL-06 覆盖反思、反馈、审计、冻结和分页日期边界。
设计/实现/测试分别自查并独立复评，缺陷保留红灯及修复后的永久反例；完整 Gate 的 Docker/Git 清洁
前提不可绕过。真机、T4 批准、T8/T9 和既有后置事项单独列出，SL 状态不因本轮工程通过自动 COVERED。

### 27.3 实施与自查快照（2026-10-28，非验收关闭）

- 工作区：原始项目目录 main `7d519d20`，所有本轮修改仍未提交；旧 worktree 不覆盖。
- 最小设计独立评审：PASS（评审者 `01a17fcf-f93c-7ea0-a699-0049224cef22`），仅设计通过。
  已采纳完整分页核对、跨周反馈代次、记录 actor 不等同反思作者、家庭时区建议。
- 已接入孩子受保护反思入口、共享反思编辑、家长周报同周反思/代录；成长记录展示反思并导航到对应周。
  普通记录编辑未修改反思时不再回传旧反思。没有新增后端模型、业务接口、幂等或回收协议。
- 前端 API 红灯：15 项中 12 失败/3 通过；实现后与既有 child/family API 合计 29 通过。
  真实 App 入口最初 2 项均因入口缺失失败；接入后通过，另补 Honolulu 周日及缺失/无效时区反例。
- 家长周报红灯：3 项失败，实际复现跨周迟到成功覆盖草稿、旧 finally 解锁及未知反馈未锁定；修后通过。
  旧 Task 9 统计、反馈断言保留，仅补实际身份/归属/周次夹具和捕获会话参数断言。
- 第一轮前端完整回归：`npm run test:ci --prefix frontend/web -- --runInBand`，57 suites / 721 tests PASS。
  这是后续独立复评修订前快照，不能代替最终候选回归。构建先有新增 ref cleanup lint 警告，
  修正 effect 捕获后再次 build 编译成功；保留既有 Browserslist 数据老化提示，不借机升级依赖。
- 正式 HTTP：`npm run test:t2:integration -- --runTestsByPath backend/tests/t2/weeklyReflection.integration.test.js`，
  1 suite / 5 tests PASS。两个家庭，主家庭两个一年级/一个四年级及共管家长；三个孩子均跑完整数学链，
  含真实上传、完成丢响应原命令重放、版本冲突、奖励幂等、反思丢响应重登发现、冻结与越权拒绝。
  使用既有 enabled 正式装配/临时副本集，扫描仍为 trusted-local，不能声称验证 ClamAV/真实部署。
- 独立代码复评发现 `T7-REFLECTION-P2-001`（换周丢失拒绝保护）和 `T7-REFLECTION-P2-002`
  （全量核对结果误作当前周可编辑列表）。永久反例修前 5 failed / 7 passed，修后 12 passed。
  家长周报同类跨周拒绝补测修前失败、修后通过；两项均 FIXED_PENDING_INDEPENDENT_REVIEW，未关闭。
- 文档校验 PASS；`familyDocumentationGate.test.js` 268 tests PASS，包括 T7 不得提前关闭、
  既有待验状态不得删除/改写/重复、T8/T9 不得擅自启动的永久反例。
- 剩余：独立修订复评、完整浏览器数学链、最新全量回归/构建/发布 Gate、指南/追踪及完整候选归档。
  不将上述局部通过写为 T7 全绿；T4 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
  两项 OPEN_NONBLOCKING 与 REMAINDER_DEFERRED 均保持。

### 27.4 页面复评与综合测试补强（2026-10-28，未关闭门禁）

以下接续 §27.3 阶段快照，不覆盖红灯，不构成用户验收批准。

- 独立评审者 `01a17fcf-f93c-7ea0-a699-0049224cef22` 对前两项页面 P2 和新增
  `T7-REPORT-P2-003`（同周旧 GET 在反馈 PATCH 后回填）复评 PASS；实际执行
  ReflectionPanel 12、T7Reports 7、T7AppNavigation 5，合计 3 suites / 24 tests，退出码 0，4.238 秒。
  状态为 INDEPENDENT_REVIEW_PASSED / PENDING_USER_ACCEPTANCE，不自行关闭。
  同周旧 GET 反例修前 1 failed / 5 passed；写入开始和结束分别失效旧读，当前身份 403 仍优先撤销。
- 浏览器真实发现预填 textarea 包在 label 内导致精确标签包含正文；改用 useId/htmlFor 独立标签，
  保留标签永久反例。早期未指定 build、沙箱 Chromium 启动拒绝、标签定位失败均保留，不并入成功计数。
- 当前页面全链：`weeklyMathLoop.spec.js` 三个孩子分别通过排序/估时、求助、共管处理、重点清单、
  图片上传、实际查看版本审核、来源错题、订正、复习、反思和周报反馈；另有一年级/四年级反思代录回看
  及未知创建失败重读/关闭/退出/兄弟姐妹隔离/原 actor 重登核对，共 6 browser tests PASS，46.9 秒。
  `/tmp/lms-t7-browser-math-loop-role-20261028` 保留报告和截图，768/1024/390 视口不代表真机通过。
  之前三轮链路编排失败分别为重点项精确名称、保留求助筛选、select 标签含选项；修正真实 UI 操作和
  精确 role 定位，没有延长超时、删减断言或替换成功响应。
- 最新已完成全前端：57 suites / 734 tests PASS，37.53 秒，
  `/tmp/lms-t7-full-frontend-20261028.json`。随后只补五项反思输入/存储测试，单套件 17/17 PASS；
  不把 734 与五项相加伪称新的全量结果。构建退出码 0，`main.cc6bee40.js`，仅既有 Browserslist 老化提示。
- 独立集成复评实际运行原 HTTP 5/5 PASS，10.51 秒，但发现三项断言强度缺口：
  `T7-COVERAGE-P2-004` 非零历史冻结，`005` 当前周应计入的非零结果，`006` 周报跨家庭拒绝后不变性。
  已补非零历史 25 分钟源记录变更为 90 分钟仍冻结、生成标识/时间不变、当前周两完成任务/一错题/一天记录、
  反思前后仅记录天数变化、外家庭家长读取/写反馈拒绝及 actor/统计不变、外家庭和兄弟姐妹不同记录内容隔离。
  仅临时数据库夹具回填历史 createdAt，业务修改及验收读写仍走真实 HTTP，没有给产品新增回填接口。
  补强首轮 2 failed / 4 passed 是测试错误预期整数 67，按现有两位小数契约改为 66.67；
  `/tmp/lms-t7-http-strengthened-20261028.json` 保留。修后 6/6 PASS，11.595 秒，
  `/tmp/lms-t7-http-strengthened-green-20261028.json`。三项仍 FIXED_PENDING_INDEPENDENT_REVIEW。
- 真实边界：Gateway、用户/作业/资源/进度/分析/通知正式工厂和路由，enabled 与原预检，临时 Mongo 副本集和私有文件。
  各服务共享一个隔离合成库；统计用既有只读投影，未验证独立数据库部署。trusted-local 扫描不代表 ClamAV；
  logger 静默，actor 字段验证不扩大为操作日志链验收。高级恢复与新回收保持关闭。
- 根命令 `npm run lint` 退出码 1：44 项均来自已有 `release-gate-artifacts` 历史备份的 JSX 解析。
  不删除/改写历史、不放宽规则。新增 reflection 服务及 T7 HTTP/E2E 已纳入既有严格规则；
  `npx eslint frontend/web/src backend scripts tests eslint.config.js playwright.config.js playwright.t2.config.js test-mock.js`
  退出码 0，属于代码目录定向结果，不能替代根命令或完整发布 Gate 通过。
- 家长/孩子指南及 SL-01–06 映射已更新；文档校验通过。家庭全量、最新补强浏览器、完整发布 Gate、
  最终候选及证据哈希仍待收口。T4 OPEN、T7 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
  T5-NB-001/002 OPEN_NONBLOCKING 与 REMAINDER_DEFERRED 保持；没有 Git 写入或部署。

### 27.5 最新完整回归与独立补强复验（2026-10-28，未批准关闭）

本节追加到 §27.3–27.4 的历史快照之后，不回写旧失败、旧计数或当时待复评状态。
最终前端 57 suites / 739 tests PASS；家庭后端 152 suites / 4473 tests PASS；正式 T2--T7 HTTP
6 suites / 33 tests PASS；Task11 HTTP 4 suites / 6 tests PASS，均无失败或跳过。
固定构建 Chromium T2--T7 全量 54 passed / 0 failed / 0 flaky / 0 skipped，298.598 秒；
Task11 Chromium 4 passed，19.1 秒。构建成功，main.cc6bee40.js；浏览器未与构建清空同目录并发。

独立评审 Beauvoir 实际执行最终 T7 HTTP 6/6 PASS，11.025 秒，随后串行执行五项内存变异：
历史非零冻结、任务/成长记录/错题三个统计投影、反馈目标家庭检查，全部被目标业务断言拦截。
每轮只选择一个目标用例（1 failed / 5 非目标 skipped），无运行时错误，源码前后哈希一致；
不能混称基础回归有跳过，也不将 M1 的早期 toMatchObject 失败当作后续 toEqual 的独立保护。
三项统计/隔离 P2 当前 VERIFIED_FIXED / INDEPENDENT_REVIEW_PASSED，连同前三项代码修订
提交用户验收，不自行写为用户批准关闭。

原始 JSON、浏览器失败/截图、独立变异命令和哈希清单保留于
`release-gate-artifacts/t7-engineering-2026-10-28/`。完整候选及证据见
[T7 工程候选](evidence/t7-engineering-2026-10-28/README.md)和[复评记录](evidence/t7-engineering-2026-10-28/review.md)。
发布 Gate 已按原脚本实际尝试；首次 npm cache EPERM，独立临时缓存安装成功后在 02-lint
因既有归档 JSX 44 errors 退出 1，03--18 未执行、Docker 未启动；安装漏洞提示见复评记录。
不得将独立命令通过等同完整发布 Gate、CI、Ubuntu 或真机通过。

T4 IN_PROGRESS/OPEN、T7 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、
T5-NB-001/002 OPEN_NONBLOCKING 与高级恢复/新回收 REMAINDER_DEFERRED 保留。
没有真实部署或 Git 写入，SL-01–06 不提前整体 COVERED；T8/T9 责任不变。

### 27.6 服务端周报反馈竞争 P2（2026-10-28，修订中）

最终归档独立核对确认原候选 f9c0f7d4 的 29 文件/210 原始证据及固定构建一致，但发现
`T7-REPORT-P2-007`：统计 GET 先读旧建议，再更新统计时覆盖并发反馈 PATCH。
当前周、冻结提升及插入唯一键竞争均已由真实 Mongo 反例复现；另补迟到当前周请求返回冻结赢家、
显式清空/保存旧默认、无人工反馈默认演进及 legacy 自定义兼容。扩展红灯 12 failed / 3 passed，
18 项非目标未运行；修复后完整周报套件 33/33 PASS。原完整回归是修复前候选证据，不冒称本修订已全量通过。

方案经独立静态审阅：三个更新路径使用同一单阶段 Mongo 更新管道，从更新时旧文档决定是否保留
nextWeekSuggestion；snapshot 作为 literal 写入且不重写 familyId/childId，保留 ObjectId/Date。
不写 parentNote 或反馈审计；仍仅更新 frozen:false，迟到当前请求返回已冻结赢家，不返回空报告。
任一已有 feedbackUpdatedAt/By 表示整份反馈已人工保存，含只改寄语时也保留当前建议；这是既有
整份反馈审计粒度下的保守行为，不声称精确识别哪个字段被编辑。无审计的旧非空自定义建议保留；
既无审计又为空/默认值的历史意图无法辨认，不新增修复或历史回填。

周报旧套件被原家庭与 legacy 矩阵同时遗漏，已纳入现有 analytics-attachments 的 Mongo setup，
不另建框架、不缩减其他套件。新增正式 HTTP 在 GET 真正持久化前暂停，真实共管 PATCH 后释放，
核验响应及重读的建议、actor、时间和统计。独立复评及修订后回归待完成，T7 OPEN 和全部保留状态不变。

后续独立复评：VERIFIED_FIXED / INDEPENDENT_REVIEW_PASSED，待用户验收。Beauvoir 实际运行
最终回环 harness 版本周报 33/33、正式 HTTP 8/8，均零失败/跳过；内存逆转 harness 的 import、
afterEach 及 11 处调用可复原旧测试哈希，断言未减。F1 静态旧读建议变异被模型 8/9 及 HTTP 2/2
目标用例杀死；F2 忽略审计变异被模型 3/5 及 HTTP 1/2 目标用例杀死，非目标选择与基础回归分列。
current 的文本/清空有正式 HTTP 并发证据，promotion/duplicate 由真实 Mongo 模型反例覆盖，
不扩大宣称所有窗口都经过 HTTP。证据原件为 lms-t7-feedback-independent-20261028-Vz2Cb1。
修订后家庭完整回归已启动；早期 4473/33/54 等记录保留为旧候选，不改写为本修订结果。

### 27.7 修订后完整候选与验收交接（2026-10-28，总门禁 OPEN）

本节接续 §27.6，不覆盖旧候选、失败或当时的待验状态。修订后实际结果：

| 入口 | 本次结果 | 原始证据（T7 原始归档目录内） |
| --- | --- | --- |
| test:family-regression | 153 suites / 4506 passed，0 failed / skipped，exit 0 | post-feedback-family.json、post-feedback-family-command.json |
| test:t2:integration | 6 suites / 35 passed，0 failed / skipped，exit 0；含真实过期 JWT 断言 | post-expiry-http.json、post-expiry-http-command.json |
| test:family-flow:integration | 4 suites / 6 passed，exit 0 | post-feedback-checks/task11-http.json、commands.json |
| test:t2:e2e | 54 passed，0 failed / flaky / skipped，294.128 秒，exit 0 | post-feedback-checks/formal-browser.json、commands.json |
| test:family-flow:e2e | 4 passed，17.3 秒，exit 0 | post-feedback-checks/task11-browser.log、commands.json |

前端生产源码未随服务端 P2 改动，原最终 57 suites / 739 tests、构建 main.cc6bee40.js 证据继续适用；
固定构建九个本轮实现文件的 source map 与源码一致，不虚构新构建或重跑。家庭新增 33 项来自补入
原遗漏的周报套件（18 既有 + 15 新增），不是旧计数简单相加，以上 4506 来自实际全量 JSON。
正式 HTTP 增加两个共管竞争用例；最后一次再补真实 expiresIn:-1 的家长/孩子 JWT，八个拒绝请求
覆盖记录读取/创建/更新和周报反馈，断言 401 UNAUTHENTICATED、无 data 及列表/记录/周报不变。
该补测没有增加 test 数量，完整 35 项在补测后重跑通过；此前浏览器结果不冒称执行了这些 HTTP 断言。

独立过期身份复验 8/8 PASS，exit 0；新增块移除可复原前一测试文件哈希，生产源码未变。
证据原件 lms-t7-expired-http-independent-20261028-cPHa9M，与 §27.6 的两个竞争变异分别归档。
七项 P2 当前 VERIFIED_FIXED / INDEPENDENT_REVIEW_PASSED，等待用户验收，不自行标记批准关闭。

最终完整发布脚本另保存 release-final-candidate：独立 cache 安装成功后仍在 02-lint 因历史 JSX
44 errors 退出 1，28.771 秒；03--18 未执行、Docker 未启动，不得将独立入口结果代替脚本全绿。
文档/状态校验、代码目录 lint、差异检查和最终候选哈希见证据目录 README、review 和 validation。
T4 IN_PROGRESS/OPEN、T7 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项非阻断补测、
历史失败和 REMAINDER_DEFERRED 不变；没有提交、推送、合并、服务器访问或部署。

### 27.8 七项 P2 批准关闭与复验证据绑定（2026-10-28）

批准依据：用户明确要求“复审通过，更新门禁和评审记录，关闭本次七项 P2，绑定冻结候选与本轮复验证据”。
本次只关闭下列问题，不关闭 T7 工程总门禁，不把 §27.3–27.7 的历史待验状态改写成当时已批准。

| 问题 | 当前状态 | 关闭依据 |
| --- | --- | --- |
| T7-REFLECTION-P2-001 | CLOSED | 同身份跨周拒绝优先、旧身份迟到响应隔离的永久反例及本轮前端复验 |
| T7-REFLECTION-P2-002 | CLOSED | 全量核对结束后重新读取当前周，pending/失败/成功三分支反例 |
| T7-REPORT-P2-003 | CLOSED | 写入前/中旧 GET 的代次失效、迟到拒绝优先及原反馈不被回填 |
| T7-COVERAGE-P2-004 | CLOSED | 非零历史冻结反例、正式 HTTP 复验及已归档 M1 变异 |
| T7-COVERAGE-P2-005 | CLOSED | 当前周非零任务/记录/错题统计、正式 HTTP 复验及三个 M2 变异 |
| T7-COVERAGE-P2-006 | CLOSED | 外家庭报告 GET/PATCH 拒绝和对象不变性、正式 HTTP 复验及 M3 变异 |
| T7-REPORT-P2-007 | CLOSED | 三种快照写入窗口的 15 项永久反例、周报 33 项及正式 HTTP 复验，已归档 F1/F2 变异 |

批准绑定的完整补丁 SHA-256 为
`61e4591c8eb4520395d9e27e029cf14b6c8918db333acb614e025f86f3d898f7`；
原 validation.json SHA-256 为 `19ab93679c2695373efc5c9de5edffbed8f9f5cbbe1350f007dc698c85b8af8f`。
原补丁/索引不重生成，33 个候选文件及 394 份原证据保留；本次关闭记录是独立文档增量，
不是原冻结候选的替换。两份候选内文档（本 Gate 和实施计划）允许追加关闭记录，其他候选文件不变。

本轮复验实际运行前端 7 suites / 79 tests、周报模型 33 tests、正式 HTTP 6 suites / 35 tests、
文档状态门禁 268 tests，均 exit 0；六条 T7 Chromium 场景首次因 macOS MachPortRendezvous 权限
在启动阶段失败，获准本机浏览器权限后同候选/原预算/原断言 6 passed、0 failed/flaky/skipped。
两轮证据分开保留，不称首次通过。复验未重跑全量 4506/739/54 或全部历史变异，只核对原归档。

原件 `/private/tmp/lms-t7-rereview-val9jF` 已逐字节归档至
`release-gate-artifacts/t7-p2-closure-2026-10-28/rereview`；新增索引和批准摘要见
[七项 P2 关闭记录](evidence/t7-engineering-2026-10-28/p2-closure.md)及
[关闭证据索引](evidence/t7-engineering-2026-10-28/p2-closure-evidence.json)。
此前 review/README/final-review 与 Gate/计划的原文另存 pre-closure-documents，不覆盖历史失败。

### 27.9 剩余验收与 lint 阻断处理提案（待批准，未实施）

当前仍缺：完整 release 脚本通过及 07b/13b 实际执行证据、隔离 Docker 阶段证据、
18-git-clean 前提和 T7 总门禁明确关闭批准。前端构建与单独回归已具备，不能替代上述条件。
工作区仍有未提交交付，禁止为了通过 Git clean 擅自提交、清理或跳过检查。
T4 IN_PROGRESS/OPEN 单列等待批准，不由本轮七项问题关闭代替；真机、T8/T9 责任仍未完成。

lint 根因已核实：`npm run lint` 使用 `eslint .`，ESLint flat config 未自动继承 `.gitignore` 中的
`release-gate-artifacts/`。历史快照 JSX 不在正式前端 parser 匹配路径内，产生 44 项解析错误。
另通过 ESLint calculateConfigForFile 核实，weeklyReportService.js 和 weeklyReports.test.js 的
有效规则数均为 0；不是被忽略，而是没有命中当前 sharedRules。此前代码目录 lint 通过不能代表
这两份文件执行了推荐规则，后续实施必须补齐这个检查范围缺口。

推荐最小方案（PROPOSED_WAITING_APPROVAL）：

1. 仅在根 flat config 的全局 ignores 精确加入 `release-gate-artifacts/**`；保留所有原件及哈希，
   不忽略正式 backend/frontend/tests/scripts，也不全局忽略 `**/source-snapshot/**`、JSX 或测试。
2. 将两份周报服务/测试文件显式纳入既有 Node/Jest sharedRules；不关闭规则、不降低 error，
   若暴露真实源码 lint 问题则做最小修复，不使用 eslint-disable 掩盖。
3. 复用 task5QualityGate.test.js 和现有 ESLint API 补永久反例：历史路径被精确忽略，正式前端
   JSX 和上述后端文件仍受检查；在内存源码注入 no-undef 验证产生 error。移除忽略或扩大到正式
   源码目录、取消周报规则覆盖都应失败。不新增测试框架或并行发布入口。
4. 执行质量门禁测试和原 `npm run lint`，保留 44 错误历史；有实现改动才补受影响业务回归。
   批准后的完整 release 使用新的证据目录和隔离合成边界，逐阶段记录，不承诺 lint 修复就等于
   Docker/Git clean/总门禁全部通过。需要新增环境或 Git 授权时停止说明，不绕过检查。

备选为将 lint 改为显式目录清单，但容易漏掉未来新增目录，不推荐；为历史副本扩展 JSX parser
并修订副本既会污染证据，也不能验证现行源码，故不采用。回滚只撤回后续 lint 配置/测试增量，
无需触碰业务数据、历史归档或已批准七项 P2。此方案尚未实施，等待用户批准。

T7 OPEN、T4 OPEN、历史失败、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING、REMAINDER_DEFERRED 全部保持；不部署或执行 Git 写入。

### 27.10 获批 lint 最小修订与复评交接（2026-10-28）

接续 §27.9：独立评审线程转达用户明确批准按该最小方案实施、方案自查后修复并补永久反例；
当前状态 FIXED_PENDING_INDEPENDENT_REVIEW。新增质量问题 QA-T7-LINT-COVERAGE-001 尚未关闭，
不重开或覆盖 §27.8 已批准的七项 P2。§27.9 的待批准表述保留为当时状态，本节为后续进展。

根 ESLint 全局 ignores 仅新增 `release-gate-artifacts/**`，两份周报文件显式纳入现有 Node/Jest
sharedRules；没有降级规则、增加 eslint-disable 或改动历史副本。复用 task5QualityGate.test.js
调用真实 ESLint API，检查根归档、正式前后端/脚本及嵌套同名目录；合法 JSX/Node/Jest 为零警告，
内存未定义调用必须报 no-undef/error。没有新增发布入口或测试框架。

实施前根 lint 44 errors 原样保留；永久反例初版含缺失规则访问的 TypeError，保留该失败后改为
直接断言，重跑得到 4 failed / 8 passed 的有效红灯。配置后质量 12 passed，但根 lint 新暴露
三项真实错误：周报测试两处调用换行和服务未使用的 weekEnd。最小修复仅合并调用括号位置及
删除该未使用局部值；测试 AST 前后一致、服务 diff 只有一行删除，未修改测试断言或业务契约。

本批开发验证（本机 macOS / Node 26.9.0，临时 Mongo 副本集、合成数据）：

| 入口/变异 | 实际结果 |
| --- | --- |
| 原 npm run lint | 最小源码修复后 exit 0；44 错误及后续 3 错误的两轮失败单独保存 |
| task5QualityGate.test.js | 12 passed，0 failed/skipped |
| weeklyReports.test.js | 33 passed，0 failed/skipped |
| npm run test:t2:integration | 6 suites / 35 passed，0 failed/skipped，58.310 秒 |
| 内存撤销根归档排除 | 2 failed / 10 passed；有效断言失败 |
| 内存误排除正式 backend / frontend | 各 4 failed / 8 passed；有效断言失败 |
| 内存分别撤销周报服务 / 测试规则 | 各 1 failed / 11 passed；有效断言失败 |

五次变异均通过独立 Node 进程内存加载 config，不改磁盘源码；有逐次注入标记和前后哈希。
开发自查已核对范围、永久反例、源码最小性及历史证据；这不是独立复评结论。最终文档/质量
联合校验、精确文件哈希、新增量补丁和原候选关联见
[lint 修订交接](evidence/t7-lint-2026-10-28/README.md)。

完整 release 未重跑，03--18、07b/13b 实际发布执行、Docker 和 Git clean 前提仍缺；
不得把本批根 lint 通过替代完整发布通过。现有工作区不清理、不提交以迁就 Git clean。
原 candidate.patch、validation.json、七项关闭索引及独立复评原件不重写，本批另行冻结增量。
T4/T7 OPEN、DEVICE_PENDING/MANUAL_PENDING、Docker INCOMPLETE_FAILED、历史失败、两项
OPEN_NONBLOCKING 和 REMAINDER_DEFERRED 保留，T8/T9 不启动。不访问真实数据、部署或 Git 写入。

### 27.11 lint 独立复评与限定关闭（2026-10-28）

用户经独立评审线程明确授权补齐本轮 lint 关闭记录和测试证据，并要求剩余发布方案先报批。
QA-T7-LINT-COVERAGE-001 当前 CLOSED / USER_APPROVED；历史归档扫描阻断仅对下述固定候选的
lint 步骤解除，不将原完整 release 失败改绿，不关闭 T4/T7。§27.9–27.10 的旧状态保留为历史。

基线仍为 `7d519d20b5f4409a4f6fb66a756a8f571e55b68b`，该提交本身不含尚未提交的 T7。
批准绑定六文件增量 `082876d9f0378ae74806b7e9ea585265f4c0fc0db9fa2d763a2225d68b78089f`、
完整 34 文件候选 `515043584142e9819af05016a57d99eef3812b54ba763a403bb1a302aaa6a310`。
本次仅 Gate/计划和新增关闭摘要/索引发生文档增量，不重新生成旧补丁、README、自查或 validation。

独立线程在本机 macOS / Node 22.15.0 / 临时 Mongo 7.0.14 合成副本集实际验证：原目录和加入
44 份历史错误文件实物夹具的独立快照，原 npm run lint 均 exit 0；质量/文档 280、模型 33、
正式 HTTP 35 均零失败/跳过。两周报各 61 有效规则、no-undef/error，合法对照零错误/警告。
独立 QA 副本的五种回退分别 2/4/4/1/1 个目标断言失败，runtimeError/pending 均 0；没有复用
开发 preload。测试 AST 等价和服务只删未用局部行已独立复核，结论 VERIFIED_FIXED / INDEPENDENT_REVIEW_PASSED。
这与 §27.10 的开发 Node 26 结果分列，不冒称 Ubuntu、真机或本次文档更新重新执行了业务测试。

独立 manifest SHA-256 为 `43b2dc1b25323c230d1ed74ab803418d99c776e00f5e18cda31c5070a8a14830`，
38 项清单加 manifest 共 39 份原字节副本见 `release-gate-artifacts/t7-lint-closure-2026-10-28/independent`。
来源、当前文档增量、实际文档校验及旧证据保护见
[lint 关闭摘要](evidence/t7-lint-2026-10-28/closure.md)和
[独立追加关闭索引](evidence/t7-lint-2026-10-28/closure-evidence.json)。
原 44 错误、配置后 3 错误、初次断言失败、394/47 旧证据及旧独立 119 项清单与 manifest 保留。

### 27.12 剩余发布阶段核对（原脚本，不另建门禁）

唯一完整入口仍是 `scripts/release-family-gate.sh`。下表“原运行”指 §27.7 release-final-candidate；
后续分项通过不能倒写原运行。未重跑完整脚本，也未执行任何 Docker 检查、拉取、启动或远程测量。

| 阶段 | 原运行 | 当前分项证据及仍缺条件 |
| --- | --- | --- |
| 01 root npm ci | 通过 | 原候选安装日志保留；未来新固定候选仍须由原脚本执行 |
| 02 lint | 44 errors 失败 | 本候选开发/独立原命令通过；原脚本失败记录不改写 |
| 03 docs | 未执行 | 独立文档检查/268 文档测试通过，本次收口再校验；缺完整脚本执行 |
| 04 family-regression | 未执行 | 旧 T7 153 suites / 4506 通过；lint 修订后仅受影响模型/HTTP 重跑，非新全量 |
| 05 Task11 integration | 未执行 | 旧 T7 分项 4 suites / 6 通过；缺当前完整脚本执行 |
| 06 Task12 integration first | 未执行 | 本轮未补跑，不以既往 Task12 或其他 HTTP 结果替代 |
| 07 Task12 integration second | 未执行 | 仍欠原入口第二次执行及独立日志，不能复制第一次结果 |
| 07b self-directed integration | 未执行 | 独立本候选 6 suites / 35 通过；缺在 release 中实际调用证据 |
| 08 frontend npm ci | 未执行 | 缺本候选在完整入口中的清洁安装日志 |
| 09 frontend tests | 未执行 | 前端未随 lint 改动，旧 57 suites / 739 保留；缺完整入口证据 |
| 10 frontend build | 未执行 | 原固定构建/source map 核对保留；缺完整入口新构建/哈希 |
| 11 Playwright install | 未执行 | 历史浏览器可运行不等于此步骤执行；安装网络/运行时需批准 |
| 12 Task11 E2E | 未执行 | 旧分项 4 通过；缺完整入口执行及收尾 |
| 13 Task12 E2E | 未执行 | 本轮没有当前完整入口证据，不以其他浏览器套件替代 |
| 13b self-directed E2E | 未执行 | 旧完整 54、独立 T7 子集保留；须绑定步骤10产物并由原脚本实际执行 |
| 14 Compose config | 未执行 | 只有本轮静态阅读；需批准后解析隔离覆盖并核对实际生效配置 |
| 15 Compose build | 未执行 | 欠镜像摘要、源码/上下文身份、资源预算及真实构建日志 |
| 16 Compose up / health | 未执行 | 欠隔离授权、全部服务健康和 enabled 启动预检证据 |
| 17 Compose smoke | 未执行 | 欠真实容器 HTTP；现脚本只测注册/家庭/孩子/材料绑定和私有读取，不替代 T7 周报或07b/13b |
| 18 git-clean | 未执行且前提不满足 | 当前真实 T7 候选未提交；tracked/untracked 均须诚实检查，不得绕过 |

独立于上述步骤：T4 总门禁仍 OPEN，需用户处理其批准条件；T7 总验收需完整证据和明确批准。
DEVICE_PENDING/MANUAL_PENDING 仍需真机/人工；T8 的真实 Ubuntu/备份/容量/恢复与 T9 价值验收未启动。
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、高级恢复/新回收 REMAINDER_DEFERRED 不变。

### 27.13 Docker / Git clean 最小方案（自查通过，PROPOSED_WAITING_APPROVAL）

推荐两步，互不偷换验收：先获批做固定候选的 Docker 14–17 分项隔离验证；随后只有另获真实提交
和干净检出授权，才执行原完整 release 01–18（含07b/13b）。前一步即使全过，也不关闭总门禁。
备选是等提交授权后再一次性完整运行，少一次环境准备，但更晚暴露容器问题；不推荐旧 HEAD
worktree、临时 git init/commit、忽略未跟踪文件或自动 stash 来制造 clean。

**A. Docker 隔离方案，以下全部待批准才执行。**

- 主机选本机专用 Linux/amd64 测试 VM，独立 Docker Engine / Compose v2 context，不使用现有
  默认 daemon、家庭 Ubuntu 或 NAS。总硬限额拟 4 vCPU / 8 GiB RAM / 40 GiB 临时磁盘 / 无 swap；
  七个 Node 服务各限 512 MiB、Mongo 1536 MiB、一次性 init 256 MiB，构建串行，VM 总额硬封顶。
  这是预算提案，不是已测容量或 2 CPU/3 GiB 认证；授权后先核对本机余量、VM/Compose 实际版本及
  架构，不足或需安装/修改共享 VM 则停止报告，不借用原环境。不得调整测试时限来凑通过。
- 镜像沿既有 `node:22-alpine` 和 `mongo:4.4`，此轮不顺带升级数据库。授权后解析并锁定实际
  amd64 digest、构建镜像 ID/源码哈希，重放使用相同摘要；目前未拉取，不能虚构 digest。
  Mongo4.4 与合成 harness Mongo7 不同，兼容/镜像不可用或安全前提不满足应如实阻断，不能降级
  enabled 协议或跳过预检。网络仅批准安装/镜像依赖下载，服务不对公网开放。
- 在独立目录生成按 Git 基线+冻结候选构造的 allowlist 源码快照，额外绑定本次文档增量；
  检查全部文件哈希和 symlink 目标，不复制 `.env`、私钥、原始日志、node_modules、真实数据。
  现 `.dockerignore` 未覆盖所有环境文件/归档，必须以干净白名单上下文隔离，不能直接把原脏目录
  作为 build context。临时凭据置于上下文外的 0600 文件，日志只保存脱敏配置/摘要。
- 静态核对当前 family Compose：无固定 container_name、external volume/network、host network、
  Docker socket 或宿主数据 bind mount；三个卷 mongo-data/resource-data/completion-journal 和
  app-network 由项目命名。但两个 ports 缺 host_ip，默认监听所有接口，项目名不能消除该风险。
  现脚本固定单一 `-f`，不能声称 COMPOSE_FILE 已注入隔离覆盖。拟最小修改既有发布入口，允许
  显式、受检的隔离 override/env-file，所有 compose 子命令（包括失败 down）使用同一参数；
  不新增第二套发布脚本或跳过开关。为参数传递、失败收尾及配置拒绝补现有测试后冻结新候选，
  不声称这项未来修订已包含于本次 lint 冻结补丁。
- 覆盖配置必须替换而非叠加 ports：只发布 gateway 的 `127.0.0.1:<独立空闲端口>`，Mongo 不发布
  宿主端口，绝不用原宿主 27017；Mongo 容器内部 27017 仅限新网络。实际 config 校验无重复/遗留
  通配监听，`FAMILY_GATEWAY_BASE_URL` 仅指该回环端口。另核对匿名/显式命名卷、bind、额外网卡、
  container_name、真实路径及环境插值，任何非本次资源直接拒绝。只检查端口，不停止占用者。
- 新 project/network/三个卷均带随机运行标识，启动前要求不存在；显式最小环境不继承用户 `.env`、
  DOCKER_HOST 或生产 URI。临时 JWT/身份/内部/引用/签名凭据分别生成；retirement 凭据独立且满足
  既有长度要求。homework/resource 同为 enabled，孤儿回收 false，高级恢复不装配/不调用。
  writes-paused 声明须有实际无流量/无在途写保证；只在存储属性、挂载和合成持久性核对后设置
  storage-confirmed，不把布尔值当实际备份证明，更不宣称 T8 已完成。
- 启动顺序：先新 Mongo/副本集和 init；只在确认全新空库后，由各服务自己的模型按既有合成
  createCollection/createIndexes 模式显式准备必要索引，不用 syncIndexes/drop 或跨服务改库。
  原 mongo-init 只准备角色，不能假设已满足所有 enabled 索引。预建两个独立卷目录及可信祖先链
  权限，分服务执行既有预检和存储探针，再启动正式服务。缺适用准备入口或预检失败就停下定位，
  不扩展通用迁移/恢复项目、不造 ready 响应。清洁库准备与执行步骤、模型清单和索引哈希均归档。
- 仅现有 smoke 的合成账号/图片及既有合成夹具；不挂载原数据库、不取真实孩子数据、不运行
  cleanup/restore。验证配置→串行构建→健康→原 compose smoke，记录每条退出码和镜像/容器归属。
  此分项路径不运行/冒称18-git-clean，后续完整入口仍必须原样检查全部阶段。
- 收尾先保存脱敏 ps/log/健康/卷与网络身份，再仅对匹配本次 project 和已记录 ID 的资源 down；
  既有脚本 down 不带 -v，会保留命名卷，不得以为已完全清理。成功/失败卷均先封存合成证据，
  经本次隔离资源清理授权逐个定向删除；禁止 global prune、模糊匹配、删除未知卷或干预别的容器。
  收尾失败保留资源 ID 和失败状态，不报告全绿。前后比对其他容器/卷/网络/端口、仓库和冻结哈希
  无变化；如有并发任务或归属不确定即暂停，不代其他任务清理。

风险和回滚：镜像兼容、资源不足、fresh 库索引和卷权限可能使启动失败；原预算记录失败，
不放宽契约。回滚仅停止本次新合成栈并按归属保留/清理其临时资源；正式配置/服务/数据不触碰。
未来入口的小改动先测试后独立评审，回退只撤回其自身增量，不能覆盖本轮或其他线程修改。

**B. Git clean 前提，当前不执行。**

当前可做文件/补丁哈希、反向 apply --check、文档/分项测试及明确标注 dirty 的合成快照验证；
`check-git-clean.sh` 对有 T7 修改的当前目录预期失败，这是真实未满足条件。旧 HEAD 的干净目录
不含 T7，补丁叠加后也不再 clean；临时 init/commit、改忽略、移走文件或省略检查均不接受。
完整发布前需用户另行授权整理相关修改、真实提交到专用分支，获得固定提交 SHA，并在独立目录
做真实干净检出（不要求先推送或合并）。提交必须含测试所用源码和必要门禁修订，证据输出用原有
ignored 目录或仓库外，运行前后执行原 check-git-clean。未获授权时保留18未满足，不能承诺全门禁通过。

**待批最小动作与预期证据。**

建议先批准 A：本机专用 VM/运行时核验和必要隔离入口小改动及测试，依赖镜像下载、一次14–17
合成验证与仅本次资源的受控收尾；不含完整 release、Git 写入或真实部署。精确 digest/版本与资源
可用性须先记录，计划外安装/权限/预算变化再报批。证据应含新冻结身份、脱敏生效配置、镜像摘要、
资源硬限额、索引/存储预检、逐阶段日志、失败及前后不变性。B 的提交/干净检出和完整 release
另行授权后才执行；不捆绑自动推送/合并。也可选择暂缓 A，待 B 获批再一次性执行完整入口。

方案自查 PASS：使用原阶段和工具、不增测试框架；明确 fixed -f/通配端口/环境泄漏/卷留存/
fresh 索引五处实际风险，预算、身份、失败收尾和 Git 不满足条件均可核查；未知运行时/摘要没有
冒充已验证事实。当前只读分析和文档收口完成，全部执行动作 PROPOSED_WAITING_APPROVAL。

### 27.14 Ubuntu Docker 分项首轮：STOPPED_AT_14 / SERVER_RETRY_PENDING

后续用户批准调整后的 Ubuntu 隔离方案：新增测试合计不超过2 CPU/3 GiB，新增磁盘12 GiB，
阶段15使用已有 legacy Docker builder 受限串行构建。该批准替代§27.13的本机专用VM预算提案，
不包含安装、原服务修改、完整release、Git clean或Git写入；异常立即停止留证，只收尾本次资源。

入口修订复用原 release-family-gate.sh 和现有 Jest；未增加跳过阶段参数或第二套发布框架。
source仅定义函数，显式初始化后所有Compose命令使用相同项目/override/env-file；实际配置拒绝
非独立资源、对外端口、危险挂载和超额限额，完整发布仍保留01–18及07b/13b。
最终入口增量、失败和自查见 [Docker分项记录](evidence/t7-docker-isolation-2026-10-28/README.md)。

Ubuntu首轮14的config语法检查通过，但隔离校验误拒Compose2.27生成的空ipam对象，退出1；
本轮已停止，15–17 NOT_RUN，没有创建测试Docker资源、拉取或构建镜像。
空ipam兼容和永久反例随后仅本地修订；4 suites / 89 tests通过，脱敏真实配置本地验证通过，
有效限额1.9 CPU/2816 MiB。不能据此将服务器14改写为PASS，更不能关闭Docker或完整发布。
同时保留首次本机source测试误触发npm ci及终止、归档AppleDouble警告；打包元数据修订只做本地检查。

仅清理本次新目录，前后原11容器身份/启动/挂载/端口及镜像/卷/网络集合一致；真实服务和数据未操作。
当前 LOCAL_FIX_VERIFIED / SERVER_RETRY_PENDING；后续服务器重试需绑定修订候选并重做14起步，
阶段15受限构建、16索引/存储预检及健康、17原smoke均仍缺证据。完整发布和Git clean继续另行授权。
T4/T7 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、两项非阻断补测与后置范围保留。

### 27.15 Ubuntu Docker 分项 R2：14/15 PASS，16 FAILED_STOPPED

用户进一步批准修订固定候选从14重试。入口三文件哈希与§27.14最终候选一致，构建上下文
378文件在传输后完整集合/SHA-256一致，无附加文件或符号链接；原业务候选未变。
实际执行、源码及镜像身份、失败定位、收尾见
[Docker R2记录](evidence/t7-docker-isolation-r2-2026-10-28/README.md)。

- 14退出0：Compose2.27实际配置通过，1.9 CPU/2816 MiB、回环独立端口、无Mongo宿主端口。
- 15退出0：七个服务均由既有legacy builder受限串行构建；RUN容器1.8 CPU/2816 MiB且无swap，
  HostConfig证据匹配。未安装buildx、未改共享daemon，不能把RUN限额冒充daemon全局硬限额。
- 16退出1：新Mongo副本集/角色/fresh库检查通过，用户服务模型索引准备返回错误85；
  立即停止本轮Mongo，未继续业务服务启动、索引/存储预检或原smoke。17 NOT_RUN。
- 优先定位既有FamilyParentInvitation普通/条件唯一同键索引与Mongo4.4兼容问题；
  原日志仅code85，完整errmsg未记录。最小修订和Mongo4.4永久反例方案待批准，未改真实索引。
- 105次预算采样最低MemAvailable约4.99 GiB，最大观测磁盘增量约0.49 GiB，无预算触发；
  不代表完整服务运行容量验收。原11容器及卷/网络/镜像集合前后不变，本轮资源已定向清理。

当前STOPPED_AT_16 / INDEX_COMPATIBILITY_REVIEW_REQUIRED。首轮14失败不覆盖；本轮14/15
通过不等于完整发布、Git clean或T7总门禁通过。T4/T7 OPEN、DEVICE_PENDING、Docker
INCOMPLETE_FAILED、历史失败、两项非阻断补测及REMAINDER_DEFERRED保留；无Git写入或真实部署。

### 27.16 索引最小修订与 Ubuntu R3：索引通过，resource 存储预检停止

用户批准最小修订后，先在独立 MongoDB4.4.30 合成库复现完整 `IndexOptionsConflict / 85`，
确认普通 familyId_1 与 pending 条件唯一同键索引冲突；旧错误及红灯测试不覆盖。
仅移除普通索引声明，保留 required、pending 条件唯一、tokenDigest 唯一及复合查询索引。
新增四项永久反例，旧模型2 failed/6 passed；修订后用户服务13 suites/178 tests、
共管真实服务HTTP 1 suite/2 tests、lint通过。4.4空库建索引/重放和唯一约束反例通过。
详见[索引修订与自查](evidence/t7-index-compatibility-2026-10-28/README.md)，
SELF_REVIEW_PASSED / INDEPENDENT_REVIEW_PENDING，无真实索引调整或历史库自动迁移。

新候选378运行文件相对R2仅模型修订，补丁和哈希冻结后从14重跑，完整证据见
[Docker R3记录](evidence/t7-docker-isolation-r3-2026-10-28/README.md)。14实际配置、15七镜像
受限串行构建通过；16六组模型索引、存储探针及homework预检通过，但resource组合预检返回
COMPLETION_STORAGE_NOT_READY，立即停止本轮容器。17 NOT_RUN，正式业务服务未启动。
已核对失败进程 enabled/storageConfirmed=true/cleanup=false，具体目录或探针根因仍待查，
不把通用错误码写成已确认权限根因，不绕过检查继续smoke。

171次预算采样无触发，最低可用内存约4.98 GiB、最大观测磁盘增量约0.49 GiB；非九服务容量验收。
46份远端证据哈希匹配，临时凭据扫描0命中；仅清理本轮容器/卷/网络/镜像及目录，原11容器
和卷/网络/镜像集合前后相同。当前 STOPPED_AT_16 / RESOURCE_STORAGE_PREFLIGHT_REVIEW_REQUIRED。
后续先补挂载前后安全元数据与探针步骤诊断，再决定最小修订；本轮未继续执行。

T4/T7 OPEN、Docker INCOMPLETE_FAILED、DEVICE_PENDING、历史失败、两项非阻断补测及
REMAINDER_DEFERRED保留，Git clean和完整release另行批准；不提交、推送、合并或部署。

### 27.17 空卷权限修订与 R4：16 PASS，17 入口证据无效

用户批准最小处理后，按R3源码构建resource并用新空卷、三个独立容器直接复现：首个容器
设置0700并通过探针，后两个容器重新挂载媒体空卷时均变回0755并被原预检拒绝，日志目录仍0700。
仅修订resource Dockerfile，构建期显式建立两个0700根目录；修订镜像连续三容器前后均0700且
原预检通过，不改挂载、生产预检、UID或真实卷。永久反例及自查见
[存储修订记录](evidence/t7-storage-compatibility-2026-10-28/README.md)：两套相关测试130项、
启动/隔离/原smoke测试49项、lint通过；两处chmod删除变异各被拦截，异属主拒绝补强保留。
状态SELF_REVIEW_PASSED / INDEPENDENT_REVIEW_PENDING，不自动关闭评审项。

冻结R4运行378文件相对R3仅Dockerfile变化；从14重跑，14配置、15七镜像受限串行构建、
16全部预检及正式Compose健康等待通过。详细证据见
[R4执行与更正](evidence/t7-docker-isolation-r4-2026-10-28/README.md)。

17原始退出码虽为0，但日志为空；自查确认运行器使用node stdin，未进入原脚本require.main
保护的CLI，实际smoke未执行。因此17为INVALID_EVIDENCE_ENTRYPOINT_NOT_EXECUTED，不能计PASS。
保留原始成功标记，另用17-adjudication.json更正，不覆盖历史记录；下一步需修正CLI调用及补齐
未调用/空日志和失败退出反例后再验证，不改原业务断言。附加健康快照因mongo-init无Health字段
失败也原样保留，不当作阶段16证据。发现异常后本轮不再重启或重跑。

160次预算采样无触发；59份远端证据哈希复核。仅清理本轮9容器/4卷/1网络/候选镜像/临时目录，
原11容器及卷/网络/镜像集合一致。当前STAGE_16_PASS / STAGE_17_INVALID_EVIDENCE /
ENTRYPOINT_REVIEW_REQUIRED；T4/T7 OPEN、Docker INCOMPLETE_FAILED、DEVICE_PENDING、历史失败、
两项非阻断补测及REMAINDER_DEFERRED保持。完整release/Git clean另行批准，无Git写入或真实部署。

### 27.18 隔离 smoke 执行器修订：本地验证通过，服务器待复验

用户批准只修正执行器，不改存储逻辑和原smoke断言。新增小型stdin接收辅助脚本，验证冻结
源码SHA-256后以真实文件运行原CLI，原非0退出码原样传播；0退出还需唯一原成功输出，空日志/
无关输出/未执行不记PASS。隔离runtime候选stage17显式使用该入口，Bootstrap保持node stdin；
prepare候选增加辅助脚本传输。正式release原本使用文件入口，本轮不改。

复用原smoke测试，旧stdin确实0请求；新入口和真实容器argv形态均在本机HTTP夹具完成7请求。
注册503、最终图片类型错误、禁用主入口、无关输出、空源码、摘要漂移以及成功标记+非0退出
反例均有效，临时文件收尾有断言。相关三套测试36项通过；初次8 failed/1 passed红灯保留。
冻结候选、补丁、自查及验证边界见[执行器修订](evidence/t7-smoke-executor-2026-10-28/README.md)。

当前LOCAL_EXECUTOR_FIX_VERIFIED / SERVER_REVALIDATION_PENDING / INDEPENDENT_REVIEW_PENDING。
本机合成HTTP不是正式后端；没有重新运行Ubuntu14–17，R4阶段17的INVALID_EVIDENCE不改为PASS。
原378项运行源码、存储修订、原smoke断言均未改变；历史失败和附加Health快照失败保留。
T4/T7 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项非阻断补测、REMAINDER_DEFERRED
和完整release/Git clean待批边界不变。不提交、推送、合并或部署。

### 27.19 三项修订复审通过与限定收口（2026-10-28）

用户在本线程复审完成后设定 T7 剩余工程目标，授权收口已通过的修订记录并接续原预算的
Ubuntu14–17隔离复验。索引兼容、镜像目录权限和smoke执行器的代码修订评审项现为
REVIEW_PASSED / USER_ACCEPTED / CLOSED_REVIEW_ONLY；不表示服务器smoke或完整发布已通过。
§27.16–27.18中的待评审状态是当时快照，保留不覆盖；本节为当前限定结论。

复审人为本线程“需求分析/设计/开发”的后续只读复审轮次
（thread `019ed5ee-e8a7-77d1-a482-f09f88decc2b`），与开发自查分列；不是“测试/评审”线程
新出具的独立报告，也不将历史服务器探针称为本轮重新运行。
基线HEAD `7d519d20b5f4409a4f6fb66a756a8f571e55b68b`，仍是未提交候选。

| 修订 | 冻结补丁 SHA-256 | 复审核对 |
| --- | --- | --- |
| 索引兼容 | `19a30a5f19ca79a5cf290864bb66ea2949e72c0dccce3218ea1e7deb8565cf5f` | pending条件唯一、全局token摘要唯一、历史状态及查询复合索引保留；不迁移历史库 |
| 存储目录 | `adc279cb6e83b6e1a1fa882d67cdad1d1b6165a71f49a8023b0262d0044994f2` | 镜像构建期两个0700目录，逐处移除chmod被拦截；不改真实卷或正式预检 |
| smoke执行器 | `a557372bd11bdb90d27850dc78b50b98339eea6f964c663eba79abcbe2f29f58` | 原CLI实际发出7请求；原失败退出、摘要、未执行及临时文件收尾保护有效 |

本线程复审实际执行：本机Node26.9.0，定向6 suites/174 tests、用户服务13/178、
文档状态2/280全部通过（范围有重叠，不合计唯一用例数）；lint、docs:family:check、shell语法、
diff检查通过。三份证据索引112项大小/哈希匹配，R4运行源码378项未变，原smoke等同HEAD，
四份测试原有行按顺序保留；索引/目录冻结补丁等同当前diff，三份补丁反向只读检查通过。
这些是复审会话实际输出，不补造为独立QA归档。收口再验证日志与旧文档原字节快照见
[收口证据](evidence/t7-review-closeout-2026-10-28/README.md)。

R4阶段17仍INVALID_EVIDENCE_ENTRYPOINT_NOT_EXECUTED，新候选SERVER_REVALIDATION_PENDING；
只允许按既有2 CPU/3 GiB、新增12 GiB、受限串行构建方案接续，认证失效则先恢复专用连接。
完整release01–18及真实提交/干净检出仍需对应授权；不得用分项通过拼成完整门禁通过。
T4/T7 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED历史事实、T5-NB-001/002
OPEN_NONBLOCKING和高级恢复/新回收REMAINDER_DEFERRED保持，不提交、推送、合并或真实部署。

### 27.20 R5 Ubuntu14–17分项复验通过（2026-10-28）

用户恢复专用认证后，本线程按原批准预算运行新项目 `family-growth-isolated-t7-ed4d5611`。
源码清单SHA-256 `6e2e813c4d68d763c7f8d2688185efa649a128703b3f913131f265429acb2bec`，
379项运行文件中原R4的378项不变，仅增加已复审的smoke辅助脚本；未提交基线HEAD仍为
`7d519d20b5f4409a4f6fb66a756a8f571e55b68b`。完整源码、工具和阶段证据见
[R5证据](evidence/t7-docker-isolation-r5-2026-10-28/README.md)，不将增量补丁当完整运行候选。

| 阶段 | 本轮实际结果 |
| --- | --- |
| 14 | 源码379项匹配；实际隔离Compose校验exit0，9服务1.9 CPU/2816 MiB，仅网关回环端口，无Mongo宿主端口 |
| 15 | 7镜像legacy串行构建全部exit0；RUN限1.8 CPU/2816 MiB，memory-swap=memory；Docker daemon本身未变 |
| 16 | 新库、各服务索引、存储探针及两服务预检exit0；正式compose up --wait按原240秒成功，8常驻服务健康、init正常退出，enabled/new-cleanup=false |
| 17 | 真实文件入口运行原smoke，exit0，唯一完成输出为Family media smoke passed (91 bytes)；网关七个业务请求按原顺序完成，5个201及2个200 |

阶段17不是仅看退出码：原smoke源码未改，runtime显式使用sh辅助入口及原源码摘要，
网关日志证实注册、家庭、孩子、上传、任务绑定、授权地址、私有图片读取，结果归档为
verified-stage-results.json。正式服务是真实容器，没有mock后端；不替代T7周报或07b/13b回归。

164次预算采样无停止条件，最低可用内存5151821824字节，最大观测磁盘增量528908288字节。
启动配置连同smoke合计2 CPU/2944 MiB，容器memory-swap=memory且无OOM；不宣称宿主无swap。
59份远端封存证据的哈希复核一致，专用临时凭据实际值扫描0匹配；新增收尾记录单列。
仅移除本轮9容器/4卷/1网络/7候选tag/新增基础tag/临时目录；原11容器选定全部元数据及
卷/网络/镜像清单前后一致，不做prune或真实数据操作。独立证据复评另列，不冒称代理重跑服务器。

当前STAGES_14_17_PASS / FULL_RELEASE_NOT_RUN。R1–R4原失败、R4阶段17的INVALID_EVIDENCE
及附加Health快照失败不改写。T4/T7 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED历史事实、
两项OPEN_NONBLOCKING和REMAINDER_DEFERRED保留；本轮没有提交、推送、合并或真实部署。

下一步完整release仍有明确前提：真实提交及干净检出需用户授权；原阶段15直接compose build，
阶段16直接up，未装配本分项的受限串行构建和新库索引准备；且init拒绝已有项目资源。
不能预启动同项目或拼接本次分项来伪装完整入口通过。后续需先给出原入口最小接入及执行环境方案，
覆盖构建预算、新空库准备、失败收尾及Git clean，再按授权实施，不扩大生产部署或业务范围。

独立只读QA代理Mill（`01a18272-8f83-7ed2-bf44-aec1fd7abcd2`，20:23:37 Asia/Shanghai）
已重算上述冻结/源码/远端哈希、实际请求、预算和收尾，未发现阻断性问题，分项证据
INDEPENDENT_REVIEW_PASSED；见R5目录independent-review.md。该代理没有重跑服务器，
其复评不等于完整发布或总门禁批准。后生成的收尾文件由新本地索引覆盖，不混入旧59项统计；
91字节依据原脚本读响应和日志，未保存图片正文供离线逐字节复核。

### 27.21 完整发布入口接入与本地提交授权（2026-10-28）

用户批准原入口最小接入、本地专用分支提交、干净检出及完整01–18隔离验证；不授权推送、
创建PR、合并或真实部署。采用本机既有Node22执行本地阶段，临时私有Unix socket连接Ubuntu
Docker，网关仅回环转发；不新增系统安装、不改原服务，预算继续2 CPU/3 GiB、新增12 GiB。
原入口的锁定依赖安装和浏览器准备步骤仍实际执行，缺少系统依赖时停止请求授权，不跳步骤。

隔离模式的15改为七镜像legacy受限串行构建，16先验证新合成库、逐服务建立自身索引、
执行空卷权限与持久化探针、homework/resource预检，再正式健康启动。普通模式保持原路径；
原smoke、超时和所有断言不变。准备失败不得继续启动；不执行清理/恢复业务或真实数据迁移。
新增准备脚本不修正已有卷权限，不删除已有数据，失败由原入口收尾并单独记录本轮资源清理。

R5分项与本轮完整入口的候选、执行证据分开。历史R5门禁/计划原字节已存于
`release-gate-artifacts/t7-full-release-entry-2026-10-28/inputs/`，不重算旧索引来匹配新文档。
本轮入口测试、独立复评和完整运行结果见
[完整入口证据](evidence/t7-full-release-entry-2026-10-28/README.md)。
T4/T7仍OPEN；DEVICE_PENDING、历史失败/Docker INCOMPLETE_FAILED、两项非阻断补测及
REMAINDER_DEFERRED不变。完整01–18只有同一真实提交的一次连续运行成功后才可记PASS，
最终T7限定合成总门禁仍需用户另行批准。

### 27.22 完整发布候选及前两轮停止记录（2026-10-28）

按§27.21授权，完整T7的92个相关文件本地提交为
`6166a3e958ef335cc09ddb82a76dce615d78b8c6`，分支`codex/t7-engineering-release`。
未推送、创建PR、合并或部署。提交范围无AI/K12增量，凭据模式扫描无命中；
原始日志和临时凭据不入Git。冻结patch的空上下文行触发diff whitespace提示，保留原字节；
源码/文档正文检查通过，不将带patch的完整diff检查写成全绿。

| 运行 | 实际结果 | 收尾及后续 |
| --- | --- | --- |
| Full R1 | 01–03通过；04为154 passed/1 failed suites，4606 passed/1 failed tests；原Git clean反例报spawnSync git -86，summary保留commit=unknown；05–18未运行 | PATH为选择Node22而命中仅Intel架构的/usr/local/bin/git；换既有native Git后原反例通过，未改测试。取消转发、删除凭据，原四类资源清单一致 |
| Full R2 | 同一SHA/新干净检出、Node22.15.0/native Git2.55.0；04期间因一次性执行器安全复评受控停止，exit143/monitorFailure=true；不是业务测试通过或失败结论，05–18未运行 | 通过已核实monitor子进程TERM触发release停止；原四类资源清单一致，转发及凭据已收尾 |

原始证据分别保留在`release-gate-artifacts/t7-full-release-r1-2026-10-28/`和
`release-gate-artifacts/t7-full-release-r2-2026-10-28/`。完整入口新增四项发现已由独立代理复评
闭环（3 P1/1 P2；真实prepare入口、smoke目的地、fresh资源名、raw job收尾）；见
[入口评审记录](evidence/t7-full-release-entry-2026-10-28/README.md)。
一次性看护工具后续发现的信号、采样时效、转发异常、进程组及日志失败问题另行补强和复评，
不修改业务源码、不新建发布框架，不把后改脚本声称为R2实际执行版本。

根依赖安装原样报告132项审计告警（32 low/49 moderate/43 high/8 critical）；本轮未升级依赖，
不得据工程回归推断安全发布通过。完整01–18未通过，两项发布清单仍不勾选。
T4/T7 OPEN、DEVICE_PENDING、历史失败/Docker INCOMPLETE_FAILED、两项非阻断补测及
REMAINDER_DEFERRED保留；总门禁关闭仍待用户批准。

### 27.23 Full R3 浏览器缓存权限失败（2026-10-28）

同一固定代码`6166a3e958ef335cc09ddb82a76dce615d78b8c6`在新干净检出连续运行原入口：
01–10及07b通过；04为155 passed suites、4606 passed/1 skipped/4607 total，
05为4 suites/6 tests、06和07各1 suite/2 tests、07b为6 suites/35 tests，
09为57 suites/739 tests，10构建通过。11原Playwright安装器重试后报默认缓存
`__dirlock` mkdir EPERM，exit1；12–18未运行，不构成完整发布通过。

04唯一条件跳过是原`TC-T5-DEPLOY-002`：固定Node22/native Git的PATH没有包含既有kubectl。
原测试和断言未改，不将该轮写成零跳过；后续显式提供既有kubectl再验证。
根/前端npm审计分别132/374项（前端116 low/154 moderate/95 high/9 critical），
本轮不升级依赖，也不将工程结果视为安全发布批准。

原始日志及实际执行工具保留于`release-gate-artifacts/t7-full-release-r3-2026-10-28/`。
自动收尾exit0，原容器选定元数据、卷、网络、镜像清单均一致；临时转发取消、凭据删除，
实际临时凭据扫描0匹配。该轮未进入Docker阶段。

后续只调整本机执行环境：复制与锁定Playwright匹配的既有浏览器到独立临时缓存，
保留原install步骤；固定工具目录提供既有kubectl，native Git/Node22不变。
Chromium正常启动另需执行器允许Mach IPC，受限沙箱探针失败、沙箱外同一data页面探针通过；
不新增安装或修改系统配置。新的完整运行仍须从01开始，不拼接R3分项结果。
T4/T7 OPEN、DEVICE_PENDING、历史失败、两项非阻断补测及后置范围不变。

### 27.24 Full R4 持续换页停止与验收缺口（2026-10-28）

新项目`family-growth-isolated-t7-full-73da62f1`以同一固定SHA6166a3e9重新连续执行：
01–15及07b/13b通过。家庭后端155 suites/4607 tests、前端57 suites/739 tests，均零跳过；
Task11 HTTP6及浏览器4、Task12两轮HTTP各2及浏览器1、自主学习HTTP35及浏览器54通过。
三个孩子的完整数学/周反思、真实共管代录和未知写入恢复确实出现在07b/13b日志中。
14配置及15七镜像构建通过；16已完成新库、索引、存储及预检，在正式健康等待中触发
SUSTAINED_SWAP后终止，17–18未运行。完整入口FAILED_STOPPED，不能关闭总门禁。

末尾连续三次主机换页增量3686/1128/1143页满足原>1024页、连续三次停止规则；
524次采样的最大新增容器限额合计1.8 CPU/2816 MiB、最大磁盘增量526512128字节，
最低可用内存约4.924 GiB。未超其他预算不代表可忽略换页停止；聚合计数不能归因具体进程。
没有调整阈值、修改业务、增加超时或盲目重跑。收尾后只读采样稳定不替代故障归因。

原release shell summary及Compose日志/teardown未完整落盘，runner记录SIGTERM而非业务退出码；
外层自动收尾exit0，原四类资源核对一致，临时转发和凭据清除。全部原始结果、执行工具及
后续独立审计见[完整发布材料](evidence/t7-full-release-2026-10-28/README.md)。
当前SERVER_SWAP_DIAGNOSIS_REQUIRED；建议先补只读分项换页/cgroup归因，不改主机设置、
不影响原服务、不放宽预算，再决定下一次有状态复验。完整发布两项仍未勾选，T4/T7 OPEN；
历史失败、DEVICE_PENDING、两项非阻断补测和REMAINDER_DEFERRED保留，不推送/PR/合并/部署。

### 27.25 换页诊断中止与外部清理待核实（2026-10-29）

Full R4 后的60秒只读采样未观察到换页，不能追溯解释R4。用户随后批准一次固定代码
6166a3e9的14–16受控诊断，原2 CPU/3 GiB、新增12 GiB及停止阈值不变，不执行17–18。
新项目`family-growth-isolated-t7-swap-82c3d609`的14配置和15七镜像串行构建通过；16仅到
storage准备完成，尚无两项preflight及最终正式健康等待完成证据，监测器命中
`INSPECTION_FAILED`后退出，runner以`MONITOR_EXIT`停止，exit1。完整发布仍未通过。

73组对齐预算/cgroup观察覆盖00:00:09.287–00:03:58.064（Asia/Shanghai），主机换入7页、
换出845页，最大单间隔532页，未触发持续换页；最低可用内存5.145 GiB，最大观测新增磁盘
497.965 MiB，最大观测新运行容器配置限额1.8 CPU/2816 MiB。采样不覆盖停止及清理尾段。
本次可计算区间的845页换出归于原MongoDB cgroup，不是历史R4根因证明，也不证明没有间接影响。
7个短命cgroup仅有一份观察，增量未知；祖先与子组计数重叠，不相加或补零。

inspect原始stderr及返回码未留存，不能认定容器自动删除竞争或人工清理是实际原因。
原teardown含`No such container`，与外层定向清理全部记录exit0分开保留。最终原11容器的
选定元数据及镜像/网络/卷清单一致；两转发取消、临时凭据清除。上述核对不替代业务延迟或数据审计。
本地执行器8项、监测6项反例通过，不能覆盖本次实际监测失败；独立代理复核原始数据与冻结哈希，
修正派生分析CPU回退和单次观察遗漏后确认记录准确，未重跑服务器或批准总门禁。

归档、哈希和复核范围见[诊断记录](evidence/t7-swap-diagnostic-2026-10-29/README.md)。
本次仅一次授权已使用，没有再次运行。用户随后提出可能误清理Docker并要求核实：本地证据确认
当时经专用转发访问Ubuntu Linux/amd64 Docker，而非本机Docker Desktop；截至本次记录更新，
专用SSH认证通道未恢复，故服务器事件和日志尚未核验，人工清理假设未证实。

下一步先恢复认证并只读核对清理对象、时间与服务器事件；无法追溯时明确保留未知，不凭推测
放宽监测或重写失败。T4/T7 OPEN、DEVICE_PENDING、历史Docker INCOMPLETE_FAILED、
两项OPEN_NONBLOCKING和REMAINDER_DEFERRED不变；不提交、推送、合并或部署。

后续SSH恢复后已完成有界只读事件、daemon日志和现有资源核对；上述“尚未核验”为此前快照。
返回的256条近期事件不覆盖原失败窗口，窄窗口TaskDelete及镜像父项警告无法识别操作者；
用户也无法确认清理地点/时间/方式，人工清理和inspect原始错误继续UNDETERMINED，不归因用户。
原11容器选定元数据及镜像/网络/卷清单与上轮收尾一致，不替代业务数据审计。本轮未重跑服务器。

仅修订临时监测器的inspect非零/超时留证：记录退出码、时间、受限分类及原始字节长度/哈希后停止，
未知内容不直出、不自动重试、不放宽预算或换页阈值。独立复核发现文本模式改变CRLF及非法UTF-8
绕过留证的P2，改为二进制捕获并补真实本地子进程反例；8项新测试和原6项均独立通过，P2复核通过。
原红灯及缺失stages.sh夹具导致的一次测试错误均保留。此修订未在Ubuntu执行，不声称覆盖ps/启动/解析
等全部监测故障，也不关闭历史INSPECTION_FAILED或R4。新归档哈希与独立复核范围见上述诊断记录。
下一次14–16仍需授权，原一次诊断授权已消耗；17–18与完整发布未通过，T4/T7 OPEN及保留范围不变。

### 27.26 新授权14–16诊断通过（2026-10-29）

用户随后明确批准再做一次14–16诊断，固定6166a3e9、2 CPU/3 GiB、新增12 GiB及原停止阈值。
新项目`family-growth-isolated-t7-inspect-d45d518b`完成14配置、15七镜像串行构建、16全部合成
准备、两项preflight及8个服务健康启动。runner和shell summary均exit0，monitorFailure=false，
stopReason=null。17–18 NOT_RUN，NOT_RUN_DIAGNOSTIC_ONLY，不拼接为完整发布通过。

71组预算/cgroup采样覆盖08:07:34.264–08:11:18.390（Asia/Shanghai）；主机换入36页、换出8501页，
只有一个间隔超过1024页（1658），最长连续次数1，未触发原三间隔停止规则。最低可用内存4.878277 GiB，
最大观测新增磁盘499.925781 MiB、新运行容器配置限额1.8 CPU/2816 MiB，未观察到新容器OOM。
8个单次观察cgroup的增量仍未知，祖先和子组不相加。原服务cgroup也有换出，不能称零性能影响，
更不能倒推Full R4原因或关闭旧inspect未知根因。最后采样后至最终清理快照约6.726秒无连续预算证据。

原shell teardown及外层定向清理exit0；原11容器选定元数据和镜像/卷/网络清单一致；两转发取消、
临时凭据移除，清理时20文件扫描无凭据匹配。运行前后1855个源码文件和15个冻结工具/日志未变，
复用原干净固定检出，不称新clone。归档与限制见[诊断记录](evidence/t7-swap-diagnostic-2026-10-29/README.md)。
本次一次授权已完成，未再运行；完整01–18仍待后续授权与连续执行。T4/T7 OPEN、DEVICE_PENDING、
历史Docker INCOMPLETE_FAILED、两项OPEN_NONBLOCKING及REMAINDER_DEFERRED均保留，不提交/推送/合并/部署。

独立代理Avicenna仅本地复核原始日志、34组cgroup计数、1855源码哈希及15项冻结文件/两项外部依赖，
支持本轮有限PASS，无新阻断项，没有重跑SSH/Docker。开发自测8+6+8及分析/语法测试、文档校验和
268项状态测试通过。独立复核时尚缺的review/最终manifest已随后补齐，54文件归档及哈希见诊断索引；
最终manifest由主代理生成/校验，不冒称已被独立核对。一次诊断通过不替代完整发布连续运行或总门禁批准。

#### 当前剩余验收清单

以下仅归并既有条件，不新增审批框架，不改变历史通过/失败或关闭范围。

| 条件 | 当前证据 | 下一动作/边界 |
| --- | --- | --- |
| T7业务与缺陷修订 | §27.8七项P2已批准关闭；Full R4实际执行后端/前端/正式HTTP和浏览器 | 不重复开发；完整入口仍须覆盖同一候选，历史分项不拼成完整PASS |
| 07b/13b及完整数学链路 | Full R4实际执行35项HTTP/54项浏览器，原日志保留 | 新完整运行核对这两个步骤仍被实际调用、构建身份一致；不能只凭脚本存在判断 |
| Docker正式路径 | 历史R5的14–17分项通过；本次新授权14–16通过 | 下一完整运行须真实执行17原smoke，不能拿两轮结果替代同轮完成 |
| Git clean与完整发布 | 固定6166a3e9检出当前干净；原始工作区仍有本次文档增量 | 干净状态预检不是18阶段证据；待授权从01连续到18，不擅自提交/stash/隐藏文件 |
| T4依赖与人工条件 | §24.7–24.10工程/服务器自动化证据具备，§24.11允许人工后续安排；T4总门禁仍OPEN | 不阻止已授权合成技术验证；T7关闭申请必须明确列出T4独立待批准及M01–M08 MANUAL_PENDING/DEVICE_PENDING，不能自行豁免或连带关闭 |
| T7工程总门禁 | OPEN，完整发布未通过 | 完整证据齐备并复核后再请求用户限定范围关闭；目前不称ENGINEERING_READY_FOR_APPROVAL |
| 真机/真实发布/后置 | DEVICE_PENDING、T8/T9责任、两项OPEN_NONBLOCKING、高级恢复/新回收REMAINDER_DEFERRED | 不当作本轮新增开发或自动关闭项；保留历史Docker失败和依赖安全告警，不据此授权真实部署/公网开放 |

下一实际运行的授权请求已提出：在干净固定6166a3e9上连续执行原release01–18，本机原依赖与浏览器
准备、Ubuntu原预算/停止规则及定向收尾均保持。当前尚未收到该次授权，不启动新远端任务或17–18。

### 27.27 新授权完整 Full R5 在15停止（2026-10-29）

用户随后批准一次完整01–18隔离验证；上节“尚未收到授权”为历史快照。本次固定代码
`6166a3e958ef335cc09ddb82a76dce615d78b8c6`，项目`family-growth-isolated-t7-full-55ea888c`，
本机Node22执行原`bash scripts/release-family-gate.sh`，Ubuntu仍限2 CPU/3 GiB、新增12 GiB。
原停止阈值、合成数据边界不变；未安装服务器软件，未提交/推送/合并/部署。

01–14（含07b/13b）通过：家庭后端155 suites/4607 tests，前端57 suites/739 tests，
Task11 HTTP 6项、Task12 HTTP两轮各2项、自主学习HTTP 35项；浏览器分别4/1/54项通过。
原依赖安装、lint、文档、构建和浏览器准备均实际执行。npm安装仍报告根目录48项、前端73项
依赖漏洞告警，不能称安全审计通过，也不改写此前不同快照的计数。

15仅完成gateway/user/progress三个镜像，监测器inspect exit1，runner按`MONITOR_EXIT`停止。
原release summary status143，runner exit1，`FAILED_STOPPED`；16–18全部NOT_RUN，不拼接此前
14–16或14–17分项为完整通过。完整发布两项继续未勾选，T4/T7 OPEN。

原始诊断为`UNCLASSIFIED`，stderr长度36和SHA-256与
`error: no such object: c55bd84f78b6\n`精确匹配；同轮构建日志132–133行记录该中间容器
`Running in`和`Removed intermediate container`。这支持本轮legacy builder正常删除与
list/inspect竞态归因，不是人工清理证明；派生解释不覆盖原记录，不解释旧inspect未知故障或Full R4换页。
现有分类只识别大写格式，但仍正确失败关闭，没有忽略缺失对象或自动重试。

427组预算/观察配对，主机换入24页、换出0页，无持续换页阈值命中；最大观测新运行配置限额
1.8 CPU/2816 MiB、最低可用内存5599834112字节、最大观测新增磁盘289628160字节。
短命容器可能未被采到，统计不等于生命周期总量；最后采样后失败及收尾尾段不由连续采样覆盖。
原11容器选定元数据和镜像/网络/卷清单一致，外层定向清理exit0，两转发取消、临时凭据移除。
清理时36文件未匹配临时凭据；上述核对不替代业务数据或零性能影响审计。

1855源码文件、16冻结工具/日志及两项外部依赖哈希运行前后保持一致，固定检出仍干净；
执行器9项、监测6项及inspect留证8项本地测试通过，错误SHA夹具的原红灯保留。
归档及独立复核边界见[Full R5记录](evidence/t7-full-release-r5-2026-10-29/README.md)。
本次一次完整运行授权已使用，不再自动重跑。下一步须先处理监控的短命构建容器竞态，不能泛化为
忽略inspect错误、仅凭“非原容器”放行或暂停预算监控；安全策略调整和新服务器运行需明确授权。
历史失败、DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项OPEN_NONBLOCKING及REMAINDER_DEFERRED保留。

Full R5运行后独立代理仅本地核验哈希、135份归档副本并重算427组采样及16组cgroup汇总，
支持上述FAILED_STOPPED和收尾结论，未重跑服务器。小写错误分类遗漏登记监控诊断P2 OPEN；
原分析夹具不覆盖新`full-analyze.cjs`，本数据集仅以独立重算核实，不冒称夹具覆盖。
最终归档清单由主代理随后生成/核验；不把归档完成当作发布通过或缺陷关闭。

### 27.28 本地小写错误分类修复（不改变监控停止策略）

在既有最小问题修复范围内另建候选，仅增加精确小写错误格式识别；R5冻结工具、日志和失败记录不变。
原非零/超时立即停止、无自动重试、字节哈希/脱敏及预算阈值全部保留。该修订不实现缺失容器放行，
不授权下一次服务器运行。补丁和哈希见[Full R5记录后续节](evidence/t7-full-release-r5-2026-10-29/README.md)。
新增4项永久反例，红灯3项分类断言失败，修复后12项诊断及原6项监测测试通过；独立代理Avicenna
实际执行12+6项通过并核验补丁/候选及原冻结哈希。分类修复本地复核通过，不关闭运行时竞态。
仅本地执行Python模拟监控及真实本地错误子进程，无SSH/Docker运行，不提交/推送/合并/部署。
T4/T7 OPEN、历史失败、DEVICE_PENDING、Docker INCOMPLETE_FAILED及全部后置状态保持。

### 27.29 获批本地短命容器竞态处理（服务器未运行）

用户批准只对已证明属于本轮且正常删除的对象处理竞态，其余仍停止。本次另建监控候选，
使用完整ID/返回集合校验、此前成功且限额合规的同轮inspect缓存、有限只读daemon生命周期查询，
只允许既有明确prepare或one-off mongo-init角色。核验后最多一次新快照；原容器、预算、swap
历史及外层看护不放宽。无归属/限额/完整成功生命周期证据的对象仍失败关闭，不信任构建stdout。

独立复核发现两项P1和一项P2，已固化策略2项/截止1项红灯并修订：删除builder推断放行，严格要求
实际project与create/start/die0/destroy，最终成功输出前检查截止。最终独立执行20+15+12+6共53项
通过；开发runner9、9个监控保护及1个项目注入变异和原冻结哈希另行核验。补丁/哈希/红灯/复核范围见
[本地竞态修订](evidence/t7-monitor-race-2026-10-29/README.md)。本地复核通过不关闭运行时故障。

归档首轮runner失败及后续两次夹具失败均保留；最终夹具先安装信号处理再发布ready，原9项断言与
时限不变。开发及R3独立复跑各9项通过，仅覆盖本地进程控制，不代表原release Bash/Compose收尾通过。

**Full R5未证明的c55bd84f78b6仍会停止**；不以本次局部可证明对象的处理宣称legacy builder竞态
全面解决。仅本地合成验证，无SSH/Docker远端运行，不提交/推送/合并/部署。下一服务器验证待授权；
T4/T7 OPEN、历史失败、DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项OPEN_NONBLOCKING及后置范围保留。

### 27.30 一次获批14–16兼容性复验：15停止（2026-10-29）

使用固定6166a3e9的新干净检出及已复核监控器，唯一项目family-growth-isolated-t7-compat-kwdbg6。
14通过；15完成五镜像后，未有先前限额观察的builder中间容器在list/inspect间消失，
MISSING_LIMIT_EVIDENCE触发MONITOR_EXIT，release143/runner1；16–18未运行，完整release未运行。
未放宽未知归属或限额要求，未重复运行。详见[本轮兼容性证据](evidence/t7-monitor-compat-2026-10-29/README.md)。

44组采样与44组观察，最大限额1.8 CPU/2816 MiB，磁盘增长约283.23 MiB；换入42页、换出1592页，
未触发持续换页停止条件，不宣称无换页或原服务零性能影响。定向收尾exit0，原11容器及资源清单
与基线一致，临时凭据/转发已移除。旧目录22项ignored日志未传输，最终新检出1855源码哈希核验。
本次授权已使用，builder证明缺口仍存在，不以安全停止当通过。T4/T7 OPEN、历史失败、
DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项非阻断补测与后置范围保持，不提交/推送/合并/部署。

### 27.31 获批本地保留 legacy builder 与精确登记候选（2026-10-29）

用户批准本地实现和独立复核，不授权服务器复验。采用独立输入快照、digest 固定 FROM、首条身份 LABEL、
显式保留中间容器、实际限额与完整对象登记、关闭登记后的启动核验和监控结束后的精确清理。
客户端终止不明仍 UNKNOWN，未知对象/限额/预算不放宽，旧监控器不新增 builder 缺失放行规则。
本地修订与验证记录见[候选证据](evidence/t7-retained-builder-2026-10-29/README.md)。
本节不覆盖 §27.30 的 FAILED_STOPPED，不声明服务器验证通过；T4/T7 OPEN、历史失败、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、两项 OPEN_NONBLOCKING 及 REMAINDER_DEFERRED 保持，禁止提交/推送/合并/部署。

§27.31 本地最终验证：family-common 48 suites / 1189 tests、lint/文档/语法/diff 通过，13 项变异检出；
仓库独立 4 suites / 214 tests、外层独立 mock 56 项通过。冻结源码补丁与两份报告由上述候选证据索引绑定。
仅记 LOCAL_REVIEWED；无获批新固定提交，外层为 NOT_SERVER_READY_PENDING_FIXED_CANDIDATE。
SSH 子进程退出未替代远端监控终止证明，未运行任何新服务器阶段，未关闭历史运行问题或总门禁。

### 27.32 保留构建候选本地提交与一次14–16复验授权（2026-10-29）

用户批准核清范围后，在当前专用分支创建本地提交和干净固定检出，并执行一次 Ubuntu 14–16 隔离兼容性复验。
本次范围包括 §27.25–27.31 尚未提交的同轮记录及已复核的保留构建源码/测试，不包含无关业务或 AI/K12。
原始日志及外层执行工具保留在独立本地归档，不把未审查的运行凭据加入 Git；完整执行候选须重新绑定固定 SHA。
执行前必须证明远端监控停止方式并检查服务器空闲条件，无法证明则不开始测试。
仍限合计 2 CPU / 3 GiB、新增磁盘 12 GiB，原停止规则和精确收尾边界不变。
本节仅记录授权，未声明执行或通过；17–18、完整01–18、不安装/推送/合并/部署均不在此次授权内。
T4/T7 OPEN、历史失败、DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项 OPEN_NONBLOCKING 及 REMAINDER_DEFERRED 保持。

### 27.33 固定候选、远端停止证明与基础镜像准备失败（2026-10-29）

§27.32 授权的本地提交为 `e78ef415a4ae5551557c9e3f97a3c0085dad6c27`，干净检出核对 1875 个跟踪文件。
用户随后批准最小补齐远端监控身份/停止证据，以及在原预算内拉取历史固定 Node digest。
本地停止证明与准备流程已完成自查、反例和独立复核；运行证据及后续纠正见
[本轮证据索引](evidence/t7-retained-compat-2026-10-29/README.md)。

实际仅执行一次基础镜像准备：固定 digest 拉取回执为 `SUCCEEDED`，远端监控身份和停止证明匹配；
准备在 `BASE_TAG_IDENTITY` 失败，原因是实际 `RepoTags` 同时包含 `node:22-alpine` 和同一个固定 digest 引用。
**14–16 未运行，17–18 与完整 release 均未运行；不得把本地测试或 pull 成功写为阶段通过。**
两次预算采样未触发阈值，不代表连续峰值证明或原服务零性能影响。

收尾额外出现证据错误：执行器仅请求 `docker image rm --no-prune node:22-alpine`，Docker 实际同时删除
对应 digest 和镜像实体；执行器先输出的 `DIGEST_AND_REMOTE_RECEIPTS_RETAINED` 不成立，后续精确 inspect
已确认 digest/Id 均不存在。原始输出、执行脚本和纠正证据全部保留。原普通镜像清单不能证明此前不存在
digest-only 引用，因此不宣称完成了“保留 digest”的安全收尾；该问题保持未关闭，旧清理入口已本地停用。
最终已采集的原 11 容器字段、22 条镜像记录、42 卷和 5 网络清单与基线一致；这不能替代隐藏引用归属证明。
远端本轮回执目录仍保留，未重新拉取、补 tag、运行新阶段或继续删除。

运行后本地最小修订只容许额外的精确固定 digest，仍拒绝其他 tag/digest；13 项准备 mock 通过，
另有停用入口零操作检查。它们不构成服务器复验，也不证明安全删除已修复。
下一步先明确完整镜像引用基线及精确收尾方案，再决定是否重新准备和使用尚未开始的 14–16 授权，
不沿用本轮 `FAILED` 作为准备成功。T4/T7 OPEN、历史失败、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
两项 OPEN_NONBLOCKING 及 REMAINDER_DEFERRED 不变；本次后续修改仅本地，未推送、合并或部署。

### 27.34 完整镜像基线修订与一次14–16：15登记失败（2026-10-29）

用户同意继续完整镜像基线和精确收尾方案，先本地修订/反例/独立复核，再执行固定 `e78ef415` 的一次14–16。
新项目 `family-growth-isolated-t7-base-o6gdae`，全新干净检出再次核对1875个跟踪文件。
本地采集器使用 Docker Unix socket v1.44 只读 GET，包含所有 image summary、容器 Id/Image 与两个目标引用
的精确 inspect，双快照相同才接受。它不是逐个原镜像完整配置或物理内容存储审计。
旧格式化 Parent 读取失败和逐个 CLI inspect 超时保留；未提高15秒读取超时。
归属不明保留整个实体，只有完整新实体证明及生命周期条件成立才允许按精确 Id 删除，无 force/prune。
删除前原容器集合校验遗漏已补反例，独立复核46项本地检查通过；见[本轮证据](evidence/t7-base-baseline-2026-10-29/README.md)。

实际结果：基础镜像准备 `PREPARED`，实体193→194；成功拉取回执及远端监控停止证明齐全。
14配置通过；15 Gateway 镜像构建成功后，登记校验 `release-build-ledger.js:79` 返回 `UNPROVEN_BUILD_OBJECT`，
账本 `FAILED`，未继续后续服务构建。新增8个镜像的 legacy `Container` 全为空、`ContainerConfig.Cmd` 无可用值，
即使已请求API1.44，也无法满足中间容器与镜像提交的双向证明。未放宽断言，未拿标签或stdout代替证明。
**16、17、18及完整release未执行；14通过和单镜像构建成功不能记为15通过。**

准备4次、阶段运行36次预算采样，最大运行限额1.8 CPU/2816 MiB，采样最大磁盘增量362217472 bytes；
换入增加1页、换出0页，无监控停止原因。这是采样证据，不宣称连续峰值或原服务零性能影响。
监控已取得真实停止证明，临时凭据删除成功、1485文件凭据扫描零匹配、两条临时转发取消成功。
原11容器已采集字段、193个原镜像summary、42卷及5网络与准备前一致。
因账本未CLOSED，既有收尾拒绝；基础镜像收尾也以缺少生命周期证据拒绝，未删除对象。
本轮保留6个非运行中间容器及9个镜像实体（含基础镜像），末次磁盘增量352276480 bytes，
远端回执保留，清理状态仍 `INCOMPLETE`，不得称工作区或服务器资源已恢复原样。

本次一次14–16授权已使用，不盲目重跑。下一步先核验实际daemon可提供的构建来源证据并提出最小兼容方案；
不移除双向证明、不按标签批量清理、不安装/切换daemon或扩大预算。T4/T7 OPEN、历史失败、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、两项 OPEN_NONBLOCKING 及 REMAINDER_DEFERRED 保持。未新增提交、推送、合并或部署。

后续只读分析：对应上游 Docker29.1.3 的 containerd 镜像 inspect 不填写所需旧来源字段，legacy
CommitBuildStep 也不发送 container commit 事件；普通 events 监听不是已证明等价的修复。
发行版实际缺失仍以归档快照为准，不把上游源码当作现场二进制验证。见上述证据索引的来源兼容性分析。
建议先评审独立兼容构建环境，保留现有校验和预算；不更改原 daemon、不扩大清理范围，未再重跑服务器。
环境与新运行尚待批准，6个容器/9个镜像继续保留，当前失败及所有未关闭状态不变。

### 27.35 后续独立 rootless 探针与预检失败（2026-10-29）

接续 §27.34 的历史待批准状态：用户随后批准只读可行性核验、精确五包依赖安装及一次独立探针。
依赖安装已由用户在终端完成；旧 shim 的待维护告警经限定只读归因后由用户批准单独保留，未重启原服务。
用户另行确认 DeepTutor 更新已结束，批准只读核实后仅调整相应原服务基线；累计磁盘预算起点不重置。

第一次入口因隐式 slice 误判在资源创建前停止。修订通过13项本地测试及独立复核后，用户批准一次
slice-fix 探针；launcher SHA256 `6be837738861e62f9168b9c04b5ae3d7dddcd84e660daa7881f463a28fcc7425`。
该次入口通过 slice 检查，但受限 worker 在预检阶段退出1，运行641ms，未启动 daemon、拉取或构建。
没有运行14–18；不能据此证明 rootless 来源字段或容器限额兼容，更不能关闭完整 release。

只读核对发现 SSH 有 Docker 组，而既有 systemd 用户管理器没有；原 socket 为对应组0660。
这强烈支持凭据上下文问题，但原执行器未保留失败命令 stderr，不能声称已捕获具体权限错误或精确定位
唯一失败子命令。用户已批准下一步仅本地最小修订与复核，不授权远端进程或再次探针。

限定收尾 helper 的 Python assert 优化风险在执行前修正；4项测试/22个合成场景及独立复核通过后，
仅停止已核实身份的自有空 slice，退出0，实际 cgroup 消失。17个原容器、镜像清单及原服务身份在
收尾前后均与批准基线一致。远端约38KB审计文件、失败 worker 记录及3个 runtime drop-in 保留，
不是完整清理，也不是可直接复用的新目录。§27.34 的6个容器/9个镜像未处理。

本地原始证据位于既有 `release-gate-artifacts/t7-rootless-probe-e8rrqx-2026-10-29/`：
`SLICE-FIX-ATTEMPT.md`、`slice-fix-attempt-sha256.txt` 绑定13个文件，包含原失败、只读核对及停止回执。
它们尚未作为可移交的 Git 证据包提交，不声明仅凭仓库检出即可复验全部原始日志。
T4/T7 OPEN、历史失败、Docker INCOMPLETE_FAILED、DEVICE_PENDING、两项 OPEN_NONBLOCKING、
REMAINDER_DEFERRED 保持；本段不改变既有真实部署、推送或合并限制。

后续获批的本地最小修订已完成，候选位于同一证据目录的 `credential-fix/`，未传输或执行到服务器。
固定原服务只读查询使用已有组成员身份的局部 sg 子进程，保留 UID/GID、socket、cgroup 和完整 ID
集合校验；不改组成员、socket 权限、原服务或整个 worker/daemon 的组身份。首次监控诊断、内层超时
及不确定后代处理的3项 P2 已在本地修复并通过独立复评；28/28测试、bootstrap语法通过，使用 Node26.9.0，
不作为 Node22 或 Linux 运行证据。不确定读进程仅触发本 worker 退出并要求 supervisor 收尾核验，不称清理完成。
独立记录 `credential-fix/INDEPENDENT-REVIEW.md` 绑定源码；launcher
`6dcfa4ce66bc1e390291470a702f7576845ca5ddf4d8ca400aa7ff0006fa9215`、bootstrap
`e1ec915e85d380c3c985cb23a04478d6014ac7663e78e973c691a1eef436a24e`。
实际 sg/PAM、权限与最终 unit/cgroup 收尾仍需单独批准的探针验证；本次没有任何新的远端命令或 Git 操作。

### 27.36 凭据修订探针：快照排列差异停止（2026-10-29）

用户随后批准一次固定 credential-fix 探针，先核对既定基线、空闲条件和累计预算。17个原容器、镜像
清单及原服务身份一致；新目录不存在，服务器 Node22.22.1，累计磁盘预算起点仍45669158912字节。
另一个线程的 DeepTutor 只读检查结束后才执行。33秒前置观测换入14页、换出0页，不称零换页。

本次 worker 退出1，运行13.743秒，峰值62.5MiB。正常 sg 路径实际证明 worker 保持 UID/GID1000，
固定读取子进程保持 UID1000、取得 GID110且仍在确切 worker cgroup，原服务快照成功读取。
首次 sample 因 containersHash 不一致而 `FAILED_STOP`；startAttempted=false，未启动 daemon、
拉取或构建，未运行14–18。finally 再次匹配初始原始摘要不抹去中间失败，不构成通过。

五次只读诊断复现失败中的两个精确原始摘要；仅一个原容器的有序 Mounts 摘要变化，完整挂载多重集合
及其他采集字段摘要一致。原始路径和值未输出，仅归档摘要。独立复核确认这一限定诊断及自有空 slice
停止边界。停止执行退出0，cgroup消失；原服务既定字段再次一致，失败记录、运行时配置和审计文件保留。
证据：同一本地目录的 `CREDENTIAL-ATTEMPT.md`、`credential-reconciliation.json`、
`credential-order-diagnostic.json`、`credential-owned-stop.json`、`credential-after-stop.json`。

依照本任务允许的已定位最小本地修复，另建 `order-fix/` 候选：仅对完整 Mounts 条目作确定性排序、
规范 JSON 对象键序，保留全部值/重复数量和其他数组顺序，不移除字段或绕过状态变化。既有28项保留；
红灯30通过/2失败，修订后32通过，Node26.9.0。新候选尚待独立复核及再次远端授权，不将本地通过当服务器通过。
T4/T7 OPEN、历史失败、Docker INCOMPLETE_FAILED、DEVICE_PENDING、两项 OPEN_NONBLOCKING、
REMAINDER_DEFERRED 保留；无提交、推送、合并、部署或旧对象清理。

后续 order-fix 本地独立复核已通过：复核方重新运行32项测试和生成 bootstrap 语法检查，确认只改变
完整 Mounts 排列的摘要表示及新 namespace，全部值/数量/其他数组顺序仍受保护。记录见
`order-fix/INDEPENDENT-REVIEW.md`；launcher `6128cc66b19f2c7183eb6bd06b3ffc57045f6b5eb0aa131b9fe192f4317bfd65`，
bootstrap `8d87a41aa80059652c6c957cf30d1935be267e09255cf3a89d200f3e58747576`。
本地修复通过不回写本轮 FAILED_STOP；新候选的服务器执行仍待用户单独批准。

### 27.37 order-fix 一次探针：独立 daemon 启动，镜像拉取超时（2026-10-29）

用户随后批准一次 order-fix 探针；13个冻结文件哈希在执行前后均一致。先只读核对17个原容器、镜像
清单、原服务身份及空闲条件，累计磁盘起点仍45669158912字节，2CPU/3GiB、12GiB及原停止规则不变。
该次授权已使用，没有重试、网络调整或新增安装。

worker运行39.567秒后退出1；独立 daemon 已启动，实际为 rootless、overlay2、systemd/cgroup v2，
使用独立数据目录和不同 daemon ID。固定基础镜像 pull 请求在 Docker Hub 等待响应头超时；pull.log
和 daemon.log 均记录该失败。仅能定位失败操作，不能据此断言 DNS、路由或代理的具体根因。
结果为 FAILED_STOP：buildExecuted=false、ledgerValidated=false、storedObjectsRemoved=false。
没有执行 RUN/COPY、构建来源字段验证或14–18；本次未复现 Mounts 排列误报，不等于整个兼容探针通过。

观测 aggregate cgroup峰值177926144字节，swap为0、OOM计数为0，CPU/内存限制保持；运行采样的主机
swap总量增加6页，低于原停止阈值，不称整个运行主机零换页。最低记录磁盘空闲40955305984字节，
未重置预算。原服务受检字段一致不等于全部业务健康或零性能影响的证明。

独立复核确认失败归因、既定原服务字段一致及精确空 slice 停止边界，未授权重跑或扩大清理。
本地证据在既有目录 `release-gate-artifacts/t7-rootless-probe-e8rrqx-2026-10-29/`：
`ORDER-ATTEMPT.md`、`order-baseline-read.json`、`order-reconciliation.json`、
`order-owned-stop.json` 与后续 `order-after-stop.json`。本轮 daemon 已停止；只处理本轮精确空 slice，
不重启 daemon 清理数据目录，不删除审计文件、failed worker/runtime drop-in，也不处理旧保留对象。
证据尚未作为 Git 移交包提交。T4/T7 OPEN、历史失败、Docker INCOMPLETE_FAILED、DEVICE_PENDING、
两项 OPEN_NONBLOCKING 和 REMAINDER_DEFERRED 不变；下一步应先评审有界只读网络前置诊断，不盲目重跑。

限定停止随后执行退出0：`order-owned-stop.json` 记录两次即时身份/空 cgroup 校验，
`order-after-stop.json` 确认 slice inactive/dead、cgroup实际消失、worker PID0、daemon和socket不存在。
17个原容器受检字段、镜像清单及原服务身份再次一致；磁盘目录和历史残留继续保留，不记为完整清理。

用户随后批准一次最多60秒的只读网络前置诊断，实际约8.17秒、SSH退出0。仅对固定 registry 进行
DNS/HTTPS，并读取原 Docker 代理/镜像源是否配置的布尔值：DNS可解析，IPv4请求8秒超时，IPv6
ENETUNREACH；原 daemon 无HTTP/HTTPS代理、有镜像源，前后身份及布尔值一致。未输出地址或凭据。
证据为同目录 `ORDER-NETWORK-READ.md`、`order-network-read.cjs`、`order-network-read.json`。
READ_COMPLETE_NOT_CONNECTIVITY_PASS 不表示连通成功；只能说明本次主机直连路径也失败，不证明
唯一根因或镜像源可用。冻结候选 env-i/独立配置未继承原 daemon 镜像源；不因此自动复制配置、
关闭TLS或放宽网络隔离。下一步先批准限定镜像源只读核验及最小方案，另行批准后才可执行新探针。

该只读证据经独立本地复核，见 `ORDER-NETWORK-REVIEW.md`：固定目标和脱敏有效；8.173秒为远端
实际完成间隔，不是所有失败路径的硬截止证明。同步子进程可能阻塞Node watchdog，后续复用前须
补明确远端终止机制及不确定结果核验，不靠SSH本地超时声称远端已停。只测试一次IPv6-family请求，
不能推广到全部8个地址；布尔值一致不代表完整配置一致。本次无超时失控证据，既有失败状态不变。

后续用户批准限定既有镜像源只读核验。先用独立Python监督补齐超时/输出超限终止及进程组消失核验，
10项本地永久反例与独立复核通过，正常退出不向已回收身份发信号，不确定结果仍拒绝。一次实际执行
客户端463ms、SSH退出0、childExit0、groupAbsent=true：仅1个既有镜像源，HTTPS/无凭据/公网目标
约束通过，TLS有效，`/v2/` 返回401，不跟随重定向；配置完整列表前后相同，仅输出摘要而非URL。
证据见同目录 `MIRROR-READ-AND-PROPOSAL.md`、`mirror-read-result.json` 和绑定源码/测试。
这是端点响应证据，不是匿名认证、manifest/blob拉取、rootless网络或来源账本通过；旧失败不改写。
最小建议为新候选仅向独立daemon接入经指纹绑定的现有镜像源，保持TLS、host-loopback、固定digest、
预算及原断言；先批准本地实施并复核，再单独批准新探针。尚未接入、启动或拉取，T4/T7仍OPEN。

### 27.38 限时本地调整：候选镜像验收与缓存清理分离（2026-10-30）

用户批准最多2小时的一轮本地最小实现及相关验证，取代继续扩展 rootless/镜像源工具的方向。
此前本地增量、候选和失败记录全部保留；本轮没有服务器操作、安装、daemon启动、镜像拉取、
提交、推送、合并或部署。环境不支持的验证登记缺口后推进其余可执行工作，不记为通过。

既有 release 隔离入口的阶段15/16改用 `candidate-build.json`：七个服务全部完成受限串行构建，
绑定原输入快照摘要、构建nonce、固定基础digest、平台和最终镜像ID后，才标记 `VERIFIED`。
中间镜像的旧 `Container/Parent/ContainerConfig` 字段不再作为候选镜像验收前置；新记录没有
`owned` 删除授权，显式 `cacheCleanup=RETAINED_NOT_AUTHORIZED`，不生成旧 `CLOSED` 清理账本。
旧账本严格校验和清理入口保留，不能用新候选记录自动清理。中间对象保留且继续计入原累计12GiB
磁盘预算，不重置起点、不运行prune；预算监控仍由既有外层隔离执行器负责，本轮没有改写监控器。

保留输入每次构建前及启动前复核、七镜像完整集合、构建未知终止拒绝、原资源变化拒绝、未知运行
容器拒绝和实际容器限额检查。构建仍使用原1.8CPU/2816MiB、无swap、保留中间容器参数，整体测试
2CPU/3GiB上限不变。阶段16的准备任务与正式Compose均使用验收镜像ID并禁止拉取；新增覆盖文件只
含镜像ID和pull_policy，不改环境/网络/卷/预检。已有覆盖文件漂移或symlink拒绝，不覆盖未知文件。
业务实现、原smoke和原测试断言均未改，未增加测试入口或框架。

本地开发自查及验证：既有6个deployment套件265项通过，四个修改JS文件定向ESLint通过；涵盖
无旧来源字段的七镜像验收、未知/越限容器、输入和镜像漂移、原资源变化、不完整记录、清理拒绝、
准备/正式启动固定ID及失败停止。Node26.9.0；本机Compose5.0.2仅检查合成image-ID/pull_policy
配置语法，没有运行Docker引擎或Ubuntu。这不是独立复评、Node22或真实七服务启动证据。
验证日志及本地增量补丁保存在 `release-gate-artifacts/t7-candidate-acceptance-2026-10-30/`；
该补丁仅是本地调整交接，不冒充完整服务器候选或新提交。

剩余验收：新完整候选冻结、Ubuntu14–17及连续01–18仍未完成。旧外层执行器若仍要求来源清理账本
或自动删除缓存，不可直接复用；下一次获批执行前须确认只消费候选验收结果并保留预算/未知资源拒绝，
不再为缓存来源兼容新建平台。当前未获本轮服务器/Git授权，不执行这些步骤。原§27.20的分项通过和
§27.27完整运行失败各自保留，不能拼接通过。T4人工M01–M08及总门禁仍OPEN，不能因T7业务已实现
代为关闭；T7总门禁OPEN、Docker INCOMPLETE_FAILED、DEVICE_PENDING、两项OPEN_NONBLOCKING、
REMAINDER_DEFERRED及T8/T9边界不变。待有效发布证据具备后再申请限定工程验收关闭。

本地交接继续核对：§27.19三项代码复审已收口，不重复关闭；T4的§24.11明确允许人工后续安排，
所以M01–M08待验不阻止已获授权的合成工程工作，但T7关闭材料必须保留该依赖，不能连带关闭T4。
使用既有`release-build-input`冻结完整受控源码（不是只打四文件补丁），单独记录文件清单、摘要和
历史固定基础digest；不读取daemon、不传输、不生成临时凭据。源码冻结与可运行的服务器候选分开：
外层执行器兼容核对、新授权执行、连续01–18及最终批准仍待完成。本轮快照不含未跟踪历史证据，
它们继续原地保留，不冒称已纳入完整Git提交；环境缺口保持NOT_VERIFIED，不通过扩大工具链消除。

### 27.39 限定接线授权后的前置核对（2026-10-30）

用户批准既有执行器限定接线、验证后一次14–17；仍不安装、不自动清理缓存、不操作原服务，
不提交/推送/合并/部署，合计2CPU/3GiB、累计12GiB及原停止规则不变。该授权取代§27.38当时
没有服务器执行授权的快照，但不扩大Git权限。

本轮只读确认SSH控制连接可用；对历史固定Node digest的单次、12秒有界image inspect退出0，
返回该digest对应ID。仅证明该引用可查询，不证明node:22-alpine标签、平台、全部基础镜像、空闲
条件或累计预算已验收。没有创建远端资源、启动daemon、拉取、构建或清理；14–17均NOT_RUN，
一次阶段执行机会尚未使用。旧临时执行目录已不存在，历史归档仍可读取，未覆盖原归档。

兼容核对有两项实质差异：旧candidate.js和run.js要求真实固定提交与干净检出；当前HEAD仍为
`e78ef415a4ae5551557c9e3f97a3c0085dad6c27`，四个本轮源码/测试文件尚未提交。
既有build-input也要求真实Git根目录，因此无Git的源码快照不能直接作为原runner checkout。
旧cleanup.js另外要求schema1 CLOSED账本并调用镜像清理，不能不经接线直接用于新候选记录。
本轮未删除固定候选/Git clean断言、未新建替代候选框架、未执行旧清理入口。

最低额外决策为是否允许仅本地提交本轮完整相关内容并建立干净检出，再继续已批准的小范围接线
及尚未使用的一次14–17；不需要推送或部署授权。当前先停在Git授权边界，不临时init/commit、
stash或隐藏修改。本机Node22位置尚未确认（常见Homebrew/NVM和旧临时位置未找到；依赖定位工具
无handler），不据此宣称整个机器没有Node22，也不新增安装。后续找到既有运行时才能继续原Node22
执行要求；无法满足则记录环境阻断，不以Node26替代。T4/T7 OPEN及所有历史/真机/后置状态保持。

后续仅本地核对已消除Node22定位缺口：原独立记录指向`/usr/local/bin/node`，实际执行确认
v22.15.0/arm64；默认PATH中的Node26与它不是同一运行时，无需安装。使用该绝对路径重跑本轮
6个deployment套件，265项通过、退出0，日志为§27.38归档目录的`node22-tests.log`。
这是本轮开发方的真实Node22本机验证，不冒称独立复评或Ubuntu结果；剩余固定提交授权缺口不变，
本次14–17仍未开始，未创建服务器资源。

用户随后批准仅本地提交及干净检出，继续已授权限定接线与一次14–17；此前Git待批准为历史快照。
提交范围为本轮四文件修订、门禁/计划及相关脱敏证据索引，不包含原始日志、临时凭据或其他项目修改。
固定提交后另行绑定执行工具，不推送/创建PR/合并/部署；缓存继续保留并计入原累计磁盘预算。

本次已完成仅本地提交 `5d8c0fafa0143059b4f69f62f66782329e5cceeb`（9个相关文件）及干净检出，
1878个受控文件和13个执行文件分别冻结。限定接线保留固定提交、原监控预算和未知运行资源拒绝；
仅VERIFIED候选允许既有resources-only收尾，不再调用缓存删除。阶段17必须调用原smoke且有有效
完成输出，空输出/非零退出均拒绝。本地candidate12、runner20、remote-monitor18组、acceptance21
及语法检查通过；runner初次测试的错误预期失败日志保留。独立复核重跑candidate、
remote-monitor及acceptance，检查runner20日志但未重跑；未发现当时限定接线的阻断问题。

已使用获批的一次14–17执行机会，退出1、FAILED_STOPPED：14通过；15的Gateway真实构建成功，
随后观察校验失败，16/17 NOT_RUN（runner的17为NOT_PROVEN），18/完整01–18未执行。冻结账本
FAILED且接受候选数为0，不写成七镜像验收通过。现有记录离线复现`BUILD_OBJECT_CHANGED`：
唯一原对象差异是一项容器Mounts的两元素顺序交换；仅排序脱离原记录的副本后观察校验通过。
该诊断不是修复或服务器通过，原记录/源码未改，未重跑。

31个监控样本没有停止原因；采样最大活动限额1.8CPU/2816MiB、最小主机可用4945252352字节，
累计磁盘最大5088055296字节，起点仍45669158912。远端监控组消失、两条转发取消、临时凭据删除
已留证，1483个文件对本轮生成密钥的扫描无匹配。自动资源清理因FAILED账本拒绝并退出1，保留
cleanup-incomplete，不冒称完整清理。现有退出后审计确认17个原容器受检字段（挂载顺序无关比较）
未变，原镜像/卷条目保留、网络未变；6个新增builder已停止但保留，另有1个新增镜像清单条目、
无新增卷。缓存仍不授权删除并继续计费，不把清单条目数当作完整中间层归属证明。

证据：`release-gate-artifacts/t7-candidate-run-sfsrip-2026-10-30/RESULT.md`、冻结清单、实际阶段
日志、失败账本、停止/收尾与离线诊断。下一步建议仅在既有安全投影规范化Mounts排序并补永久
反例，保持字段/数量/真实变化拒绝；后续服务器执行需新授权。本轮不扩建工具、不推送/PR/合并/
部署；T4/T7 OPEN、DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、两项非阻断及后置不变。

后续依据持续目标完成本地最小修复与独立复核：既有`release-build-ledger.js`在安全投影后确定性
排序Mounts，不删字段、不去重、不修改原数组，底层same、限额及清理条件未变。新增10项永久用例，
覆盖顺序交换、四字段真实变化、增删/重复/同数量替换拒绝及重复数量保留。修复前红灯1项；将重复
fixture由回文反转加强为旋转后红灯2项，日志均保留；修复后Node22的6套件275项及定向lint通过。
独立复核Boyle核对两文件/冻结副本/补丁哈希一致，并实际运行ledger与retainedBuild两套件88项通过，
未发现阻断问题；没有把开发方6套件或lint写成独立重跑。fixture不变性断言经JSON隔离，内部不变性
另由map后sort的源码结构核对。旧未排序账本不自动迁移，可能继续在清理写入/删除前失败关闭；
该跨版本边界为代码审查，不宣称已新增专项测试或旧账本无缝兼容。

冻结两文件增量补丁`70bc65b1a4abc0fab2f2c174f4be42f2ba624776c0f74281f576df4042d9d09a`，
基于`5d8c0fafa0143059b4f69f62f66782329e5cceeb`，详见
`release-gate-artifacts/t7-mount-order-2026-10-30/RESULT.md`及`freeze.json`。这不是新固定服务器
候选；本轮没有新提交或服务器操作。上一轮15失败及清理不完整不改写，下一次本地提交/干净检出及
服务器复验待授权；完整01–18及总门禁仍未通过，不为缓存治理扩建工具。

用户随后明确批准仅本地提交及一次14–17复验。已提交上述5个审查文件至专用本地分支，固定SHA
`0bddeb7e18200d3fd9e5879c096dd7229df538a2`；1878个受控文件的干净检出及9个执行描述/源码哈希
另行冻结。旧执行器仅替换本轮项目/路径，不修改行为、不重跑未变历史用例。执行前SSH、现有固定
基础镜像、空闲与预算检查通过；原23个容器包含上一轮保留的6个停止builder，不重置磁盘起点。

本次唯一授权执行退出0：14配置通过；15七个受限串行构建及固定ID集合VERIFIED；16新合成库、索引、
存储、homework/resource预检及正式健康启动通过；17以原文件入口执行真实HTTP，输出
`Family media smoke passed (91 bytes)`。注册、家庭/孩子、上传、任务绑定、授权及图片读取原断言
均保留。18及完整01–18未执行；不能与历史01–13/07b/13b拼接完整发布通过。旧Mounts误报失败记录
保留，新成功只绑定本次候选。执行后干净检出和冻结哈希未变。

156个监控样本无停止原因，采样最大活动1.8CPU/2816MiB、最小主机可用4561010688字节，累计磁盘
最大5751144448字节，原起点45669158912及12GiB上限不变。远端监控组已消失，限定收尾退出0，
原容器/卷/网络/镜像检查通过；本轮运行资源已移除。新增26个停止builder、2个匿名卷和7个镜像
清单条目按批准保留并继续计费，不宣称完整缓存归属或全清。1491文件对本轮密钥扫描无匹配，
凭据删除、两条转发取消及socket最终不存在均留证；credential-cleanup较早记录的socket存在不等于
最终转发未关闭。未安装、推送、PR、合并、真实部署或处理旧残留。

证据为`release-gate-artifacts/t7-mount-run-gr4xby-2026-10-30/RESULT.md`及对应冻结、阶段日志、
候选账本和收尾文件。下一步申请现有完整release入口01–18的固定候选验证，包含07b/13b；通过后
才准备最终工程验收批准。T4人工M01–M08、T4/T7 OPEN、DEVICE_PENDING、历史Docker失败、两项
非阻断及后置范围保留；本轮成功不关闭总门禁。新增结果文档仅本地、尚未提交。

本次结果经Boyle限定本地证据核对：9项执行哈希、1878项源码哈希、干净检出及原smoke字节一致，
七镜像/阶段/预算/保留缓存及限定收尾记录无矛盾；未重跑测试或访问服务器，不冒称第二轮独立运行。

### 27.40 固定0bddeb7e完整运行在本机浏览器启动失败（2026-10-30）

用户批准同一固定提交的一次原预算、原停止规则完整01–18（含07b/13b），不授权Git写入或部署。
新干净检出1878文件匹配，外层仅切回原完整入口及结果标签；监控、候选校验和清理源码未变。
本地20项进程控制和5项入口检查通过；初次扫描未识别缩进的11分支导致19/21断言失败，修正扫描
后通过，失败记录保留。独立接线复核未发现跳阶段；最终成功必须联合进程退出及收尾证据，不能仅
读取先于外层清理写出的result.json。基础镜像已存在，原服务未变，原磁盘起点未重置。

实际执行`/usr/local/bin/node run.js`，Node22.15.0/npm11.19.1，最终退出1，FAILED_STOPPED：
01安装、02lint、03文档检查通过；04为158套件通过、4805项通过/1项既有跳过；05为4套件6项，
06/07各1套件2项；07b为6套件35项；08安装、09前端57套件739项、10构建、11Chromium准备通过。
12的4项均在Chromium启动时失败，明确错误为MachPortRendezvous的bootstrap_check_in
`Permission denied (1100)`，随后SIGTRAP/kill EPERM；未完成页面业务断言。证据指向本机执行权限
边界，未进行放宽执行沙箱后的启动对照，不宣称已验证修复。13、13b、14–18均NOT_RUN；没有修改
断言/超时/跳过配置，没有重跑，也未将§27.39分项通过拼接为本次完整通过。

独立结果复核补充：同一12日志还包含Watchpack `EMFILE: too many open files, watch`，不能将环境
异常描述为仅MachPort权限问题。该信息不改变四项直接失败于浏览器启动的事实，需在下一次完整
运行前一并限定核实；本次没有扩大文件限额、修改监听方式或再跑浏览器。

343个监控样本无停止原因，无新增服务器容器；最小可用内存4948672512字节，最大累计磁盘增量
5462220800字节，原起点45669158912字节及12GiB限额不变。远端监控组停止有证据，凭据文件删除、
两条转发取消、socket最终不存在；24文件密钥扫描无匹配。自动清理退出1/SCOPED_CLEANUP_INCOMPLETE
保留：未到15，缺少candidate-build记录，既有helper失败关闭，没有重试清理。另做最终只读核对，
原容器、卷、网络、镜像全部一致；旧缓存未删除。本次没有服务器安装、构建、部署或真实数据操作。

证据：`release-gate-artifacts/t7-full-run-ww9pzk-2026-10-30/RESULT.md`、执行/源码冻结、阶段日志、
浏览器失败上下文和最终只读收尾结果。执行后12项冻结哈希、1878项源码及干净检出未变。
本次授权已使用；下一步先核清本机Chromium启动权限，再另获一次完整运行授权，不改业务逻辑、
不扩建工具。T4/T7 OPEN、DEVICE_PENDING、历史Docker INCOMPLETE_FAILED、两项OPEN_NONBLOCKING
及REMAINDER_DEFERRED保留；本轮记录仅本地，不提交、推送、合并或部署。

Boyle仅本地独立解析本轮证据，确认阶段/计数、49个原容器及卷网络镜像、监控身份与停止证明、
凭据和转发结果一致，保留自动清理退出1及采样证明边界；未执行测试或访问服务器。

后续限定本机只读归因：同一Node22.15.0在当前受限执行上下文仅对固定候选的一个现有src目录调用
`fs.watch`，已返回EMFILE/watch；没有启动产品或浏览器。`ulimit -n`为1048575，读取内核文件限额
的sysctl被拒绝。不能据此判定系统真实资源耗尽或权限问题已修复，也没有提高限额、改轮询、静态
替换Task11/12开发服务器或重跑完整入口。当前候选Task11/12均沿用原startFamilyApp启动器。

#### 本轮后的剩余验收材料

| 条件 | 当前结论 | 尚需内容 |
| --- | --- | --- |
| 已批准业务/七项P2及索引、存储、smoke修订 | 原关闭与复审记录保留 | 不重复实现或扩建工具 |
| 固定候选与Ubuntu分项 | 0bddeb7e完整源码冻结；§27.39的14–17有效通过 | 不以分项代替连续完整运行 |
| 最新本机工程验证 | 01–11/07b通过；12启动失败 | 先验证本机浏览器及单目录监听的执行权限；不能绕过原断言 |
| 完整发布与18 | FAILED_STOPPED；13/13b/14–18未执行 | 环境可用且获得新一次授权后连续运行；干净检出不冒充18通过 |
| T4依赖 | §24.11已允许人工后续；不阻止合成技术验收 | T4 OPEN、M01–M08 MANUAL_PENDING/DEVICE_PENDING独立保留 |
| T7关闭材料 | 已具备范围、候选、分项和失败证据；尚不满足关闭条件 | 完整证据通过及最终用户批准；现在不称工程证据齐备 |
| Git与真实交付 | 当前仅四份文档增量未提交；HEAD未变 | 提交/推送/PR/合并/部署均无本轮授权 |

按目标中“环境不支持先记录并推进其他任务”的约束，本轮不继续扩建环境治理工具；可完成的材料
核对已推进。环境阻断和完整发布缺口不转换为PASS。DEVICE_PENDING、历史Docker INCOMPLETE_FAILED、
两项非阻断补测、T8/T9及高级恢复/新回收后置状态仍保留。

后续用户批准一次最长30秒的限定本机权限对照。使用同一Node22.15.0、同一固定候选src目录及
本轮已下载的Chromium，在工具受控非沙箱执行上下文中仅检查fs.watch和about:blank：退出0、耗时
1724ms，监听REGISTERED、页面readyState=complete；监听器及浏览器正常关闭，进程组不存在，
stderr为空。未修改系统权限/文件限额/产品代码，未访问业务页面或服务器，未安装或重跑release。
与原受限上下文的单目录EMFILE和浏览器MachPort拒绝相比，证据支持执行上下文为这两个最小操作
失败的原因；不将单目录/空白页成功推广为完整开发服务器或产品浏览器回归已通过。
证据为`release-gate-artifacts/t7-full-run-ww9pzk-2026-10-30/local-permission-comparison/`，包含
一次性检查源码、实际结果及SHA256SUMS；原失败归档和主清单不覆盖。下一步仅需另获一次原预算
完整运行授权，在已验证的本机执行上下文使用新干净目录运行同一0bddeb7e候选，不扩建工具或改
产品/断言。当前完整release仍FAILED_STOPPED、T4/T7仍OPEN，所有历史/真机/后置边界不变。

### 27.41 固定0bddeb7e完整发布验证通过与关闭申请材料（2026-10-30）

用户批准在已验证可用的受控本机执行上下文执行新一次原完整01–18（含07b/13b），不授权提交、
推送、合并或部署。新项目`family-growth-isolated-t7-full-native-trhe5i`、新干净检出，固定SHA
`0bddeb7e18200d3fd9e5879c096dd7229df538a2`；1878文件源码及11项执行绑定冻结。外层执行器只替换
目录/项目身份，完整入口、产品源码、测试断言、监控/清理边界均未变。前置核对原49容器不变，
测试/评审线程无在途执行，固定基础镜像已有，预算及空闲满足原规则。

实际`/usr/local/bin/node run.js`调用原`bash scripts/release-family-gate.sh`，一次连续运行且最终
退出0；原release summary为status=0，外层自动清理退出0。阶段证据如下，不拼接历史分项：

| 阶段 | 本轮实际结果 |
| --- | --- |
| 01–03 | 原安装、lint、文档状态检查通过 |
| 04 | 158套件通过，4805项通过/1项既有跳过，781.576秒 |
| 05、06、07 | Task11正式HTTP 4套件6项；Task12两轮各1套件2项通过 |
| 07b | 自主学习正式HTTP 6套件35项通过，含weeklyReflection |
| 08–10 | 前端安装、57套件739项、构建成功 |
| 11–13 | Chromium准备、Task11浏览器4项/Task12浏览器1项通过 |
| 13b | 54项浏览器通过，含三孩子数学闭环、分龄反思、真实共管代录、周报反馈及未知结果/账号隔离 |
| 14–16 | 实际配置9服务1.9CPU/2816MiB；七个受限串行候选镜像VERIFIED；全新合成副本集、索引/存储/服务预检及正式健康启动 |
| 17 | 原smoke真实HTTP完成，`Family media smoke passed (91 bytes)` |
| 18 | `PASS: working tree is clean` |

Task11/12沿原开发服务器入口；13b显式使用本轮新构建的绝对路径，静态服务实现及8个构建文件哈希
已绑定，不用历史产物或mock成功替代。执行后1878源码/11执行哈希及干净检出不变，七个镜像ID均
唯一并用于本轮启动。本轮浏览器未复现EMFILE/MachPort拒绝；§27.40旧失败及清理退出1不覆盖。

587个监控样本无停止原因；采样活动配置最大1.8CPU/2816MiB，最小主机可用4599750656字节，最大
累计磁盘增量6121328640字节。原起点45669158912字节、累计12GiB及全部停止规则不变，不将采样
概括为任意时刻证明。远端监控组停止已证明；原容器/卷/网络/镜像检查全部通过，本轮Compose运行
资源已移除。新增26个停止builder、2匿名卷和7镜像清单条目按批准保留继续计费，不自动清缓存。
1507文件生成密钥扫描无匹配，凭据删除、两条转发取消及socket最终不存在均留证。

证据：`release-gate-artifacts/t7-full-native-trhe5i-2026-10-30/RESULT.md`、完整阶段日志、源码/
执行冻结、构建文件摘要、候选镜像记录、预算/停止/收尾及合成浏览器产物。独立复核结论单独记录，
不将主执行方的一次真实运行描述为独立第二次服务器运行。

独立复核（Boyle，2026-10-30）通过：核对20个实际阶段连续性、07b/13b实际业务断言、
11项执行/1878源码/8项构建哈希、1459项构建上下文、七镜像身份，以及587个样本和限定收尾，
未发现本轮证据范围内阻断项或通过误称。仅本地证据读取与复算，没有第二次服务器执行。
04中1项既有跳过为受kubectlAvailable控制的TC-T5-DEPLOY-002，不计为通过；最终外层退出0
来自主执行会话终态及final-summary，不以收尾前result替代。详见同目录REVIEW-RESULT.md。

#### 限定合成工程关闭申请

| 条件 | 结论与边界 |
| --- | --- |
| T7业务、七项P2及相关修订 | 既有批准关闭有效；本轮完整回归覆盖，没有新业务改动 |
| 固定候选、14–17及完整发布 | §27.39分项、§27.41连续完整运行及收尾具备；两项计划验收可标记完成 |
| T4依赖 | §24.11允许人工后续，不阻止限定合成技术验收；T4仍OPEN，M01–M08人工及DEVICE_PENDING不连带关闭 |
| 依赖风险 | 原npm安装报告根48项（24 high/2 critical）、前端73项（37 high/4 critical）；未独立做可利用性判定，不表示安全发布许可 |
| 历史与后置 | 历史Docker INCOMPLETE_FAILED及所有失败保留；T5-NB-001/002 OPEN_NONBLOCKING、T8/T9及高级恢复/新回收REMAINDER_DEFERRED不变 |
| T7总门禁 | OPEN；证据复核后由用户明确批准，不能因完整脚本通过自动关闭 |
| Git/部署 | HEAD不变，四份文档增量未提交；无推送、PR、合并或真实部署授权 |

本轮没有服务器软件安装、原服务变更、真实数据/NAS访问或配置放宽；真机与真实部署仍需另行参与。

### 27.42 T7 限定合成工程总门禁批准关闭（2026-10-30）

用户明确批准：“T7 限定合成范围工程总门禁关闭”。当前总表及 §27 当前权威声明同步为
APPROVED / CLOSED / ENGINEERING_SYNTHETIC_ONLY。本次不是再次执行 release，也不产生 Git 或部署授权。

关闭对象为固定候选 `0bddeb7e18200d3fd9e5879c096dd7229df538a2` 的孩子反思、真实家长代录、
周报反馈、未知写入恢复及账号隔离工程交付，以及原完整01–18（含07b/13b）限定合成验收。
实现与七项P2复评见 §27.8，后续修订及连续完整运行和独立证据复核见 §27.11、§27.19、§27.41。
最终执行/收尾退出0；后端4805通过/1既有跳过，不把跳过写成通过。

绑定证据归档 `release-gate-artifacts/t7-full-native-trhe5i-2026-10-30/`：RESULT.md、
REVIEW-RESULT.md、阶段原日志和 SHA256SUMS（1607文件）；清单本身SHA-256为
`8cd954959daa2cfdf382f5cb1b3c89ccab452bc927185a7a8496aa446b0884c9`。
归档中的OPEN/待批准是运行和复核当时快照，不改写原归档或其哈希；本节记录后续用户关闭决定。

- T4 保持 IN_PROGRESS / OPEN，M01–M08人工验收及 DEVICE_PENDING 不连带关闭。
- 历史失败、Docker INCOMPLETE_FAILED、依赖安全告警及既有跳过事实保留，不宣称历史全绿或公开发布安全。
- T5-NB-001/002 OPEN_NONBLOCKING、高级恢复与新回收 REMAINDER_DEFERRED 保留。
- T8/T9仍NOT_STARTED；真实启用、备份恢复、四周价值验收未完成，本次不启动后续任务。
- 缓存仍RETAINED_NOT_AUTHORIZED并计入原磁盘预算；本次不执行清理或任何服务器操作。
- 不提交、推送、PR、合并或部署。工作区内关闭记录与状态校验增量待后续单独授权提交。

状态校验沿用现有check-family-docs及familyDocumentationGate测试，保护当前关闭状态唯一、
批准/合成范围/候选绑定，以及真机、历史失败、非阻断、后置和Git/部署限制；旧过程快照不作当前状态。

本次关闭增量验证与评审：

- 先更新T7反例但尚未更新当前声明/校验时，定向T7测试退出1：23失败、15通过、248项因名称过滤未执行；
  原因是新批准的关闭标记尚不存在，属于本轮红灯，不是产品完整回归失败，不覆盖§27.41运行证据。
- `/usr/local/bin/node scripts/check-family-docs.js`退出0，388契约fixture及38需求检查通过。
- `/usr/local/bin/node node_modules/jest/bin/jest.js --config=backend/jest.family-common.config.js --runInBand --coverage=false --runTestsByPath backend/common/deployment/__tests__/familyDocumentationGate.test.js`
  退出0：1套件、286项全部通过，无跳过，34.004秒。
- `/usr/local/bin/node node_modules/eslint/bin/eslint.js scripts/check-family-docs.js backend/common/deployment/__tests__/familyDocumentationGate.test.js`
  退出0；`git diff --check`退出0。原1607文件归档及清单摘要重新核对一致，没有重写旧证据。
- 自查确认仅6份文档及状态校验/测试共8文件增量，业务代码、release入口和产品断言未变。
- Boyle独立只读复核通过：当前状态、批准/候选绑定、T4及保留边界一致，反例替换有效且仍要求抛错，
  未发现实质问题；该复核不冒充独立测试重跑。本次没有服务器执行或Git写操作。

### 27.43 T7 Git 交付授权（2026-10-30）

用户随后明确要求“合并提交推送 github”。授权在完成范围、敏感信息和证据检查后，将T7提交
推送专用分支，创建PR并核对最新SHA的CI，通过后以merge commit合入main，再核对合并后CI。
当前Git声明更新为MERGE_AUTHORIZED / NO_DEPLOY；§27.42及旧记录中的未授权是历史快照。
本授权不允许部署、删除分支、改写历史、清理缓存或关闭T4/真机/后置事项。T7限定合成关闭不变。
合并完成状态以PR和Git提交记录为准，本授权记录不预先声称CI或合并成功。

提交前范围核对：origin/main是本分支祖先，领先5个已验证T7本地提交；本轮另有8文件关闭/
授权状态增量。115个变更文件没有新增AI/K12文件、工作流部署修改或受版本控制的原始
release-gate-artifacts。常见私钥/GitHub凭据/AWS凭据/JWT/带密码连接串扫描未发现匹配；
这只是限定扫描，不宣称全面安全审计。原始日志和媒体保持本地忽略归档，不强制加入提交。
全分支`git diff --check origin/main`报告165条格式提示，全部来自9个已冻结的历史.patch文件
（包括补丁空白上下文前缀），不为消除格式提示改写补丁或哈希；当前关闭/授权增量检查通过。

### 27.44 T7 公开交付脱敏候选（2026-10-30，待复审）

PR #35推送后独立复核发现证据内的环境身份信息。未发现真实凭据或孩子数据；用户选择
“先脱敏交付历史，再评审合并”。当前Git状态因此收紧为SANITIZED_REVIEW_PENDING，
不沿用§27.43自动继续推送/合并。原分支、未提交修订和完整原件仅本地保留，不强推或删除远端。

从main `7d519d20`重建完整交付，不继承原六个T7提交。仅九个证据文件替换本机/服务器home标识
及服务器登录目标；原件与公开副本的摘要映射、适用边界见
[公开脱敏说明](evidence/t7-public-redaction-2026-10-30/README.md)。旧JSON中的哈希仍指原件，
公开patch是脱敏表示，不声称其能复现原字节身份；原始失败与成功证据不改写。
T7限定合成工程关闭、T4 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项非阻断及后置不变。
既有main历史路径未被本轮清除；旧公开分支/PR及GitHub缓存也尚未移除，需要另行明确处理。

本地验证：文档状态检查、287项现有文档门禁测试及全仓lint通过；九组原件/副本摘要与115文件
原始快照一致，业务源码/产品断言/运行配置/发布入口未变。独立只读复核通过，发现的临时依赖
符号链接在提交前已移除且未暂存；未修改原依赖或忽略规则。详见公开脱敏说明的验证记录。
本地候选只包含main基线加一个完整脱敏交付提交，供用户复审；本节不预先声明新SHA的CI通过。

### 27.45 PR #35 合并交付（2026-10-30）

用户后续明确批准先评审并合并 PR #35，再启动 T8-1 只读盘点。§27.44 保留原授权时点，不覆盖原件。
脱敏头提交 9593d2890147c41eb3e4e87d07db16196ec760c0，经核对九组原件/公开副本哈希及新 SHA CI，
转 Ready 后用 merge commit 合并为 ff56e251cd0384feb26ed9cde158c2790ac7345f。
[main CI](https://github.com/mflyn/LMS/actions/runs/40988085277) 的 Family Regression 通过（14m50s）：
后端 158 suites/4825 tests、前端 57/739、07b 6/35、浏览器 4+1+54、原媒体 smoke 91 bytes；
完整发布门禁及证据上传成功。性能/安全/镜像发布/部署条件任务 SKIPPED，不作为专项通过。
源分支和本地原始历史保留，未部署；不声称 GitHub 历史引用/缓存已彻底清除。

## 28. T8 本地备份准备（2026-10-30）

**T8 scope:** LOCAL_PREPARATION_ONLY
**T8 gate:** OPEN
**T8 approval:** LOCAL_IMPLEMENTATION_APPROVED
**T8 server execution:** NOT_AUTHORIZED
**T8 Git:** BRANCH_PR_ONLY / NO_MERGE / NO_DEPLOY
**T8 independent review:** LOCAL_PASS

用户已批准只读盘点及最小方案后的本地修订/验证，不包含安装、挂载、停止服务、真实备份、恢复或部署。
T8-1 元数据观察已进行：事务拓扑、核心索引、目录权限与运行源码抽样可核对；不等同于业务数据预检、
一致性备份、持久化或真实恢复验收。真实主机身份/地址、凭据及业务内容不进入公开证据。

本批复用现有 Jest/文档门禁，新增只读 `scripts/check-family-backup.js` 和永久反例；
修订 [Ubuntu 指南 §7.4](../deployment/local-ubuntu-deployment.md#74-数据备份)，补独立删除日志、
全站停写、精确 NAS 来源、完整清单、失败保留及固定快照恢复。撤下自动覆盖暂存、退出删除和 prune 示例。
前置检查仅表示两次观察通过，不能证明外部写入者已排除，也不产生任何备份或恢复成功证据。
本批没有备份采集/上传/恢复执行器；这些真实流程的失败传播仍需后续合成演练，不能用前置单测冒充。
验证、自查与剩余边界见 [本地准备记录](evidence/t8-local-preparation-2026-10-30/README.md)。

本地独立复核发现保护根子挂载遗漏和最终 Mongo 状态未复验两项 P2，修复后 14 项永久反例由红转绿。
独立复验 2 suites/381 tests 通过，并补查 19 项内存断言；两项缺陷已关闭，未发现新增可复现 P1/P2。
公共回归 49 suites/1330 tests 通过；最初沙箱写日志失败与各轮红灯证据保留，不冒充一轮全绿。
LOCAL_PASS 只表示本地修订复核通过，不是 Linux/NAS 集成、备份恢复验收或服务器执行授权。

T4 OPEN、DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、
高级恢复/新回收 REMAINDER_DEFERRED 保留；T9 NOT_STARTED。本批待用户验收，T8 总门禁仍 OPEN。

### 28.1 NAS 暂缓后的本机合成归档预演（2026-10-30）

用户确认 NAS 尚未准备，要求先不做 NAS、推进下一步。本次仅本机合成数据的真实工具往返，
不将该指令解释为服务器执行、安装、挂载、真实备份、提交或部署授权。
新增显式运行的 `backend/common/deployment/fixtures/familyLocalBackup.drill.js`，不加入默认 CI，
不添加生产备份/恢复框架。前置检查仍要求真实 NAS，不增加本地目录冒充 NAS 的绕过选项。

现有本机 MongoDB 8.0.10、Database Tools 100.12.1 和 tar 完成全库 `--oplog --archive` 导出、
新临时副本集 `--oplogReplay` 恢复及两类文件归档往返。合成 BSON、索引定义和唯一约束、文件字节
经过验证；缺少日志归档、等长字节损坏、真实损坏归档和 dump 输出失败被拒绝。当前 5 项通过。
首轮错误故障注入 3 passed/1 failed、第二轮索引枚举顺序误报 1 passed/3 failed 保留，修正及
排序保护反例没有削弱复合键顺序或唯一性检查。详情及独立复核状态见本地准备记录的本机预演节。
独立审查另发现停止 false 返回被忽略、异步启动晚续两项收尾 P2；修复后 7 项永久反例及
独立重跑通过，两项代码缺陷关闭。修复后真实工具用例再次 5/5 通过，不改原失败断言或增加超时。

此为传输层合成样本，不是产品模型、正式权限、原命令恢复/发星或有效删除证据重放验收。
与 Ubuntu MongoDB 6.0.28 的兼容性未验证；未运行 Restic 或 NAS 上传。RPO/RTO、异机恢复、
真实部署、DEVICE_PENDING 与 T4/T8 OPEN 均不因此关闭。所有本轮实例已停止，合成证据保留。

### 28.2 本机恢复后的正式 HTTP 业务验收（2026-10-30）

用户授权将本机恢复结果接入既有正式应用验收路径；删除恢复依赖后置能力时只报告阻断。
新增显式 `familyProductRestore.drill.js`，复用原 common Jest、正式 Gateway/homework/resource/progress
工厂及原启动预检，enabled、cleanup=false；未改业务代码、正式配置或恢复装配。
使用新生成的合成家庭、三张不同图片和临时库，真实 dump/oplog、文件归档恢复到另一空副本集。
目标库不执行 createIndexes/修复；恢复前后 canonical BSON、复合索引 key 顺序及 options 均比较。

当前修订后 6/6 通过：已确认作品/反馈及图片恢复可读、已确认不可修改；原 actor 恢复丢 commit 响应的
持久命令，同 UUID 的另一 actor 历史终态不串用；完整引用/绑定代次正确，重复发布及发星不重复；
旧审核版本被拒绝、首次共管审核不改写；未登录/过期身份/兄弟姐妹/跨家庭和恢复后的实时撤权仍拒绝。
正常隐私删除后旧链接不可读，教学与奖励状态不变。无新 UUID、无伪造成功响应、未降级 legacy。

独立审查发现工具结果晚于最终报告、并发 HTTP 关闭早报、索引对象比较漏掉复合 key 顺序三项夹具 P2。
7 项永久反例由 6 failed/1 passed 到 7 passed，修复后真实演练再次 6/6 通过；独立复核及摘要见
[本批证据](evidence/t8-local-preparation-2026-10-30/README.md#本机正式应用恢复验收)。保留各轮失败，不冒充一轮全绿。
独立复核重跑 7 项及文档门禁通过，并核对当前候选/结果摘要；三项夹具 P2 关闭，未发现新增可复现
P1/P2。相关最终回归 4 suites/395 tests 通过。独立复核只审阅真实演练证据，没有另跑真实实例。

**删除前备份安全恢复仍阻断：**正式删除写 v1 日志；独立只读严格恢复检查返回
`LEGACY_USER_DELETION_EVIDENCE_INSUFFICIENT`。正常 enabled 的历史 v1 兼容不是严格恢复许可。
未执行 v2 恢复写入或把删除前快照开放给用户，未接入后置 D2b/D3/D4/E；维护工厂拒绝读取为 503。
这不是自动恢复隔离编排的证明，也不关闭 TC-SL-PRIVACY-005。

四个服务使用真实 HTTP、同一临时 Mongo 连接；身份由测试签发真实 JWT，没有启动 user-service 或测试
登录/PIN。显式调用预检后使用工厂，不是 OS 服务启动/重启、浏览器或实际家庭环境验收。
NAS、Restic 上传失败传播、目标 Ubuntu MongoDB 兼容和 RPO/RTO 均待验证；T8 OPEN、T4 OPEN、
DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、两项非阻断补测及 REMAINDER_DEFERRED 保留。
没有服务器操作、安装、真实数据、Git 提交/推送/合并或部署。

### 28.3 本地交付验收与整理（2026-10-30）

用户要求先验收并整理当前 T8 本地交付。本轮结论为 LOCAL_TECHNICAL_ACCEPTANCE_PASS，
只接受 §28–§28.2 已实现的本地准备与合成验证，不关闭 T8 总门禁、不新增服务器或 Git 授权。
完整 16 文件范围及配套 manifest、33 项摘要核对、29 份私有原始证据副本见
[本地交付清单](evidence/t8-local-preparation-2026-10-30/README.md#本地交付验收与范围清单)。
本轮修正两处当前 T7 导航仍称待合并的陈旧文字；业务、检查入口与演练源码未修改。
定向 4 suites/395 tests、lint、文档状态及链接/diff 校验通过；独立文档轻量复核通过。
没有重跑真实恢复实例或全量发布，原演练成功/失败结果分别核验并保留。

删除恢复 `LEGACY_USER_DELETION_EVIDENCE_INSUFFICIENT`、NAS 暂缓、Ubuntu/登录/浏览器/真机、
RPO/RTO 和回滚验收未完成。T4/T8 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、
两项非阻断补测、REMAINDER_DEFERRED 与 T9 NOT_STARTED 保持。本地证据副本不等于异机备份。

### 28.4 T8 专用分支交付授权（2026-10-30）

用户明确授权将本批提交推送至 GitHub 专用分支、创建 PR 并检查 CI。使用 `codex/t8-local-delivery`，
基于当次核实的 `origin/main`；不合并、不部署、不执行服务器操作。§28–§28.3 的禁止 Git 文字为
此前授权时点，原验收证据不改写。T8 OPEN、删除恢复 blocker、真机和所有后置义务不因 Git 交付关闭。

原 17 文件冻结候选及 manifest（SHA-256 `e33209c785c853837dbac8b99dce878ed9e460a72c66029b496302a7e3792ffa`）
已精确保留在私有忽略目录。公开候选只同步本次授权状态、对应文档反例及清单哈希，不修改备份检查或
真实演练逻辑。原始结果、日志、数据库、媒体、配置和私有来源清单不提交；公开仓库只接收源码与脱敏摘要。
CI 以 PR 最新 SHA 的实际结果为准，本节不预先声明通过，也不将条件跳过任务计为专项验收。

提交前复验：定向 4 suites/395 tests 通过，0 failed/0 skipped；结果 JSON SHA-256 为
`d9a2cc5129adc92b554026380173f63865ea94be208cc525a3034df1add979c6`。
全仓 ESLint、文档状态与 diff 校验通过。授权状态增量独立只读复核未发现新增 P1/P2；
该复核不冒充真实恢复重跑，历史实例证据与原候选继续保留。

### 28.5 不依赖 NAS 的本机认证恢复补验（2026-11-03）

用户明确授权本地合成夹具与文档修订；不改业务实现、不访问 NAS/服务器、不提交推送或部署。
在已合并 `4655d30f` 上扩展原正式恢复夹具，接入真实 user-service；恢复后清空会话并重新登录，
用正式 JWT 验证原命令恢复、作品/审核、三孩子隔离、错误凭据及 PIN 重置。原六项保留，最终正式
恢复十项通过；归档五项通过，合并显式执行 2 suites/15 tests，17.203 秒。
归档预演实跑发现同步 restore ETIMEDOUT 后等待，限定停止自有工具并保留 5 failed/9 passed；
修订为复用已有异步工具 owner，沿用 30 秒超时配置并显式使用 SIGKILL；两个预期负向工具场景
要求 code/status=1，其他异常仍判失败，不削弱断言。
本轮独立审阅提出 users 集合过宽豁免 P2 和真实旧 token 写入补测 P3，已补限定字段比较、五种永久
比较负例及旧会话 complete/recover 拒绝。独立只读复核通过，两项测试保护问题已修复；
复核未重跑真实实例，最后文档/收尾定向 4 suites/402 tests 为开发复验；不提前关闭 T8。

源码、候选补丁、逐轮证据哈希及剩余发布条件见
[T8 本机补验](evidence/t8-nonnas-20261103/README.md)。正式应用仍共用临时连接，不冒充独立容器或浏览器；
NAS/Restic、目标 Ubuntu、浏览器/真机、RPO/RTO、回滚和真实发布尚未验证。
`LEGACY_USER_DELETION_EVIDENCE_INSUFFICIENT` 仍阻止开放删除前快照，未运行高级恢复 writer。
T4/T8/AI-1 OPEN、DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、两项非阻断补测、
REMAINDER_DEFERRED 和 T9 NOT_STARTED 不变；原 §28–§28.4 和 §29.34 历史结果不覆盖。

### 28.6 本机恢复后的真实浏览器闭环（2026-11-03）

用户授权优先补本机页面验收，不等待 NAS；仅修改合成夹具/测试/证据文档，不改业务实现、不部署。
源库真实 dump/restore 到新空副本集并核对完整快照后，生产前端构建经七个正式应用工厂真实 HTTP
完成孩子 PIN 登录/退出重登、发现原命令并恢复、家长查看旧版本、孩子修改、409 拒绝后重新审核、
孩子刷新回看。图片实际字节与源摘要一致；原 actor/operation/媒体代次、审核版本 `[1,2]`、共管
首次确认及单条账本均有断言。两引擎跨标签切换后迟到请求在网络层完成、随后私有视图仍为空，
不扩大为应用回调消费或无瞬时闪现证明。兄弟姐妹拒绝及原十项 HTTP 安全场景保留。

当前同候选 WebKit/Chromium 各 11 项通过，浏览器默认关闭分支 10 项通过，support 11 项通过；
前端构建和四文件 ESLint 通过。独立只读复核提出的迟到响应证据和超时收尾两项 P2 已补齐、复核通过；
新增四项 owner 永久反例。复核只读代码和原始报告，不冒称独立实跑。
提醒默认初始化快照失败、WebKit access-control 失败、新等待误拒绝缓存 304 的失败全部保留；
等待初始化响应不放宽零 pageerror/指定路径以外零 console error 断言，不宣称长期稳定性已证明。
源码冻结、逐轮证据及剩余条件见[T8 浏览器补验](evidence/t8-browser-20261103/README.md)。

本轮仅 macOS 合成恢复与触控尺寸模拟，DEVICE_PENDING；NAS、目标 Ubuntu、异机恢复、RPO/RTO、
停写/回滚仍待验。严格删除恢复的 `LEGACY_USER_DELETION_EVIDENCE_INSUFFICIENT` 阻断保持，
不扩展高级恢复或新回收。T4/T8/AI-1 OPEN、历史失败、Docker INCOMPLETE_FAILED、两项非阻断补测
及 REMAINDER_DEFERRED 不变。未提交、推送、合并、调用模型或访问服务器/NAS。

### 28.7 当前 main 的 T8 本地收口候选（2026-11-04）

核验前序64件认证、126件浏览器归档及冻结源码，保留原失败；基于main `a4f051e26f3514da051910a3495e11b149a32c45`
重新构建前端并串行复验。独立审查发现迟到attach后的close失败可能误报收尾成功P2，已仅修改helper与单测，
红灯1失败12通过、绿灯13通过；独立单测13通过。修订后Chromium/WebKit各11通过、归档/HTTP共15通过。
这些浏览器实跑是开发验证，独立复核不冒称独立浏览器复验；同版本合成备份往返不代表跨版本升级恢复。
候选、证据、分组清单见[收口记录](evidence/t8-closeout-20261104/README.md)。P2 FIXED_REVIEWED / USER_ACCEPTANCE_PENDING，
本批待用户验收及另行Git交付授权，T8 OPEN / RELEASE_NOT_READY；真机、NAS、目标Ubuntu、删除恢复及RPO/RTO等条件不变。
AI-1本地文档增量与T8分开，AI-2合并后状态仅更新当前入口；历史冻结、未关闭和后置状态保留。

2026-11-04后续用户明确批准本批T8本地收口：ACCEPTED / USER_APPROVED / LOCAL_SYNTHETIC_ONLY；
迟到浏览器关闭失败传播P2 CLOSED / USER_APPROVED。上方待验收描述保留为送审快照。
绑定原5文件累计补丁`8a9831bc8fb51dc5905998fe6266ec21952990815c32abf1ebf54ecd0c1b66ee`及原97件/追加27件索引，
本轮复审重新核对全部归档和补丁，实际13项单测0.521秒通过；开发双引擎、HTTP及408项证据仅核验、不冒称重跑。
详见[批准及复验记录](evidence/t8-closeout-20261104/README.md#用户批准及本轮复验证据)。
AI-2合并后状态及三组交付边界不变；T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
历史失败、非阻断补测及后置范围保持。本次只更新文档，不调用模型、不提交推送或部署。

2026-11-05用户另行授权将已验收T8增量从最新main分离为专用分支/Draft PR，见
[公开交付范围及验证](evidence/t8-closeout-20261104/public-delivery.md)。不包含已合并AI-3或独立AI-1/AI-2文档增量；
此前禁止Git写入的记录保留为历史。本次不合并、不部署、不调用模型，T4/T8/AI-1 OPEN及后置范围不变。

## 29. AI-1 最小接入设计候选（2026-10-31）

本节及§29.1保留当时状态；2026-11-01复审归档与当前任务盘点见§29.2。

用户同意三项方向：受限单 Provider、同孩子任务/错题的家长确认纯文字、保留原文的人工修订新版本。
本轮只授权设计/API/测试稿和自查后提交评审，不授权业务编码、模型调用、Git 提交推送或部署。
[设计](../superpowers/specs/2026-10-31-family-ai1-minimal-design.md)、[API](../api/family-ai1-api.md)、
[测试方案](family-ai1-test-plan.md) 共同构成 AI1-MIN-1 候选。

| 项目 | 当前状态 |
| --- | --- |
| AI-0 Provider 结论 | CONDITIONAL_CONTINUE_PROVIDER_SCOPE；家长确认人工修订后可备课，不代表完整页面/Agent/K12 |
| AI-1 方向选择 | 用户已确认；只授权设计落文 |
| AI-1 详细设计 / API / 测试设计 | READY_FOR_REVIEW |
| AI-1 实现与永久用例执行 | NOT_STARTED / NOT_EXECUTED |
| AI-1 独立评审 / 总门禁 | PENDING / OPEN |
| AI-1 付费验证 / 外部部署 | NOT_AUTHORIZED；AI-0 预算不转移 |

费用预留、共享家庭额度及跨期未知占用、实时权限、原 actor/映射恢复、人工修订新版本和精确审核 CAS
均有待实施永久反例；现有 Tutor v1 schema 保留，不伪造最小 profile 机器校验已完成。
AI-0 原始错误/修订及用量证据保留本地；本节不是重新执行或独立复验。
作者自查已补齐三个契约歧义：全局发送槽跨 worker/租约仍受 unknown 约束；每个 Cycle 仅一个 Job、
终态失败不可换 key 原地重开；远端 status/result/usage/sendClaimed 必须满足闭合组合。
相关场景已写入测试方案，28 项均为 PLANNED / NOT_EXECUTED，不冒充永久反例已经运行。

本地文档验证：首次 `npm run docs:family:check` 因本 worktree 缺少 dotenv 退出 1；
通过 `NODE_PATH` 指向原项目已有 node_modules 后，原命令退出 0（Node v26.9.0，仅静态文档校验，
不是规定 Node22 产品运行验收），未安装依赖/修改 lockfile。输出为 23 基线文档、4 自主学习文档、
16 契约探针、35 价值门禁探针、8 旧 AI 文档、22 旧 AI 契约、388 fixture cases、38 需求通过。
旧校验器没有验证新的 ai1-min-v1 字段/状态语义；新三稿以作者一致性自查和本次评审为依据。
另对本批 9 份 Markdown 进行路径、代码围栏、JSON 示例、尾空格及测试 ID 重复检查：
356 个本地文件/目录目标、68 个 JSON 示例、28 个唯一测试 ID 通过；路径检查不等于所有锚点验证。
`git diff --check` 通过。未运行业务测试/浏览器/外部 Provider；未产生独立评审通过或门禁关闭结论。

T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING、高级恢复/新回收 REMAINDER_DEFERRED 全部保留。
不因本次设计关闭其他门禁，不自动启动 AI-2/3/K12-1，不将后置能力记为完成。

### 29.1 首轮三项契约缺口修订与文档复审（2026-10-31）

用户授权修订首轮复审的1项P1、2项P2，补测试设计后复审；仍仅本地文档工作。
本次只修改设计/API/测试方案及本节，不改业务、机器schema或旧fixture，不执行模型、Git写入或部署。

| 问题 | 修订及对应待实施用例 | 本轮结论 |
| --- | --- | --- |
| AI1-R1 / P1：恢复旧accepted可再次claim | 恢复隔离优先于accepted/sending/旧终态及空库；PUT/GET拒绝提供可发送/可结算依据，worker准入前阻断；不只限制退款；AI1-RECOVER-06/07/08 | 文档缺口已修正；未证明运行时行为 |
| AI1-R2 / P2：预留后延迟发送未重新核价 | 固定sendNotAfter和原授权上界，本地发送/恢复、远端claim及transport前复核；未发送CAS胜出才释放，已claim/未知不退款；AI1-BUDGET-07/08/09 | 文档缺口已修正；未实施计费验证 |
| AI1-R3 / P2：math与现有自由文本学科不兼容 | ai1-subject-alias-v1精确映射数学/math，保留来源原值，拒绝未知/模糊值，不信任客户端覆盖；AI1-SCOPE-03 | 文档缺口已修正；未实施来源集成 |

本轮作者修订后文档复审：上述三项在设计、API状态/错误/持久字段和测试方案之间一致；
未发现新的阻断性契约矛盾。另核对未发送拒绝与claim竞争、恢复隔离与旧终态重放优先级、
正常连续重启/报价过期后历史成功读取/中文数学来源正向对照，未靠全部拒绝代替恢复或兼容。
对任意未声明存储回滚的自动识别不作能力承诺；已恢复或连续性无法证明时保持禁发，
解除恢复隔离/灾备重启仍不在AI-1本期范围，不扩建高级恢复工具。

验证：复用原项目已有node_modules，原 `npm run docs:family:check` 退出0，
旧22份AI契约和388个fixtures继续通过；`git diff --check`退出0。
三份候选的9个本地引用目标、1个JSON示例、代码围栏/尾空格及35个唯一测试ID检查通过。
测试数量由28增至35，只增加测试设计；全部PLANNED / NOT_EXECUTED，未做业务、HTTP、浏览器或变异执行。
此前dotenv失败和原28项检查结果保留为历史，不改写成当前35项已运行。

此为修订后的作者文档复审，不冒充独立运行复验或用户批准。AI-1仍READY_FOR_REVIEW / DESIGN_REVIEW_PENDING，
独立评审PENDING、总门禁OPEN；AI-0人工审核限制、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、历史失败、T5-NB-001/002 OPEN_NONBLOCKING及REMAINDER_DEFERRED均不变。

### 29.2 三项修订复审结论归档与任务盘点（2026-11-01）

用户要求“记下来任务盘点一下”。本次将上一轮只读文档复审结论归档，不把该要求解释为
详细设计批准、编码、模型费用、服务器操作或Git提交推送授权。

**归档结论：DOCUMENT_REVIEW_PASS。** AI1-R1（旧accepted恢复后重复发送）、AI1-R2（延迟发送报价）、
AI1-R3（数学学科别名）三项修订在设计/API/测试方案中闭环；复审未发现新增阻断性契约问题或范围扩大。
该结论只解决文档审查意见，不是运行缺陷修复证据。35项用例仍PLANNED / NOT_EXECUTED，
实现NOT_STARTED；用户设计批准/编码授权待取得，AI-1总门禁OPEN。
上一轮实际执行原文档检查及diff检查通过，三稿9个本地目标/1个JSON示例/35个唯一用例ID检查通过；
这些静态检查不替代新契约行为验证，也不冒充独立HTTP/浏览器/模型复验。

| 当前轨道 | 已有结论 | 剩余任务及进入条件 |
| --- | --- | --- |
| AI-0 | 单Provider三组小样本，家长确认人工修订后可备课，有条件继续 | 保留原文/错误/人工修订；AI-1工程验收前核对并归档脱敏摘要；不追加调用，不宣称Agent/K12或教学效果验收 |
| AI-1 设计 | 三项方向已确认，三项契约修订文档复审通过 | 用户批准详细设计/API/测试方案并明确编码授权；不要求每个内部小步骤重新审批 |
| AI-1 A批 | 未开始 | 版本化闭合schema/fixtures、最小本地模型、实时权限、费用预留事务、人工修订/审核CAS及模拟闭环；补对应永久反例，不调用模型 |
| AI-1 B批 | 未开始 | 受限持久operation HTTP、发送/报价/恢复隔离、未知结果收敛与故障注入；替身结果标明，外部服务改动/部署单独授权 |
| AI-1 C批 | 未开始 | 家长任务/错题双入口、完整输入和费用预览、候选修订/审核、原actor重登恢复及账号隔离；不做孩子学习包 |
| AI-1 D批 | 未开始 | 正式HTTP/浏览器合成闭环、受影响回归、自查/聚焦评审及证据归档；真实DeepTutor/付费Provider与替身分开验收，付费需重新核价限费并单独授权 |
| T4 | 工程/服务器合成证据已归档，整体OPEN | M01–M08人工/真机、负责人确认及总门禁验收批准；不因后续任务完成自动关闭 |
| T8 | 本地准备及限定合成恢复已验收，总门禁OPEN | NAS暂缓；真实采集/上传失败传播、目标Ubuntu兼容、登录/浏览器/真机、隔离恢复及回滚、RPO/RTO待验；删除前备份恢复受v1证据不足阻断，报告阻断不扩展高级恢复 |
| T9 | NOT_STARTED | T8前提满足后，按原规程准备无干预基线及四周家庭验证；AI辅助与基础观察分开，不补造基线 |
| AI-2 / AI-3 / K12-1 | 未启动 | 分别按原路线及实际家庭价值另行选择/授权；不是本轮AI-1任务 |

本盘点依据本地计划及Gate，不重新核验远端PR/CI/服务器状态。T8此前专用分支交付授权见§28.4，
不以计划中较早“尚无Git授权”的文字覆盖后来的授权；也不据此声明当前PR已合并或CI通过。
当前AI-1文档增量仍在本地工作区，未提交或推送。Git交付不代替业务/设备验收。

建议下一步先批准AI-1设计并授权A批本地无模型实现；A/B/C/D沿用同一设计和既有测试工具，
各批完成自查、聚焦评审及必要修复，不增加审批或测试框架。本次盘点不自动启动任何批次。
实现时分别统计内部HTTP和Provider请求数，避免一层校验缺失被下一层拦截掩盖；
正常重启、有效历史终态和中文数学来源必须保留正向对照。

AI-0人工审核限制、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED保持不变。
本轮文档状态脚本及git diff --check通过；仅验证发送回读和文档，不冒称新增业务测试或独立复评。

### 29.3 AI-1 设计批准与 A 批本地无模型实现（2026-11-01）

用户已明确批准 AI1-MIN-1 详细设计、API 契约、测试方案，并授权 A 批本地实现、永久反例、
测试、自查及独立评审。该批准替代§29.2中“设计待批准/A批未开始”的当时状态，历史记录不改写。
本批状态 A_ACCEPTANCE_PENDING，AI-1总门禁OPEN；不包含B/C/D启动、模型调用、Git提交推送或部署。

交付范围：

- 新增独立 `ai1-min-v1` 闭合schema及六组fixture，接入既有文档校验；旧Tutor v1原样保留。
- homework本地Cycle/Job/Artifact/Command/Reservation/共享Account及发送槽；不新建常驻服务。
- 先实时家长及家庭/孩子授权，再幂等重放；task/mistake窄来源读取边界与精确数学别名。
- 冻结输入/外发预览和价格上界；同事务预留家庭与实验额度、Job/remoteOperationId、Cycle和幂等结果。
- 日期/月/时区变动不清除未知占用；按实际结算期计费；事务失败不留孤立Job/预留。
- 本地模拟候选→人工修订→共管按所见版本审核；原文/hash/派生链及首次审核保留。
- 内部claim/unknown/outcome领域端口仅用于本地模拟组合，无路由、worker、Provider或模型凭据装配。
  `applyOutcome`不是公开/远端协议验证器；B批仍须验证远端凭据、闭合envelope、claim证据和持久恢复。

**验证边界：**真实Mongo临时副本集；来源reader和结果为明确合成替身。没有真实HTTP/浏览器或DeepTutor验收。
Provider完整请求token计数、实际发送、未发送终态释放、报价跨截止点远端竞争、原actor恢复/列表及生产装配仍属B/C/D，
不能以内部模拟端口通过宣称这些能力完成。AI-0原有10元预算不转移；合成价格仅供整数算例。

自查修订：禁用时不先访问来源；同key重放在实时鉴权后直接读原持久结果，来源删除/关闭生成不妨碍历史读取；
Job重放读取当前状态，不返回陈旧reserved快照。补齐缺唯一索引拒绝、共享额度原子性及跨期账本保护。
独立首评提出URL非`://`形式绕过的P2及两项测试保护缺口（首次同命令竞争、无孤立版本断言）。
已补五个URL永久反例，先红灯5失败/15通过，再修复；数学比例/冒号/除法正向样例保留。
两项保护缺口已补首次空记录竞争及按胜者核对版本数、指针、原文hash、状态/首次审核。
第二轮独立复核继续发现中文冒号/方括号紧邻`//`的绕过，新增两项永久反例先红灯2失败/21通过，
再移除网络路径检测的前缀字符限制。最终独立复核判定该P2已修复、未发现新增A批阻断问题；
独立执行契约套件23项通过（Node24.22.1），并以独立规范JSON重算固定JCS摘要一致。
两项测试保护缺口经独立源码复查通过，开发者在Node22.15.0执行最终两个定向套件48项全部通过。
不把独立契约23项、开发48项与跨A/B/C/D矩阵35项混为同一计数。
精确学科别名两项内存变异（只接受math、改为子串匹配）均被反例拦截，仓库源码未改写。

历史失败保留：最初新模块未实现的缺模块红灯、合成User夹具缺username导致15失败、
禁用分支错误优先级导致1失败/14通过、上述URL5项红灯；均未删除或跳过对应测试。
全量首次因worktree日志写入EPERM停止，第二次因旧测试相对node_modules依赖未接通停止；
使用受控本地执行与已有依赖链接后运行原命令，未下载安装、未放宽断言或增加超时。
Node24的早期本地结果仅作开发记录，正式本轮验证使用已有Node22.15.0及Mongo7.0.14。
独立契约复核的Node24与开发Node22分别列明；未声称独立评审运行了全部家庭后端回归。
本批复用已有Ajv，将它及锁文件中相同版本的传递依赖标为生产依赖，不引入第二套验证框架。

最终验证与交付（不覆盖上述历史失败）：

| 验证 | 实际结果 | 结论边界 |
| --- | --- | --- |
| A批两个定向Jest套件，Node22.15.0 | 48 passed，退出0 | 本地领域/契约，不是HTTP或模型验收 |
| 原 `npm run test:family-regression` | 161 passed / 2 failed suites；4980 passed / 2 failed tests；退出1 | 单轮全量不是全绿，原失败记录保留 |
| 两项全量失败归因 | releaseBuildInput/checkGitClean均为PATH命中旧x86 Git，spawn error -86 | 环境问题；不改产品、断言或超时 |
| Node22专用PATH + 本机ARM Git，对两项失败、文档门禁及AI-1重新验证 | 5 suites / 461 tests passed，退出0 | 修正环境后的定向复验，不冒充重跑全量 |
| 独立复核 | 最终契约23项通过；URL P2修复确认；两项测试保护缺口源码复查通过 | 独立Node24与开发Node22证据分别保留 |
| 既有 `docs:family:check` | 23份AI契约/412个fixture及其余基线通过，退出0 | 新三稿链接、结构及APPROVED状态已纳入 |
| 受影响ESLint、`git diff --check`、新文件格式/JSON及依赖锁闭包 | 通过 | Ajv版本未升级；没有安装新依赖 |

候选与证据索引见[本地A批归档](evidence/ai1-a-20261101/README.md)，绑定基线、完整候选补丁和文件SHA-256。
原始运行日志保留本机私有归档，仓库只保存脱敏结果、日志hash、独立评审摘要和源码补丁。
临时依赖链接仅用于验证，收尾移除，不修改原项目依赖目录。
作者最终自查与独立复核未发现新增A范围阻断缺陷；URL P2为FIXED_REVIEW_PASS，批次仍A_ACCEPTANCE_PENDING。
本批不具备“单次全量退出0”证据；不把环境修正后的局部复验合成为历史全量全绿。
尚未执行的B/C/D、真实HTTP/browser、实际Providertoken计数/付费限额及外部持久operation仍待后续授权和验收。

AI-0人工审核/已知错误修订后才可使用、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、历史失败及REMAINDER_DEFERRED全部保留。

### 29.4 A 批验收与 B 批启动（2026-11-01）

用户复审通过并批准 A 批验收；A_ACCEPTED。URL P2、首次同命令竞争及无孤立版本断言两项保护缺口 CLOSED。
本条替代 §29.3 的当时待验收状态，不改写冻结候选、历史失败或其验证摘要。
冻结基线 `1d49abb11580172fa86a7e282cb31588bf682027`；候选补丁 SHA-256
`9af97f1648340a6938597e7f79c950a1f6fce5dbbe89536303afae2fc36d214d`，27 文件及10份历史日志哈希匹配，反向补丁检查通过。
本轮独立复验 Node22.15.0/Mongo7.0.14：A 两套件48项通过；包含两项历史失败、文档门禁和A的五套件461项通过；两者重叠，不相加。
独立原始日志仅存本机：`ai1-a-independent-review-20261101.log`，SHA-256
`3a2c6d3089983b1ff4aef025e24636ccb886bed92143f4627a70ef66f5458951`；
`ai1-a-independent-five-suites-20261101.log`，SHA-256
`a6700ec3524d94c264d44de9c44bb36d361a789fea8ff906ca9c0582d42dff51`。
文档门禁和diff检查通过。历史全量161通过/2失败套件、4980通过/2失败用例、退出1不变；定向通过不是全量全绿。
后续修改文档或代码属于B候选，不要求当前文件继续等于历史A清单；A以原补丁及清单重建核验。

B_IMPLEMENTING：LMS受限operation client、原命令恢复、可靠终态费用处理及本地真实HTTP故障注入。
复用既有Jest/临时副本集和回环HTTP；来源及Provider只用合成替身。DeepTutor外部服务修改/部署另授权，
本轮不得以operation替身通过宣称正式DeepTutor接入完成。AI-1总门禁OPEN，C/D尚未启动。
AI-0人工审核限制、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED保持不变；不调用真实模型、不提交推送或部署。

### 29.5 B 批 LMS 本地候选、自查与独立首评（2026-11-01）

B_LOCAL_REVIEW_PENDING / EXTERNAL_IMPLEMENTATION_PENDING；B批和AI-1总门禁均未关闭。
已完成LMS侧受限HTTP client、持久请求摘要、原actor恢复/发现、可靠失败终态费用处理、
原始32 KiB解析入口和独立签名身份路由工厂；生产server/Gateway没有装配AI-1。
client不继承代理、不重定向/重试；真实模型调用0。临时Mongo副本集和回环HTTP为真实，
来源、远端operation与Provider为合成替身；Mongo协议替身不是DeepTutor实现。
重建LMS/远端HTTP工厂仅证明本地持久映射与查询，不宣称实际进程崩溃/远端worker验收。

作者自查：稳定错误需适配现有AppError；孩子HTTP夹具补完整签名字段；重复unknown不重写费用行。
两条新增红灯暴露halt后旧reserved仍可claim、持久摘要发送后才比较，已修复并保留2失败/58通过的红灯。
新增未知恢复/月底费用/发送前过期等测试与既有A测试共同运行，不删除或跳过A断言。
列表正文保护曾使用短数字子串，随机ObjectId命中造成1失败/84通过；改为精确字段集合和完整正文断言，保留该失败。

独立首评发现P1：已观察远端sendClaimed=true后，后续矛盾failed_not_sent可退款；
以及P2：重新序列化大小不能覆盖原始空白/转义JSON。另指出详情读模型及截止点竞争测试缺口。
修复后持久remoteClaimObserved且在退款事务内检查；重启和并发迟到退款反例保留原预留/槽并暂停新发送。
raw parser须先于通用parser，未验证原字节的写请求拒绝；有空白/Unicode转义超限与错误装配永久反例。
Cycle详情以同一只读快照返回版本链/Job，新增断言；截止点测试用提交前屏障分别强制dispatch/释放胜出。
独立评审发现项已本地修复并复验，状态FIXED_LOCAL_REVERIFY，等待下一轮独立复审，不写成独立复审已通过。
独立评审自行运行领域/client两套件60项通过；其HTTP复验因日志EPERM未获干净结果，单独保留。
开发受控执行使用既有依赖解决日志写入上下文，没有修改日志/权限/测试断言来隐藏失败。
HTTP超限测试又暴露Axios会规范化JSON字符串；固定transformRequest并显式发送原字节后验证，保留1失败/90通过历史。
针对性内存变异验证：移除退款事务的remoteClaimObserved检查，两条P1反例均失败；移除raw parser字节限制，
P2原始JSON超限反例失败（实际201对预期413）。两组均退出1，未选中的用例不计覆盖；未修改源码、未跳过正式回归。
变异后31个候选文件哈希不变，正常8套件回归仍以未变异源码的540通过证据为准。

最终相关回归：Node22.15.0/Mongo7.0.14/ARM Git，8 suites / 540 tests passed，退出0，58.721秒。
范围为AI-1四套件、文档门禁、releaseBuildInput、checkGitClean、learningSource；不是全仓或家庭后端全量。
A历史全量161通过/2失败套件、4980通过/2失败用例、退出1仍保留；不以本批定向通过改写。
受影响ESLint、docs:family:check和diff检查通过；冻结候选与脱敏证据见
[B批本地候选](evidence/ai1-b-20261101/README.md)。

后续阻断：尚未取得DeepTutor现有本地源码及外部服务修改授权，不能实现/验证真实持久operation和worker。
仍缺远端报价/claim/transport截止点、完整Provider请求token上界及重试关闭、存储连续性准入、
专用凭据启用及正式装配；不可用替身的硬编码隔离/计数顶替。已向用户询问本机源码与限定授权，不访问/修改外部服务。
AI-0人工审核限制、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED不变，不提交推送或部署。

### 29.6 B 批本地复审通过及问题关闭（2026-11-01）

用户复审通过并授权本次本地收口：B_LOCAL_REVIEW_PASSED / EXTERNAL_IMPLEMENTATION_PENDING。
远端 claim 矛盾退款 P1、原始 JSON 大小 P2 CLOSED。B批整体和AI-1总门禁仍OPEN；不自动启动C/D。
本条替代§29.5的当时待复审状态，不改写历史失败、原冻结补丁/manifest/verification。
原补丁 SHA-256 `1c7d7707777ef0ee4cf67c9991c5c7d1e416bfda01bf2f8ef4472632c9c25fc9`；
31文件/16历史日志匹配，反向补丁检查通过。独立复验与用户批准绑定见
[关闭记录](evidence/ai1-b-20261101/closure.json)。原始日志本机私有保存，仅归档文件名和哈希。

独立复验：8 suites / 540 tests passed，65.74秒，范围与§29.5相关回归相同，不是家庭全量。
移除claim退款检查，两条永久反例失败；移除raw字节限制，一条HTTP永久反例失败；两组退出1为预期变异结果。
三版本详情额外探针通过，已按本次授权迁入现有ai1Service永久套件，并加强拒绝读取后的AI集合零写入断言。
本次收口增量自查：相同8套件542项通过，退出0，59.725秒；新增详情用例及本地关闭状态保护各1项。
倒置详情版本排序的内存变异触发永久用例失败（退出1），受影响ESLint、文档和diff校验通过。
增量哈希/命令/日志见[收口验证](evidence/ai1-b-20261101/closure-validation.json)，不冒充独立复审或家庭全量。
只新增测试/记录，不改业务实现；原冻结包仍代表复审时的候选，本次增量另记验证，不能要求新文件继续等于旧清单。
真实部分为临时Mongo副本集、Express签名身份路由和Axios回环HTTP；远端operation/Provider仍为合成替身，非DeepTutor。
历史家庭全量161通过/2失败套件、4980通过/2失败用例、退出1不变，不以定向通过写成全量全绿。

#### B 剩余任务与前置条件

1. 先取得DeepTutor 1.7.0本机源码检出路径、固定版本/依赖信息，以及仅本地修改外部服务并用Provider替身验证的明确授权。
   当前没有该授权与可核验源码，不操作现有独立运行环境；不得临时替换为LMS直连模型。
2. 在既有服务内实现/核验受限持久operation：存储事务、唯一remoteOperationId、持久单次claim、终态一致性，
   覆盖真实进程重启/故障窗口，旧accepted恢复须拒绝再次发送；不能只重建替身工厂。
3. 核验现有Provider完整序列化输入计数、输出上限、关闭思考、全部底层重试与重定向；
   接收/claim/transport边界复核报价和sendNotAfter。先无模型测试，无法证明费用上界则保持停用。
4. 完成专用非管理员凭据/路径限制、固定目标与TLS、两端存储连续性和默认关闭准入的合成验证；
   本地可使用合成凭据，不读取或改动真实密钥。真实凭据配置、环境修改、部署或付费调用另行授权。
5. 使用真实LMS client与上述实际远端实现（Provider仍可替身）做HTTP丢响应/重启/终态冲突/隔离及费用验收，
   明确实际与替身范围后再提交B批验收。正式应用/浏览器整体装配属D批，不以本地B记录代替。

AI-0必须人工审核、错误修订后使用，原10元授权不转为AI-1预算；T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、高级恢复/新回收REMAINDER_DEFERRED保持。
本次无真实模型调用、无Git提交推送、无部署；只关闭上述本地缺陷，不关闭B或AI-1总门禁。

### 29.7 AI-1 C 批本地页面与聚焦修订（2026-11-01）

用户持续目标已明确授权LMS本地B/C/D开发与合成测试，替代§29.6当时的C/D启动限制。
C_IMPLEMENTING / C_LOCAL_VERIFYING；B真实远端仍EXTERNAL_IMPLEMENTATION_PENDING，D正式装配未完成，AI-1总门禁OPEN。
用户说明Ubuntu存在DeepTutor源码；尚缺固定源码版本及外部本地修改的明确授权，没有访问服务器或复制运行数据。

本地页面新增任务/错题双入口、手工脱敏输入与完整外发预览、显式费用确认、原命令保存/重试、
本人未完成任务发现、人工修订/批准/拒绝/关闭、版本链回看。无孩子AI入口，不读媒体/OCR，不写源任务或奖励。
原命令按parent/family/child隔离；登出/切换清理损坏暂存，失效重登仅显式续接。响应须验证信封和动作对应关联后才能清命令。
组件测试的API为mock；新增Playwright三用例使用真实构建页面及全部API合成替身，不能当作正式HTTP/DeepTutor验收。

首轮独立评审提出StrictMode存活P1、未核验成功响应误清命令P2、同身份focus丢草稿P2。
三项本地修订先有6条红灯，再通过定向复验；强化所有6类动作关联、真正切换到第二孩子及closed只读场景。
自查补齐已持久修订原因的只读投影与显示（DB及UI分别先红）；结构化错误之外的400/404/409/413不再误清命令（4条先红）。
针对性变异中曾发现迟到成功夹具因字段不完整被响应校验拦截，代次变异未被测试发现；
保留该幸存记录，改用完整合法成功夹具后，移除代次检查会触发永久反例失败。不可仅以退出码代替缺陷断言。

第二轮独立复评还发现非字符串error.code查表可误清命令，以及切孩子用例未断言迟到回调零收尾/零读取。
前者补字符串类型校验及三条先红后绿；后者补finishTutorCommand零调用和detail/cycles/jobs各仅初始一次，
合法迟到结果下将current恒真后测试准确失败。两轮幸存变异和失败均保留，不冒充首次即有完整保护。
最终独立复验2 suites / 49 tests通过（3.484秒）；独立移除类型检查3项失败、current恒真1项失败，均退出1为预期。
上述本地问题修订及聚焦复评通过，不等于C/B批或总门禁验收。

最终开发验证：标准前端test:ci 59 suites / 788 tests通过（46.491秒）；定向2套件49项通过（2.643秒）。
后端四个AI-1套件92项通过（17.743秒）；CI=true前端构建通过；浏览器两入口与丢响应真实刷新三项通过（3.1秒）。
页面在1280/768/390宽度检查无横向溢出；768布局不是iPad真机验收，DEVICE_PENDING保持。
另保留一次误用CRA裸入口导致旧学校版测试失败，以及后端HTTP套件日志目录EPERM失败；
更正为原package.json的test:ci入口和受控本机合成测试上下文后验证，不修改legacy隔离规则或业务断言。
后端定向通过不是家庭全量通过；历史161/2套件、4980/2用例失败快照继续保留。

当前候选与脱敏证据见[C批本地页面快照](evidence/ai1-c-20261101/README.md)，原B冻结包保持不变。
C_LOCAL_UI_REVIEW_PASSED仅覆盖本地页面及聚焦缺陷；正式API装配、真实HTTP/远端、完整35项跨层矩阵、
付费和人工价值验收仍未齐备，不提前关闭C批、B批或AI-1总门禁。
AI-0必须人工审核、错误修订后使用，原10元不转为AI-1预算；T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED保持。
没有真实模型调用、Git提交推送合并或部署；正式服务装配/外部operation、付费与人工价值验收仍待完成或授权。

### 29.8 AI-1 D 批传输与默认关闭装配（2026-11-01）

D_IMPLEMENTING / SEND_ACTIVATION_PENDING；B仍EXTERNAL_IMPLEMENTATION_PENDING，AI-1总门禁OPEN。
本批接入正式 Gateway 与 homework 工厂的公开 AI 路径，不启用发送，不改真实环境配置。
Gateway 原始 JSON 上限32 KiB（解压后），不因清洗数学文本/未知键改变原命令；保留普通鉴权/限流，
不代理内部 operation，剥离调用者专用凭据。homework 正式服务默认 disabled/未证明连续性，
授权记录可读，新建/生成拒绝；普通任务签名不重复消费。只查询收敛/发送启用仍待后续实现，不能冒充回滚完整验收。

作者红灯：Gateway未接入时18项中16失败/2通过；第一次接线4条子路径404，修正边界匹配后18项通过。
扩大压缩/格式/路径和全部命令后，Gateway全13套件73项通过（3.345秒）；共享基础应用/身份2套件6项通过（0.777秒）。
正式工厂测试首次3失败/1通过；实现后发现夹具错误地断言cycle.input，按已批准详情投影改为精确比较preview，
保留两轮失败。最后AI1五套件及启动/计划/生命周期共8套件168项通过（32.691秒），受影响ESLint通过。
Gateway传输测试的业务service为替身；正式工厂测试使用真实Gateway/homework/AI service/临时Mongo，仅历史数据由fixture准备，
没有实际DeepTutor或Provider。不能替代正式全流程浏览器、真实远端或35项跨层矩阵验收。
独立复审复现两项P2：合法分块请求向上游同时携带Transfer-Encoding和Content-Length导致400；
UTF-16可使原文本UTF-8超限但wire未超限，非法UTF-8还可被替换字符静默接受。
永久红灯Gateway3失败/29通过、私有homework合法create编码用例2失败；修复两端严格UTF-8/fatal解码，
转发移除旧编码/分块头并重算长度。作者复验Gateway13套件77项、homework8套件170项通过（3.181/34.779秒）。
独立复验Gateway32项、私有HTTP6项、正式工厂4项通过（1.781/4.546/4.983秒，分别运行），
原探针逐字节比对原文、精确32768/32769、gzip+chunked、真实U+FFFD及401/429顺序均通过。
分别移除分块头清理、两端charset校验和fatal解码的五组进程内变异，各被永久反例捕获退出1，未改源码。
独立复评确认两项修订通过；仅本地问题修复，不等于D/B/AI-1验收。首次独立测试混入日志目录权限错误的证据保留，不计通过。
随后将精确大小/压缩分块及编码拒绝顺序探针固化为5个永久用例，最终Gateway13套件82项通过。
本地候选另记于[本批证据](evidence/ai1-d1-20261101/README.md)，B/C原冻结包不改写。

历史161/2套件、4980/2用例的家庭全量失败保留，不以本批定向通过写为全绿。
AI-0人工审核及费用授权不转移；T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED保持。不提交推送合并或部署。

### 29.9 AI-1 D2 运行态、启动准入与查询回滚（2026-11-01）

D_IMPLEMENTING / EXTERNAL_ACTIVATION_PENDING；B仍EXTERNAL_IMPLEMENTATION_PENDING，AI-1总门禁OPEN。
本批在既有正式homework工厂加入off/query-only/enabled/store-isolated配置；缺省off，无默认模型或预算。
专用凭据与已有服务凭据分离，固定HTTPS目标；回环HTTP仅测试显式允许。运行配置固定于工厂，不提供公开热切换接口。
active工厂必须验证同一正式模型连接、可写副本集及已有唯一索引后才可写入；startServer在队列/监听前检查。
失败不创建索引，关闭本次新建DB连接、保留借用连接，错误脱敏；active不接受替代app/factory绕过预检。
连续性/profile配置是操作员前置声明，不是远端存储或Provider正确性的自动证明，不能替代真实启用验收。

正式Gateway/homework/AI service/临时Mongo及HTTP为真实实现；远端仅协议替身，无实际DeepTutor或Provider。
已验证完整预览与实际messages一致、任务数学别名、一次生成原命令重放、共管修订和旧版审核冲突、
按新版批准及首次审核重放、重建后双版本回看、孩子拒绝、原Task全快照不变。
丢PUT响应后unknown保留映射及费用；重建query-only后仅原actor显式GET收敛，不再PUT、不新增Artifact或重复结算。
query-only保留授权读取，但reserved无法从recover/原generate重放/新UUID启动发送；三入口财务及归属快照不变。
store-isolated禁止远端查询和结算，保留未知锁及费用；不宣称所有人工修订/审核/关闭接口都变成只读。

作者初始runtime缺模块红灯、正式装配缺就绪钩子红灯、启动夹具漏加载completion模型两项失败均保留。
修复夹具后验证；primary hello有界命令反例先红后绿，不修改生产索引要求。
作者扩大回归9 suites / 220 tests通过（38.541秒），包含AI六套件及原完成启动、学习计划、服务生命周期。
此前2 suites / 54 tests通过（10.383秒），属于独立探针固化后的作者运行，不混称独立证据。
独立复验原候选2 suites / 49 tests通过；另有4项准入探针通过，三组readiness/启动预检/查询改PUT变异各准确失败。
随后探针固化复核指出两项P2测试保护缺口：旧completion门禁可代替AI工厂拒绝，以及批准状态缺少明确断言。
已补AI专属legacy-completion组合、首次及重建后明确批准状态/决定/approvedArtifactId；仅用于隔离被测门禁，不将业务验收退回legacy。
两项补强作者2套件54项通过（8.508秒）；独立定向2套件3项通过、51项未选中，不冒充完整54项独立重跑。
移除AI专属factory检查时两项准确失败；批准误写rejected时一项在明确parent_approved断言失败，均退出1为预期。
独立复评确认两项P2保护缺口修订通过，未发现新业务缺陷；仅本地测试补强，不代表B/D/总门禁关闭。
ESLint首次因本机依赖搜索路径缺失退出2，补NODE_PATH复用已有依赖后通过；未安装或放宽规则。

正式页面与实际后端的浏览器闭环、35项矩阵逐项核对、实际DeepTutor、真实Provider/付费及人工价值验收仍未完成。
本批冻结见[D2证据](evidence/ai1-d2-20261101/README.md)，不覆盖B/C/D1包。历史161/2套件、4980/2用例全量失败保留，本批定向通过不等于全量全绿。
AI-0人工审核及费用授权不转移；T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED不变。不提交推送合并或部署。

### 29.10 AI-1 D3 正式LMS页面闭环与矩阵核对（2026-11-01）

D_IMPLEMENTING / FORMAL_LMS_BROWSER_VERIFIED / EXTERNAL_IMPLEMENTATION_PENDING；B/D及AI-1总门禁OPEN。
复用现有T2正式运行器及beforeStart钩子，Web包装仅透传钩子；默认AI1_MODE=off，测试不继承操作员启用状态。
新浏览器夹具使用真实Gateway、user/homework/resource/progress正式工厂及原analytics/notification应用，
全部服务回环监听，临时Mongo副本集和私有存储；启用原完成协议、保留上传保护/日志/索引及启动预检，新清理保持关闭。
远端是显式带专用合成凭据的内存operation协议替身，没有DeepTutor/Provider；不声称验证外部持久重启/claim。
浏览器仅拒绝外部网络，不拦截LMS API为合成成功；真实用户注册、登录、邀请共管和孩子档案由现有seed创建。

作者6项通过（41.6秒）：任务及真实图片-only错题双入口、完整messages/费用确认、生成/刷新/修订、
共管按新版批准、干净会话重新登录回看；公开响应丢失后显式重试完整原命令；
远端丢响应后unknown保费用、实际登出清暂存、共管不能恢复、原actor重登仅GET原映射收敛；
旧版审核409清详情，显式刷新并重新勾选后才能批准新版；另含一项异常收尾用例，不计作业务闭环。
核对准确source.type/id/child，人工题目初始空白；未输入不得创建预览，无媒体读取/上传/OCR。
AI原文含script仅作文本、未执行；原文/hash/派生/审核者及明确批准状态保留。源业务模型及文件快照不变，不宣称AI集合零写。
1280/768/390布局无横向溢出，截图已本地查看；这些是Chromium布局验证，DEVICE_PENDING不变。

保留红灯：beforeStart未透传导致首例失败；费用文案未限定范围导致双例严格定位失败；
故障用例在写入完成前仅等重试按钮出现而过早读DB，两项失败。分别修正接线、限定预览费用行、等待按钮可操作（请求已结束），
不提高超时、不改业务状态断言、不重试掩盖失败。故障用例修订后2项通过（14.2秒），后续六项完整执行。
独立静态复核提出来源未精确断言及remote close失败跳过环境恢复两项P2；已补来源请求/响应/持久详情、
嵌套finally及真实关闭后报告错误的永久反例；重登新context的console/外部请求也补明确断言。
独立复验6项通过（41.6秒，与作者是不同运行）；合法同孩子任务替换错题来源时POST source断言准确失败，
撤掉内层finally时环境恢复断言准确失败，两组各1项、退出1为预期。close反例确认实际listener已关闭，环境及引用全部恢复。
来源变异原日志另有max-failures早停及一条outside-test错误摘要，保留该摘要，不仅凭退出1认定捕获；精确失败栈为source不匹配。
独立初次受限上下文中Chromium被MachPort权限阻断，页面未执行；保留原失败，不计有效变异，随后受控本机执行复验。
两项P2本地修订复评通过，不代表B/D或总门禁验收。
运行器6项通过（26.81秒），包含默认off及停止后恢复原AI模式；受影响ESLint和diff检查通过。
本轮前端构建通过；8个产物与浏览器所用C构建逐字节一致，12个前端候选源码文件与C冻结哈希一致。
未为未改动的前端重新运行全部59套件；C原全回归/构建证据不写作本轮执行。

35项逐行状态见[测试方案§11](family-ai1-test-plan.md#11-35项矩阵的当前证据与剩余条件2026-11-01)。
LOCAL_PASS只指该行的本地工程证据，不关闭B/D/总门禁；实际外部实现、正式浏览器身份失效/晚响应、
拒绝/关闭/审核丢响应、全部版本孩子/普通API正文隔离，以及付费和人工价值验收仍列待验。
历史161/2套件、4980/2用例全量失败、AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED保持。
本轮没有真实模型、服务器访问、Git提交推送合并或部署。
固定候选、完整补丁和独立/作者证据分列于[D3证据](evidence/ai1-d3-20261101/README.md)，原D2包不覆盖。

### 29.11 AI-1 D4 正式页面权限及审核恢复补验（2026-11-01）

D_IMPLEMENTING / LOCAL_BROWSER_EXTENSION；B/D及AI-1总门禁仍OPEN。
本批仅扩展现有ai1FormalPage.spec.js及证据/状态记录，没有修改产品实现、增加框架或改变认证/限流。
作者完整10项通过（运行器显示1.2m），包含原六项及四项新用例；一项为夹具异常收尾而不是业务闭环。
实际服务、临时库/存储、enabled准入及外部operation协议替身边界与D3相同，无真实DeepTutor/Provider。

- 拒绝必须有原因；拒绝提交成功后丢响应，刷新不自动POST，显式重试完整原body；
  GET详情与首次拒绝结果精确相等，关闭后artifacts及job精确不变，源业务模型/文件快照不变。
- 通过真实家庭成员删除接口撤销共管权限；当前列表403清详情和未提交修订，先前已从服务端读取的200详情被延迟。
  浏览器明确记录该请求net::ERR_ABORTED，释放所持真实响应后不回显私有内容。
- 采用当前合成登录token的claims，仅将exp置为过去并由合成JWT密钥重新签名；真实Gateway返回401。
  过期不是主动登出，原命令仍保留；真实表单重登后显式重试原命令，只GET原operation，一份Artifact、一次2250微元结算。
- 同浏览器context两个标签真实登出/登录外家庭家长；旧标签清私有草稿，保持同一document标记且不主动goto/reload，
  原请求明确取消；释放旧200响应后新actor身份仍在、无私有内容和AI命令暂存。
  既有登录页不因另一标签登录自动跳today，本批不增加此行为。
- 原文、修订、批准、拒绝、关闭各阶段附带真实HTTP权限矩阵：child/sibling/foreignChild访问Cycle/Job/各Artifact为403，
  外家庭家长为404；父子普通Task/Mistake详情及列表成功返回但无AI正文/内部版本引用。
  此矩阵由真实登录API客户端执行，不写成四类身份浏览器各自走过页面。

浏览器取消不是“成功送达后回调丢弃”的证据；后者仍由既有UI永久反例直接证明。
本轮组件定向2套件49项通过（3.536秒）；未重新运行或宣称前端全量/家庭后端全量通过。
先前C/D3前端源码和构建未改，本轮复用D3构建；冻结时核验源码及构建hash。
保留失败：错误页面标题定位1失败；误期望跨标签登录自动跳转1失败；重复PIN登录触发真实限流的扩展运行3失败/7通过。
修正测试为准确页面行为及每fixture复用真实登录客户端，不增加超时、不跳测试、不放宽限流。
首次组件命令引用错误依赖路径，MODULE_NOT_FOUND未执行测试；改用已有前端node_modules后通过，未新增安装。

独立复验10项通过（1.1m，退出0，无超时），5个测试/运行器配置文件前后hash不变；
限定审查未发现新P1/P2。两处取消事件按详情路径匹配，不声称Request对象等值关联或旧回调实际执行。
本批没有产品修复或新变异验证；新反例是既有实现的正式链路测试补强，不虚构产品红绿修复。
候选和命令/退出码见[D4证据](evidence/ai1-d4-20261101/README.md)，D3原包保持不变。
剩余本地组合：切孩子/迟到401、普通网络刷新失败原命令保留的正式浏览器证据。
外部源码及修改授权未具备，不访问Ubuntu或拉取源码；B真实持久claim/重启/Provider仍EXTERNAL_IMPLEMENTATION_PENDING。
AI-0人工审核及独立费用授权、历史161/2套件4980/2用例全量失败、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、REMAINDER_DEFERRED均保持。
本批无真实模型、服务器访问、Git提交推送合并或部署。

### 29.12 AI-1 D5 会话剩余组合与批准丢响应（2026-11-01）

D_IMPLEMENTING / LOCAL_SESSION_BROWSER_EXTENSION；B/D/AI-1总门禁OPEN。
沿用D3/D4运行器，只扩展测试及本节/矩阵，不修改业务源码或构建。外部仍为内存operation协议替身，
真实LMS工厂、Gateway、临时副本集、合成注册/登录和浏览器范围不变，不含实际DeepTutor/Provider。

- 普通详情GET被明确中断一次，观察net::ERR_FAILED；原命令sessionStorage逐字不变，Job仍unknown、详情/费用不变，
  不自动POST或GET远端。恢复正常详情GET仍保留命令；显式重试相同body后只查询原operation，单一Artifact/费用收敛。
- unknown时选择兄弟姐妹，旧详情请求net::ERR_ABORTED、私有详情和本地命令清空，服务端原Job不变；
  切回原孩子只发现原Job，不自动恢复、不显示新生成或关闭入口。显式recover使用原Job路径/remote ID，PUT仍仅一次。
- 真实合成登录claims重新签发10秒JWT，reload成功读取后按Gateway真实时钟等到exp，取得真实401并持有响应。
  另一标签真实登录外家庭家长，旧请求明确取消；释放旧401后新session完整不变、same-document标记保留，
  新token通过正式`/api/families/me`返回正确外家庭。没有模型/服务器访问或伪造401响应正文。
- 将原拒绝丢响应用例扩为approve/reject两个分支，满足AI1-REV-04明确的批准丢响应要求；
  批准前人工检查、approvedArtifactId/parent_approved、刷新后只读、原body重放、首次详情精确不变、关闭后审计/Job保留均断言。

浏览器证明旧响应对应请求取消；应用实际收到晚成功/401后的丢弃由既有共享会话组件反例证明，两个层次不混写。
组件定向3套件79项通过（3.114秒），含TutorPage、ai1Client及sessionApi.t2；既有全部调用方回归仍引用源码未变的C证据。
初次三项2通过/1失败，原因是最后新token验证使用不存在的`/api/families/current`而返回404；
改为既有`/api/families/me`并进一步检查familyId，随后13项通过（1.6m）。原错误路径失败保留，不认定为产品缺陷。
最终固定候选作者14项通过（1.8m），独立14项通过（1.7m），均退出0；各含一项夹具异常收尾。
独立运行5个测试/运行器文件前后hash一致，spec为`e8965578cafabf6d0083984e1452207d6e7f285e0b99774702c5442cf7b51c50`。
限定复评未发现新增可复现P1/P2，明确确认批准成功丢响应缺口已补齐；不以中间13项替代最终候选。
完整候选、日志hash和最终校验见[D5证据](evidence/ai1-d5-20261101/README.md)，D4原冻结包不修改。

静态评审两项非阻断测试健壮性观察保留：短JWT窗口包含准备加载，极慢环境可能在准备阶段过期；
持有响应的fetched Promise未单设错误分支，route.fetch异常可能等到用例超时，现有finally/页面收尾不等于已验证该失败路径。
没有已证实产品泄漏或本批业务修复，不虚构新的产品红绿/变异结果。
35项矩阵只将已有本地层次证据的AUTH-01/SESSION-01/02列LOCAL_PASS，不宣称外部发送权限或整个D批通过。
实际DeepTutor源码和修改授权、持久claim/重启/旧备份隔离、Provider参数/完整输入计费及另行费用/人工价值验收仍待具备。
历史161/2套件4980/2用例全量失败、AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING与高级恢复/新回收REMAINDER_DEFERRED均保留。
本批不访问服务器、不调用模型、不安装、不提交推送合并或部署。

### 29.13 B 真实远端本地基线与持久层首批（2026-11-01）

用户批准 DeepTutor v1.7.1 固定提交 `f7aed0744c36c5afef16a4261c31ebee1208cac2` 的本地实现与 Provider 替身验证。
这替代后续开发对 1.7.0 源码的要求，不改 AI-0 历史证据或现有 B/C/D 冻结包；不包含服务器操作、真实模型、Git 发布或部署。
B/D/AI-1总门禁OPEN，状态为 EXTERNAL_STORE_IMPLEMENTING / ROUTE_NOT_MOUNTED。

首批仅在 DeepTutor 增加 `deeptutor/services/ai1_store.py` 与 `tests/services/ai1/test_operation_store.py`。
独立 SQLite 保存已验证请求的完整快照、单次 owner claim、终态与更新时间；短事务 BEGIN IMMEDIATE，FULL 同步提交。
已 claim 记录没有租约重置/重新发送入口；相同请求重放原记录，异快照或异摘要拒绝；owner/阶段 CAS 保留首次终态。
GET 使用只读连接；不加载聊天应用、Provider 或 worker。请求闭合/JCS/profile、服务凭据、连续性准入及 HTTP 装配仍待实现，
不得在这些边界未具备时直接对外暴露该存储层。数据库可打开不是连续性证明；旧备份隔离尚待后续实际运行态验证。

初次 pytest 收集因 fixture 使用保留名 request 失败，改名后根入口又因公共夹具缺少 markdown_it 而失败；
这些属于测试准备失败，不作为功能红灯。隔离纯存储单测后，8项因模块未实现明确失败，随后实现转绿。
首轮作者定向14项通过，含16请求竞争、真实子进程提交claim后退出、提交成功但确认丢失、等待写锁后再检查截止点、
异快照拒绝、owner拒绝、终态竞争及首次审计、SQL状态约束和只读字节不变。
三项临时副本变异（允许sending重领、移除owner校验、允许覆盖终态）各被永久反例拦截，预期退出1。
命令使用 pytest `--confcutdir=tests/services/ai1`，明确仅纯存储层，不加载根应用夹具，不跳过任何选定用例。
原完整夹具入口最新仍14项 setup error（缺markdown_it），另有 asyncio 配置warning；不能写成完整 DeepTutor 测试全绿。
独立评审指出直接父目录权限只在构造时核对，运行中改变后仍可claim；永久反例先出现 DID NOT RAISE，
随后每次连接前复检直接父目录类型和权限，拒绝后完整operation不变。最终作者15项通过（0.18秒），
独立15项通过（0.24秒），均退出0且保留1项配置warning；独立运行源码及测试前后hash一致。
限定复评未发现新问题，仅关闭这项运行时复检观察，不宣称完整文件系统安全、掉电或备份恢复验证。
终态测试的结果是合成值，只证明CAS/持久化；结果正文/hash/usage校验仍须service接线后验证。
本节是持久层局部验证，不是B批或总门禁验收；候选与证据见[首批记录](evidence/ai1-remote-store-20261101/README.md)。

保留历史家庭161/2套件、4980/2用例全量失败，AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING与高级恢复/新回收REMAINDER_DEFERRED。

### 29.14 B 远端契约、编排与独立 HTTP（2026-11-01）

接续同一已批准DeepTutor v1.7.1基线；REMOTE_WIRE_IMPLEMENTING / FORMAL_MAIN_NOT_MOUNTED，B/D/AI-1总门禁OPEN。
新增闭合32KiB UTF-8 JSON、重复键/非有限值拒绝、RFC8785摘要、固定请求选项、整数费用上界、profile和截止点校验。
接收/事务claim/准备结束/transport前分别复核；当前Provider prepare/send为可计数替身，不能据此宣称真实token计数和限费通过。
历史终态重放不依赖现价；query-only拒绝发送；STORE_ISOLATED或缺连续性声明拒绝读写/发送，包含旧accepted/终态/空库。
状态声明来自构造配置，不来自可回滚库；备份测试显式指定隔离，不声称自动发现任意未声明回滚。

独立FastAPI app只提供PUT/GET相对operation路径，专用合成token、无管理/文档路由、无重定向、no-store及脱敏错误。
真实回环uvicorn验证成功落盘后响应体丢失，客户端RemoteProtocolError后GET和原PUT重放保持单一终态与单次Provider计数；
query-only重建保持accepted不消费。未接DeepTutor正式main或真实Provider，不把该app当已部署新服务。

自查prepare跨截止点的永久反例先红，修复准备结束后时钟重采；claim前拒绝failed_not_sent，claim后到期unknown。
独立首评发现取消未落unknown、纯BOM空白与LMS不一致两项P2；修订为原owner CAS unknown并传播取消、采用ECMAScript空白集。
作者反例先5失败/54通过，再全选87通过（1.14秒）、1项配置warning；新增在途Event并发、reject/claim竞争和LMS实际JS生成中文JCS向量。
原67项独立通过及后续单项时钟复验与当前全选区分；最终独立87通过（1.13秒）、1项warning、退出0，12文件前后hash一致。
限定复评确认两P2和时钟修复闭环，未发现新增P1/P2；独立实际Node22全Unicode空白集合与LMS golden重建均一致。
三项作者变异（取消不落unknown、Python strip、移除准备后时钟检查）均预期失败，单独记录而非独立变异证据。
首批store冻结包不改；新候选和证据见[本批记录](evidence/ai1-remote-wire-20261101/README.md)。

根pytest应用夹具缺markdown_it的历史失败保留，定向confcutdir不代表完整DeepTutor回归。
只增加RFC8785依赖声明并用既有生成器同步requirements，未安装软件、调用模型、访问服务器或Git发布/部署。
保留历史家庭161/2套件4980/2用例失败、AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING和高级恢复/新回收REMAINDER_DEFERRED。

### 29.15 B 受限 SDK 请求与发送边界（2026-11-01）

REMOTE_SDK_LOCAL_REVIEWED / FORMAL_MAIN_NOT_MOUNTED，B/D/AI-1总门禁OPEN。
在已批准v1.7.1源码新增受限SDK模块及测试，不进入通用chat的换key/兼容回退，不修改既有Agent能力。
本机临时虚拟环境安装OpenAI 2.6.1及其必要依赖；未安装服务器软件或变更全局Python环境。
本轮实际SDK/HTTPX 0.28.1/httpcore 1.0.9参与请求构造，网络/响应与输入计数器为合成替身；原operation HTTP测试仍用真实回环监听。

固定官方HTTPS目标、TLS校验、禁用代理继承/重定向/SDK和transport重试；完整wire包含两条messages及固定生成选项。
实际body采用计数器见过的同一不可变规范字节，重算Content-Length；初次transport及HTTP请求头/正文写出前复核profile和截止点。
最大输出4096、关闭思考/工具；原始响应64KiB有界，usage拒绝字符串/布尔转换与超限，缺usage不补零。
错误/取消不重试；claim后失败保留unknown、占用及原映射。无已核验计数器或profile不匹配时failed_not_sent，不获取凭据或创建发送claim。
计数器接口只有合成实现，尚无真实v4完整模板token上界证据；不能以字节绑定或声明当作真实硬限费，启用前置不关闭。

首轮模块缺失红灯后34项转绿，补guard/取消/整次超时反例。自查SDK DEBUG可泄露完整正文：两项永久反例先红，
随后以ContextVar限定过滤三个SDK logger，finally恢复，不改其他请求日志level/handler。
独立初评指出连接/TLS等待跨发送截止点P1、计数字节与外发字节不一致P2；四项永久反例先红，分别补HTTP写出前复核与规范正文绑定。
真实httpcore使用合成NetworkBackend复现connect/TLS完成时到期零写、headers后到期零正文；不是仅mock服务时钟。
本轮只验证默认HTTP/1.1，HTTP/2 trace分支未作运行态证明。

最终作者137项通过（1.67秒），独立137项通过（1.72秒），均退出0、保留1项pytest配置warning；14个源码/测试/依赖文件前后hash一致。
独立复评确认上述P1/P2及SDK日志观察修复，未发现新增可复现P1/P2；额外探针验证阻断后unknown/原claim/零重发，
以及两个并发AI-1调用不干扰普通SDK日志和成功/异常/取消/超时上下文恢复。额外探针不冒充永久测试。
七项最终候选作者变异（输入上限、正文漂移、日志、第二次尝试、计数字节、headers截止、body截止）均被拦截，预期退出1。
全部失败和中间通过保留，首批store/wire包不覆盖；候选与证据见[受限SDK记录](evidence/ai1-remote-provider-20261101/README.md)。

正式main装配、实际LMS→DeepTutor组合、真实计数/价格与费用授权、人工端到端价值验收仍待完成。
根pytest夹具缺markdown_it的旧失败和历史家庭161/2套件4980/2用例失败保留；不将定向137项写为两仓全量通过。
保留AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING和高级恢复/新回收REMAINDER_DEFERRED；不调用模型、不操作服务器、不提交推送合并或部署。

### 29.16 B 正式 main 装配与生命周期（2026-11-01）

FORMAL_MAIN_LOCAL_REVIEWED / ACTUAL_LMS_COMBINATION_PENDING；B/D/AI-1总门禁OPEN。
既有DeepTutor main挂载窄内部operation路径，缺配置默认关闭；私有配置不复用聊天key管理或管理员凭据。
query-only不依赖当前报价/Provider key，store-isolated不打开旧库；enabled要求既有schema/唯一id索引、写事务探测、
明确连续性声明、独立凭据及可用完整输入计数器。没有已核验实际v4计数器时仍拒绝启动，合成注入不构成真实启用授权。
外层lifespan包住整个应用启动和退出，其他模块启动失败也清除AI-1 runtime/ready，不删除operation或释放claim。

正式main测试运行临时HOME、core/server及既有认证；API专用token不能访问管理设置，Bearer不能代替服务凭据。
首进程真实ASGI HTTP终态作为固定基准，第二个真实新进程query-only完整重放；读/拒绝PUT/关闭后库字节不变。
模型网络/响应和token计数器为替身；正式main探针禁止网络connect，既有独立HTTP套件仍用回环监听。
本机临时venv补齐仓库core/server依赖并固定SDK版本，不改全局Python、服务器或原运行环境。

保留全部中间失败：模块缺失、初次store检查误置造成2项回归、其他模块启动失败残留、管理测试路径错误、
用已关闭容器模拟重启的fixture错误。修订后真实两进程取代同app重复启动，不修改通用容器重启语义。
独立复评发现私有FIFO在类型检查前阻塞P2；config/serviceTokenFile/providerKeyFile三反例固定时钟后均先超时失败，
补O_NONBLOCK后由普通文件检查拒绝，finally关闭descriptor，原权限/大小/链接检查保留。
先前provider FIFO被报价提前拦截的一次通过不算有效保护。FIFO P2及启动失败收尾局部复评通过，未发现新增可复现P1/P2。
独立全选6套163项通过（9.43秒）、3 warnings、exit0，17文件运行前后hash一致，不拼接旧结果。
保留非阻断测试观察：缺唯一索引反例同时移除PK/NOT NULL，尚未单独覆盖索引拒绝分支，未发现实际准入绕过。
原冻结包不变；本批完整候选、开发自测和独立证据见[正式装配记录](evidence/ai1-remote-runtime-20261101/README.md)。

实际LMS→正式DeepTutor TCP组合、真实计数/计价与费用授权、人工端到端价值验收仍待完成。
旧根pytest缺markdown_it失败保留为历史，本轮补依赖后未重新执行根夹具全仓；定向通过不等于两仓全量全绿。
保留历史家庭161/2套件4980/2用例失败、AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING和高级恢复/新回收REMAINDER_DEFERRED。
本批不调用模型、不操作服务器、不提交推送合并或部署。

### 29.17 B 实际 LMS client 与正式 main TCP 组合（2026-11-01）

ACTUAL_CLIENT_TCP_LOCAL_REVIEWED；B/D/AI-1总门禁OPEN。
本批只新增显式跨仓pytest用例，不改§29.16冻结的17个产品/测试/依赖文件，不新建框架或放宽原断言。
用例要求显式提供LMS检出、Node及依赖路径，缺少条件直接失败而非skip；不作为不含LMS仓库的DeepTutor默认发现范围。
实际LMS `createOperationClient/buildRequest/validateOperation` 通过真实回环TCP访问实际DeepTutor main、
现有认证、受限SDK和持久SQLite。仅模型网络/响应、计数器、时钟为合成；故障注入只在测试子进程。
无Gateway、LMS业务数据库/账本或浏览器参与，不能代替这些层的组合验收。

5项包括成功/同正文重放/异正文拒绝/错误凭据、query-only重启、store-isolated读写拒绝、
成功落盘后丢响应，以及accepted/claim/Provider返回三个节点的真实进程退出。
重启后的GET不发送；连续性声明保持且报价有效的accepted仅在显式原PUT后唯一发送；
sending跨进程保留原记录、sendClaimed及Provider计数，重放不重领。这里不是旧备份恢复准入测试。
作者首轮5项通过（24.27秒）、1 warning；最终7套一次性168项通过（31.98秒）、3 warnings，退出0。
临时副本变异GET调用dispatch、旧accepted不接续、sending重新claim分别1/1/2项失败，预期退出1，原候选未改。
首次变异脚本因定位字符串非唯一在运行测试前拒绝，修正定位后执行；不将准备失败算测试拦截。
独立5项通过（24.06秒）、1 warning、exit0，无新增可复现P1/P2；两端源码及关键依赖41项指纹前后相同。
独立运行仅执行一次pytest；此前两次指纹包装器路径解析失败发生在pytest启动前，原日志保留，不算业务红灯。
独立未重跑作者变异，不混称证据。另保留非阻断收尾观察：fixture有界terminate/wait/kill但未区分普通服务
异常退出码；后续应区分预期73、主动SIGTERM及其他错误，不能机械要求Uvicorn优雅退出为0。本轮未发现遗留进程。
候选与独立证据见[组合记录](evidence/ai1-remote-combination-20261101/README.md)。

保留实际服务/费用及浏览器跨仓组合、真实v4上界与预算授权、人工价值验收待办；不关闭B/D/AI-1。
保留历史家庭全量失败、AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED。不调用模型、不操作服务器、不提交推送合并或部署。

### 29.18 B 实际业务链路增量与环境中断（2026-11-01）

IMPLEMENTING_EVIDENCE_INTERRUPTED；B/D/AI-1总门禁OPEN。当前仅新增测试，产品逻辑不变。
实际Gateway/服务/临时Mongo副本集连接实际DeepTutor main/SQLite，模型网络与计数器仍为替身。
新断言覆盖任务/媒体错题、原actor重登恢复、一次结算、人工版本与共管审核、来源隔离和原业务零变更。
此前工具输出报告作者3场景通过（29.47秒），但后续扩大回归在7个失败标记后外层240秒SIGTERM，未取得pytest汇总。
环境接续时临时venv、构建及原始日志均已缺失，旧独立代理not_found；不能把3项通过当作扩大回归或独立验收。
现存源码和历史冻结包保持；本批记录明确区分会话工具输出与可用原始日志，见[中断记录](evidence/ai1-remote-business-20261101/README.md)。
高主机负载仅为随后观测，尚不足以归因；不增加超时、不盲重跑。恢复本机依赖和私有持久日志后继续定位及复验。
历史全量失败、AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
两项非阻断补测及高级恢复/新回收后置不变；不调用真实模型、不访问服务器、不提交推送合并或部署。

### 29.19 B/D 实际业务与浏览器跨仓候选（2026-11-01）

ACTUAL_BUSINESS_BROWSER_LOCAL_REVIEWED；B/D/AI-1总门禁OPEN。
以已批准DeepTutor v1.7.1为基线，仅新增验收代码；D5的42个非文档LMS文件哈希未变。
双仓23文件及补丁冻结于[业务组合证据](evidence/ai1-remote-business-20261101/README.md)，
DeepTutor完整补丁、LMS两文件增量均已隔离重建核对；LMS增量依赖保留的D5完整候选。
首次重建因父Git目录发现导致路径跳过，校验报缺文件；显式隔离后才记PASS，不将准备失败算业务红灯。

真实Gateway/七服务/临时Mongo与DeepTutor main/SQLite/SDK参与，Provider网络/响应与计数器仍是替身。
静态复评补齐五项业务测试P2：生命周期、两层费用账本与Reservation、GET恢复轨迹、逐字段CAS及同键异正文。
补齐三项浏览器测试P2：保留Playwright原生进程组、全局与外层截止分离、child/source/cycle精确绑定。
静态结论与独立执行分开记录；最终局部复评确认上述8项保护已补齐，未发现本增量内新增阻断问题。
作者业务6项通过（47.17秒），cycle版本双处删除的隔离变异被新增反例捕获（实际200/预期409，exit1）。
首轮浏览器Chromium3通过，WebKit因强制整页导航中断今日计划请求而失败；改用既有真实导航和讲解记录后，
两引擎6场景通过（82.27秒），零pageerror与业务断言保留。该结果不替代后续执行器/绑定补强后的最终候选验收。

最终作者一次性执行6个operation套件和3个跨仓验收文件：182 passed、3 warnings、148.89秒、exit0。
独立仅复验新增两文件14项：业务/收尾6项、浏览器/原生收尾8项（其中6个页面场景），
14 passed、1 warning、112.49秒、exit0，65个源码指纹前后一致。没有重复独立执行全部182项或作者变异。
独立监督器原exit1保留：中间匹配到作者文档校验的两个Node进程，后按创建时间/父子关系/完整命令确定归属，
不属于本轮测试且未被终止。最终所属进程和相关进程检查均为空、无强制收尾；不得将监督器exit1改写为0。
文档门禁312项通过（39.715秒）、状态脚本及diff检查通过。独立书面结论和监督器归属说明绑定于证据索引。

保留§29.18临时证据丢失及7F中断、Darwin EPERM收尾失败、浏览器导航失败，不推断旧失败原因或改写为全绿。
新原始日志存于本机私有Git忽略目录；构建通过但保留Browserslist数据过期警告。
真实v4计数上界、实际报价/费用授权及人工价值验收未完成；没有计数器的enabled启动仍拒绝，AI-0预算不转移。
历史家庭161/2套件4980/2用例、AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING和高级恢复/新回收REMAINDER_DEFERRED不变。
不调用真实模型、不操作服务器、不提交推送合并或部署。

### 29.20 B/D 旧快照隔离反例增量（2026-11-01）

ACTUAL_SNAPSHOT_ISOLATION_LOCAL_REVIEWED；B/D/AI-1总门禁OPEN。
仅补三份测试文件，产品实现不变；[恢复隔离证据](evidence/ai1-remote-recovery-20261101/README.md)
绑定增量补丁、66项源码指纹和历史候选依赖，补丁重建通过。旧冻结包不改写。
实际DeepTutor main/SQLite/SDK与LMS client验证：发送后恢复旧accepted、恢复sending/成功/明确未发送/空库，
显式隔离后原ID和新ID的GET/PUT均拒绝，库字节及Provider替身调用计数不变。
报价过期只读历史成功精确重放；缺少连续性声明的enabled/query-only启动不能就绪。
作者8项通过（40.85秒），1 warning，exit0；隔离副本移除连续性检查后，两项启动反例预期失败（6.24秒、exit1）。
LMS正式Gateway/homework与临时副本集补reserved/unknown的BSON快照回滚反例，恢复前先真实推进至成功并结算，
恢复后隔离应用禁止原/新生成及恢复，账本、预留、原映射、槽和所有AI记录不变，权限读取保留。
明确正费用预留和unknown占槽基线；最终正式套件11项通过（6.576秒、exit0）。
该LMS套件远端是协议替身；不将分层证据冒充双服务同时恢复或生产演练，不自动升级35行矩阵。
初版独立8项远端（35.71秒）及11项LMS（5.884秒）分别通过、exit0，源码未变且无所属进程残留。
独立指出三项测试保护P2：历史成功前置状态、启动拒绝原因与正对照、连续性字段缺失。
修订仅加强测试：成功正文/usage/持久记录精确检查，脱敏错误日志及同模式同库正对照，
enabled/query-only各覆盖false与字段缺失；不为测试暴露内部原因。
P2增量单独冻结，初版候选保留；作者10项通过（46.59秒、1 warning、exit0），静态复评确认三项缺口已补齐。
移除连续性检查/字段缺失默认允许两类隔离变异分别4项/2项预期失败（9.95/5.15秒、exit1），非准备错误。
最终独立10项通过（46.76秒、1 warning、exit0），66项指纹前后一致、无超时/强制收尾/所属进程残留。
44项LMS指纹与先前独立执行一致，保留该11项证据而未重跑；独立未重复作者变异。
三项测试保护P2完成限定复评，未发现本增量新问题；不将初版8项冒充修订后执行，不关闭整个RECOVER-06/07。
历史家庭全量失败、AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED保持。
不调用真实模型、不操作服务器、不提交推送合并或部署。

### 29.21 B/D 实际双端合成快照恢复（2026-11-01）

ACTUAL_DUAL_RESTORE_LOCAL_REVIEWED；B/D/AI-1总门禁OPEN。
仅三份测试增量；[双端恢复证据](evidence/ai1-dual-restore-20261101/README.md)冻结68项指纹及可重建补丁。
实际Gateway/七服务/临时Mongo与DeepTutor main/SQLite/受限SDK参与，Provider网络、计数器、报价时钟为替身。
accepted/sending/成功/可靠未发送/空库五种远端旧快照对应持久LMS映射，恢复前先推进真实状态并核对
两层账本/Reservation精确结算，恢复后两端显式隔离，原命令/新命令不能发送、结算、退款或解锁。
保留未知占槽，原/新远端GET/PUT拒绝，库字节/调用计数/AI集合/学习业务及私有文件均不变。
局部预留准备走真实事务服务及实际来源读取，非公开生成；其余恢复为正式HTTP，不用协议替身替代远端。

首轮2通过/1失败（33.47秒）：新用例误将非终态恢复预期写为200，按原API修为精确202，业务不改。
中间6项通过（75.62秒）；独立静态复评提出两项P2，已补恢复前双账户/Reservation精确金额与callback返回后截止复核。
callback首次沙箱PermissionError保留但不算红灯；既有权限上下文复现DID NOT RAISE（0.64秒、exit1），再修复。
最终作者新7项加既有业务6项一次执行13 passed、1 warning、107.76秒、exit0。
隔离副本将store-isolated降为query-only后，真实accepted场景捕获错误GET成功（15.58秒、exit1）；原源码不改。
两项P2静态复评及独立新7项通过（74.69秒、1 warning、exit0），68项指纹一致，无超时/强制收尾/所属进程残留。
独立未重跑旧业务6项或作者变异；不将作者13项混称独立13项。
按测试方案§2核对，RECOVER-06/07的本地合成自动化组合证据已具备；记录为LOCAL_PASS而非验收CLOSED，
既有§11矩阵保留D5时点快照，当前增量见测试方案§16。不据本批关闭B/D/AI-1或声明生产恢复完成。
历史全量161/2套件4980/2用例、AI-0人工审核、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING和高级恢复/新回收REMAINDER_DEFERRED保持。
不调用真实模型、不操作服务器、不提交推送合并或部署。

### 29.22 B/C/D 当前35项归并与七项证据补强（2026-11-01）

LOCAL_MATRIX_REVIEWED / ENGINEERING_REVIEW_READY；B/D/AI-1 OPEN。
独立逐项审计区分历史§11与当前实际远端证据，识别七项具体保护缺口，而不是要求重复所有端到端排列。
本轮仅在既有三个业务测试文件及一个文档门禁文件补证，产品实现没有变化。
[矩阵证据包](evidence/ai1-matrix-20261101/README.md)绑定4文件增量、68项指纹及重建PASS。

- AUTH-02：真实Mongo claim提交后撤权，PUT前拒绝，保留dispatching/reserved、owner、槽与正占用。
- RECOVER-02 / BUDGET-07：结算、截止claim及释放持久提交后的确认丢失，重建只读原结果，费用/Artifact各一次，不再PUT。
- BUDGET-04：实际SDK旧合成凭据401后持久unknown，轮换凭据并重建仍不读新凭据、不重新发送。
- BUDGET-08：实际SQLite accepted后profile撤销/增价可靠拒绝；LMS协议替身拒绝丢响应后按原ID GET，只释放一次。
- BUDGET-09 / SCOPE-03：当前报价过期/替换后精确按冻结价结算；两类来源预览后学科变化零发送释放，保留原学科与映射版本。

作者LMS完整相关50项通过（9.539秒、exit0）；DeepTutor两套76项通过（1.64秒、2 warnings、exit0）。
这是分层组合证据，不冒充新增真实HTTP或浏览器运行；既有实际组合/浏览器由未改产品哈希支持复用。
静态独立复评确认故障注入与断言有效，未发现本增量新P1/P2；独立串行LMS50项（9.327秒）、
DeepTutor76项（1.16秒、1 warning）均exit0，68项指纹前后完全一致，无超时/强制收尾/所属存活进程。
独立未重复全部历史HTTP/browser、变异或两仓全量；旧证据按未改源码复用。
文档新增当前35项表与永久漏项检查，保留D5历史表和原失败；不按测试数量计算需求覆盖。
首次文档8失败/305通过：历史§11改名导致旧锚点失效，恢复原锚点；第二次1失败/312通过：
Restore行未标明HTTP层，补明确说明而不放宽断言；两轮失败日志保留。
最终文档整套313项通过（38.541秒、exit0），状态脚本及两仓diff检查通过；不将此数量计入业务验收数。

测试方案§17为当前工程/外部待验入口；真实qualified计数、当前价格与本轮费用授权、人工价值验收仍未完成。
真实enabled在缺计数器时拒绝，不移用AI-0预算，不自动关闭B/D/AI-1。
历史家庭161/2套件4980/2用例及DeepTutor根pytest失败、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED保持。
无模型、服务器、Git提交推送合并或部署操作。

### 29.23 真实启用前置的官方资料只读核验（2026-11-01）

READ_ONLY_REVIEWED / QUALIFIED_COUNTER_PENDING；B/D/AI-1 OPEN。
[只读记录](evidence/ai1-enable-readonly-20261101/README.md)记录官方当前模型/人民币价格、API参数及tokenizer差异。
已核实公开页面的deepseek-v4-pro/0813和高峰9/27元价格，未授权费用或启用真实发送。
官方V4离线包已下载并静态检查，未运行其demo；只编码Hello的示例不证明完整messages计费上界。
ZIP带Jinja配置与公开模型专用encoding说明存在差异；这不是文件错误的判定，但不能直接认证托管0813计数资格。
固定提交词表下载30秒超时保留，未完成词表比较；仍运行时读取缺文件是准备顺序错误，不算产品红灯。
独立只读复核同意资格仍未证明，不根据类名/长度差异断言词表不同；当前68项工程指纹一致，
文档状态及diff检查通过，没有把本轮公开资料核验计为新的业务或模型验收。
没有合格counter则正式enabled继续拒绝，不新增估算余量、不移用AI-0预算、不修改业务或冻结工程候选。
历史失败、DEVICE_PENDING及所有未关闭/后置状态不变；真实模型、费用及人工验收仍待完成。

后续限定独立工程复审核对68项源码指纹、冻结补丁/manifest一致，35项需求集合无遗漏或重复。
20项原始证据hash另由主执行线程按verification.json逐项核验一致，不计为本轮独立执行或独立原始证据校验。
未发现本候选新增P1/P2；复用既有独立LMS50项/DeepTutor76项结果，不冒称本轮重跑业务测试。
复审指出测试方案§17.1把已核实的公开模型/报价仍写为未核验，现已区分公开资料核验与计数资格、费用授权、真实启用。
该文档澄清不改变原冻结包、待验状态或总门禁；工程候选仍待用户验收，不能据此认定真实限费或人工价值已通过。

### 29.24 用户批准限定合成工程候选验收（2026-11-01）

ENGINEERING_SYNTHETIC_ACCEPTED；B/D/AI-1 OPEN。用户明确批准AI-1限定合成范围工程候选验收，明确不关闭AI-1总门禁。
本条承接§29.22～§29.23及测试方案§17的35项本地合成要求，不追改历史待评审快照或冻结包。
绑定ai1-matrix-20261101的manifest SHA256 `7d67a6c535b0c85014bc4e6b36c30ffebff6aee1588248b6f10d8fa2b68b0fa2`、
增量补丁SHA256 `aefea19d6aaba833b2b8f693cdc32071fcc6d9e2ea57c36a80b9326a0319e855`及其既有完整依赖链、68项源码指纹。
独立复验仍为LMS50项/DeepTutor76项；20项原始证据hash为主执行线程核验，不冒充新独立执行或全量通过。
本次批准不包括真实计数资格、费用/人工价值验收、真机或发布；真实发送继续缺资格拒绝、默认关闭。
完整输入计数补缺方案见[只读记录的待评审方案](evidence/ai1-enable-readonly-20261101/README.md#最小补缺方案待评审)，尚未授权实施或外部询问。
历史家庭全量161/2套件、4980/2用例及DeepTutor根测试失败保留；T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、
Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING和高级恢复/新回收REMAINDER_DEFERRED不变。
本次仅同步本地文档，不调用模型、不读取真实密钥、不提交推送合并或部署。
文档状态脚本及diff检查通过，既有AI-1历史/当前矩阵定向测试2项通过、311项未选，不冒称313项全量重跑。
独立文档复核确认验收边界、冻结身份和待评审方案准确，未发现新P1/P2；按其措辞建议明确后续真实模型验收需另行费用与调用授权。

### 29.25 计数依据步骤1限定只读核对（2026-11-02）

STEP1_READ_ONLY_COMPLETE / QUALIFIED_COUNTER_PENDING；ENGINEERING_SYNTHETIC_ACCEPTED保持，B/D/AI-1 OPEN。
用户批准仅步骤1、最多2小时资料核对，不包括counter实现、下载代码执行、模型调用或外部联系。
[核对结果](evidence/ai1-enable-readonly-20261101/step1-20261102.md)区分上轮Preview参考与本轮正式0813仓库，
静态查看正式版发布提交`3c6b30435c8590933c489be0c5200691559e0576`的编码差异；不把模型同名或本地编码等同托管计费保证。
四个固定版本文件各一次下载均curl exit7，保留失败记录、不重试、不伪造文件hash或词表比较；官方commit diff仍可读。
完整托管计费输入的对应关系与额外开销边界仍不足，按批准范围提供[未发送询问草稿](evidence/ai1-enable-readonly-20261101/support-inquiry-draft-20261102.md)。
停止于步骤1，不开启步骤2，不移用AI-0费用授权；原冻结候选及历史失败、DEVICE_PENDING和全部未关闭/后置状态不变。
没有模型调用、真实密钥读取、依赖安装、服务器/Git提交推送合并或部署操作。
本轮主执行线程文档状态、diff及新增相对链接检查通过，68项工程指纹及原manifest/patch不变；未运行业务测试。
独立文档复核确认结果与询问草稿无新增P1/P2，未独立重验网络下载或原始记录hash；资料核对在2小时上限内完成，资格仍待官方依据。

### 29.26 用户批准官方问询并发送（2026-11-02）

SENT_AWAITING_REPLY / QUALIFIED_COUNTER_PENDING；ENGINEERING_SYNTHETIC_ACCEPTED保持，B/D/AI-1 OPEN。
用户另行批准向官方问询；§29.24～§29.25的未授权/未发送描述保留为当时历史状态。
核实官方Token说明页列出的API支持地址后，于10:38:37（Asia/Shanghai）将
[已审核正文](evidence/ai1-enable-readonly-20261101/support-inquiry-draft-20261102.md)发送至 `api-service@deepseek.com`。
发送前同收件人/主题的已发送搜索无结果；发送后回读确认SENT、收件人、主题及正文完全一致，且无附件、抄送或密送。
这只证明邮箱已发送，不证明官方已接收、阅读、回复或认可计数上界。
正文SHA256 `c1f933ed2bad54bb2966d0e8da84ed2699ab608de1b0148d6d473d93b90f72fd`；
私有回执保存在既有Git忽略的原始证据目录，不将发件身份及邮箱消息标识写入仓库。
本地回执首次生成发生shell引号错误，已保留该失败记录并更正生成；不影响已发送正文，未重复发送邮件。
本轮不实现counter、不调用模型、不读取模型密钥、不提交推送合并或部署，不移用AI-0预算。
AI-0人工审核限制、历史失败、T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED保持不变。

### 29.27 不依赖官方回复的回归收尾（2026-11-02）

REGRESSION_EVIDENCE_REVIEWED；作者执行与独立证据复核分开，不是独立测试重跑。B/D/AI-1 OPEN。
用户授权继续不依赖回复的工作，执行[原家庭全量和历史根夹具补验](evidence/ai1-regression-20261102/README.md)，不改产品/测试断言。
原npm八项目全量exit0：168套件通过，5135项通过、0失败、1条件跳过，Jest耗时828.388秒。
Node22和ARM Git下，历史两个Git错误套件在全量内均通过；PATH漏含已有kubectl导致Secret dry-run条件跳过。
核实已有工具并补PATH后，整个部署契约套件18项通过、0跳过；保留全量跳过事实，不将两次运行拼成一次全绿。
DeepTutor现有依赖加载原根夹具的持久层16项通过、1 warning，未用confcutdir；不等于DeepTutor整仓回归通过。
全仓ESLint及diff检查通过，68项源码指纹一致，临时依赖链接移除，已知npm/Jest进程退出；未扩大收尾审计范围。
独立执行器复核指出预设providerCalls:0不是实测，本轮归档明确该证据边界并保留原记录；未据此宣称零网络调用审计。
最终独立证据复核：12份原始文件、3份执行脚本hash、68项当前源码指纹及JSON/XML/日志计数一致，未发现新P1/P2。
两处证据措辞更正有效；进程退出为主执行线程核验，独立ps受限，ESLint未独立重验。文档状态、diff、相对链接检查通过；
修订后矩阵定向测试2项通过、311项未选，未重复文档全套313项。本条收口回归证据，不关闭批次或总门禁。
历史失败、AI-0人工审核、DEVICE_PENDING和既有未关闭/后置状态不变；不安装、不调用模型、不提交推送合并部署。

### 29.28 等待计数依据期间的最小交付整理（2026-11-02）

用户批准本地交付盘点、真实验收清单准备和当前状态入口整理；不授权counter实现或真实发送。
ENGINEERING_SYNTHETIC_ACCEPTED / QUALIFIED_COUNTER_PENDING保持，B/D/AI-1 OPEN。
当前入口为测试方案§17，新增§17.2～§17.3记录双仓交付范围和未授权的小批验收清单；计划§9增加当前入口，旧记录保留。
本轮重新核对LMS45项、DeepTutor23项源码指纹，68项全部一致；6项契约fixtures匹配A批hash。
37个manifest/patch文件中的33项补丁/父摘要引用及4条明确父manifest路径/hash匹配，原矩阵manifest及补丁未改。
未重新应用全部补丁或重跑原始业务验证；两仓未提交实现均在当前源码清单内，本地依赖软链接排除未来交付且不删除。
三组AI-0原始输入本轮尚未定位到可直接引用的原文，标记为执行准备待核对，不用自行新拟内容冒充已批准输入。
真实验收建议最多3组单次串行，费用额度/完整请求/计数资格待落实及另行批准；未知即停、保留原映射和占用。
人工记录输入准备、等待、审核修改及可比人工基线，保留原文错误和修订版本；AI-0的15/5分钟及10元不转移。
§29.27的全量0失败/1条件跳过、单独18项补验、DeepTutor局部16项/1 warning与历史失败分开保留，不新增全绿结论。
本轮仅文档整理，不关闭总门禁、不提交推送部署、不访问服务器或模型密钥。
验证记录：首次直接 `node scripts/check-family-docs.js` 使用默认Node26且缺dotenv解析路径，exit1；
随后以已有Node22、NODE_PATH指向既有依赖执行同一脚本，exit0；未安装依赖或修改校验代码。
同一环境执行既有familyDocumentationGate的AI-1历史/当前矩阵定向用例，2 passed、311未选、exit0，未宣称313项全跑。
`git diff --check`、三份文档200个相对文件链接与代码围栏检查通过，68项源码指纹复查一致。
命令结果在本轮工具记录中，未另存完整原始日志；不将本轮检查冒充独立业务复验或历史证据重新冻结。
限定独立文档复核未发现新增P1/P2或范围扩张；独立核对68项源码、6项fixtures、37份manifest/patch、
33项摘要引用及4条父路径/hash、双仓HEAD与本地依赖排除项一致。未独立重跑测试或全部补丁重建。
确认计数/费用资格、三组原文、人工价值及发布仍待验；本记录为准备工作复核通过，不是B/D/AI-1关闭批准。
T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING及REMAINDER_DEFERRED保持。

### 29.29 最小收尾用户复审通过及原创输入只读核对（2026-11-02）

用户确认§29.28最小收尾复审通过，批准更新评审记录及只读查找三组已批准原创输入；不授权替换输入、模型调用或关闭AI-1。
复审确认双仓68项指纹、6项fixtures、37份manifest/patch、33项摘要引用及4条父路径/hash匹配；
文档状态、相对文件链接及diff通过，既有矩阵定向2 passed/311未选，不改写为业务全量复验。
该批准仅收口交付盘点及验收准备；ENGINEERING_SYNTHETIC_ACCEPTED及B/D/AI-1 OPEN保持。

本轮通过原对话分页读取找到完整草案、用户批准、历史inputs.json全文创建记录及执行前hash；
详见测试方案§17.4。批准原文与历史压缩封装不是逐字相同，已逐组列出省略条件，不用封装替代原文。
内存重算历史inputs.json匹配 `1df9c3764429b287c347e9448a8419cafca9cd57b1c96239d6ae8161149ce7d6`；
原临时目录已不存在，未重新创建原证据文件、运行旧脚本或连接服务器。
原文已定位，但AI-1适配/完整请求冻结与确认仍待完成；历史计数和调用授权不转移。
查找时旧动态线程工具不可用、超出分页/输出参数限制及一次临时目录扫描权限拒绝均未计为成功查找；
改用现有线程工具有界分页后取得原文。首次摘要命令的shell双引号触发Markdown反引号替换，
该次草案摘要无效；修正为单引号安全传参后重新计算，不采用错误摘要，不执行历史代码。
本轮修订后以现有Node22/依赖执行文档状态校验及diff检查通过；AI-1矩阵定向2 passed、311未选，exit0；
68项源码指纹再次匹配。上述为本轮主线程验证，不冒称独立业务重跑或计数资格验收。
本轮不调用模型、不读取密钥、不提交推送合并部署；计数资格、历史失败、DEVICE_PENDING及既有后置范围不变。

### 29.30 三组已批准AI-1文本冻结候选（2026-11-02）

用户批准当前三组适配system/user及整理冻结，不授权实际发送或AI-1门禁关闭。
候选入口为测试方案§17.5及[evidence/ai1-inputs-20261102](evidence/ai1-inputs-20261102/README.md)。
输入文件SHA256为b466c648208fdd67f256d98de700ecc729e0d4669884cc9f9cd08fe64a92af44，
完整Provider正文归档SHA256为016075d9d3a36563d903e4727e6e8c1659e8a337eca50b48a1a53786d8e39ffb。
manifest登记每组system/user/messages/body hash；来源消息及历史封装摘要分开记录，准确差异明确列出。
文本批准已取得，归档仍FROZEN_PENDING_REVIEW_NOT_AUTHORIZED；本记录为主线程自查及提交复审，不冒称独立通过。
三组均匹配对话批准内容，现有normalize/buildPreview未改变文字；规范正文和各层摘要一致，68项源码指纹一致。
正文候选不含运行时权限、profile、counter、报价、费用预留或截止时间；不冒充完整operation或生产requestHash。
文档状态校验exit0；既有矩阵定向2 passed/311未选，非完整回归，不改变历史失败与已有通过证据的区分。
QUALIFIED_COUNTER_PENDING、人工修订后方可使用、未知结果原命令及占用保护保持；B/D/AI-1 OPEN。
历史失败、DEVICE_PENDING、T4/T8 OPEN、T9 NOT_STARTED、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED不变。
未调用模型、读取密钥、访问服务器、提交推送或部署；真实发送仍须资格/费用/执行另行批准。

### 29.31 输入候选复审证据归并（2026-11-02）

§29.30冻结候选主线程复审通过，随后限定独立复核未发现新增P1/P2。
原5文件及manifest SHA256 5205bcee316e319d8bae60e3cd55960b22764cb2e14558b8581ef67067fd9a43保持不变；
不倒改冻结状态、不冒称用户已批准归档验收。当前说明见测试方案§17.6。
主线程核对批准system/user、原草案消息hash；独立复核只背书当前文件/正文/源码一致性，未读原会话。
独立以已有Node22执行归档JS、字段与角色白名单、标准答案排除、BOM/换行和68项指纹检查通过，
现有文档状态校验exit0；未重跑Jest、完整业务测试或真实Provider。主线程定向2 passed/311未选不冒充独立结果。
全部实际正文无2852/7004/1872等人工答案及旧变式题生成要求；README人工答案不是外发材料。
2026-11-02北京时间19:55只读检查原官方询问会话、全部邮件域名/主题及退信范围，无相关回复/退信；
未对外发送、未修改邮件或定时任务。QUALIFIED_COUNTER_PENDING及费用/人工价值/发布待验不变。
这次仅补充有依据的评审记录，不关闭B/D/AI-1；历史失败、DEVICE_PENDING、T4/T8 OPEN、
T9 NOT_STARTED、Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING及REMAINDER_DEFERRED保持。
未调用模型、读取密钥、提交推送合并部署或扩大后置范围。

### 29.32 双仓保存交付授权（2026-11-02）

用户授权将已完成AI-1限定合成工程整理提交/推送专用分支并创建PR。
技术计数依据仅暂缓，QUALIFIED_COUNTER_PENDING、费用及人工价值待验不变；真实发送保持关闭。
本轮不合并、不部署、不调用模型，不将Git交付或CI通过视为B/D/AI-1门禁关闭。
双仓范围、公开材料检查及基线限制见测试方案§17.7；现有原始失败和冻结候选保留。
用户随后明确批准创建mflyn/DeepTutor公开fork并仅向自己的main提Draft PR；原上游origin保持不变。
新增保存交付索引见[evidence/ai1-delivery-20261102](evidence/ai1-delivery-20261102/README.md)，不覆盖旧manifest和失败记录。
T4/T8 OPEN、T9 NOT_STARTED、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING及高级恢复/新回收REMAINDER_DEFERRED保持。

### 29.33 双仓 CI 收口授权与失败保留（2026-11-02）

用户批准定位、最小修复、永久反例、自查及独立复评后推送原分支重验；不合并部署或调用模型。
LMS旧运行41446657081的Task 11链接冲突及DeepTutor旧运行41447420768的Ruff失败、
macOS runner容量取消和下游未执行分别保留，不能以本机定向通过宣称双仓CI已通过。
修复与证据见[evidence/ai1-ci-20261102](evidence/ai1-ci-20261102/README.md)。
默认关闭、QUALIFIED_COUNTER_PENDING、B/D/AI-1 OPEN及§29.32全部历史/后置状态保持。

### 29.34 T8 与 AI-1 双仓限定合并及合并后 CI（2026-11-03）

用户批准分别处理：先个人 fork DeepTutor，再 T8 限定本地交付，最后 AI-1 默认关闭合成工程；
每步核对固定候选和 CI，使用 merge commit，不部署、不启用真实模型。

| 交付 | 已验收候选 HEAD | 合并 SHA | 合并后证据 |
| --- | --- | --- | --- |
| mflyn/DeepTutor [PR #1](https://github.com/mflyn/DeepTutor/pull/1) | `372a36842d945083993e9bfb8bb40a659a384426` | `a5e64ca49667ddba2a0ba80c02ac1c59959dc2f9` | [Tests 41466687632 attempt 3](https://github.com/mflyn/DeepTutor/actions/runs/41466687632/attempts/3) success；[Repository Hygiene 41466688020](https://github.com/mflyn/DeepTutor/actions/runs/41466688020) success |
| LMS T8 [PR #36](https://github.com/mflyn/LMS/pull/36) | `1d49abb11580172fa86a7e282cb31588bf682027` | `c0e16594762fca194c1a51fcf518fd4024b41180` | [CI 41559078175](https://github.com/mflyn/LMS/actions/runs/41559078175) success |
| LMS AI-1 [PR #37](https://github.com/mflyn/LMS/pull/37) | `158976b5ef306fe88f3af4b2eec70708821e64c8` | `4655d30f1b61b55f400b67f16f9143dd191de1d2` | [CI 41564246688](https://github.com/mflyn/LMS/actions/runs/41564246688) success |

合并后的三个文件树分别与对应候选完全一致；没有通过改写 GitHub 历史覆盖新内容。
T8 合并后才将 AI-1 PR 从 T8 分支改为 main；164 个差异文件的路径、状态、增删数和 blob SHA 一致，
差异清单 SHA-256 为 `d30c4b3fb45e05b72bc04a44a7e7389a54bd28a5f957a7c92f81d5cf84a5a662`。
随后原候选的[新基线 CI 41561602500](https://github.com/mflyn/LMS/actions/runs/41561602500)通过，
再合并并检查合并后 CI。该新基线运行是 source HEAD 的 workflow_dispatch，不冒充 merge SHA 的运行。

**验证范围与历史保留：**

- T8 合并后原 01–18 含 07b/13b 通过：后端 161 suites / 4933 tests，前端 57 suites / 739 tests，
  Task11/Task12/自主学习浏览器分别 4/1/54 项。Compose 配置、构建、启动、原媒体 smoke 与 Git clean 通过。
- AI-1 合并后同一完整入口通过：后端 168 suites / 5136 tests，前端 59 suites / 788 tests，
  Task11/Task12/自主学习浏览器分别 4/1/71 项；Compose、smoke、Git clean 和证据上传通过。
  两组数字来自不同固定版本，不相加，也不替换原批准时的全量失败或条件跳过。
- DeepTutor 合并后[attempt 1](https://github.com/mflyn/DeepTutor/actions/runs/41466687632/attempts/1)
  和[attempt 2](https://github.com/mflyn/DeepTutor/actions/runs/41466687632/attempts/2)因 hosted macOS ARM64
  runner 未分配而失败，两个 macOS 作业无执行步骤，Python 矩阵因前置失败跳过；没有因此修改矩阵或断言。
  用户批准的 attempt 3 仅重试未成功作业：两项 macOS 和 Python 3.11–3.14、汇总均实际通过，
  原已成功作业沿用原结果，不能写成所有作业重新执行。既有 Four-worker browser acceptance
  因外部 fixture 未配置仍 skipped，不计为通过。
- LMS 可选性能、安全扫描、镜像发布和部署作业未启用；这些不属于本次已验收范围。
  §29.33 的旧 CI 失败、全部原始冻结补丁/manifest、历史 Docker INCOMPLETE_FAILED 均保留。

**当前状态与仍未授权事项：** AI-1 为 ENGINEERING_SYNTHETIC_ACCEPTED / MERGED_DEFAULT_OFF，
T8 为 LOCAL_TECHNICAL_ACCEPTANCE_PASS / MERGED；T4/T8/AI-1 总门禁 OPEN，B/D OPEN。
QUALIFIED_COUNTER_PENDING、另行费用授权、真实调用/人工价值验收仍待完成；不沿用 AI-0 的10元授权。
人工核验及修订后方可使用、版本审核、未知结果保留原命令和预算占用边界不变。
DEVICE_PENDING、T9 NOT_STARTED、T5-NB-001/002 OPEN_NONBLOCKING、D01/T2-G 未关闭、
高级删除恢复与新孤儿回收 REMAINDER_DEFERRED 保持；NAS 暂缓及
LEGACY_USER_DELETION_EVIDENCE_INSUFFICIENT 不因代码合并而消除。
本轮未部署、未调用真实模型，未授权真实数据备份/恢复或继续扩展后置功能。

PR 收口记录：[DeepTutor](https://github.com/mflyn/DeepTutor/pull/1#issuecomment-6592080613)、
[T8](https://github.com/mflyn/LMS/pull/36#issuecomment-6593228958)、
[AI-1](https://github.com/mflyn/LMS/pull/37#issuecomment-6593958327)。
随后用户仅授权本地补齐本节、计划和交付索引并做状态校验；该文档修订不新增提交、推送、部署或模型调用授权。

本次文档同步自查：既有 `node scripts/check-family-docs.js` 通过；
`familyDocumentationGate.test.js` 定向运行 1 suite / 313 tests passed，0 failed/0 skipped，exit 0（41.47秒）。
`git diff --check`、新增本地链接目标和两个交付索引历史正文保留检查通过。
仅四份 Markdown 修改，未调整校验规则或测试断言；上述为本轮开发自查，不冒称新增独立复评或全量产品回归。

## 30. AI2-1 最小差异设计（2026-11-03）

用户授权只读核对后编写本轮设计/API/测试文档，并进行自查及聚焦独立评审；未授权业务编码、
模型调用、依赖安装、真实数据操作、Git提交推送或部署。现有T8代码/证据和合并状态增量保留。

| 项目 | 当前状态 |
| --- | --- |
| AI2-1 最小设计/API/测试方案 | READY_FOR_REVIEW / USER_APPROVAL_PENDING |
| AI2-2～5实现/永久反例执行 | NOT_STARTED / PLANNED_NOT_EXECUTED |
| AI-2总门禁 | OPEN |

范围为家长明确发布已批准讲解、孩子图片订正、家长按版本退回/通过及孩子回看；不写掌握/奖励，
不增加AI3题目生成、K12、OCR/PDF扩展或后置恢复平台。当前AI1仍家长专用，新增孩子白名单投影；
媒体必须明确AI2用途/引用类型，不冒用任务完成字段。需要用户批准的产品选择集中在设计§1。

交付入口：[设计](../superpowers/specs/2026-11-03-family-ai2-minimal-design.md)、
[API](../api/family-ai2-api.md)、[测试矩阵及评审记录](family-ai2-test-plan.md)。
本轮验证只证明文档结构/一致性，不能写成新接口或永久反例已运行；详细评审与验证结果见测试方案§5。
聚焦独立评审及两项P1修订复核通过（仅设计层）；既有文档回归313项通过，用户设计批准仍待完成。
AI1的QUALIFIED_COUNTER_PENDING、人工审核、真实发送关闭保持；不把设计或合成测试计划当真实启用资格。
T4/T8/AI-1 OPEN、DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、两项非阻断补测、
高级恢复/新回收REMAINDER_DEFERRED、T9 NOT_STARTED不变。用户批准设计后才进入下一批编码。

2026-11-03后续批准：用户批准AI2-1三稿及§1产品取舍，关闭两项设计P1（CLOSED_DESIGN，实施保护待验），
授权AI2-2本地合成实施。上表为送审历史；当前AI2-1 APPROVED、AI2-2 IMPLEMENTING、AI2-3～5 NOT_STARTED，AI-2 OPEN。
仅独立事务/HTTP候选，不提前正式装配；不调用模型、不提交推送部署。批次证据见测试方案§6，既有未关闭/后置状态不变。

AI2-2当前本地候选READY_FOR_ACCEPTANCE：独立评审P2成功确认依赖媒体已修复并经聚焦复核，
自查空图片审核反例已修复；定向3/33、homework全量41/1519、文档1/313通过，0 failed/0 skipped。
首轮模块缺失、HTTP沙箱EPERM、故障注入路径错误、自查及评审红灯均归档；完整范围和哈希见
[AI2-2证据索引](evidence/ai2-2-20261103/README.md)。仅独立工厂，本批无正式路由/媒体提交/认证正文/页面。
AI2-1两项P1关闭仅指设计；AI2-3运行保护待实施，AI2-3～5 NOT_STARTED、AI-2 OPEN不变，批次验收待用户批准。

后续用户复审通过并批准AI2-2限定本地合成批次验收，关闭成功确认依赖媒体P2（CLOSED）。
绑定上述冻结补丁`071e5d390662a3c3b637567789d7c90513466396ee592be212954368a34ec46b`及独立复跑33项全通过证据；
来源/媒体替身和真实签名HTTP边界、原始失败证据均保留，详见测试方案§6及批次索引。
当前AI2-2 ACCEPTED、AI2-3 IMPLEMENTING、AI2-4/5 NOT_STARTED、AI-2 OPEN；授权仅本地合成实施，不调用模型/Git/部署。

AI2-3本地合成候选现为READY_FOR_ACCEPTANCE：持久提交恢复、严格类型媒体、认证正文及正常删除/保留清理完成本批验证。
本批混合绑定与清理后deleted占位两项P2均FIXED_REVIEWED，独立聚焦复核无新增P1/P2，待用户验收后关闭。
homework44/1576通过；resource原45/1931通过，后加入清单的两套另以同一配置49项通过；
最终提交专项60项、最终HTTP补强3项、文档313项通过，范围重叠不累计；非全仓/前端或Gateway验收。
累计49文件补丁SHA-256 `6e8592dc1d19a14140b6756e112d90254c13e893cdfa277cca1fdf6616e63855`，
基线重建及文件哈希一致，详见[AI2-3证据索引](evidence/ai2-3-20261103/README.md)。
错误入口Mongo生命周期失败exit130、各红灯/fixture失败均保留；未放宽断言、超时或跳过既有测试。
独立工厂默认off；正式runtime/Gateway/metadata transport与页面仍AI2-4/5，AI-2 OPEN不变。
T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项非阻断补测及所有后置范围不变；无模型调用/Git提交推送/部署。

AI2-3后续复审确认业务修复有效，另发现两项永久测试P2（不变owner租约到期、末次owned窗口切off）。
用户批准补齐三个永久反例及逐项变异；仅新增测试，原44项断言和其余48个候选文件不变。
新增测试的异常收尾独立意见亦仅在测试中修正；当前4套63项通过，收尾故障注入3项预期失败/44项通过。
最终变异、独立复核与新冻结证据见[测试方案§7.4](family-ai2-test-plan.md#74-两项永久反例p2补强2026-11-03后续)
及[候选索引](evidence/ai2-3-20261103/README.md#永久反例p2后续候选)。旧49文件补丁及历史失败不被覆盖。
最终逐项变异为租约1 failed / 46 passed、模式2 failed / 45 passed，独立源码/证据复核通过。
本轮两项测试P2和测试收尾意见FIXED_REVIEWED；AI2-3 READY_FOR_ACCEPTANCE，待用户复审，不关闭批次或AI-2总门禁。
新累计补丁`e26e219e73281872d4ec4460f4075cb838d7d845bc97bb9cdb66f831b7dafec0`已重建核对，
相对原候选只有一个测试文件增量；不改现有未关闭/后置状态，不调用模型/Git/部署。

用户随后复审通过并批准AI2-3限定合成验收，两项测试保护P2（不变owner租约到期/末次owned切off）CLOSED。
绑定上述`e26e219e...`累计补丁及候选清单`180b4e5875e1b04714b947dee46d9f9ad924c805a131d9318127bf1722d00621`；
独立复验4套63通过、两个逐项变异分别1/2预期失败、收尾3预期失败、恢复47通过，
见[批次验收索引](evidence/ai2-3-20261103/README.md#用户批准与独立复验证据)和测试方案§7.5。
AI2-3 ACCEPTED、AI2-4 IMPLEMENTING、AI2-5 NOT_STARTED、AI-2 OPEN；历史失败/DEVICE_PENDING/现有后置状态不变。
仅授权本地页面实施和合成验证，不调用模型、不提交推送或部署，不以批次验收关闭总门禁。

### AI2-4 页面候选与独立复核

本批实现家长精确发布/撤回/所见版本审核及孩子图片订正/反馈回看，当前AI2-4 READY_FOR_ACCEPTANCE。
页面6项评审意见及媒体拒绝优先P1均完成修订、永久反例与独立源码/证据复核，FIXED_REVIEWED待用户验收；
不与上文用户已批准CLOSED的AI2-3两项测试P2混淆。具体问题、变异结果见测试方案§8。
前端全量63套996通过，生产构建通过，最终两测试globalThis修订另有定向验证；保留原全量973/1失败、
评审red及lint失败。浏览器仅生产前端+明确API替身，本批不声称真实三服务/Gateway或正式业务验收。
最终65文件候选（原AI2-3 49文件未改、本批16前端文件）累计补丁
`b7fd4a5719c28e3555b2f7c73df681db7176c2c33e4a80dd6da327129b906ee1`，
候选清单`725d8017fe4b402f2a267c9afd8c26ee030d500aafeda71a5fa22283e2dc61d4`；
重建及证据见[AI2-4索引](evidence/ai2-4-20261103/README.md)，旧候选和历史失败不覆盖。
AI2-5 NOT_STARTED、AI-2/T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
T5-NB-001/002 OPEN_NONBLOCKING与高级恢复/新回收REMAINDER_DEFERRED不变，不调用模型、不提交推送或部署。

### AI2-4 草稿刷新 P2 修订候选

上一页面候选复审发现部分上传失败在普通手动/focus详情刷新时丢失、提交锁自动解除。
已按授权分离孩子草稿与只读作品生命周期，拒绝清理/身份隔离/所见审核保护保持，不改后端协议。
新增真实组件组合4项永久例，旧实现有效红灯2失败/2通过，修订后定向6套214通过、
前端全量64套1000通过；临时恢复共享epoch的变异2失败/2通过，已还原。
生产构建、lint、两种刷新与原发布订正审核回看API替身浏览器通过，未进行正式服务验收。
66文件候选清单`b1a52ef373fe8df1b3a7299e62be7c38f88786720cc674c549058805e63b9dc3`，
累计补丁`45aa5852842829c94ef40e76a14f0ef183d4fe4dd683b386fca6259ffd0b1a22`；
相对旧候选仅1个页面修改+1个永久测试新增，原AI2-3的49文件不变。
独立复跑3套84通过、旧页面2失败/2通过、六临时探针6通过、恢复候选后2套10通过，范围不混加。
独立核对66文件哈希，未发现新的可操作P1/P2；FIXED_REVIEWED待用户复审，不提前CLOSED，
详见[P2修订记录](evidence/ai2-4-20261103/draft-refresh-p2.md)。
旧996/95证据、原973/1及其他历史失败不覆盖；AI2-4待批次验收、AI2-5 NOT_STARTED、AI-2 OPEN。
保留T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项T5非阻断补测及后置范围。
不调用模型、不提交推送或部署，不以局部修订提前关闭总门禁。

### AI2-4 用户批准与AI2-5正式接线开工

2026-11-03用户批准AI2-4限定合成批次验收及草稿刷新P2关闭，其他本批已修复并复审P2也仅在合成批次范围关闭。
当前AI2-4 ACCEPTED、草稿刷新P2 CLOSED / USER_APPROVED、AI2-5 IMPLEMENTING、AI-2 OPEN。
上方READY_FOR_ACCEPTANCE/FIXED_REVIEWED及NOT_STARTED为历史快照，所有冻结hash、原失败和替身边界保留。
批准绑定66文件候选`b1a52ef373fe8df1b3a7299e62be7c38f88786720cc674c549058805e63b9dc3`；
最新主线程复验4套90通过、旧行为变异2失败/2通过、还原后2套10通过，无skip，重叠计数不累加。
summary及原始JSON/log、临时探针和还原源码另存原冻结目录下`review/main-8PwilZ/`，新清单绑定而不覆盖manifest，
见[批准与复验记录](evidence/ai2-4-20261103/draft-refresh-p2.md#用户批准与最新主线程复验)。本次文档更新未重跑测试。

AI2-5正式应用接线遵循[既有设计§7](../superpowers/specs/2026-11-03-family-ai2-minimal-design.md#7-开关启用与回退)：
`AI2_MODE`默认off，`AI2_STORE_CONTINUOUS`默认false；enabled及安全关闭后保留的历史读写必须连续性true且completion enabled。
启动事务/索引与正式connection检查；Gateway raw JSON 32 KiB+JWT；homework正式公共及内部media-access-check；
resource新增`POST /api/internal/media/ai2/inspect`，沿用服务凭据，只返回授权metadata、禁止路径和正文bytes。
off/连续性false不回退旧协议，maintenance隔离。详细接口见[API§5.1](../api/family-ai2-api.md#51-ai2-5-正式metadata-inspect接线契约)。
本节仅记录用户授权与IMPLEMENTING，不新设审批框架；正式HTTP/浏览器和实际测试结果由主线程后续追加，未声称通过。
T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、
高级恢复/新回收REMAINDER_DEFERRED及T9 NOT_STARTED不变；不调用模型、不提交推送或部署。

### AI2-5 正式接线候选与异步隔离P2

开工后的实际交付见[本批索引](evidence/ai2-5-20261103/README.md)：正式Gateway/homework/resource接线，
默认关闭、连续仓库/维护隔离，metadata及既有认证媒体/删除/恢复协议未回退。
独立复核发现读取等待期间切入隔离仍可能返回正文/metadata的P2；已补四处最终检查和六项永久例，
逐处变异均命中业务断言，独立新例与原探针复验通过，为FIXED_REVIEWED待用户复审，不提前CLOSED。
旧85文件候选保留；新86文件候选SHA-256为`b6b22e3c6992bc12da0fdcbcb6742cd4c416c7def64a0ef9bf0a03ea310920cf`。
正式浏览器及最终工程验收未完成，AI2-5 IMPLEMENTING、AI-2 OPEN；不得将正式HTTP或回归通过代替总门禁批准。

最终冻结源码的家庭后端8项目完整回归185 suites/5554 tests通过（exit0，含正式三服务HTTP4项），
Gateway另14 suites/132 tests通过；lint、文档状态及补丁格式检查通过。
此前uuid依赖映射导致的首次中止exit130及修复前失败留存，不与最终成功混写；
独立复验、实际命令及替身/未执行边界统一见[本批证据索引](evidence/ai2-5-20261103/README.md)。
原失败、DEVICE_PENDING、T4/T8/AI-1 OPEN、Docker INCOMPLETE_FAILED、两项非阻断补测及后置范围不变。

### AI2-5 正式接线用户批准与浏览器授权

2026-11-03用户批准正式接线限定合成子批ACCEPTED / USER_APPROVED，异步连续性P2 CLOSED / USER_APPROVED，
并授权下一步正式浏览器验证。AI2-5整体IMPLEMENTING、AI-2 OPEN；此前FIXED_REVIEWED及候选状态保留为历史快照。
批准绑定86文件候选`b6b22e3c6992bc12da0fdcbcb6742cd4c416c7def64a0ef9bf0a03ea310920cf`及既有累计补丁，
不覆盖旧133份证据manifest、旧document-manifest、历史失败或冻结hash。

最新独立复核verification及原始JSON/log对应homework 4套86、resource 3套68、Gateway 2套87，
合计9套241项通过、零失败/跳过；正式HTTP4项已经包含，不另计。
归档家庭185套5554项、Gateway14套132项及历史逐项变异仅核验、未重跑；本次文档更新也未运行这些测试。
10份复核产物另存原项目冻结目录下`review/approval-independent-20261103-2154/`，新review-manifest绑定，
详情见[批准与复验证据](evidence/ai2-5-20261103/README.md#正式接线用户批准与浏览器接续)。

主线程接续正式服务浏览器fixture/test及实际执行，覆盖闭环、刷新/重登、原命令未知结果恢复、账号隔离和审核冲突，
以及对应前端回归/构建；本次仅记录授权，正式浏览器尚未通过，不以API替身或HTTP通过替代。
T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、
高级恢复/新回收REMAINDER_DEFERRED、T9 NOT_STARTED不变；不调用模型、不执行Git或部署，不新增审批框架。

### AI2-5 正式浏览器候选与待复审P2

接线子批ACCEPTED、原异步连续性P2 CLOSED / USER_APPROVED保持。浏览器增量当前Chromium-final 8通过、
零跳过/重试，runtime 6、共享T2 HTTP 6套36、前端64套1003通过，构建成功保留旧caniuse警告。
真实七服务Gateway/user/homework/resource/progress/analytics/notification及Mongo/media/fs/auth/login链路，
AI1仅人工批准合成artifact预置、query-only+拒绝sentinel零调用；network仅丢真实成功响应/延迟/abort一上传，不伪造业务成功。
8项覆盖完整链路和删除撤回、共管冲突、兄弟媒体拒绝、partial refresh、public response loss精确重试、
remote commit loss真实PIN重登/原命令恢复，以及跨标签迟到GET/media的身份隔离。

同URL回看P2已补3永久组件反例，独立组件35通过、两handler逐项变异2失败/33通过及1失败/34通过；
recovery四例缺unchanged保护P2已补、独立静态复核及主线程最终8项通过。两项均待本轮用户复审，不提前CLOSED。
Kepler独立WebKit初轮执行中已报告四项主/边界场景在最终健康断言失败，完整结果待补，不计全绿；AI2-5 IMPLEMENTING、浏览器候选待用户、AI-2 OPEN。

pre-WebKit的92文件快照`06c6d407c0a002f79f40287c0baed354ec21d6c4279d0bc02ad127f2b96b9b32`，
patch `2163fccea488fc1aea225d20549bde9d0c3ae0e2959e6b83a63430621d676464`，相对接线9变更/新增，排除无关T8。
旧approval manifest及旧冻结哈希不改；已知log/JSON新归档validation，历史runtime/component/browser/lint红灯全部保留，
其中first为真实产品失败，fixed为精确Cycle CAS夹具预期，matrix为label定位，不混写为同一原因。
WebKit初步归因为登录后硬导航中断Today的daily-learning-plan请求产生access-control pageerror；
待初轮结束后主线程再按既有等待初始化响应模式修helper，保留errors断言，须新冻结候选及实际验证。
本次不改helper、不发布最终hash，旧06c6快照及失败保留。
详情及待补档案hash见[浏览器候选记录](evidence/ai2-5-20261103/browser-acceptance.md)。
T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、
高级恢复/新回收REMAINDER_DEFERRED与T9 NOT_STARTED保持；无模型/Git/部署，不重跑旧全量或新增审批框架。

### AI2-5 WebKit修订后最新候选

初轮独立WebKit已完整结束7失败/1通过、exit1：七项均在初始化请求被硬导航中断产生的errors健康断言失败，
92源码及构建hash前后一致，无本轮新增进程遗留；不能把失败点后的不变量断言算作通过。
main仅改fixture.login等待真实Today初始化响应（含明确childId的dailyplan，parent另等weekly/mistakes）全部200且finished为null，
不改产品/原健康断言/120秒超时；定向WebKit1通过14.7秒，随后新候选独立WebKit8通过1.7分钟、零跳过/重试。
新candidate `54fac3b191715cb90343774aac7c8e87691201018852017d0986665e5e3c219a`，
patch `9a760baacb605d94fc5fdc7efe8ee0eb9ba9721dbdea145caf56830fe295aeee`，92文件，相对assembly9项、较旧06c6仅fixture变化。
旧pre-WebKit快照及7失败/1通过永久保留；本轮两项P2 FIXED_REVIEWED待用户，不CLOSED，原接线批准不变。
main同新候选Chromium最终8通过、exit0、99.541秒（`chromium-verified.json/.log`）；独立WebKit8通过、exit0、101.656秒，均零跳过/重试。
独立`webkit-final-verification.json`确认92源码/8构建文件/config前后哈希一致，无本轮process/root残留，旧root不动，收尾完成。
`execution-summary.json`区分本批既有frontend 64/1003、HTTP 6/36与旧backend 185/5554，不冒称最终双浏览器阶段重新跑过这些回归。
现有Node22依赖、NODE_PATH/T2_WEB_BUILD及Playwright三个spec命令见[实际入口](evidence/ai2-5-20261103/browser-acceptance.md#实际命令入口)，WebKit加`--browser=webkit`。
finalvalidation及manifest由main统一归档并另补哈希；main报告lint-final全仓0且无输出。
本次只追加五份文档、不重复归档或改旧approval manifest；[完整最新记录](evidence/ai2-5-20261103/browser-acceptance.md#最新冻结与webkit复验)。
本地正式浏览器候选已完成待复审，两项新P2 FIXED_REVIEWED / USER_REVIEW_PENDING；AI2-5 IMPLEMENTING、AI-2/T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、T5-NB-001/002及所有后置范围不变。

### AI2-5 浏览器批次批准及总门禁剩余条件

2026-11-03用户明确批准本批正式浏览器验收及两项P2关闭，仅限定本地合成范围。
浏览器子批ACCEPTED / USER_APPROVED；同URL回看P2、recovery不变量保护P2 CLOSED / USER_APPROVED。
原正式接线子批ACCEPTED及异步连续性P2 CLOSED不变；AI2-5汇总IMPLEMENTING、AI-2总门禁OPEN。
此前待批/运行中/失败快照保留，不能用本次批准替代总门禁批准或真实启用。

批准绑定candidate `54fac3b191715cb90343774aac7c8e87691201018852017d0986665e5e3c219a`，
patch `9a760baacb605d94fc5fdc7efe8ee0eb9ba9721dbdea145caf56830fe295aeee`；
最新独立复审组件35、WebKit8通过（110.124秒，零跳过/重试），92源码/134证据/9文档及构建哈希一致，补丁重建一致。
20份原始复验产物归档到最终候选的`review/user-approved-20261103/`，新增manifest
`7cff9dafe168f9f24532a33d0b0d6735fba28abcd6706bdf60f5cac982677886`；旧manifest不改。
本次仅核对并登记上一轮实测，不冒称新重跑产品测试。状态校验、证据边界及剩余表见
[浏览器批准与剩余条件](evidence/ai2-5-20261103/browser-acceptance.md#浏览器批次批准与剩余条件)。

总门禁仍缺：测试方案§1/AI2-PUB-01/FLOW-01规定的真实AI1原候选→人工修订/批准→Tutor入口AI2发布连接，
以及§2永久用例矩阵与分层证据逐项归并、必要补验后的最终工程汇总评审和用户关闭批准。
当前正式HTTP/浏览器只预置approved AI1制品，不将它当作上述连接验收；后续可用既有Provider替身，无须真实模型调用。
DEVICE_PENDING、T4/T8/AI-1 OPEN、Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、
高级恢复/新回收REMAINDER_DEFERRED、T9 NOT_STARTED保持。真实环境/发送/部署另验；不提交推送，不启动AI3/K12。

### AI2-5 矩阵归并与AI1正式连接补验

用户授权归并测试矩阵及补最小AI1人工修订/批准→AI2连接。现已逐一核对31个ID的永久断言与既有执行档案，
初始归并14核心覆盖/15部分/2连接待验；不能以过往总数或子批批准替代未覆盖子条件。
新增两份显式跨仓验收测试，复用真实DeepTutor main/operation/store/SDK（合成Provider transport/counter）和LMS正式应用，
任务/媒体-only错题均实际生成、修订、共管批准、Tutor Link发布、孩子订正、退回再交、家长通过及孩子回看。
不改业务源码、旧断言、默认关闭配置；不调用真实模型，也不把合成预算视为真实费用控制资格。

累计94文件candidate `b2f1632a44d08145be938cabf4e46e9fa5d0222293dbe200c2eb5f711c709f16`，
patch `2cbf4a01a4ecb5d1ceca398325c4a45d7ebeae26bdbee51f631b4f5a48bd9dc7`，94文件重建一致；
作者98份原始证据manifest `bd4b915face20a116037ecc078882a3ba0d1047c65bd942e1b7e3de8e86da7c4`。
相关组件6套224、服务及正式HTTP2套30、本次最终双来源双浏览器4项通过（66.36秒），独立实际WebKit两格2通过（37.474秒）。
导入收集exit2、修订等待竞态1失败及三保护补强前4通过均原样保留；不重写上批失败或全量结果。

独立静态复核提出Node出站、拒绝写调用计数、顶层source白名单三项测试保护P2，
已补永久探针/精确断言，作者四格及独立WebKit两格通过；2026-11-04复审原四格4通过79.73秒，用户批准本批连接ACCEPTED及三项P2 CLOSED / USER_APPROVED。
完整边界、命令和后续独立结果统一见[连接记录](evidence/ai2-5-20261103/bridge-acceptance.md)。

本轮连接增加PUB-01/FLOW-01/ATTEMPT-01证据，最新矩阵17核心覆盖/14部分。
剩余新命令提交竞争、终态异正文、带历史再发布、指定恢复拒绝和媒体竞争等缺口见
[矩阵§4.2/§7](evidence/ai2-5-20261103/matrix-reconciliation.md#42-连接以外的明确闭合缺口)，
属于总矩阵闭合待决，不把它们自动后置或全绿；本次桥接不是总门禁关闭材料全部完成。
AI2-5 IMPLEMENTING、AI-2 OPEN；原已批准子批及P2关闭保留。本次三项P2已批准关闭，不延伸为总门禁批准。
历史失败、DEVICE_PENDING、T4/T8/AI-1 OPEN、Docker INCOMPLETE_FAILED、T5-NB-001/002 OPEN_NONBLOCKING、
高级恢复/新回收 REMAINDER_DEFERRED、T9 NOT_STARTED保持；没有真实环境/Git/部署操作。

### AI2-5 新UUID竞争与终态重放补验

2026-11-04用户授权补ATTEMPT-03、REVIEW-02、IDEM-01。两份原测试文件新增9个永久例，业务实现及原断言不变。
真实Mongo事务屏障覆盖open/revise双新UUID竞争、未知保锁及原命令恢复、非法状态新命令零写，
终态review/withdraw逐字段异正文准确409且首次审计不变；唯一版本索引实际重复写拒绝。
最终homework全部AI2 10套188通过44.952秒，五项临时副本变异均命中预期断言；
首轮8项定向/4套88项、变异工具预估3而实际2失败的历史均保留，不累计为不同需求覆盖。
独立发现新增测试异常屏障收尾P2，已补单侧finally、有界失败释放及永久故障例；独立新增9项10.634秒通过并核对五项变异，FIXED_REVIEWED / USER_REVIEW_PENDING，不提前CLOSED。
冻结候选 `5d796b39cdf89977d4222bfd3fe7793717d076a1267621aebd53a7218f4e7fbf`，
累计patch `f6140504459c1a0291c700001e8d721c8627ed7a3f0d93d7aabd737906d73992`；
相对已批准连接仅两测试变更，92文件不变，94文件从基线重建匹配。
评审和证据见[增量记录](evidence/ai2-5-20261103/concurrency-acceptance.md)；矩阵20核心/11部分，
本增量待用户复审，AI2-5 IMPLEMENTING、AI-2 OPEN及全部未关闭/历史/后置边界不变。

2026-11-04后续用户批准：上述竞争/终态补验ACCEPTED / USER_APPROVED，屏障异常收尾P2 CLOSED / USER_APPROVED。
冻结candidate/patch不变，绑定最新独立2套9项11.392秒、退出0的JSON/log及重建核验，见[批准记录](evidence/ai2-5-20261103/concurrency-acceptance.md#2026-11-04-用户批准及本轮复验证据)。
原188项及历史失败、此前独立9项转录均保留，不混同为一轮全量。

### AI2-5 发布版本、来源快照与输入边界补验

用户授权继续补PUB-03/04、ATTEMPT-02，四个既有测试新增21项，不改业务或旧断言。
最终homework AI2 10套206通过、相关前端5套204通过，四项隔离变异有效；
首轮组件新测试定位/等待失败及冻结工具错误保留，不将失败写为全绿。
本批candidate `d46276d8184a525fa4eb960ce7f1ae53c6e60ad08463c3f8b5bae42352053267`，
累计patch `1a07531f38c9ddf92c814b1eb9e9edf983cebd184c525ee47366d2ba340f3901`，94源码重建一致。
详细测试、独立复评及状态以[本批记录](evidence/ai2-5-20261103/publication-boundaries.md)为准，未经用户批准不记ACCEPTED。
独立新增后端18项及组件3项通过，首轮后端EPERM suite失败保留；三行覆盖经独立复评归并为23核心/8部分。
AI2-5 IMPLEMENTING、AI-2 OPEN；T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
两项非阻断补测、计数资格待验及高级恢复/新回收后置全部保留。无真实模型、Git写入、部署。

2026-11-04后续用户批准：发布版本、来源快照及输入边界补验ACCEPTED / USER_APPROVED。
绑定原冻结候选与最新独立后端18项、组件3项及哈希核验，见[批准记录](evidence/ai2-5-20261103/publication-boundaries.md#2026-11-04-用户批准及本轮复验证据)。
原开发206/204、首轮失败及旧待审快照不改写。本次只批准子批，AI2-5 IMPLEMENTING、AI-2 OPEN不变。

### AI2-5 实时权限、原命令恢复与迟到响应补验

按用户授权只修改四份测试，新增后端9/组件7，覆盖AUTH-01、RECOVER-04、SESSION-02。
正式PIN设置/登录/重置连接实际user-service与Gateway；持久pending/成功终态撤权后原命令恢复拒绝；
recover403/404清理私有视图并隔离迟到detail/command，detail拒绝隔离迟到recover，网络失败保原UUID及新写锁。
开发homework全部AI2 10套215通过、相关前端5套211通过；保留首轮后端两项新测试状态码预期错误，精确401修订未改业务。
独立静态复评发现前置等待finally范围P3，已仅调整测试收尾；原版和修订后证据不混写，详见[本批记录](evidence/ai2-5-20261103/auth-recovery-boundaries.md)。
最终94文件candidate `55dccf04033d0a2fbf89275d2bde0fa71b0444084a59db25cc5270a480ab9735`，
累计patch `607e3388451f6eb5dd4cb402157d5d9d661085d250397d547f8ed2b65bb4b089`，90个其他源码不变，无关T8不纳入。
矩阵26核心/5部分；本批及新P3待用户复审，不自动CLOSED，AI2-5 IMPLEMENTING、AI-2 OPEN。
保留历史失败、T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、两项非阻断补测、计数资格待验和后置范围；无模型调用、Git写入或部署。

2026-11-04后续用户批准：AUTH-01/RECOVER-04/SESSION-02 ACCEPTED / USER_APPROVED，P3 CLOSED / USER_APPROVED。
绑定上述最终候选和[本轮独立9/7及P3异常收尾复验](evidence/ai2-5-20261103/auth-recovery-boundaries.md#2026-11-04-用户批准及本轮复验证据)，
原215/211和首轮失败不改写。接续PUB-02/VIEW-01，候选、验证、独立复评和最新覆盖状态见[当前记录](evidence/ai2-5-20261103/publication-visibility.md)。
本次批准不扩及AI2-5汇总或AI-2总门禁，全部未关闭与后置状态不变。

### AI2-5 撤回历史与隐私竞争补验

接续用户授权补齐WITHDRAW-01/02、MEDIA-04。三测试新增7项，无业务变更；homework AI2 10套224通过、resource受影响契约套件53通过，
独立新增4/3与开发回归分开，四项变异分别2/1/2/1失败。冻结候选及评审结论见[本批记录](evidence/ai2-5-20261103/withdrawal-privacy.md)。
首次4项null语义断言错误、resource依赖路径失败、误选范围中止退出130及诊断工具误判单独保留，不写为全绿。
当前本批和上一批PUB-02/VIEW-01均未获用户验收；矩阵核心覆盖不等同AI2-5或AI-2总门禁关闭。

### AI2-5 两批批准与总门禁待审材料

2026-11-04后续用户明确批准PUB-02/VIEW-01及WITHDRAW-01/02、MEDIA-04补验：
ACCEPTED / USER_APPROVED / LOCAL_SYNTHETIC_ONLY；上述待审表述保留为送审快照。
绑定candidate `9f73c84f4281ee83d7752d4cbdfb86cc4e4aaa2a42a73eae8cead22de42eab44`及
`4398c4efadfb6269f4e7a34edcf87c7f560a5fc30012a50f2e97eebf2efaae80`，
最新独立homework9项/resource3项及原AST、哈希核验已独立归档，详见[批准与关闭材料](evidence/ai2-5-20261103/closure-readiness.md)。
矩阵首页摘要P3 CLOSED / USER_APPROVED：当前入口改为§12的31核心/0部分，历史计数和失败不回写。
AI2-VIEW-NB-001及原两项非阻断补测仍OPEN_NONBLOCKING，不与本次摘要P3混同。

限定合成核心缺口已补齐，材料READY_FOR_REVIEW；AI2-5仍IMPLEMENTING、AI-2仍OPEN，
待用户单独批准汇总与总门禁关闭。未执行本轮全量、浏览器或完整发布，旧全量与定向证据分开。
DEVICE_PENDING、T4/T8/AI-1 OPEN、Docker INCOMPLETE_FAILED、计数资格待验和全部后置状态保留。
本轮只改批准文档及归档复审证据，不调用模型、不提交推送合并或部署。

### AI2-5 汇总与 AI-2 限定合成工程关闭

2026-11-04用户在上述材料准备后明确批准关闭：AI2-5 CLOSED、AI-2 CLOSED，
USER_APPROVED / ENGINEERING_SYNTHETIC_ONLY，当前唯一状态声明位于本Gate首页。
详细批准范围、冻结候选和分层证据见[关闭记录§6](evidence/ai2-5-20261103/closure-readiness.md#6-总门禁关闭批准与校验)。
31行核心覆盖不等于本轮独立跑31例；开发全量、定向复验、正式浏览器和变异保持各自候选身份，旧失败不覆盖。
本轮仅同步10份文档和既有状态校验器，42项AI-2关闭探针及两项校验器变异通过；业务源码未改。
所有历史IMPLEMENTING/OPEN/待批准描述保留为当时快照，不覆盖本次用户明确授权。
DEVICE_PENDING、AI2-VIEW-NB-001及T5-NB-001/002、T4/T8/AI-1 OPEN、Docker INCOMPLETE_FAILED、
QUALIFIED_COUNTER_PENDING及REMAINDER_DEFERRED保持。未调用模型、未提交推送合并、未部署，不自动启动后续业务。

### AI3-1 设计批准与首批本地实现（2026-11-04）

用户明确批准AI3-1最小设计、API、测试方案及设计§1取舍：AI3-1 ACCEPTED / USER_APPROVED。
孩子提交摘要P1与事件生效时间P2 CLOSED / USER_APPROVED，原设计待审与复审证据保留在
[测试计划§5/6](family-ai3-test-plan.md#5-本轮设计检查记录2026-11-04)。
AI-3 OPEN / IMPLEMENTING，首批仅未装配的手工候选状态闭环，批次仍待验收；
范围、永久反例、验证与独立评审见[首批交付记录](evidence/ai3-a-20261104/README.md)。
无AI3生产路由、真实模型、媒体写入、复习效果写回或页面验收，不将局部通过等同完整28行或总门禁通过。
T4/T8/AI-1 OPEN、DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、非阻断补测、计数资格待验及后置范围保持。
本次仅追加此段，既有未提交T8及合并后状态记录不覆盖；不提交推送、部署或提前关闭AI-3。

### AI3-A 批次批准与后续共享账本实施（2026-11-04）

用户在本轮只读复审后批准AI3-A ACCEPTED / USER_APPROVED，readiness P2及相关两项测试保护缺口 CLOSED / USER_APPROVED。
绑定[首批批准记录](evidence/ai3-a-20261104/README.md#用户批准与复审绑定2026-11-04)、原10文件冻结候选与
补丁`63b488422575bdc4a63b66c475184040b8e58bf34bdb1a93ce1d43e649d7a0ae`；本轮独立41项通过与开发完整1751项分开。
原权限失败、其他历史红灯与当时待审记录不回写。下一批为AI3-B共享费用账本/发送占位基础，未获批前不自动验收。
AI-3 OPEN；T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、非阻断补测、计数待验及后置范围保持。
仅本地合成实现与验证，无真实模型、提交推送或部署。

### AI3-B 共享预算基础候选（2026-11-04）

AI3-B IMPLEMENTED / USER_REVIEW_PENDING，AI-3 OPEN。范围及证据见[本批记录](evidence/ai3-b-20261104/README.md)。
复用原AI1 Account/Reservation/Slot，封闭ai1/ai3 owner分派、旧字段缺失兼容、未知归属拒绝与精确释放；
AI1实际接入，AI3仅内部事务consumer夹具，不宣称公共生成、Provider或原命令远端恢复已完成。
候选8文件增量补丁SHA256 `83eb9d63f92833b48b00a79e398c142fe261d392186d644e8dfee1bac3f8bad8`，
以上一批冻结为前置；未混入T8或既有AI1/AI2文档增量。
开发相关19套445项在最后四补测前通过；最终完整homework 51套1776项通过、退出0。
独立最终20项通过，与此前69项及开发全量分开；两项开发变异分别3/2反例拦截，独立仅核验日志未重跑变异。
自查close脱敏及三项保护建议 FIXED_AND_INDEPENDENTLY_REVIEWED，随本批待用户验收。
首轮EPERM（112断言通过但suite失败）、旧过期夹具1/19失败及完整1/1775失败、初始缺模块/变异工具失败均保留。
冷竞争11000条件分支未保证每轮必触发，实际AI3公开编排重试仍属后批，不扩大本次验收。
T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、非阻断补测、计数资格待验及后置范围不变。
无真实模型、Git提交推送、合并或部署，不提前关闭AI-3。

### AI3-B 限定合成验收批准（2026-11-04）

AI3-B ACCEPTED / USER_APPROVED，绑定[批准与独立复验记录](evidence/ai3-b-20261104/README.md#本轮批准与独立复验)
及原补丁`83eb9d63f92833b48b00a79e398c142fe261d392186d644e8dfee1bac3f8bad8`。
本轮独立73+47项通过、两项变异3/2条目标反例拦截，与开发51套1776项和所有历史失败分开。
继续AI3-C本地生成预览/原命令编排及冷初始化确定性重试；远端发送仍未装配，不调用真实模型。
AI-3、T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、非阻断补测、计数待验及后置范围保持。

### AI3-C 本地生成准备候选（2026-11-04）

AI3-C IMPLEMENTED / USER_REVIEW_PENDING；[本批证据](evidence/ai3-c-20261104/README.md)绑定九文件增量补丁
`48b5d5cf71a23dd3062eed5a8797b25fc82f67d7674f93a78cd563b90a235c89`，不改写A/B旧冻结与失败快照。
完整预览/共享预留/原actor持久命令/单次内部claim及冷初始化原ID重试已实现；无公开路由、远端发送或完整终态恢复。
末端开关/报价重检P2修复后开发与独立各46项通过，独立不是全量；两项开发变异各3条反例实际拦截。
P2 FIXED_AND_INDEPENDENTLY_REVIEWED，C批待验收；完整回归候选时点与其他限制见证据页，不提前关闭AI-3。
最终冻结后原homework完整52套1799项通过，258.17秒、退出0，独立46项与开发全量分开；旧红灯及中途修改候选的早轮回归保持。
T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、两项非阻断补测、计数资格待验及后置范围不变。
仅本地合成，无真实模型、Git提交推送、合并或部署。

### AI3-C 限定合成验收批准（2026-11-04）

AI3-C ACCEPTED / USER_APPROVED，末端claim开关/报价/截止点P2 CLOSED / USER_APPROVED。
绑定[原冻结与本轮复审](evidence/ai3-c-20261104/README.md#当前批准2026-11-04)及补丁
`48b5d5cf71a23dd3062eed5a8797b25fc82f67d7674f93a78cd563b90a235c89`。
本轮独立46项通过、两项变异各3条拦截；开发52/1799仅核对原始日志，不冒充独立全量。
继续下一批远端受限operation、原映射查询、终态结算与家长生成候选，仅合成替身验证。
AI-3及T4/T8/AI-1 OPEN，DEVICE_PENDING、历史失败、Docker INCOMPLETE_FAILED、非阻断补测和后置范围保持。

### AI3-D 受限远端与生成候选待验收（2026-11-04）

AI3-D IMPLEMENTED / USER_REVIEW_PENDING，见[本批冻结与证据](evidence/ai3-d-20261104/README.md)。
双仓局部实现完整profile摘要、单次发送claim、原映射GET、持久远端claim、事务结算与未发布家长候选。
自查映射/结果引用/迟到accepted问题已补反例；独立发现深度输出和CRLF长度语义两项P2，修订后FIXED_AND_INDEPENDENTLY_REVIEWED，待用户批准关闭。
独立LMS86项、DeepTutor236项加单独六项跨HTTP通过；开发全量、变异和历史失败另列，不互相替代。
公共路由/页面与孩子作答/审核/复习效果未交付；本批真实HTTP只到受限内部工厂，Provider为替身。
T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、非阻断补测、计数资格待验和后置范围不变。
无真实模型、提交推送、合并或部署；AI-3总门禁OPEN。

### AI3-D 完整请求32KiB P2修订候选（2026-11-04）

旧D冻结复审发现完整请求超限发生于持久claim之后，远端413无operation导致未知费用/共享槽无法沿既有路径收敛。
本轮仅修复LMS完整wire字节校验和claim前持久映射复核，补齐永久反例；[新候选及验证](evidence/ai3-d-size-20261104/README.md)
以原D快照为前置，旧补丁、失败证据和历史通过记录保持不变。新预留超限零写；旧RESERVED只拒绝claim、不自动退款。
本P2及随后历史超长UNKNOWN的P3测试缺口均FIXED_AND_INDEPENDENTLY_REVIEWED，待用户验收/关闭，AI3-D USER_REVIEW_PENDING，AI-3总门禁OPEN。
最终独立两套100项、开发最终五套144项及跨HTTP六项通过；开发完整53套1858项在最后只补测试之前通过，业务源码一致，不能写成最终全部新测试全量。
本轮夹具红灯、EPERM中止、旧源码回放及变异失败分别保留；四类变异拦截旧缺陷，不削弱原断言。
T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、非阻断补测、计数资格待验和后置范围不变。
仅本地合成，无真实模型、Git提交推送、合并或部署。

### AI3-D 限定合成验收批准与 AI3-E 启动（2026-11-04）

AI3-D ACCEPTED / USER_APPROVED；完整请求32KiB P2及历史UNKNOWN测试保护P3 CLOSED / USER_APPROVED。
绑定[批准记录](evidence/ai3-d-size-20261104/acceptance.md)、原七文件冻结补丁
`63992a837860554da5358a4d09a5c6fb0f7be7384ec6187e96a0b2e33888f2c1`及本轮独立144项、跨HTTP六项与四类变异证据。
此前D批深度输出/CRLF修订随限定批次验收；旧候选、历史失败和当时待审快照不回写。
继续AI3-E孩子提交与私有媒体，IMPLEMENTING / USER_REVIEW_PENDING，不提前交付最终审核/效果/页面或正式装配。
AI-3总门禁OPEN；T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、非阻断补测、
QUALIFIED_COUNTER_PENDING及REMAINDER_DEFERRED保持。仅本地合成，不调用真实模型、不提交推送或部署。

### AI3-E 孩子提交与私有媒体候选（2026-11-04）

AI3-E IMPLEMENTED / USER_REVIEW_PENDING；[候选、冻结补丁与验证分层](evidence/ai3-e-20261104/README.md)。
孩子提交的持久映射、所见发布内容绑定、owner/阶段/租约CAS、精确补偿及认证私有媒体已实现。
本轮独立发现自身Round撤回阻塞、原命令依赖503被吞、最后远端授权等待和批量文件读取后的权限窗口，
两项P1/两项P2均FIXED_AND_INDEPENDENTLY_REVIEWED，等待用户复审批准，不自行标为CLOSED。
独立homework139项与resource118项通过；媒体临时副本九项反例全部拦截，开发回归与历史失败另列。
生产/公开路由未挂载，家长最终审核、复习效果写回与页面仍待后续批次，不冒充正式浏览器验收。
AI-3总门禁OPEN；T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、
非阻断补测、QUALIFIED_COUNTER_PENDING及REMAINDER_DEFERRED不变。无真实模型、提交推送或部署。

### AI3 后续工程集成进展（2026-11-05）

**AI-3 gate:** CLOSED / USER_APPROVED / ENGINEERING_SYNTHETIC_ONLY
**AI3-E acceptance:** ACCEPTED / USER_APPROVED
**AI-3 scope:** LOCAL_SYNTHETIC_ONLY
**AI-3 real model:** NOT_AUTHORIZED / QUALIFIED_COUNTER_PENDING
**AI-3 device:** DEVICE_PENDING
**AI-3 retained gates:** T4 OPEN / T8 OPEN / AI-1 OPEN
**AI-3 Docker audit:** INCOMPLETE_FAILED
**AI-3 historical failures:** PRESERVED
**AI-3 nonblocking:** PRESERVED
**AI-3 deferred:** REMAINDER_DEFERRED
**AI-3 delivery:** NOT_AUTHORIZED / NO_GIT / NO_DEPLOY

当前[工程验收准备](evidence/ai3-integration-20261105/engineering-readiness.md)由现有文档校验器核对；
唯一状态行按2026-11-05用户批准更新；缺失、重复、回退待审或扩大边界均拒绝，不创建新发布入口或自动审批。
最新批准见[关闭记录](evidence/ai3-integration-20261105/closure-review.md)，以下进展正文保留批准前历史。

上节保留E候选当时的未挂载边界；E仍USER_REVIEW_PENDING，不因后续编码自动批准。
当前已实现最终审核、analytics/progress效果、家长/孩子页面及正式LMS装配，
来源与版本历史补齐、实际验证层级和失败记录见[集成进展](evidence/ai3-integration-20261105/README.md)。
独立来源31项及一次变异触发的三项权限等待反例、正式HTTP10项、周报跨周组合修复均分层记录；
前端完整71套1163项通过不替代家庭后端全量或最后正式浏览器。
先前后端209套46失败/163通过与JSON导出失败、随后6320通过/3失败及DeepTutor235通过/1超时全部保留。
最后兼容/取消修订后，家庭210套6331项全通过；正式HTTP入口50应用/HTTP加57断言项、浏览器四组116.21秒通过。
DeepTutor独立242项及两个永久取消屏障变异通过；源码145+14文件累计补丁重建验证，28项覆盖/逐要求审计已归并。
本段不是用户批次批准或总门禁关闭。AI-3 OPEN / ENGINEERING_VERIFIED / USER_ACCEPTANCE_PENDING；T4/T8/AI-1 OPEN、
DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、非阻断补测、计数资格待验及后置范围不变。
仅本地合成，不调用真实模型、不提交推送、合并或部署；不改写无关T8及AI-1/AI-2增量的交付分组。

### AI3 完整候选复审修订（2026-11-05）

用户授权先修复三处行为问题并补齐回归入口，再复验、冻结候选，最后决定总门禁。
历史超限RESERVED的退款次序、临时pending草稿失败项丢失、分页导致已知未决锁丢失，
以及analytics三套遗漏测试，见[修订与验证记录](evidence/ai3-integration-20261105/review-fixes.md)。
原累计补丁及失败快照保留，修订候选经限定独立复核后仍待用户验收；不把旧全量通过自动沿用到新源码。
本轮限定独立复核通过，三项行为永久反例及回归发现保护有效；新累计源码147+14文件已重建。
家庭全量213套211过/2失败、6408项6406过/2失败、exit 1及JSON循环引用导出失败均保留；
两项Git架构启动失败在系统Git优先的原套件定向复验106项通过，不能改称一次全量全绿。
当前为FIXED_REVIEWED / USER_REVIEW_PENDING，最新源码、文档与分层证据继续由上述修订记录绑定。
AI3-E USER_REVIEW_PENDING、AI-3 OPEN；T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、
历史失败、非阻断补测及后置范围不变；无真实模型、Git交付或部署授权。

### AI3 限定合成工程关闭批准（2026-11-05）

用户在系统Git完整回归及关闭评审后明确批准：AI3-E及后续工程ACCEPTED / USER_APPROVED，
AI-3 CLOSED / USER_APPROVED / ENGINEERING_SYNTHETIC_ONLY。三项行为问题及遗漏回归入口修订验收通过。
证据与范围见[关闭记录](evidence/ai3-integration-20261105/closure-review.md)。
原家庭八项目213套6408项一次全通过，0失败/跳过、exit0、1002.451秒；新结果不覆盖旧6406过/2失败及JSON导出失败。
源码147+14文件候选不变；新关闭文档和状态校验是独立增量，不改写旧冻结。
保留T4/T8/AI-1 OPEN、DEVICE_PENDING、Docker INCOMPLETE_FAILED、历史失败、非阻断补测、
QUALIFIED_COUNTER_PENDING与REMAINDER_DEFERRED。真实模型、Git交付、合并和部署仍未授权。

### DeepTutor v2 人工小规模试用限定本地验收（2026-11-23）

用户明确批准本批DeepTutor v2限定本地验收及正式AI1旧v1 accepted重放P2关闭：
本批ACCEPTED / USER_APPROVED / LOCAL_SYNTHETIC_ONLY，单一P2 CLOSED / USER_APPROVED。
绑定base `d5a30cbd95c7fbed53f7423dd046915a0eb1ebf6`、17文件完整补丁
`72edd3e34816811e8da724afa4a097325060b258a996fd7adff7bd8126229aa6`；
增量、原84文件manifest和独立证据身份见[本次评审与关闭记录](evidence/ai-manual-trial-deeptutor-acceptance-20261123/README.md)。
开发298项、独立74项及8类变异12项预期失败/7项对照分层记录；不混算Ubuntu267项、下一批页面回归或全仓通过。
关闭前只读核验原84份冻结归档和当前17份DeepTutor文件一致；本轮无业务变更或重新执行产品测试。
历史快照及当时待批准记录保留，首轮失败、5项leader缺插件失败、历史超时及根因缺证不改写。
下一批页面与正式接线闭环及两项页面P2仍USER_ACCEPTANCE_PENDING，不能沿用本次批准。
AI-1总门禁OPEN，T4/T8 OPEN、DEVICE_PENDING、SERVER_TIMING_UNVERIFIED、Docker INCOMPLETE_FAILED、
历史失败、非阻断补测及REMAINDER_DEFERRED保持；精确计数资格后置不等于取得资格，费用估算不承诺硬上限。
本次未授权真实发送、服务器操作、提交推送、合并或部署，不改变AI-2/AI-3既有合成工程关闭范围。

### 人工试用页面批次AI3逐次确认P2（2026-11-23）

后续页面复审发现明确400/413拒绝后旧费用勾选可用于新UUID；用户授权最小本地修复。
当前FIXED_REVIEWED / USER_REVIEW_PENDING，不关闭本P2或页面批次；与上述已批准DeepTutor v2及旧accepted P2分开。
业务仅在generate原命令成功保存后消耗页面勾选，保留原正文、UNKNOWN、权限及身份隔离。
永久反例、首轮失败、修正后255项相关回归及新冻结身份见[页面修订记录](evidence/ai-manual-trial-loop-20261123/README.md)。
旧253/282项、原独立217/109项及两引擎结果仍为当时分批证据，不称本修订已重跑浏览器或后端。
本轮独立页面19项、原命令/隔离99项通过；回退一行触发3项预期失败，原断言及预算不变。
不调用模型、不操作服务器、不提交推送或部署；精确计数资格后置，所有其他未关闭/后置状态保持。

### 人工试用页面批次限定本地验收批准（2026-11-23）

用户在最终复审后批准：页面与正式接线批次ACCEPTED / USER_APPROVED / LOCAL_SYNTHETIC_ONLY，
本次AI3逐次费用确认P2 CLOSED / USER_APPROVED。上节待复审状态保留为历史记录，不改原冻结包。
绑定base `548ceda8b713cde00e93d1b1ae5fdeebb0e8eca0`、完整19文件补丁
`3c07bc2bf7d5c04f37c086f64697cac17b546043fe7362510813e3ed2aebc3a2`；
两文件增量、最终复审及原分批证据见[验收批准记录](evidence/ai-manual-trial-loop-20261123/README.md)。
最终复审5套件118项通过，源码前后一致且完整补丁重建匹配；开发255、独立19/99及变异分别记录。
原165份、新121份冻结归档和最终6份复审证据核验通过；不重写历史失败或把旧浏览器链路算成新版重验。
AI-1总门禁OPEN，T4/T8 OPEN、DEVICE_PENDING、SERVER_TIMING_UNVERIFIED、Docker INCOMPLETE_FAILED、
非阻断补测、历史失败和后置范围保持。精确计数资格后置、估算非硬上限、人工审核限制不变。
本次不授权模型调用、服务器操作、提交推送、合并或部署；后续交付和试用需另行授权。
