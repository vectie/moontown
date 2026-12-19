# 昌平产业研究站

日常找机会从 [Explore、Ideas、Projects](venture-exploration.md) 开始。本页保留给已有具体项目、需要固定范围和离线复核的研究。

从已经公示的采购结果中，找出昌平同业小微企业可能另行付费、一个人可以交付的工作。默认只看半导体和算电结合。地域只看公告中的**供应商地址**，采购方可以在全国。卖方地址、生产地点、交货地点、谁有权购买下一项服务，分别核实。

## 运行架构

```mermaid
flowchart TB
  A["全国公共资源交易平台<br/>全国政府采购结果 0202"] -->|索引及公告正文| F
  B["中国政府采购网<br/>人工核对单笔公告"] -->|独立摘录接口| F
  F["MoonFind<br/>来源校验 · 版本 · 供应商所在地反查"] -->|北京市昌平区的命中行| H
  P["MoonProp / industry<br/>行业规则 · 片区 · 地图契约"] -->|共享纯函数| H
  H["MoonBird 研究宿主<br/>锁定行业 · 限一人 · 生成只读目录"] -->|受限资料与核验工具| T
  T["MoonTown<br/>独立选题 · 上轮可见 · 质疑与停止 · 离线回放"] <-->|隔离会话| M["MoonClaw / MoonGate"]
  T -->|每份提案| R["MoonBird 调用四项领域检查"]
  R --> L["MoonPoly<br/>程序阶段与适用性"]
  R --> C["MoonBird<br/>谁另行付费 · 替代与复购"]
  R --> J["MoonProj<br/>成本 · 单人产能 · 超时压力"]
  R --> K["MoonLink<br/>实物与接口 · 验收缺口"]
  L & C & J & K --> S["MoonTown 轮次记录<br/>证据 · 假说 · 四项检查 · 暂缓"]
  S -->|下一轮只读既往公开结果| T
  S -->|MoonBird 导出当前版本| D["待审核的 industry-N.json"]
  D -->|核对来源与摘要后发布| V["MoonProp 产业地图<br/>片区 → 供应商 → 公告 → 研究假说"]
```

运行时由 MoonTown 命令调起受信任的 MoonBird 可执行程序。该程序嵌入 MoonTown 的通用轮次引擎并提供行业回调。上图的反馈箭头表示数据流。MoonTown 无需导入四个领域仓库。MoonBird 编译时只使用 MoonProp 的纯 MoonBit 包，不启动地图或读取浏览器。MoonFish 未参与。

## 操作

在相邻的 MoonSuite 源码目录中，从 MoonTown 仓库执行。已有研究站命令见 [field-research.md](field-research.md)。模型请求可能计费。运行结束后进程退出。

```sh
moon build src/cmd/main --target native
moon -C ../moonbird/opportunity build .
TOWN="$PWD/_build/native/debug/build/vectie/moontown/cmd/main/main.exe"
BIRD="$PWD/../moonbird"
HOST="$BIRD/opportunity/_build/native/debug/build/vectie/moonbird_opportunity/moonbird_opportunity.exe"
ROOT="$BIRD/.moonbird-data/industry-$(date +%Y%m%d-%H%M%S)"
CARDS="$BIRD/docs/changping-awards-20261219.json"
SESSION="$HOME/.moonsuite/products/moontown/daily/bin/session"
"$TOWN" discovery field industry "$ROOT" "$HOST" 3 "$HOME/moonsuite" "$SESSION" both "$CARDS"
"$TOWN" discovery field status "$ROOT"
"$TOWN" discovery field verify "$ROOT" "$HOST" 3
cat "$ROOT/study-3.txt"
moon -C ../moonprop run tools/datasets --target js -- industry inspect "$ROOT/industry-3.json"
```

