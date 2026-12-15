# Phase 13 · 沪深主板业绩预期差

2026-12-15。**3,005 条有效观测中，1,385 条（46.1%）的同比增长判断与超过预告中点的判断不同。** 以公司自己的公开预告估算实际利润，比沿用上年同期利润更接近实际值的有 2,924 条。股价问题单独检验，16 项中 2 项通过初筛，均未通过时间验证。没有可发布的选股信号。

[完整分组结果](phase13-mainboard.json) · [Phase 10 判据](phase10-reward.md) · [Phase 12 对照](phase12-information.md)

## 分工

```mermaid
flowchart LR
  A[MoonFind 检索和核对披露] --> B[MoonTown 形成问题并封存样本]
  B --> C[MoonProj 通用调度和验收]
  C --> D[MoonFish 专业计算和复核]
  E[MoonFish 交易日历和行情] --> D
  D -->|带输入摘要的已复核结果| C
  C -->|可重放回执| B
  B --> F[判断新颖性与复现]
```

MoonProj 的 [worker_supervisor](https://github.com/vectie/moonproj/tree/3c20d39/integration/worker_supervisor) 接收执行方名称与任务原文，用本地注册的路径调度。它核对执行方、输入摘要与复核状态，计算输出摘要并归档。相同任务可复用回执。任务正文不能提供命令。调度器不解释领域字段，不设计专业 Agent。内容是否正确由专业执行方复核。摘要用于发现改动，运行环境仍须信任注册的执行方。

[MoonFish](https://github.com/vectie/moonfish/blob/2bf202f/docs/EXPERIMENT_WORKER.md) 接手量价、公告时间窗口、期权盘口、主板业绩计算和复核。旧协议名称仅为兼容历史重放保留。MoonTown 对本轮收到的匿名真假序列做通用统计检验，保留问题和 Reward 的判断权。MoonProj 保留既有的通用方法退步检查。此次是固定对照研究，没有新发起 Qwen4 生成、训练或更改人格。历史复跑使用冻结的模型回答。

## 预期如何定义

[MoonFind](https://github.com/vectie/moonfind/blob/f668389/docs/MARKET.md) 对齐[业绩预告](https://data.eastmoney.com/bbsj/202512/yjyg.html)、[业绩快报](https://data.eastmoney.com/bbsj/202512/yjkb.html)与[正式财报](https://data.eastmoney.com/bbsj/202512/yjbb.html)。同一公司、同一报告期，比较归母净利润。基准预期是预告上下限的中点。区间上界和下界另作严格比较。没有获得发布前带时间戳的分析师一致预期，不能把公司预告中点称作市场共识。

- 上海主板仅接收对应市场的 600、601、603、605 A 股。深圳按[深交所代码区间](https://www.szse.cn/marketServices/technicalservice/doc/P020241212550140892927.pdf)排除 001001–001199 的存托凭证。双重核对市场、证券类别和带交易所后缀的代码。风险警示板标签单独排除。创业板、科创板、北交所、B 股、港股和 ETF 均不参与。
- 3,149 个公司报告期中，61 个已有业绩快报、58 个存在晚于披露日的更新、3 个预告不唯一或数据不全、3 个时序不成立、1 个正式结果缺失或不唯一，剩余 3,023 个。公告日期须晚于预告，数据录入日期也须晚于预告。验证时又排除 18 个缺少相邻有效价格的报告期。最终涉及 1,849 家公司。
- 只有日期精度，不推断具体发布时刻。从公告日期之后的首个交易日观察，采用 MoonFish 已提交的交易日历与 QuantDB 不复权日线。前一交易日或观察日缺少有效交易就舍弃，不顺延到复牌日。历史资料是当前可见的回溯快照，仍可能有修订和存续偏差。
- 价格事件为当天收盘较开盘涨幅严格超过 10 个基点。没有成交模拟、隔夜持仓、交易成本或五日回报估计。

## 两个方向相反的例子

**沪市南方航空 600029** 的 2025 年归母净利润从亏损转为盈利，[预告](https://q.stock.sohu.com/cn/yjyg/2025-12-31/all_stype_de.shtml)为 8 至 10 亿元，[年报](https://vip.stock.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12047712&stockid=600029)为 8.57 亿元。比中点少 0.43 亿元，仍在预告区间内。

**深市中集集团 000039** 的 2025 年利润同比下降。[预告](https://ea-cdn.eurolandir.com/press-releases-attachments./3974505/e584f341-20ac-49a7-9aad-07b4f55dd028.PDF)区间为 1.45 至 2.14 亿元，[年报摘要](https://money.finance.sina.com.cn/corp/view/vCB_AllBulletinDetail.php?id=12024875&stockid=000039)披露约 2.21 亿元，高于预告上限。两例用于说明分类，不代表股票推荐。

## 比较结果

| 观测和判断 | 上海 | 深圳 | 合计 |
|---|---:|---:|---:|
| 有效公司报告期 | 1,423 | 1,582 | 3,005 |
| 同比增长，未超过中点 | 414 | 440 | 854 |
| 同比未增长，超过中点 | 253 | 278 | 531 |
| 严格超过上限 | 136 | 76 | 212 |
| 严格低于下限 | 194 | 106 | 300 |
| 中点比上年同期值更接近实际 | 1,387 | 1,537 | 2,924 |
| 引入上次偏差后更准 | 185 | 244 | 429 |
| 引入上次偏差后更差 | 234 | 352 | 586 |

**历史偏差修正未获支持。** 对有历史区间、当前也有区间的 1,015 条记录，只取本次预告前已经公布的同一公司最近一次可用误差。将误差除以上次区间半宽，限制在正负一之间。以此方向和强度将本次中点最多移四分之一区间宽度。按绝对误差变化到元比较，更准的只占 42.3%。该修正保留为诊断，不自动改变后续预测。

**价格实验没有通过时间验证。** 两市各取同比增长、超过中点、超过上界、低于下界四个判断，分别与前一交易日收阳和未收阳交叉。前三项预测价格事件率上升，最后一项预测下降。2025 年年报初筛，2026 一季报与年报披露重叠，仅作诊断。2026 半年报验证，三季报时间复现及另一市场迁移。以下为超过总体和各单变量基线的最小有向事件率差，单位为百分点。

| 通过初筛的条件 | 年报初筛 | 半年报验证 | 验证期单侧 p |
|---|---:|---:|---:|
| 上海，超过上限且前日收阳 | +4.87 | −7.50 | 0.5487 |
| 深圳，超过上限且前日未收阳 | +7.96 | +13.59 | 0.2993 |

上海方向翻转。深圳半年报满足两个条件的仅 13 个样本，命中 10 个，未达到 0.05/24 的显著性门槛。维持原有最低格数、3 个百分点增量、正交互和复现要求。相同交易日存在集中披露，同一个发行人可能跨期重复出现，以上 p 值为原判据的诊断量。未做交易日聚类推断，本轮不发训练奖励，也不对未成立假设计 Loss。

结果文件的 relation 按同比增长、超过中点两个布尔值的 00、01、10、11 顺序排列。closer 和 adjusted 依次为误差变小、持平、变大。各项 measurements 保留完整四格表和单侧概率。原始财务数据、价格和运行记录不提交。

## 复现和验收

使用 MoonFind f668389、MoonFish 2bf202f、MoonProj 3c20d39。下面的获取命令会拉取当时可见的最新版。复核原始实验时使用已冻结的 sources 和 quotes，跳过重新采集。不同版本的同一报告期分目录存放。原始材料与回执放在 Git 之外。

```sh
set -e
umask 077
: "${ROOT:?absolute private experiment directory}" "${QUANTDB:?mounted QuantDB root}"
(cd ../moonfind && moon build --target native cmd/main)
(cd ../moonfish && moon build --target native cmd/moonfish_experiment)
(cd ../moonproj && moon build --target native cmd/paired_experiment)
moon build --target native src/cmd/main
export MOONTOWN_MOONPROJ_BIN="$PWD/../moonproj/_build/native/debug/build/cmd/paired_experiment/paired_experiment.exe"
export MOONPROJ_WORKER_MOONFISH="$PWD/../moonfish/_build/native/debug/build/vectie/moonfish/cmd/moonfish_experiment/moonfish_experiment.exe"
M="$PWD/../moonfind/_build/native/debug/build/cmd/main/main.exe"
P="$PWD/_build/native/debug/build/vectie/moontown/cmd/main/main.exe"
DB="$HOME/.moonsuite/products/moonfish/data/market.sqlite"
mkdir -p "$ROOT/sources" "$ROOT/quotes"
for period in 2025-12-31 2026-03-31 2026-06-30 2026-09-30; do
  "$M" earnings "$ROOT/sources" "$period"
done
(cd ../moonfish && moon run scripts/earnings_sessions.mbtx -- "$ROOT/quotes" "$QUANTDB" "$DB" "$ROOT"/sources/*.json)
"$P" moonfish earnings "$ROOT/sources" "$ROOT/quotes" "$ROOT/review"
```

- 调度接口也成功分派了一个独立的文本行数统计程序。没有增加专业分支。没有注册的执行方、已变更的任务输入和被动过的结果均被拒绝。运行目录按报告期保存任务原文与监督回执。
- 从冻结输入重新运行四个任务，迁移前后的共同指标和判断全部一致。增加了同比与中点判断的交叉计数。新链路下重建报告约 1.9 秒，使用已有回执重放约 0.4 秒，不含采集。输出 SHA-256 为 `0ff1d0682a85427a8a91d84d1574a62c9028b0b1f034d1e32505fee0ea20abc3`。
- 两次 Phase 11、两次 Phase 12 在空运行目录中从冻结的输入和模型回答重建。共 326 次专业计算，四份研究、四份读数和两份盘口报告均逐字节相同。新执行旧实验时也需配置上述两个环境变量。
- 原生测试共 3,238 项通过，含 MoonTown 2,278、MoonProj 810、MoonFind 142、MoonFish 执行程序专项 8。MoonTown 全量测试需要本机 MoonClaw oneoff_fixture 和 MoonBook outcome_lessons。补齐测试路径后默认并发有两项既有时序测试失败，单独测试与 `moon test --target native -j 2` 全量复测通过。没有放宽时限或修改这两项测试。
