# Agent 构建与治理 · MoonSuite Harness

2026-12-25　｜　15 题完整　｜　120 个选项　｜　[结构化数据](questions.json)

按 MoonSuite 自研框架回答，以 MoonTown 九位居民的真实研究记录为例。当前模型按本次常驻任务填写，历史配置和可选能力单列。痛点与优先级是根据记录给出的建议。

第 1–6 题未提供，第 7 题只有题干。第 8–22 题保留完整题干和 120 个选项，已合并跨页重复内容，整理换行、空格和标点。各题选项从 1 起编号。

## 持久化、自演化的多智能体框架

MoonSuite 的长期目标是让多个 Agent 保留独立经历，自主发现问题，复用同伴验证过的方法，在新证据出现时修正判断。持久会话、分工协作和跨天复核已有运行记录。要证明持续自演化，还需在新任务上验证后来者能否少走弯路，并排除模型升级、数据变化和人工提示的影响。

| 组件 | 职责 |
| --- | --- |
| MoonTown | 研究者决定是否行动、研究什么、如何验证。Mayor 观察公开主线和分支，只对重复自触发做有限延后。 |
| MoonBook | 保存私人记忆、原问题与回执，按可见范围召回。 |
| MoonClaw | 管理会话、工具调用、子任务和中断恢复。 |
| MoonDesk | 通过 Wiki 和 Code 扩展资料与工具。 |
| MoonFind、MoonFish | 前者查找证据，后者保存可复用的研究工具并执行计算。 |
| MoonProj | 调度已约定的验证任务，核对执行结果与复算回执。 |
| MoonGate、LunaNexa | 前者选择模型入口，后者校验访问范围并调度推理请求。 |
| LunaFlux、LunaCake | 提供本地推理与 KV 缓存。 |

## 快速填写

| 题号 | 主题 | 建议序号 | 填写内容 |
| --- | --- | --- | --- |
| 7 | 开发阶段 | 按文字匹配 | 已在内部真实业务中常驻运行，持续迭代。 |
| 8 | 落地场景 | 1、4、5、6 | 员工效能、科研探索、工程自动化、分析决策。 |
| 9 | 工作方式 | 1、2、3、4、5、6 | 对话、后台、定时、事件、跨天续接和子任务委派。 |
| 10 | 编排框架 | 20 | 自研框架。 |
| 11 | 架构模式 | 4 | 层级化/混合架构，最接近其中的“混合”。 |
| 12 | 通信与互操作 | 3 | 已落地内部私有 MCP Server。 |
| 13 | 记忆与上下文 | 2、3 | 记忆更新与遗忘、长上下文取舍。 |
| 14 | 工具调用与规划 | 5 | 多步规划偏航和重复执行。 |
| 15 | 端到端成功率 | 5 | 尚未量化统一的生产端到端成功率。 |
| 16 | 评估方式 | 1、3、5、6 | 人工抽检、规则与代码、自建离线集、轨迹自动评估。 |
| 17 | 可观测性 | 1、3、4 | 串起端到端链路、定位卡顿、发现语义错误。 |
| 18 | 网关与基础设施 | 1、2、4 | 受控路由与降级、重复问题的缓存、可恢复的异步任务。 |
| 19 | 模型选择 | 1 | 当前九人常驻研究固定使用一个模型。 |
| 20 | 治理措施 | 1、3、4、5 | 敏感操作审批、按权限访问、局部脱敏、预算或调用限制。 |
| 21 | 多 Agent 痛点 | 1、3、5 | 长期状态一致性、资源消耗和跨环节排障。 |
| 22 | 最希望解决的三件事 | 2、5、9 | 记忆准确、协作有效、结果可靠且可验收。 |

## 一次真实的研究

研究者 H 收到旧实验的结果后，自己提出改用收盘突破位置排序。独立编码后，MoonProj 调度 MoonFish 回放与复核，两份结果一致。新方法在两个历史区间都落后于对照池。这次完成了实验，替代假设仍未获支持。 [H 的完整实验](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L80)

## 题干、原选项与建议

### 7. 您目前的 AI Agent 开发状态是？

单选　·　**建议填写**　已在内部真实业务中常驻运行，持续迭代。

