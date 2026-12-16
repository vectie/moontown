# MoonTown 自主研究实验台

2026-12-16，北京时间。对应自主进化路线图的 Phase 28–34。居民的日常研究和隔离实验各自记账。下文把常驻观察、真实软件联调、合成实验分开。

## 一个实际案例

B 在同一个 MoonClaw 会话里完成第 9 次问答，研究方案已经落盘。编码模型两次请求均以 Failed 结束，原调度器就把这一轮也丢在提交边界之外。E 的第 6 次问答遇到了同样的问题。两位居民的记录都包含原始请求、回复、意向及两条独立的失败回执。

恢复时先验证上述材料，把“编码未执行”写回个人 MoonBook，保留原判断，等本人决定下一步。第一次恢复 B、E，第二次恢复 0 条。恢复前后公共日志和当日预算字节一致。随后常驻进程又启动了两项新追问，按原规则各占一个决策名额。

| 口径 | 恢复前 | 恢复后 |
| --- | ---: | ---: |
| 居民 / 原生会话 | 9 / 13 | 9 / 13 |
| MoonClaw 完整问答 | 59 | 59 |
| 已提交的 Town 记录 | 57 | 59 |
| 单会话最长已提交问答 | 8 | 9 |
| 含父会话的最长上下文 | 13 | 13 |

D 的子会话独立完成了 8 次，另继承 5 次。父会话只计一次。上次已观察到的同伴启发及反例见[第一期观察](phase28-research-sessions.md)。本次补记没有新增实验结论。

## 验收分层

| 阶段 | 已落地及验过的边界 | 仍待证实 |
| --- | --- | --- |
| 28 | 私人问题标识、父记录、取证前缀、迟到回复收件箱、结算和 Wiki 更新、去重与撤权、分叉和合并、个人 Book 恢复。实际站点已补齐 B 和 E | 续谈比同样记录的新会话更有效且可负担 |
| 29 | 采集作者公开经历，独立实现与复用，接受、改写、拒绝、停用和撤回。MoonProj 调度 MoonFort，在临时 Book 用人工审核的小检查器核对 8/8 个合成子例 | 自主产出的工具被另一人有效采用，原作者离线后的收益与成本 |
| 30 | 四组等预算、初稿冻结、盲评分、移除贡献重放、隔离经历移除 / 交换 / 恢复 / 原样重试。结构用固定回放测试 | 真实四组实验和跨题复现，协作及个体化的因果证据 |
| 31 | 真实 MoonFlow、MoonClaw 和 MoonBook 在临时目录进行分配、观察、证据不足、具名审阅、提升和撤回。实际执行用内容哈希固定的版本 | 从真实新发现到获批上线后另一件真实任务的连续证据 |
| 32 | 获准汇总的成对比较、质量下限、失败分母和成本缺失处理。实测三个本机只读接口 | MoonGate 可归因费用、线上跨领域效果。第二批产品只支持接收合规汇总 |
| 33 | 居民可在已有决策内自愿贡献，单独的共享 Book、资源额度、异议、接续、分裂、解散和 MoonProj 立项评审草案。用隔离事件测试 | 真实自发接续、独立用户确认交付和立项决定 |
| 34 | 受限本地 CPU 试验使用 LunaNexa 调度器、LunaFlux 采样、LunaRein 评分、LunaGrad 更新。已验证还原 | 新模型在实际问题上同时改善两项指标，分发另行授权 |

18:46 封存清单的 SHA-256 为 `bbb8692cb5bc7b85a6dc6b8bfc446f77aaf615cbc041dbc1e38d35e54f8ef750`。7 类各 4 包，每包含 8 个相关子例，合计 28 包 224 行。每包 4 个正常对照，另 4 个覆盖计量单位、分母、重复批次和发布时间。一次换位、一次复算或同一行的重复采样均不增加独立问题数。

本轮续谈试验初始 8 次请求全部遭遇上游鉴权失败或网关暂时不可用，后续 16 个槽位未发起。模型报告应保持未决。不能将 0 份可评分答卷解释为模型准确率 0，也不能把相同输入的固定回放记成新涌现。

## 实验与性能

同一冻结输入各连续读取三次，4 个不同输入，控制组与处理组交替先跑。缓存只活在该次读取内，先验证来源或节点，再比对输出摘要。优化前均 12 次调用，优化后均 4 次，各 12 次需求的结果均一致。一次本机调试构建测量如下。

| 接口 | 原始耗时 | 复用耗时 | 边界 |
| --- | ---: | ---: | --- |
| LunaNexa | 36 ms | 9 ms | 固定的本地 CPU 条件，仅离线选址 |
| MoonBook | 66 ms | 17 ms | 临时 Book 中精确定位来源 |
| MoonFind | 39 ms | 11 ms | 已有四份获准的公开检索快照，离线重读 |

