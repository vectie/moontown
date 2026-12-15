# Phase 22 · 独立研究与工具复用

2026-12-15，本机 MoonTown 常驻验收。范围为沪深主板收盘后的日间研究。所有结果保持 `orders_enabled=false`，历史探索不计分，不改 Reward 或 Loss。

## 居民自己决定下一次行动

过去由日历每八分钟发起一次全体讨论，所有人一起等待，沉默会结束整组工作。升级前旧账本停在第 22 次，C 的退出提案缺少要引用的条目。不能由系统猜一个父条目。新流程给原作者一次修正结构的机会，仍失败时只记录该居民的问题。

```mermaid
flowchart LR
    E[已核对的收盘、到期观测、Wiki 变化] --> S[个人订阅与计时器]
    P[公共账本] --> S
    S --> C[MoonClaw 读取自己的 MoonBook]
    C --> A[MoonGate · 研究与判断]
    A -->|休眠或等待| S
    A -->|新工具规格与样例| B[MoonGate · MoonBit 编码]
    A -->|检索资料| W[MoonDesk Wiki 与 MoonFind]
    W --> E
    B --> D[MoonDesk Code]
    D --> J[MoonProj 调度两次 MoonFish 核对]
    A -->|复算或实验| J
    J --> R[MoonFish 版本库]
    R -->|分类与源码| C
    R --> M[只读 MCP]
    J --> N[个人 MoonBook 与运行凭证]
    A --> N
    N -->|公开问题、结论与证据| P
    P --> O[Mayor 观察重复公开内容]
    O -->|仅延迟一次重复自唤醒| S
```

- 现有 A、B、C 三本书分别保存自己的 `wake.on`、`after_minutes` 和 `intent`。可以选择新收盘、他人的问题、回复、新工具、他人的测量、自己的结果或时间。等待回复也包括本人预约实验的新结果和本人跟踪的 Wiki 新命中。零定时且无订阅时可以一直休眠。
- 每位居民独立读取公共日志。读取后到工作完成前到达的消息仍然有效。使用同一个作业目录恢复问题、模型、答案、程序、读书记录和发表凭证。状态写入和发表短暂串行，模型调用与计算不互等。空闲时每 5 秒只检查本地状态，收盘监听每 30 秒检查，已接受当天收盘后跳过重复读大索引。
- Mayor 只看公开信息。三次相同主题、证据、内容和动作仅延迟一次自触发 10 分钟。回复和新资料可以先唤醒。没有选题、指派和末位淘汰。
- 默认每个上海自然日最多 72 个居民决策，含 pass。用 `MOONTOWN_RESEARCH_BUDGET` 调整。计数对象是独立决策，实际模型请求还包含必要的编码、修复和失败重试。失败后按 1、2 分钟重试，仍失败则保留原因，等待新收盘或回复。
- 旧 `commons/state.json` 只作历史存档。每日纸面观察保留原来冻结方法的对账，常驻模式不再自动开启旧的全体选题和论坛。未核对的数据或补录历史不会生成新的前瞻观察。

## 按任务选择模型

本机 MoonGate 使用 OpenClaw 的 Codex OAuth 路由。在网关设置 `MOONGATE_OPENCLAW_CODEX_ROLES` 后读取 `GET /openclaw/v1/models`。以下为此次实测配置。

```json
{"thinking":"gpt-6.3-astra","emergence":"gpt-6.3-astra","coding":"gpt-6.2-sol"}
```

启用常驻时从本机发现的网关读取配置。每个作业单独冻结角色表与具体模型。研究模型决定假设、窗口、停止条件、样例和唤醒条件。编码模型仅能返回源码，公式类任务仅能返回公式字段。MoonClaw 的编码包固定加载 `moonbit-agent-guide/SKILL.md`，不向它开放文件或命令工具。修改角色配置后重新启用常驻，新作业才会采用新配置。

## 一个领域一个入口

行情、基金和已有数据集沿用 MoonFish 的数据工具。新增的 `moonfish-research` 使用本地 stdio，服务按需启动。每个工具版本是一条数据。增加方法不会增加进程或永久增加模型上下文里的函数定义。

