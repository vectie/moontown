<img align="right" src="assets/moontown.svg" width="88" height="88" alt="MoonTown" />

# MoonTown

[English](README.md)

[无界面核心与扩展](docs/project/headless-moontown.md) · [自主发现](docs/project/moonsuite-autonomous-discovery.md) · [MoonSuite 和 Luna Nexus 仓库清单](docs/project/moonsuite-lunanexus-inventory.md)

> **领域平台 · 实验性本地 Alpha。** 公民服务归属、运行时边界、能力成熟度与发布门禁，详见[产品契约](docs/PRODUCT_CONTRACT.md)。

> MoonBit 原生城镇控制面 + 嵌入式策略角色 + 编译式 Energy Valley + Rabbita 运维界面

`MoonBit` `Town Orchestration` `MoonBook Extension API` `MoonClaw Proposal Packets` `Mayor` `Keeper` `Routing` `Health` `Storage` `Scene UI` `Rabbita`

MoonTown 是位于多个 `MoonBook` 领域与多个 `MoonClaw` 运行时之上的城镇级编排层。

核心目标包括：

- 城镇级路由与调度
- 长期目标（standing goals）与持久化 `Mayor` 监督
- 跨多本 `MoonBook` 的领域隔离
- 嵌入式分角色规划运行时
- 长期演化的城镇状态与快照持久化
- 场景化运维可见性
- 稳定文档与定义的 Cookbook 控制
- 面向浏览器的实时仿真仪表板

## 职责边界与权限约束

按照 [docs/PRODUCT_CONTRACT.md](docs/PRODUCT_CONTRACT.md) 的划分，MoonTown 与关联组件的权责保持严格分离：

- **MoonTown 负责**：城镇成员关系、公民角色（`Mayor` / `Keeper`）、长期目标、路由决策、监督循环、场景状态以及跨书综合回执。
- **MoonClaw 负责**：唯一的智能体执行运行时与底层模型循环。
- **MoonFlow 负责**：持久化的声明式工作状态与能力目录校验。
- **MoonBook 负责**：原始资料与已接受的知识真相（source and accepted knowledge）。
- **MoonDesk 负责**：面向人工操作者的桌面展示层，不接管城镇状态归属。

MoonTown 不会自行接管外部写入、物理设备控制或接受其他产品的知识结论。凡是修改工作区、对外通信或影响机器人的动作，均保留原有权限等级，监督审批不会提升动作权限。适配器成功产出后仍处于待审候选状态，MoonTown 不能自行批准自身生成的综合结论。

## 运行体感

```text
 moonbook catalog / keeper packets / mayor
  -> 初始化城镇状态
  -> 加载长期目标（如 "track OPC news"）
  -> Mayor 判定哪些长期目标到期
  -> 将单书任务封装为 keeper 提案包（proposal packets）
  -> 导入 MoonClaw 提案与运行生命周期
  -> 轮询终态运行结果并写回 MoonBook
  -> 跨并行研究通道输出 Mayor 级综合报告
  -> 巡检健康度、异常记录与值守状态
  -> 将城镇渲染为实时交互场景
  -> 向 24/7 社会实验控制面演进
```

当你需要同一套系统同时统筹全局编排、单书隔离、角色级策略推理、运维可观测性以及城镇化界面（而非扁平任务列表）时，MoonTown 最能发挥优势。

## 当前状态

### 已落地能力

- **持久化状态**：城镇引导配置（`.moonsuite/products/moontown/town.json`）、长期目标注册表（`standing-goals.json`）与书目目录（`moonbooks.json`）。
- **适配器与生命周期**：`BookProvider` 引导抽象、扩展 API 风格的 MoonBook 适配器、外部提案包与提案/运行回执、结果轮询与审阅队列上浮。
- **跨书综合与质量门禁**：在 `.moonsuite/products/moontown/town-synthesis/` 生成 Mayor 级综合报告，并拦截临时性或偏离研究通道的产出。
- **24/7 守护进程模型**：支持单次 tick、前台循环以及受监督的后台守护进程，附带心跳、PID、日志、陈旧工作进程检测与重启策略。
- **Wenyu Energy Valley 场景**：内置编译式语义道路、地块、建筑、Agent 与可点击的程序化室内视图，配套 Rabbita 实时仿真前端与原生示例 SVG 资源。
- **Wenyu 公民服务与通信模式**：内置 `civic bootstrap` 命令与 8 种模板驱动的通信模式（`research-salon`、`signal-watch`、`triage-desk`、`review-council`、`match-market`、`learning-cohort`、`story-forge`、`incident-bridge`）。
- **整合配置与控制书**：支持一键安装 5 个长期研究领域与 Wenyu 公民模式清单的最终整合包，并由 MoonBook 生成 `moontown-cookbook` 控制书用于稳定状态漂移校验。
- **PlanBook 运作模型**：以持久化 `plan.md` 驱动代码与产品变更，独立于研究书与课程书。
- **自主涌现评估**：支持 `emergence evaluate <round.json> <result.json>` 校验非预设创意的涌现、异见保留、全员回传与审阅门禁。