首次 MoonBook 测量因把目录传作校验键而失败，修复后重测。上述耗时包含子进程启动，不能直接用于估计线上节省。动态队列、可变化的搜索、独立审阅及推理均禁用这种复用。单次试验不调整生产策略。网关的未定价金额保留为空。实验命令独立编译，主程序不引入训练和调度器依赖。当地调试构建约 4 MB，首次读取未完成报告约 0.60 秒，随后的两次均小于计时器 0.01 秒分辨率。

### 本地学习的否定结果

仅限可重新生成的合成材料。任务为在四个候选中挑出待核对的异常，或在干扰项中挑出正确记录。输入为六项可观察差异。每个通道训练和留出各 4 个问题，循环换位后每通道 16 次选择，每次采样 32 次。基础策略为固定位置弱先验，更新小型线性决策头。用 LunaFlux 选择动作，LunaRein 构造新轨迹和相对优势，LunaGrad 做一次 KL 受限的联合更新。训练时不使用留出题的得分。

| 留出指标 | 原策略 | 候选 |
| --- | ---: | ---: |
| 首选找到异常 | 4/16 | 7/16 |
| 采样找到异常 | 133/512 | 132/512 |
| 原本做对、后来做错 | 74/99 | 85/99 |
| 首选通过方法检查 | 4/16 | 3/16 |

耗时 441 ms，32 组训练轨迹。发现异常只是一种受限的发现任务。样本小，首选变化与重复采样不一致，方法退步增加，保留原策略。重建父策略后复验一致。LunaNexa 使用本地授权资源描述做离线选址，实际执行有 30 秒超时，没有申请集群、切换 GLM、训练 Qwen 或发布模型。

## 构建和执行

在仓库根目录，使用带 MoonBit 原生工具链的工作区。所有目录和可执行文件传绝对路径。实验目录须独立于生产工作区，只允许所有者读写。以下示例不触发任何外部模型。

```sh
umask 077
moon build src/cmd/evolution src/cmd/main --target native
E="$PWD/_build/native/debug/build/vectie/moontown/cmd/evolution/evolution.exe"
T="$PWD/_build/native/debug/build/vectie/moontown/cmd/main/main.exe"
LAB=$(mktemp -d)
openssl rand -hex 32 > "$LAB/seed"
"$E" seal "$LAB" "$LAB/seed"
"$E" review "$LAB" -
```

启动时复用研究站的 `MOONTOWN_DISCOVERY_HOME`、`MOONTOWN_MOONCLAW_BIN`、`MOONTOWN_MOONCLAW_SESSION_BIN`、`MOONTOWN_MOONBOOK_BIN`、`MOONTOWN_MOONPROJ_BIN`、`MOONTOWN_MOONFIND_BIN`，另配 `MOONTOWN_MOONFLOW_BIN`。MoonClaw 的 research_session 至少需要 `f905e1cd`。研究使用 MoonGate 的 gpt-6.3-astra，编码使用 gpt-6.2-sol 和 MoonBit 指南。未授权时仅跑离线步骤。不要将凭据、原始日志、种子、题目答案或未授权的个人记录提交到仓库。

三个可选原生模块分别用独立的 moon.work，避免改变主工程依赖。每组在仓库外新建空目录，运行 `moon work init`，用 `moon work use` 添加模块及表内本地依赖，然后 `moon build 模块绝对路径 --target native`。已有缓存可用作离线依赖。

| 目录 | 依赖 | 导出编译产物路径 |
| --- | --- | --- |
| src/addons/method_worker | moonfort、async、x | MOONPROJ_WORKER_CHECK |
| src/addons/evolution_services | lunanexa、moonleaf、moonproj 及上述项目的已解包依赖 | MOONTOWN_EVOLUTION_SERVICES_BIN |
| src/addons/qwen_policy | lunaflux、lunarein、lunagrad、async、x | MOONTOWN_POLICY_BIN |

在 Mac 上 MoonFort 报告 LocalOs / Degraded。本机仅在 `MOONTOWN_REVIEWED_CHECKER_SHA256` 与已审源码逐字节匹配时才启用降级。不要对未审生成物自动设置此变量。沙箱回执列明不能强制的总 CPU、总内存、磁盘配额、inode、进程与脱离子进程限制。双次一致仅说明同一实现可复算。独立验收以另存的参考结果为准。

## 命令与职责

下表中的命令在可选的 `evolution` 程序下运行。ROOT 表示私有实验目录，BOOK 表示指定 Book。只在已授权且服务正常时触发模型请求。