九位研究 Agent 用真实行情工作。研究者 H 收到旧实验的结果，提出替代方法，交给独立编码环节，再由 MoonProj 调度 MoonFish 回放与复核。

若表单有“内部上线”或“生产试运行”，可选最接近的一项。原选项缺失，无法提供序号。历史回放也不能证明投资有效。

[H 的完整实验](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L80) · [跨日续接与复核](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase38-resident-close.md#L5)

### 8. 您 LLM/Agent 落地的主要业务场景属于哪类？

可多选　·　**建议选 1、4、5、6**　员工效能、科研探索、工程自动化、分析决策。

MoonDesk 的 Wiki 和 Code 入口可用于查资料、写代码。研究者通过 MoonFind 找论文，提出假设，再把方法编译、复算并解释差异。

若只统计九人研究站，核心是第 4、5、6 项。现有证据不足以宣称已接管客户服务或生产交易流程。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 员工效能提升（如：会议纪要、代码辅助、文档起草、数据报表生成） | ✓ |
| 2 | 客户互动重塑（如：智能客服、个性化推荐、情感陪护、多语言翻译） |  |
| 3 | 核心业务流重构（如：合同审查、供应链决策、财务自动化、RPA 增强） |  |
| 4 | 创新与科研（如：药物研发、新材料发现、复杂逻辑推理、创意内容生成） | ✓ |
| 5 | 代码开发与工程自动化（如：代码生成、Code Review、自动化测试、CI/CD 增强） | ✓ |
| 6 | 数据分析与决策支持（如：BI 报表自动化、数据探索、异常检测） | ✓ |
| 7 | 其他 |  |

[MoonCode 执行边界](https://github.com/vectie/moondesk/blob/0c1957aaf20d29b98a8152d449dba9c53af1821d/docs/MOONCODE.md#L3) · [MoonDesk Wiki 与 MoonFind](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase26-peer-reading.md#L13) · [H 的完整实验](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L80)

### 9. 您目前是如何使用 Agent 完成工作的？

可多选　·　**建议选 1、2、3、4、5、6**　对话、后台、定时、事件、跨天续接和子任务委派。

MoonDesk 支持对话，MoonClaw 可在后台续接。居民可订阅回复、收盘、新工具及实验回执，也能自行设置下次醒来的时间。MoonCode 有 spawn_workers 与 wait_workers，先记录父子关系再启动子任务。

第 4 项以消息和回执为例。第 6 项属于 MoonCode 的可用能力。九位研究者是独立同伴，本次没有把九人并发计作动态委派。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 在对话中逐步指挥 Agent 完成任务 | ✓ |
| 2 | 交代目标后，Agent 可以独立在后台执行 | ✓ |
| 3 | 通过定时任务自动运行 Agent | ✓ |
| 4 | 通过消息、工单、告警、GitHub 事件触发 Agent | ✓ |
| 5 | Agent 可以跨会话、跨天持续推进同一任务 | ✓ |
| 6 | Agent 可以自主委派子 Agent 完成部分工作 | ✓ |
| 7 | 暂未实际使用 |  |

[MoonCode 执行边界](https://github.com/vectie/moondesk/blob/0c1957aaf20d29b98a8152d449dba9c53af1821d/docs/MOONCODE.md#L3) · [定时与事件唤醒](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_wake.mbt#L64) · [独立研究与工具登记](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase22-resident-tools.md#L32) · [创建子任务与等待结果](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/cmd/daemon/mooncode_workers.mbt#L199)

### 10. 您开发 AI Agent 主要使用的编排框架/平台？

可多选　·　**建议选 20**　自研框架。

MoonClaw 管会话、工具与恢复，MoonTown 管长期研究，MoonBook 管记忆，MoonProj 监督执行。MoonDesk 的设计资料把 DeepSeek Harness（DSH）、Pi 等列作对照。

DeepSeek 是当前研究所用的模型。DSH 与 Codex 曾用于对照或开发，编排和会话恢复由自研组件承担。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | AgentScope Java/Python |  |
| 2 | Spring AI / Spring AI Alibaba |  |
| 3 | LangChain / LangGraph |  |
| 4 | Dify |  |
| 5 | 阿里云百炼 |  |
| 6 | OpenAI Agents SDK |  |
| 7 | Claude Agents SDK |  |
| 8 | Claude Code |  |
| 9 | Codex |  |
| 10 | PI |  |
| 11 | Qoder |  |
| 12 | Google Antigravity |  |
| 13 | OpenCode |  |
| 14 | DeepSeek Harness |  |
| 15 | OpenClaw |  |
| 16 | Hermes Agent |  |
| 17 | 千问办公（QwenWork） |  |
| 18 | WorkBuddy |  |
| 19 | 豆包工作 |  |
| 20 | 自研框架 | ✓ |
| 21 | 其他 |  |

[MoonCode 执行边界](https://github.com/vectie/moondesk/blob/0c1957aaf20d29b98a8152d449dba9c53af1821d/docs/MOONCODE.md#L3) · [DSH 与其他框架的对照](https://github.com/vectie/moondesk/blob/0c1957aaf20d29b98a8152d449dba9c53af1821d/docs/MOONCODE_AGENT_MACHINE_AND_DYNAMIC_GRAPH.md#L336) · [每位居民独立运行](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_live.mbt#L558) · [MoonGate 专用入口](https://github.com/vectie/moongate/blob/bc1305848f6c66495095c9415aa54f07e6051dd9/cmd/local-gateway/main.mbt#L4)

### 11. 您当前的 Agent 架构模式更接近以下哪种？

单选　·　**建议选 4**　层级化/混合架构，最接近其中的“混合”。

研究者自己决定做什么、何时追问或退出。Mayor 观察公开关系，有限延后重复自触发。承诺验证的任务交给 MoonProj 监督，由 MoonFish 计算。人可在需要授权的操作上介入。

在研究站进程内，每位居民独立运行一个异步任务。跨产品的执行、复核与人工审批共同构成混合架构。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 单 Agent 架构（Function Calling/ReAct，单一模型完成任务） |  |
| 2 | 多 Agent 协作 - 单体架构（多 Agent 在同一进程/应用内通过代码逻辑交互） |  |
| 3 | 多 Agent 协作 - 分布式架构（Agent 作为独立微服务部署，通过 RPC/HTTP 跨进程通信） |  |
| 4 | 层级化/混合架构（类似于 Manager-Worker 模式，存在调度层与执行层） | ✓ |
| 5 | Agent + 人类协作架构（Human-in-the-Loop） |  |
| 6 | Agentic RAG 架构 |  |
| 7 | 其他 |  |

[每位居民独立运行](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_live.mbt#L558) · [Mayor 的观测边界](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase35-mayor.md#L3) · [MoonProj 复核凭证](https://github.com/vectie/moonproj/blob/342975c5f26a401a71f50f0cf28966aaccbbac3b/integration/worker_supervisor/supervise.mbt#L18) · [MoonClaw 操作审批](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/cmd/daemon/mooncode_runtime_approvals.mbt#L40)

### 12. 关于 Agent 之间的通信与互操作协议，您的现状是？

单选　·　**建议选 3**　已落地内部私有 MCP Server。

本次用已安装的 MoonFish 在隔离空目录启动 moonfish-research。initialize 成功，tools/list 返回 research_search、research_source、research_verify，调用 research_search 成功，空库返回 0 条。

MCP 负责发现、查看与核对工具。居民之间另用公开记录、回复和回执。这里验证的是本地私有服务，未确认公司级集中注册中心或所有 Agent 都经 MCP 通信。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 仅使用框架内部定义的通信机制 |  |
| 2 | 关注并计划使用 MCP（Model Context Protocol） |  |
| 3 | 已经落地了公司内部私有的 MCP Server / Registry | ✓ |
| 4 | 正在尝试 Google A2A 或其他标准化 Agent 协议 |  |
| 5 | OpenAPI / REST 作为 Agent 工具接口标准 |  |
| 6 | 完全自研通信协议 |  |
| 7 | 尚未关注/无相关需求 |  |

[MoonFish MCP 服务](https://github.com/vectie/moonfish/blob/ccdd6a34339816c6b35b7c82f18cd4cde9a9c150/cmd/moonfish_experiment/research_mcp.mbt#L106) · [MCP 命令入口](https://github.com/vectie/moonfish/blob/ccdd6a34339816c6b35b7c82f18cd4cde9a9c150/cmd/moonfish_experiment/main.mbt#L118) · [MoonClaw MCP 客户端与脱敏](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/internal/book_runtime/mcp.mbt#L90) · [独立研究与工具登记](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase22-resident-tools.md#L32)

### 13. 在“记忆（Memory）”与上下文管理方面，您最大的痛点是？

可多选　·　**建议选 2、3**　记忆更新与遗忘、长上下文取舍。

E 的两次迟到回执曾引用另一个实验的样本。C 的当次消息只有 2,807 token，连同历史实际送入 213,934 token。现在按作者和实验找原问题，MoonBook 排除已展示的笔记，MoonClaw 在发送前收拢历史。

保留完整记录，按当前问题取必要证据。第 3 项指长上下文压力，本例并未证实硬性溢出。没有证据把串题归因于向量检索。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 长期记忆检索不准：向量检索的相关性低，经常召回无效信息。 |  |
| 2 | 记忆更新与遗忘：难以自动更新过时信息，或区分短期与长期记忆的边界。 | ✓ |
| 3 | 上下文窗口限制：长对话导致 Token 溢出，压缩或总结丢失关键细节。 | ✓ |
| 4 | 个性化记忆：难以跨会话构建精准的用户画像（User Profile）。 |  |
| 5 | 多模态上下文管理：图片、音频、视频等非文本信息的上下文维护 |  |
| 6 | 没有痛点/使用基础的对话历史即可。 |  |

[迟到回执与主线错配](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L45) · [九人实测与统计口径](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L26) · [按实验恢复分支](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_session.mbt#L680) · [MoonBook 按问题召回](https://github.com/vectie/moonbook/blob/4c5a073b095c0b38201771dde33cbfd3264143bf/wiki/note_recall.mbt#L36) · [历史投影与重复工具批次](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/internal/openai/research_cache.mbt#L26)

### 14. 在工具调用（Tool Use）与规划方面，您面临的挑战？

可多选　·　**建议选 5**　多步规划偏航和重复执行。

G 一次会话读了 38 次，只有 4 份不同正文。H 已写清算法，却同时带了草稿，旧系统对同一结果连续校验失败三次。修正后保留原提案，取出规格，交给独立编码步骤继续。

每次重试都应有新证据或明确修正。按范围核对工具参数值得做，但这两例不足以说明通用 JSON Schema 出错率高。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 幻觉调用：模型捏造参数或调用不存在的工具。 |  |
| 2 | 选择困难：工具数量过多时，模型无法精准选择最合适的工具。 |  |
| 3 | 参数对齐：复杂结构化参数（JSON Schema）生成错误率高。 |  |
| 4 | 缺乏安全围栏：担心 Agent 执行高风险操作（如删除数据、转账）。 |  |
| 5 | 多步规划失败：Agent 在复杂任务中容易在中间步骤偏离目标或陷入死循环 | ✓ |
| 6 | 浏览器/桌面操控不稳定：Computer Use 类 Agent 的 UI 操作可靠性低 |  |

[跨日续接与复核](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase38-resident-close.md#L5) · [H 的完整实验](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L80) · [历史投影与重复工具批次](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/internal/openai/research_cache.mbt#L26)

### 15. 您的 Agent 在生产环境中，端到端任务完成的成功率大致是？

单选　·　**建议选 5**　尚未量化统一的生产端到端成功率。

升级后首 42 次网关请求全部返回 200。另有 37 对到期信号的执行和复核摘要一致，其中 35 项有有效观测，2 项缺测。两组都没有统计用户委托的完整任务，无法据此推算端到端成功率。

建议按任务类型分别算。在同一观察窗内，用按期满足预定验收条件的唯一任务数，除以全部到期的唯一任务数。重试合并，人工兜底另列。符合约定的否定结论可算完成。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 90%（高度可靠） |  |
| 2 | 70-90%（基本可用，但需人工兜底） |  |
| 3 | 50-70%（频繁需要人工干预） |  |
| 4 | &lt;50%（仍在调试/POC阶段） |  |
| 5 | 尚未量化/没有度量 | ✓ |

[请求、决策与暂缓](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L55) · [迟到回执与主线错配](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L45) · [跨日续接与复核](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase38-resident-close.md#L5)

### 16. 针对 Agent 应用的评估（Evaluation），您主要采用什么方式？

可多选　·　**建议选 1、3、5、6**　人工抽检、规则与代码、自建离线集、轨迹自动评估。

人工对照回答与行情回执时，发现 B 把信号前的涨幅误认成信号后的表现。MoonProj 校验输入输出摘要。MoonClaw 用成对匿名记录自动比较任务验收、重试、缓存与耗时。

第 6 项限于已有记录的离线回放和自动检查。现有证据没有覆盖全部线上轨迹，也没有证明更强模型打分或线上用户 A/B 是主要评估方式。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 人工抽检：依赖业务专家或测试人员肉眼看。 | ✓ |
| 2 | LLM-as-a-Judge：使用更强的模型（如 GPT-4）对结果打分。 |  |
| 3 | 基于规则/代码：检查输出格式、关键词匹配、代码可执行性。 | ✓ |
| 4 | 线上 A/B 测试：直接根据用户反馈（点赞/点踩）评估。 |  |
| 5 | 在上线之前，基于自定义的数据集进行离线评估 | ✓ |
| 6 | 基于 Trace/Trajectory 的自动化评估 | ✓ |
| 7 | Agent Benchmark（如 SWE-bench、GAIA、AgentBench） |  |
| 8 | 目前缺乏有效的评估体系 |  |

[逐笔核对与字段误判](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L67) · [MoonProj 复核凭证](https://github.com/vectie/moonproj/blob/342975c5f26a401a71f50f0cf28966aaccbbac3b/integration/worker_supervisor/supervise.mbt#L18) · [MoonClaw 离线回放](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/docs/HARNESS_REPLAY.md#L1) · [自动检查与回归判定](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/internal/harness_replay/replay.mbt#L315)

### 17. 面向大模型的可观测性（Observability），您最急需解决的问题是？

可多选　·　**建议选 1、3、4**　串起端到端链路、定位卡顿、发现语义错误。

网关排队、推理引擎等待和工具执行会分别耗时。现场记录里的模型首字时间不含网关排队。即使请求成功、数值也来自原始记录，B 仍读错了指标所指的时间段。

建议用任务号串起会话、实验和各段耗时。对答案另查日期、单位、样本和比较对象。部分阶段会重叠，直接相加会高估总耗时。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 端到端链路追踪：无法看清从 Prompt 到多步 Tool 到最终输出的全过程耗时。 | ✓ |
| 2 | 成本归因：难以将 Token 消耗精确拆分到具体的业务功能或租户。 |  |
| 3 | 调试困难：应用卡顿或死循环时，定位问题（是模型慢还是网络慢）太难。 | ✓ |
| 4 | 语义监控：无法监控模型输出的质量漂移或违规内容。 | ✓ |
| 5 | Agent 行为审计与合规：追踪 Agent 每次决策和操作，满足审计和合规要求 |  |

[九人实测与统计口径](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L26) · [逐笔核对与字段误判](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L67) · [分阶段耗时口径](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/docs/HARNESS_REPLAY.md#L81) · [LunaNexa 会话调度](https://github.com/vectie/lunanexa/blob/8268dcbbef762a0072602fec26b77d91b76a01bf/api/chat_queue.mbt#L155)

### 18. 在基础设施与网关层面，您有哪些强诉求？

可多选　·　**建议选 1、2、4**　受控路由与降级、重复问题的缓存、可恢复的异步任务。

现有专用入口固定本地模型，关闭自动回退。LunaNexa 按会话顺序、空余槽位和 KV 容量放行，研究任务保存当时的输入供续接。

本题问需求。语义缓存可用于版本明确的稳定资料。行情、日期或条件改变就应重新验证。现有前缀 KV 复用只减少重复计算，未证明能复用语义相近问题的答案。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 模型路由与降级：多模型自动切换，兼顾成本与可用性（Fallback）。 | ✓ |
| 2 | 语义缓存（Semantic Cache）：降低重复问题的推理成本和延迟。 | ✓ |
| 3 | Token 级流控：针对不同用户等级限制 Token 速率。 |  |
| 4 | 异步任务调度：处理长耗时推理任务的异步化与状态保持。 | ✓ |
| 5 | 内容安全风控：输入/输出的合规性检测。 |  |
| 6 | Prompt/Agent 版本管理与灰度发布 |  |
| 7 | MCP Server 管理与注册中心 |  |

[MoonGate 专用入口](https://github.com/vectie/moongate/blob/bc1305848f6c66495095c9415aa54f07e6051dd9/cmd/local-gateway/main.mbt#L4) · [本地研究与前缀复用](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase37-local-tools.md#L5) · [LunaNexa 会话调度](https://github.com/vectie/lunanexa/blob/8268dcbbef762a0072602fec26b77d91b76a01bf/api/chat_queue.mbt#L155) · [选路与重试](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_routing.mbt#L89)

### 19. 您目前如何选择和管理 Agent 使用的模型？

可多选　·　**建议选 1**　当前九人常驻研究固定使用一个模型。

九人运行报告与 H-367 的任务记录一致，选题、分析、编码三个角色都绑定 deepseek-v4.1-flash-1214，自动回退关闭。专用 MoonGate 入口也会核对请求的模型名。

历史配置曾按角色分用研究和编码模型。当前仍保留角色路由逻辑，三个角色实际使用同一模型。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 固定使用一个模型 | ✓ |
| 2 | 根据不同任务人工切换模型 |  |
| 3 | 根据任务类型自动路由模型 |  |
| 4 | 在不同执行步骤使用不同模型 |  |
| 5 | 根据模型质量、延迟、价格动态选择 |  |
| 6 | 管理多个模型订阅及使用额度 |  |
| 7 | 设置单次任务的成本预算 |  |
| 8 | 由 Agent 产品自动决定，无法干预 |  |
| 9 | 尚未考虑成本优化 |  |

[九人实测与统计口径](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L26) · [MoonGate 专用入口](https://github.com/vectie/moongate/blob/bc1305848f6c66495095c9415aa54f07e6051dd9/cmd/local-gateway/main.mbt#L4) · [选路与重试](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_routing.mbt#L89) · [历史角色分流](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase22-resident-tools.md#L38) · [本地研究与前缀复用](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase37-local-tools.md#L5)

### 20. 您的团队目前已对实际运行的 Agent 采取哪些治理措施？

可多选　·　**建议选 1、3、4、5**　敏感操作审批、按权限访问、局部脱敏、预算或调用限制。

MoonCode 会等待操作人确认需要审批的调用。LunaNexa 检查访问范围，居民只读获准资料。MoonClaw 遮蔽 MCP 返回中的凭据，MoonGate 遮蔽部分配置。云端决策有额度和预留。

这些措施分别作用于不同环节。未确认全公司统一供应商审批或所有业务数据脱敏。纯本地研究不扣云端决策额度，不能把云端日限写成本地限制。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 敏感操作需要人工审批 | ✓ |
| 2 | 只允许使用经审批的模型或供应商 |  |
| 3 | 按用户或角色限制访问权限 | ✓ |
| 4 | 对敏感数据做脱敏或遮蔽 | ✓ |
| 5 | 设置预算上限或调用频率限制 | ✓ |
| 6 | 尚未采取上述治理措施 |  |
| 7 | 不清楚/不适用 |  |
| 8 | 其他 |  |

[MoonClaw 操作审批](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/cmd/daemon/mooncode_runtime_approvals.mbt#L40) · [LunaNexa 访问范围](https://github.com/vectie/lunanexa/blob/8268dcbbef762a0072602fec26b77d91b76a01bf/api/key_access_review.mbt#L20) · [私人记录与可见历史](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_questions.mbt#L84) · [MoonClaw MCP 客户端与脱敏](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/internal/book_runtime/mcp.mbt#L90) · [MoonGate 配置遮蔽](https://github.com/vectie/moongate/blob/bc1305848f6c66495095c9415aa54f07e6051dd9/provider_router.mbt#L607) · [决策额度与预留](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_live.mbt#L92) · [本地研究与前缀复用](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase37-local-tools.md#L5)

### 21. 在编排和管理多智能体系统的过程中，您目前遇到的最大痛点是？

可多选　·　**建议选 1、3、5**　长期状态一致性、资源消耗和跨环节排障。

同一长会话可能包含多项实验。一次回执接错分支就会污染后续判断。A–H 首次成功请求的输入合计曾达 1,141,319 token，精简历史后为 55,200。排查时仍需关联多个组件的记录。

两次材料不同，降幅约 95.2% 只适用于这组输入。两边复用量均为零，降幅不能归给缓存，也不能等同账单降幅。重复阅读不能直接认定为多个 Agent 互相死锁。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 状态与上下文衰减：Agent 间通信存在信息损耗，难以保持全局目标和长期记忆的一致性 | ✓ |
| 2 | 逻辑死锁与幻觉雪崩：调度逻辑复杂，Agent 之间容易陷入“无限循环”、“相互扯皮”或产生级联错误 |  |
| 3 | 运行成本难以把控：多个高阶模型并发交织，Token 消耗和 API 调用账单远超预期 | ✓ |
| 4 | 权限边界与安全风控：跨 Agent 调用外部工具时难以精细化隔离，存在越权操作或数据泄露风险 |  |
| 5 | 调试与监控黑盒化：缺乏直观的可视化界面来追踪 Agent 的思维链、交互链路与任务卡点 | ✓ |

[九人实测与统计口径](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L26) · [迟到回执与主线错配](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L45) · [按作者核对原问题](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_questions.mbt#L250) · [分阶段耗时口径](https://github.com/vectie/moonclaw/blob/f5fea1e4fbb246eaee3ce5f78afa4d0893e9c837/docs/HARNESS_REPLAY.md#L81)

### 22. 在使用 Agent 完成真实任务时，您最希望解决的三个问题是什么？

可多选，选三项　·　**建议选 2、5、9**　记忆准确、协作有效、结果可靠且可验收。

先让迟到的反馈回到原问题。再让后来者知道谁已试过什么、为什么放弃。最后核对结论是否真的由证据支持。I 读到 B 的撤回后改变问题，并在独立核对未达门槛时放弃新方法。

第 9 项还缺对结论含义的验收，已有编译与复算检查。建议追踪回执和原问题的匹配率、引用同伴结果后实际修改或撤回的比例，以及抽检中结论与证据的一致率。

| 序号 | 原选项 | 建议 |
| ---: | --- | :---: |
| 1 | 长任务容易中断，无法恢复 |  |
| 2 | 长期记忆不准确，上下文容易丢失 | ✓ |
| 3 | Skills 和工具难以复用和管理 |  |
| 4 | Agent 执行权限和数据安全难以控制 |  |
| 5 | 多 Agent 协作效率低 | ✓ |
| 6 | Agent 失败后难以定位原因 |  |
| 7 | Token 消耗和任务成本过高 |  |
| 8 | 任务执行时间过长 |  |
| 9 | 生成结果质量不稳定，缺乏验收机制 | ✓ |
| 10 | 难以从历史失败中持续改进 |  |
| 11 | 难以接入企业已有业务系统 |  |
| 12 | 其他 |  |

[按实验恢复分支](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_session.mbt#L680) · [同伴启发与撤回](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/phase26-peer-reading.md#L42) · [按问题找共享方法](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/src/addons/moonfish/resident_methods.mbt#L62) · [逐笔核对与字段误判](https://github.com/vectie/moontown/blob/2f1083d9f400676baf39d078b36cefc4bc6c5a53/docs/project/resident-recovery-20261225.md#L67) · [MoonProj 复核凭证](https://github.com/vectie/moonproj/blob/342975c5f26a401a71f50f0cf28966aaccbbac3b/integration/worker_supervisor/supervise.mbt#L18)

---

证据链接指向核对时的源代码与运行报告版本，访问私有仓库需要相应权限。本次在本机空目录核验 MoonFish MCP 接口，其他实测数据引自已保存的运行记录。
