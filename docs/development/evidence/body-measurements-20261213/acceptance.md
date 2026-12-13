# 身高体重记录 R2 验收与评审

2026-12-13，用户依据测试／评审线程的独立复评批准本批。范围仅限本机合成家庭。
对应[测量接口契约 §4.4](../../../api/family-learning-tracker-api.md#44-身高体重)和[家长指南 §5.1](../../../user-guide/parent-guide.md#51-身高体重)。

| 项目 | 决定 |
| --- | --- |
| 身高体重记录 R2 | **ACCEPTED / USER_APPROVED / LOCAL_SYNTHETIC_ONLY** |
| 非活跃家长仍可读写测量记录 P2 | **CLOSED / USER_APPROVED**，仅限测量接口的请求时核权 |
| 真人、iPad Safari 真机、Ubuntu 现有入口 | MANUAL_PENDING / DEVICE_PENDING；现有实例未验，未更新入口 |

## 关闭依据

R1 中，停用或暂停的共管家长保留会话及家庭成员关系时，查询、新增、更正、删除分别返回
200、201、200、200，另一位家长回读确认数据发生变化。R2 在每次操作前核对请求家长当前角色和实际存储的账号状态，
保留原家庭成员、孩子归属、版本及同日唯一性检查。仅允许正常 `active` 或确实缺少 `status` 字段的历史家长；
不把显式空值或异常值当作缺字段，不回填账号数据。此结论不覆盖全系统登录或已完成核权的在途请求。

- 原网关反例 `gateway.json`：`inactive`、`suspended` 两种状态下，原会话四种操作均返回 403，未读到原记录、更正或删除未生效。
- 独立补充 `qaR2Matrix.integration.test.js`、`matrix.json`：家庭所有者和共管家长共 22 组拒绝场景，每组四种操作，88 次均为
  `403 CHILD_ACCESS_DENIED`、`no-store` 且无数据。每次都对比数据库中的完整测量记录，数量、数值、版本、创建与更新主体及时间不变，另一位家长回读一致。
  两类家长的正常和历史缺字段对照共 4 组，均可完成四种操作，原账号字段保持不变。以上共 26 组，88 次检查不再另计用例。

## 分批证据

| 验证范围 | R2 开发自测 | R2 测试／评审线程独立实跑 |
| --- | --- | --- |
| R1 路由配 R2 永久用例 | 8 失败、9 通过 | `negative-r1.json`：8 失败、9 通过，退出 1，均命中原问题 |
| 测量与成长日志后端 | 28/28 | `permanent.json`：28/28，原 16 项加 12 项新用例，保留原断言 |
| 前端组件相关回归 | 45/45 | 本轮未重跑 |
| 原权限、隔离及并发网关探针 | 7/7 | `gateway.json`：原脚本 7/7，含原失败 2 项及隔离、共管竞争等 5 项 |
| 扩展权限矩阵 | 未单独执行 | `matrix.json`：26/26 |
| 家长新增、刷新回看、更正、确认删除 | Chromium、WebKit 各 1/1 | `chromium.json`、`webkit.json` 各 1/1，串行，含 1280/360 宽度、44px 热区和页面错误检查 |
| 文档及限定 ESLint | 通过 | `docs.json`、`lint.json` 均退出 0 |

前端未改，双方各自复用 R1 的已核对构建，独立侧 7 个构建文件哈希一致，不记为新构建。
R1 的双击保存、丢响应手动重读且不重发仅沿用当时的限定结论，R2 未重跑故障注入。
保留开发首次 WebKit 启动中止（进程 134、命令 1，未进入业务）、R1 原权限失败及独立附加 Chromium 窄屏导航探针首次超时。
不合计不同轮次，不将自动化通过写成真人或真机验收。

## 冻结身份

基线 `09150f17ef6feea1147c01109c79844d70fbdd9d`。独立复评分别以基线加完整补丁、R1 加增量补丁重建，
两条路径均为 12/12 文件一致（5 改 7 新），重建树无差异。增量仅涉及测量路由、对应服务测试和 API §4.4。
本次门禁和批准记录另列，不改绑 12 份候选文件或原包中的待审快照。

| 原件 | SHA-256 |
| --- | --- |
| R1 完整 `candidate.patch` | `466828c4c92239ef69636f1e13b8df6fa7c48112c7d2abe33b7627cc9fa40af7` |
| R2 完整 `candidate.patch` | `f26a3c3f35f252dd27bd82a799c62e6a516f75392b80125ba7db58bfe849c1c9` |
| R1 到 R2 `from-466828c4.patch` | `9bb699eace8c3147bd6d849ef43d4504ae7e08b39b64f5eed0107c8f0dcc1dc8` |
| R2 双方一致的 `files.sha256` | `96fbf1890b918cef6b551167bd0c67bed1a00dd8cd0fab3163684f5444498c39` |
| R2 独立 `REPORT.md` | `b0b756b1a71dccddc42b5f56b16ce401081396c6990882ce6e2415ce2b2fdd50` |

本地归档以目录名和 `SHA256SUMS` 摘要定位，不公开原始日志或本机路径。列名数不含清单自身。
R2 独立回传摘要中的“24 项”按实际清单校正为 **22 项，含清单共 23 个文件**；原清单及报告未改写。

| 本地证据包 | 清单列名数 | 含清单总数 | SHA256SUMS 的 SHA-256 |
| --- | ---: | ---: | --- |
| 开发 `body-measurements-20261213/r1` | 20 | 21 | `683c818d7a22a2964e77e9457ccfadbe689778f15ecfe08e24677808b1d9e85c` |
| 独立 `body-measurements-independent-20261213-MFz9wF` | 31 | 32 | `dea4e5f8a084d616a0a20b260fc2a4ce9334df77da7a9a83ce97f87c018161c3` |
| 开发 `body-measurements-20261213/r2`，含 `development/commands.json` 节选 | 13 | 14 | `127edc214059eb202c80c37013c5cd1922b6550b38dcb364689f24c4786250cb` |
| 独立 `body-measurements-r2-independent-20261213-odRwTe` | 22 | 23 | `5b9e8371770fda16fad9e80d72d52adc706a717148d709a2c8c26e760cb343bc` |

本次不关闭 MVP 或其他总门禁。T4/T8/AI-1 OPEN、SERVER_TIMING_UNVERIFIED、Docker INCOMPLETE_FAILED、
历史失败、非阻断补测及后置范围保持。验收不授权提交、推送、部署或更新真人测试入口。