| 命令参数 | 行为 |
| --- | --- |
| `continuity ROOT` | 记录共同初稿，同一份后续材料交给原会话和从问题记录重开的会话 |
| `propose ROOT LOG AUTHOR` | 只观察本人的公开资料并处理同目录 withdrawals.json，允许拒绝。分享时给出前提、反例、核验及退出条件 |
| `transfer ROOT VERSION READER PACK` | 仅允许 transfer-0…3 或 offline-0…3，独立答题后自愿选择，作者不参与。反例使原方法停用 |
| `uptake ROOT VERSION USAGE`、`withdraw ROOT VERSION AUTHOR REASON` | 汇总采用、改写、拒绝和成本，或停止后续读取 |
| `compare ROOT PACK` | 先跑 history-0…3 再跑 future-0…3。A 单人，B 九人独立，C 初稿后只交流公开证据，D 可邀请、拒绝、分工或退出 |
| `ablate ROOT PACK D 3` | 冻结其他人原稿并撤下编号 3 的贡献，重新做独立复核。编号从 0 开始 |
| `individual ROOT individual-0` | 使用 B 组两份公开经历的隔离副本。原样、重试、移除、交换、恢复。还需审阅问题与方法的语义 |
| `review ROOT USAGE` | 记录完整案例、分母、未完成、错判、上下文、费用与门槛。USAGE 为仅获准的 MoonGate 用量导出或短横线 |
| `nominate ROOT VERSION BOOK`、`catalog BOOK ARTIFACT` | 前者检查方法接力、作者离线及具名复审，后者仅登记已有审阅来源。均不能自行激活 |
| `plan BOOK FILE`、`execute BOOK SCOPE WHO TASK WORK` | 发布不可变实验计划，在 MoonFlow 已批准激活后让 Flow 与 Claw 分别选版，按引用运行，盲算后交回观测 |
| `evaluate BOOK SCOPE`、`sweep BOOK`、`settle BOOK SCOPE REVIEW` | 核对范围、版本和人员，证据不足先保留。只有匹配当前激活和决议的具名许可可请求结算 |
| `domains ROOT PACKET`、`bench ROOT DOMAIN WATCH` | 分领域考核。bench 仅支持 moonbook、lunanexa、moonfind，最后一种要求离线快照及 allow.json 明列四个获准查询 |
| `circle ROOT WHO FILE`、`drain ROOT`、`handoff ROOT GROUP` | 独立自愿提议、处理现有居民公开投递、生成待 MoonProj 评审的计划 |
| `watch BOOK` | 每分钟检查已有激活及公开投递。不自动发起模型请求、创建项目或发布版本 |
| `pilot ROOT SEED MANIFEST_SHA256` | 校验封存清单和合成许可，按预先划分的训练、留出数据运行本地策略试验。重复执行只读已完成报告 |

每组总限额为 18 个决策槽位、30 分钟。按完整题包比较，缺答计入分母，同票留空。最低改善 10 个百分点，至少四个独立问题，后续新材料复现，正常对照不退步，单位正确结果的实测模型费用不超过对照 1.25 倍。按组提供 `labor.json`，含 submission 摘要、manual_ms 和 reviewer。缺失或无法归因的请求、时间、费用都不能支持扩大使用。模型自述的“问题”和“异议”仅供复核。组内多数票、限额内走完流程和重复运行都不证明出现新的知识。

## 运行边界

- 常驻站按原配置维持 9 人和 720 次日决策上限。用 `moonfish station sessions ROOT` 区分已提交、原生与继承问答。需要恢复时先停止该站点的写入者，再执行 `moonfish station recover-answers ROOT`。收到 busy、缺少回执或身份不符时保留现场。
- 公开协作需要所有者在 `circles/pool.json` 列出已授权 participants 及 credits。站点在现有问答中收取本人明确同意公开的字段，单独的 drain 或 watch 维护小组 Book。更换授权范围时使用新池。撤销某条材料时，在 `commons/withdrawals.json` 写入对应公开事件 ID。预算是本地研究额度，不授予机器权限。
- 活跃版本在 `.moonsuite/products/moonflow/capabilities`，计划、具名审批、不可变工件及观察证据在 `.moonsuite/products/moontown/capabilities`。执行的材料与独立参考分开保存，工作文件含 materials、reference 和 at，只有材料传给执行者。可靠的审批来源依赖所属 Book 的写权限。样例见[版本测试](../../src/addons/evolution/versions_wbtest.mbt)。
- 跨领域只接收本地授权汇总。每个不同问题绑定同一版本、同一机会数以及成对的耗时、重复计算、费用、复用和质量数据。街区数据须额外声明 consent。样例见[汇总测试](../../src/addons/evolution/audit_wbtest.mbt)。各领域单独验收，不接实物操作权限。
- 401 后保留已失败的封存目录，待账户本人重新授权。复验使用新的私有试验目录及同一经核对的封存清单。生产资格仍需要真正的新材料与获准的独立重复验证。

运行 `moon test src/addons/evolution --target native --no-parallelize`。没有相应运行时环境变量时，依赖外部产品的测试会跳过。实际接入测试需要上述二进制与已审检查器的精确摘要。不要把默认单元测试通过当成真实模型通过。