### 尚未完成项

- 基于 launchd/systemd/容器监督的生产级操作系统服务打包与多日浸泡（soak）恢复证据。
- 完整的社会实验生命周期执行闭环。
- 多次重复跑通 Wenyu 公民工作流，形成经 MoonBook 接受的正式更新、结构化服务账本与前后端实时同步。

当前仓库已具备本地受监督的 24/7 守护进程骨架，覆盖 OPC、LLM training、Robotics、Agents、Hardware 五条长期研究线与 Wenyu 公民定时模式。在补齐打包部署、备份、鉴权与多日恢复证据前，它仍定位为本地实验性控制面。

## 核心工作流与子系统

### Final Integration Portfolio

通过以下命令安装当前的本地整合配置包：

```bash
moon run src/cmd/main -- integration final install
moon run src/cmd/main -- integration final status
```

清单文件位于 `assets/templates/integration/wenyu-final-integration.json`，数据驱动地安装 5 条长期观测线（OPC、LLM training、Robotics、Agents、Hardware）、Robotics Social Square 沙龙场景以及全部 11 栋 Wenyu 公民建筑的模式清单。领域知识仍归属各自 MoonBook，MoonTown 只管调度、派发、运行记账与运维视图。

### Wenyu Civic Bootstrap 与通信模式

初始化 Wenyu 公民支撑工作区并检查协议状态：

```bash
moon run src/cmd/main -- civic bootstrap
moon run src/cmd/main -- civic protocols bootstrap
moon run src/cmd/main -- civic protocols status
moon run src/cmd/main -- civic protocols patterns
moon run src/cmd/main -- civic protocols schedules status
moon run src/cmd/main -- civic protocols schedules tick
moon run src/cmd/main -- civic reconcile
moon run src/cmd/main -- civic doctor
```

公民通信运行时完全由 JSON 模板（`CivicCommunicationScenario`）驱动，避免在 MoonBit 中按领域分叉代码。`civic reconcile` 读取协议活跃建筑的产出，经由 MoonBook 写入结果文件，并将受审阅门禁约束的产出标记为 `needs_review`。

### Stable-State Cookbook 与 PlanBook 工作流

生成或刷新稳定状态控制书：

```bash
moon run src/cmd/main -- cookbook bootstrap
moon run src/cmd/main -- cookbook status
```

MoonTown 区分多种 MoonBook 工作形态：`research-book`（领域知识追踪）、`pdf-evidence-watch`（网站与 PDF 证据监控模板）、`course-book`（教学课程书）、`planbook`（以 `plan.md` 为断点续作依据的工程实施书）以及 `cookbook`（稳定定义与运行基线）。

PlanBook 常用命令：

```bash
moon run src/cmd/main -- planbook bootstrap
moon run src/cmd/main -- planbook status
moon run src/cmd/main -- planbook doctor
moon run src/cmd/main -- planbook autonomy
moon run src/cmd/main -- planbook repair
moon run src/cmd/main -- planbook repair status
```

守护进程发现未闭环的自建缺口时，会生成有界修复包并经由 MoonClaw 派发至 Codex ACP（`execution_target: codex-main`），要求回传包含改动清单、验证记录与 `git diff --check` 结果的 `planbook.repair.patch_receipt.v1` 回执，才会认定修复成立。

### Book Quality Governance

先用确定性结构检查器核对工作区、契约、技能与投影：

```bash
moon run src/cmd/main -- books bootstrap
moon run src/cmd/main -- books doctor
moon run src/cmd/main -- books quality
```

随后生成语义 AI 审阅包并衔接修复桥接：

```bash
moon run src/cmd/main -- books ai-review-packets
moon run src/cmd/main -- books ai-review bridge
```

守护进程按节律逐本派发语义审阅。评分未达标时，系统在对应 MoonBook 内生成 `wiki/reviews/book-quality-repair.md` 并创建修复目标。复审达标后，系统自动退役该修复目标。

### Standing Goal 与 Watcher 模型

运行时分层如下：

```text
Mayor -> Book Keeper -> Worker Claws
```

