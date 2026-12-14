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

## Phase 8.5 实测

本机原网关没有保存可关联的轮次。使用单独工作区的原生 MoonGate，监听本机回环地址，转到原网关的同一模型。未切换共享服务。三本合成 Book 经 18 次真实社交调用结组，随后两批各 4 轮实验、1 轮复盘，每批 384 对。每轮重启 Town，结算后各 5 个空闲 tick 未产生新工作。

|验证|匹配的研究请求|小组新结论|有读数的检查|确认退步|进入 LunaRein 的问题|
|---|---:|---:|---:|---:|---:|
|第一批，验证网关关联|15/15|5|12|0|0|
|第二批，预测与 Trace 同时落入 Book|15/15|6|11|0|15|

30 个不同的请求轮次均返回 200。第二批网关延迟中位数 16.851 秒，范围 11.621–21.590 秒，包含上游推理。首轮三人还没有可引用的结果，第四轮一人放弃读数，这 4 条均缺省方法字段。没有把未检查记成检查正确。真实联调中没有观察到非零退步，正例来自 Phase 8 历史回写及单元测试。每个新结论只奖励一次，证据列表可引用多次尝试。保留方法缺陷与发现两个维度。

第二批证据 SHA-256 为 `1ac92e7beea0de55b96d15fb6ed9559d07074b90c85bb357ea1f06931f652b66`，15 行待采样 JSONL 为 `b2ad50bb412f10ee6bebba8b756f61924baa68b87a70343d066736f6d924e9bc`。完整网关记录与只保留本批请求的快照产生了相同字节。移除、复制、调换请求，以及错误状态、不同模型、错误批准摘要、覆盖文件、伪造退步、重复计奖均拒绝。输出问题中未发现私有页标记、本地路径、认证头或回环地址。

## 采集与导出

1. 在同一授权工作区构建 MoonClaw、MoonGate、MoonBook、MoonTown 和 MoonProj 的原生命令。确保 MoonClaw 与 MoonGate 都支持本版协议。设好 `MOONTOWN_DISCOVERY_HOME`、`MOONTOWN_MOONPROJ_BIN` 以及 Town 工作区，验证 MoonGate 走本机回环。只在研究进程启用 `MOONTOWN_TRACE=1`，并通过 `discovery research start ... --moonproj` 运行。合成试验可沿用 `scripts/trial-social.mbtx -- --live`，用 `scripts/research-panel.mbtx` 生成 panel.json，接着执行 `moon run scripts/trial-research.mbtx -- --live --moonproj --trace <trial>`。第二批把 `--second` 同时传给生成器和研究脚本，并改用 second.json。
2. MoonClaw 在每次研究尝试的独立目录记录随机轮次、请求摘要及模型。MoonGate 只对明确请求摘要的本地协议计算摘要，存入现有用量记录。MoonBook 同时保存预测和 Trace 的承诺。普通聊天、私人学习、社交邀请不参与 Town 采集。缺失、歧义、旧版记录均不补配。
3. 结算后在下一批开始前执行 `moontown discovery research trace <usage_store_v1.json>`，取得当前批次待审摘要，不写数据文件。网关只留最近 500 行，要及时审查。导出会校验活跃共享范围、重建每轮当时可见的问题、核对本人的 Book 回执及 MoonProj 表单。每项仅接受最终尝试的一次完整传输。长链工具调用尚未纳入。
4. 共享阅读权限不等于训练许可。仅在已逐项确认用途、授权与内容后，用 `moontown discovery research trace <usage_store_v1.json> --reviewed <sha256> <new-file>` 创建权限 0600 的本地证据包。问题可能包含共享原文、成员名及先前研究证据。摘要固定内容，不能代替授权。当前只操作合成资料。
5. 在 LunaRein 仓库执行 `moon run adapters/moontown -- <new-file> <sha256> <fresh-prompts.jsonl>`。保留本地证据包以供核对，待采样文件只含版本、数据集、目标、题号和问题。没有把示范答案、当次观测结果、奖励或 Loss 当成模型输入。LunaFlux 后续需对 Qwen4 的真实权重、分词器和采样参数做版本绑定，独立采集 token、来源、模型概率及采样概率。LunaRein 经新一轮评分后才能交给 LunaGrad 更新。此次没有运行 Qwen4、更新权重或连接任何 Spark。