- `both` 取两个行业的并集。`semiconductor` 与 `compute-power` 可分别运行。更改行业或人工卡片必须换目录。可传内容为 `[]` 的文件单独测试自动采集。
- 目标是累计轮数，范围 1 到 32。重复运行会离线复算已经封存的轮次。每个北京时间自然日仅采集一次。每轮四名居民，各自选资料、写证伪条件并核验，可选择跳过。第三轮起，当有多份公告时，提示优先用新主公告复查同伴结论。未匹配时只记录跳过，不调用模型。
- `status` 只校验轮次链。`verify` 重用本机的索引、公告、人工卡片和会话回执，复算目录、选题、领域检查、报告和研究导出。不要提交整个运行目录。网页可能包含联系方式。
- 全国采集按当年八个标题词各取第一页，先查全国、再验卖方。`YYYY-MM-DD/coverage.json` 保留每个词返回量、无法解析的公告、人工补录数和筛选前后版本。全国输入和受限目录分别见 `national-catalog.json` 和 `public-catalog.json`。详情见 [MoonFind 接口](https://github.com/vectie/moonfind/blob/main/docs/DATASETS.md)。
- 仅导出当前数据版本的服务假说。更新地图需审核候选及其摘要，避免把未审的模型文本、详细地址或原始会话自动发布。见 [MoonProp 数据说明](https://github.com/vectie/moonprop/blob/main/wiki/sources/changping-industry.md)。

## 2026-12-19 运行记录

全国索引返回 6 份公告，5 份能提取成对的供应商与地址，1 份版式无法识别。5 份均在昌平以外。另从中国政府采购网核过 4 份半导体中标公告，来自 3 家昌平供应商。两种来源分别保留。算电结合单独运行一轮，0 份合格公告，0 次提案核验。无法从这次覆盖推断市场规模。

前两轮共 8 份提案，主资料均为[介质层刻蚀系统](https://www.ccgp.gov.cn/cggg/zygg/zbgg/202512/t20251222_25967849.htm)。第三轮 4 份提案共同选了[薄膜沉积及刻蚀系统](https://www.ccgp.gov.cn/cggg/zygg/zbgg/202511/t20251110_25667669.htm)，其中 MoonLink 接续 MoonBird 的问题。两份公告同属一家供应商，采购人不同。共 12 次核验、1 次跨居民引用、2 份不同的主公告、1 家被主公告覆盖的供应商、0 份独立服务实付证明。三轮全部暂缓。首次两轮约 93 秒，续跑一轮约 42 秒，离线复算三轮约 0.06 秒。耗时随网络和模型变化。

值得证伪的假说是为昌平同业小企业核对膜厚记录。用授权的脱敏表格逐项对照样片号、测点、单位和条款，交一张缺项表。不同提案的范围和工时假设有差异。同样试价 600 元，按每小时 100 元、零现金开支和多用两小时计算，3、4、5 小时的净额分别为 100、0、−100 元。需先和原厂报告及内部表格做同批盲比，计入整理、沟通与复核。若无额外节省、禁止共享或无法独立付费，停止。只有经核对的独立订单、交付和实付能改变付款判断。复购另需同一客户第二笔独立实付。

## 边界检查

| 容易重叠的职责 | 当前归属与仍需解决的问题 |
| --- | --- |
| MoonFind 与 MoonProp 都保存数据 | MoonFind 是公告和接口的复用入口。MoonProp 保存审核过的地图版本和片区示意。地图不回灌为新的付款证据。目前发布仍需人工复核。 |
| MoonProp 与 MoonBird 都有行业判断 | 关键词与地图契约在 MoonProp 纯包，MoonBird 取其结果并锁定研究范围。关键词存在误漏，尤其是通用设备。若扩行业，优先增加标的明细和分包证据。 |
| MoonTown 与 MoonBird 都在运行研究 | MoonTown 管时钟、可见历史、并发和回放。MoonBird 管本领域输入、提示和证据门槛。标题检索词仍由宿主配置，居民不会自己扩展数据源。 |
| MoonPoly 与 MoonBird 都审查购买条件 | MoonPoly 标注程序阶段与资格未知。MoonBird 查谁愿意另行支付。两者均不能从中标代推委外许可。 |
| MoonProj 与 MoonLink 都涉及成本 | MoonProj 管工时及现金压力。MoonLink 校核实物材料和接口缺口。文档类服务没有硬件验收证明。 |

最明显的研究缺口是**独立供应商覆盖**。下一轮应优先核验未被引用的两家供应商，分别检查小微身份、可外包环节、同等替代与实付证据。不得把跨居民引用次数计作客户数。