- **Mayor**：负责长期目标、守护进程 tick、路由决策、健康巡检与异常恢复。
- **Book Keeper**：按计划或事件唤醒的常驻书目角色，掌管书目长期记忆、Wiki 晋升、审阅策略与证据账本。
- **Worker Claws**：按需启动的短生命周期执行器，承接搜索、抓取、综合、编码与结果打包等有界任务。

长期目标保存在 `.moonsuite/products/moontown/standing-goals.json`。守护进程采用分离式派发（detached handoff）避免阻塞主循环，并在 `.moonsuite/products/moontown/watchers/<goal-id>.jsonl` 严格记录 `standing_goal_decision`（`update` / `no_change` / `needs_review` / `failed`）与来源核验计数。未产生经接受的知识变更时，`accepted_facts_count` 与 `wiki_pages_changed_count` 必须保持为 0。

## 架构与代码布局

源码包统一位于 `src/` 下，根目录只保留元数据、文档、脚本、模板与运行态目录。`src/` 顶层仅作门面层，由 `./scripts/audit-source-layout.sh` 校验边界。

核心子系统如下：

| 包路径 | 职责说明 |
| --- | --- |
| `src/core` | 纯城镇领域模型与 `BookProvider` 抽象 |
| `src/dispatch` | 路由决策与跨书隔离策略 |
| `src/experiment` | 实验模型脚手架 |
| `src/health` | 异常检测与恢复建议 |
| `src/scheduler` | Tick 规划与到期长期目标收集 |
| `src/storage` | 快照、检查点、长期目标与 Watcher 账本持久化 |
| `src/roles` | 嵌入式策略 `Mayor` 角色适配器 |
| `src/adapters/moonbook` | MoonBook 目录与 CLI 扩展边界 |
| `src/adapters/moonclaw` | 嵌入式运行时画像与提案导入、运行、轮询边界 |
| `src/ui` | 渲染器无关的运维仪表板模型与视图策略 |
| `src/ui/rabbita-town` | 浏览器端 Rabbita 实时仿真仪表板与 Energy Valley 画布 |

## 快速开始与验证命令

在仓库根目录执行以下命令：

### 运行仪表板与守护进程

```bash
# 运行文本运维仪表板
moon run src/cmd/main

# 执行一次支持断点重启的守护进程 tick
moon run src/cmd/main -- daemon tick

# 执行单次循环用于验证
moon run src/cmd/main -- daemon run --once

# 前台运行持久守护循环
moon run src/cmd/main -- daemon run

# 启动、巡检与停止受监督的后台守护进程
moon run src/cmd/main -- daemon start
moon run src/cmd/main -- daemon doctor
moon run src/cmd/main -- daemon stop
```

在 macOS 上可通过 launchd 安装常驻监督器，确保进程在终端关闭后持续运行并在心跳超时后自动拉起：

```bash
./scripts/install-launchd-daemon.sh
moon run src/cmd/main -- daemon doctor

# 卸载 launchd 守护进程
./scripts/uninstall-launchd-daemon.sh
```

### 模块检查与测试

```bash
moon check --target native
moon test --target native
moon info
moon fmt
```

### 构建 Rabbita 前端

```bash
moon -C src/ui/rabbita-town check main
./scripts/build-rabbita-ui.sh
```

## 关键文档导航

- 产品契约与边界：[docs/PRODUCT_CONTRACT.md](docs/PRODUCT_CONTRACT.md)
- 使用指南与命令参考：[docs/USAGE.md](docs/USAGE.md)
- 系统架构详述：[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- 文档结构与分类：[docs/DOC_STRUCTURE.md](docs/DOC_STRUCTURE.md)
- PlanBook 工程流程：[docs/PLANBOOK.md](docs/PLANBOOK.md)
- 包目录说明：[docs/PACKAGES.md](docs/PACKAGES.md)
- 前端架构与界面指南：[docs/FRONTEND.md](docs/FRONTEND.md)
- 开发指南：[docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
- Wenyu Valley 现状追踪：[docs/WENYU_TOWN_STATUS.md](docs/WENYU_TOWN_STATUS.md)
- Wenyu 建筑协议方案：[docs/WENYU_BUILDING_PROTOCOL_PLAN.md](docs/WENYU_BUILDING_PROTOCOL_PLAN.md)
- 公民通信模式与模板：[docs/CIVIC_COMMUNICATION_PATTERNS.md](docs/CIVIC_COMMUNICATION_PATTERNS.md)、[docs/CIVIC_COMMUNICATION_TEMPLATES.md](docs/CIVIC_COMMUNICATION_TEMPLATES.md)
- 最终整合配置：[docs/FINAL_INTEGRATION.md](docs/FINAL_INTEGRATION.md)
- Cookbook 控制书：[docs/COOKBOOK.md](docs/COOKBOOK.md)