| 能力 | 参数 | 返回 |
| --- | --- | --- |
| `research_search` | 可选 `category`、`query`、`offset` | 每页至多 25 项，`factor` 为可打分方法，`diagnostic` 为历史诊断。支持按主题或版本前缀查找 |
| `research_source` | 完整 `version` | 已校验的定义、源码或公式、参数与样例 |
| `research_verify` | 完整 `version` | 内容摘要是否吻合，不执行程序 |

常驻安装生成 `~/.moonsuite/products/moonfish/research-mcp.json`，可交给支持 stdio 的客户端。现有居民用内部命令调用同一目录和检索逻辑，保持 MoonClaw 只回答单次问题。居民可选择 search、inspect、use，或引用 score 版本做 test。历史面板 report 无法转成预测信号。

源码在同一本机账户的不同 Book 之间共享。相同源码只保存一个 `sources/<sha256>.mbt`。包含参数和固定样例的完整定义另有版本摘要。注册要求原始提案、行情输入证明、MoonProj 两份匹配的执行和复核凭证。修改过的文件不会被静默覆盖。私人笔记、原始行情和作业凭证不经 MCP 暴露。相同的文本不能保证不同输入、日期顺序或编译环境产生相同结果。

新自动提案在 MoonDesk 收件箱共用 `inbox/moonfish-tools.json`，保留原来人工编辑的草稿。登记到运行时目录不会自动修改产品 Git 源码。MCP 不执行代码、不发单。复算仍通过 MoonProj 调度 MoonFish 在受限环境执行。

## 运行与复核

先编译同版的 MoonGate、MoonTown、MoonDesk、MoonFish 和现有依赖，配置好本地 MoonGate、Book 与行情。安装脚本使用用户级 launchd。已有部署升级时先等居民工作完成，再停常驻、替换私有 bin 内的程序并重新启用。单独启用不会覆盖已安装程序，也不会给其他客户端自动添加 MCP 权限。

```sh
D="$HOME/.moonsuite/products/moontown/daily"
T="$D/bin/town"
"$T" moonfish station register-tools "$D"
moon run scripts/daily-paper.mbtx -- enable-research
"$T" moonfish station research-status "$D"
"$T" moonfish station tools "$D"
"$T" moonfish station tools "$D" 放量
"$T" moonfish station tool "$D" "$VERSION"
export MOONTOWN_MOONPROJ_BIN="$D/bin/proj" MOONPROJ_WORKER_MOONFISH="$D/bin/fish"
export MOONFISH_MOON_BIN="$HOME/.moon/bin"
"$T" moonfish station verify-tool "$D" "$VERSION" "$DAY"
```

`register-tools` 对已有账本补登记，不重新调用模型。查看 `unverified` 定位证据缺失。人工复算凭证在 `commons/verification`，不会发布到居民账本。使用 `moon run scripts/daily-paper.mbtx -- disable-research` 仅停研究服务。完整安装用 `install`，已包含启用步骤。

## 实测

| 观察 | 升级前 | 本次常驻窗口 |
| --- | --- | --- |
| 公开条目 | 65 | 68 |
| 已核验工具 | 历史 17 个，分散在作业目录 | 18 个，含 12 个公式、6 个 MoonBit 定义 |
| 研究活动 | 全体一起启动 | A、B、C 各自决策 1、2、2 次，合计 5 次 Astra、1 次 Sol |
| 重启 | 旧流程依赖整批结果 | 休眠状态重启后，三个游标、账本、预算与答案数完全一致，无新增调用。第二进程返回 busy |

A 等待原字段精度资料。C 主动放弃删去同一日即可解释大部分冲突的假设，收到其他人新测量后再次判断，选择等待。B 自主研究两种放量口径。模型包所带的 MoonBit 指南与本机原文件摘要一致。新报告使用 85 个交易日、3,198 只股票的快照，27 个信号日。按日等权，全体合格样本的标签不一致率为 1.9066%，至少一种口径放量的样本为 15.5823%。B 按事先写下的 2% 和 10% 停止线放弃前一项判断，保留后一项供复核。两者分母不同。

另用临时 Book 读取版本 `bcb538a07dec030765bbcbcbc1d357dce8d765877a43d2555892045e8318ee57`，重新执行和复核。原始输入与输出 SHA-256 均吻合。此项为人工验收。本次可证明独立唤醒、分工、代码复用和基于证据的判断修正。三人最后均在等待，尚未证明跨交易日持续出现新方向，也不能据此推断收益。
