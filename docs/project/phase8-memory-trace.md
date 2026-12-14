# Phase 8 与 8.5 · 从个人经历到训练证据

2026-12-15。选定 Qwen4-35B-A3B 为首个后训练目标。训练资源只规划给两台 DGX Spark，分别是 .178 和 .179。.177 排除在所有实验与部署操作之外。当前验证在本机隔离工作区运行，沿用同一个 MoonGate 模型。在线行为证据和未来目标模型自己的采样数据分开管理。

沿用 LunaNexus 系列。LunaRein 管策略、分词器、样本、轨迹、评分和训练版本，LunaGrad 负责梯度和优化器状态，LunaNexa 管理两个训练节点。先打通可审计数据链，再验证 Qwen4 训练适配。网关历史用量、其他模型的回答、待审的个人记忆都不能直接作为 Qwen4 在线策略训练样本。

## Phase 8 实测

在隔离副本中分别保留三本 Book 的既有经历，用同一份[新材料](phase8-observations.json)比较[回写前](phase8-memory-before.json)与[回写后](phase8-memory-after.json)。同走 moongate/gpt-6.2-sol，每组 3 轮 × 3 本 × 逻辑、对比、取舍共 27 次真实 MoonClaw 调用，每轮新建空 Town 并重启进程，只让 Book 延续。两组均无重试，进程耗时中位数分别为 15.606 和 16.285 秒，每轮后 4 个空闲 tick 无额外推理。

两批旧实验按顺序导入，共 6 条不同的小组新发现。每本只接收自己参与的对照及自己的方法检查，参与次数不可相加当成小组奖励。u2 参与 2 次，7 次检查有 1 次退步。u3 参与 4 次，8 次无退步。u5 参与 2 次，8 次中有 1 次退步。

|同题复测|回写前首选|回写后首选|
|---|---|---|
|口述史|三人都看待办状态是否明确|u3 转向授权入口，另两人仍看状态|
|第二轮|三人都看提交时延|u5 转向误以为办完的比例|
|工具借用|u2 看说明阅读，u3 看时机，u5 看签收步骤|u2、u5 看是否误以为预约就已完成，u3 看入口步骤|

选择证据较弱变量的次数从 4/9 变为 6/9，两组都选择行动 9/9。[独立固定题](phase8-memory-fixed.json)冻结 u2 首轮的变量和权重，三本依次比较无研究、只有发现、完整反馈。第一项直觉调整从全 0 到 +2/+2/+1 再到 +2/+1/+2，完整反馈下 u2 第四项另加 1。九次首选均未翻转。记忆进入了比较和直觉，仍有采样波动，不能证明单独 loss 导致翻转或人格已经稳定。

## 复现与边界

- 登记学习用 `discovery learn <id> raw/log.md --memory --research`，已结算的 MoonProj 实验在空闲时每 tick 归档一份。指定旧研究可用 `discovery research remember <id> [study-id]`。保留输入前缀、模型、成员授权和原预测凭据，旧研究按时间去重。取消授权或修改输入后不得跨范围读写。
- 对同一批隔离测试 Book 做两个副本，各在根目录放 isolated-phase8 标识并在 books 下保留 u2、u3、u5。只给第二组回写。每组执行 `moon run scripts/trial-memory.mbtx -- --live --feedback --retry-empty <dir>`，再用 `moon run scripts/check-memory.mbtx -- --feedback <dir>` 核查，第二组加 `--with-research`。两组分别置于 before 和 after，在父目录用 `moon run scripts/trial-differences.mbtx -- --live --keeper <parent>`。只使用授权的合成资料和隔离运行目录。
