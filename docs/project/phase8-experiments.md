# Phase 8 · 谁发现，谁验收

2026-12-14 · [先导研究](phase8-study.md) · [实测记录](phase8-experiments.json)

MoonTown 选择值得研究的问题，决定给多少样本、下一步跟进还是停止。MoonProj 按冻结的方案执行，判断同一项已做对过的工作有没有退步。MoonBook 保存各自的待审记录。探索奖励和方法退步分开看，两者可以同时发生。

## 两次实测

三本 Book 自主形成小组。三个 Agent 共用 MoonGate 的 `moongate/gpt-6.2-sol`，没有预设人格。真实 MoonClaw 与 MoonBook 运行在隔离目录里。18 次社交任务后，两批各有 4 轮实验和 1 轮复盘，每批 15 次推理。48 份回执逐一核对了模型、地址、回答和 Book 归属。个案来自合成的声音展交件回放，结论限于样本。

| 最终规则离线重算 | 第一批 | 第二批 |
| --- | ---: | ---: |
| 配对个案 | 384 | 384 |
| 预测命中 | 8/12 | 5/12 |
| 有方向证据的比较 | 3 | 4 |
| 已知结论复验 | 0 | 1 |
| MoonTown 新结论 | 3 | 3 |
| 差值字段正确 | 8/12 | 11/11 |
| 主动留空 | 0 | 1 |
| MoonProj 退步 | 2 | 0 |

第一批 R2 的三份比较都问逐件显示状态能否减少误以为交齐的情况。汇总后从 29/96 降至 3/96，计一次。R3-3 在另一个条件下又观察到下降，同时该作者把上一轮的 1 − 12 填成了 0。这次有新结论，也有读数退步。第二批 R3-3 复验了第一批 R4-2 的结果，逐件展示开启时，直接返回第二件页增加实收。新样本有证据，新增奖励为零。

两批之间调整过提示和计数。第一批在线曾报 4 条，把 R1-1 的零变化当作发现。同条件的 R1-3 有 4 对下降。合并证据后只剩 3 条。第二批在线报 4 条，跨批去重在两批完成后加上并用原始记录回放，认出 1 条复验。第二批提示不再回显上次填报的正确数值，保留本人需要复核的提醒。两批种子与选题均有差异，无法由此断言提示导致了准确率变化。

两批 Agent 最后都追问了一键续交是否会改变直返第二件页的效果。验证这个问题需要在同一批个案内做四种组合的比较。当前只授权成对比较，不能用不同批次的增幅相减得出交互效应。

## 判定边界

- [MoonTown](../../src/addons/discovery/feedback.mbt) 按切换因素、固定条件集合和指标合并全部复验。每次配对按原顺序分成两个不重叠的半批。合计至少 16 对，两个半批各至少 2 对改变，总共至少 6 对改变且方向一致，才保留方向性观察。这是第一版保守筛选规则，不提供统计显著性或因果保证。无变化、证据不足和相反方向都留待复核。新反例可以让旧结论退出当前列表，绝不产生方法扣分。
- 同一工作区连续研究保留结论指纹，限相同成员、授权、资料版本、因素和指标定义。换作者、预测门槛、样本种子或改写问题不重复奖励。方向反转可形成新观察。清空整个工作区会丢失这些指纹。暂未做跨工作区语义去重。
- [MoonProj](../../../moonproj/docs/PAIRED_EXPERIMENT.md) 只接收获批的两列样本或同一作者的匿名读数历史。首个方法是核对所引实测的开命中数减关命中数。限同一研究、同一作者和同一配对数量。已有正确记录再算错才记一次，随后必须重新做对才能再记。首次错误、放弃作答、预测落空和环境改变均为零。读数错误只说明结构化字段有误。
- [MoonBook](../../src/addons/discovery/worker.mbt) 在开样前记录各自的预测摘要和摘要所对应的内容哈希。下轮 Agent 看到共享实验结果和自己的方法提醒。记录仍待审，不会自动写成个人长期信念、训练模型、调整预算或排名。

## 复跑

在 MoonTown 根目录运行 `moon test --target native src/addons/discovery` 直接回放归档，离线验证重启、去重和退步。真实复跑需要先按[研究试验说明](research-trial.md)构建 MoonClaw、MoonBook 和 MoonTown 并配置同一个网关。

```sh
(cd ../moonproj && moon build --target native cmd/paired_experiment)
export MOONTOWN_MOONPROJ_BIN="$PWD/../moonproj/_build/native/debug/build/cmd/paired_experiment/paired_experiment.exe"
export MOONTOWN_DISCOVERY_HOME="$HOME/moonsuite"
moon run scripts/trial-social.mbtx -- --live
# 将第一行输出的隔离目录设为 TRIAL_ROOT
moon run scripts/research-panel.mbtx > "$TRIAL_ROOT/panel.json"
moon run scripts/trial-research.mbtx -- --live --moonproj "$TRIAL_ROOT"
moon run scripts/research-panel.mbtx -- --second > "$TRIAL_ROOT/second.json"
moon run scripts/trial-research.mbtx -- --live --moonproj --second "$TRIAL_ROOT"
moon run scripts/check-research.mbtx -- --phase8 "$TRIAL_ROOT"
```

正式入口为 `discovery research start <member> <panel.json> <pairs> <rounds> --moonproj`。启动与守护进程都要配置同一个执行器。未选用该选项的旧研究仍按原方式计量。已选用的研究缺少执行器时停止结算，恢复后用 `discovery research retry` 复用已落盘的回执。未提交的本地纯计算可以重算，预算与结果随整轮一起保存。

两批共 24 次测量、23 次读数复核。每次 tick 都重启 Town，每批结束后再连续运行 5 次，状态和调用数保持不变。30 次研究工作进程耗时中位数 19.285 秒，范围 11.006 至 26.173 秒，包含模型响应。MoonProj 测量和反馈计算不调用模型。每个任务只检查至多 64 对样本和至多 8 条历史。未启用研究时不启动实验进程。
