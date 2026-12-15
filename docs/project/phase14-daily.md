# Phase 14 · 沪深主板日间研究

2026-12-15。每个交易日只做一次盘前判断。既有研究与正式交易门槛保持独立，禁止下单。盘中不采样、不择时、不调仓。

## 固定实验

1. 收盘后复用 MoonFish 的主板研究发布。检查交易日历、原始候选、当日开盘与收盘。MoonFind 汇总公告、行业新闻和业绩预告兑现情况。日期精度的披露只能影响下一交易日。新抓取的新闻只做当晚的观察材料。
2. MoonTown 在下一交易日上海时间 09:00 封存零到五个观察对象。错过盘前窗口不补签。原排序作对照，实验组在原榜前十二名内优先观察近期超预告上限者，低于下限者排后。保留原行业、形态、历史样本和五日研究估计。无候选时可以空仓。
3. MoonProj 按通用协议分派并核对收据。MoonFish 负责专业计算。仅使用下一交易日开盘价模拟进入，持有 1、3、5、10 个交易日后开盘退出，每个组和周期独立记账。当天开盘的结果在收盘后统一核算。买入受阻作废，退出受阻顺延。未退出单列。
4. 复盘进入独立 MoonBook，检查原文与检索结果。原始信号、研究判断、执行和记忆分开留档。历史回放不能充当前瞻验证。收益不产生 Reward，资金亏损不触发 Loss。

试验前约定沿用 MoonFish 的买入 7.5 bp、卖出 12.5 bp 成本和开盘缺口 4.5% 单边拦截假设。以等额资金份额模拟，限制同名重复持仓，禁止透支。策略风险、滑点和可成交性仍须独立验证。

## 取数、决策和隔离

| 环节 | 从哪里读 | 留下什么 |
|---|---|---|
| MoonFish | 现有主板发布索引、逐月校验的 choices、交易日历、QuantDB 日线 | 当日候选、原始开盘价和收盘价、复权因子、来源摘要 |
| MoonFind | 近两个已结束季度的主板预告和实际披露、一次主题检索 | 每晚独立的 sources、news.json、brief.json 和失败频道 |
| MoonTown | 收盘资料和上次结算 | 研究问题、实验规则、收盘候选、盘前 decision.json |
| MoonProj → MoonFish | 受监督的 paper.job | paper.job.supervision 绑定输入、结果摘要和逐日账本 |
| MoonTown → MoonBook | 完成核对的模拟结果 | report.json、screen.md、独立来源页和 memory.json |

原筛选器固定为 `main-board-20261202-v1`。个股与同期申万行业的 20、60 日趋势均向上，个股 20 日跑赢行业，收盘高于 20 日均线，还需符合原形态、至少 12 个同形态样本和正的历史估计。只从原月档读取交易日、顺序、代码、行业、形态、样本量和历史估计。旧账户持仓、下单决定、成交和未来标签全部剔除。旧榜单的滚动 order_review 仅有最近 18 日，不适合作为长回放来源。

原组取前五。比较组从前十二中，按最近 20 个交易日内已公布的最新实际业绩相对公司预告分三档，按超上限、区间内或无匹配、低于下限排序，档内保留原序。缺少意外信息不表示业绩等于预期。名单最多五只，两组各自运行四个账户。公告日期最晚为信号日，历史库为事后归档，仍有修订偏差。没有把公司预告当作分析师一致预期。

行业与趋势来自已有筛选器。新闻仅存作可查的当晚观察，历史首见时间和强度尚不能复原。成交量用于排除无有效日线的记录。单独的资金流、新闻情绪与盘口没有进入本次排名。计划与检验为确定性逻辑，不调用大模型。MoonBook 写入观察来源，尚未自动将其晋升为判断或训练样本。

每个账户初始净值为 1，每次每只最多使用前收盘净值的 1/(5×持有期)。先处理退出，再用余额判断能否新开。开盘前已有同名持仓的当日不再买入，包括当日刚退出者。正向开盘缺口达到 4.5% 不买，负向缺口达到 4.5% 不卖。缺开盘价时取消买入或顺延退出，缺收盘价时已有仓位沿用原估值。实际开盘价配合当日后复权与原始开盘价比值滚动调整单位数。补充行情仅使用绑定通达信提交的完整 OHLC，沿用可得的调整状态并单列待核对。这里只模拟等额资金份额，未模拟真实委托队列、整手和最低佣金。

## 实测

2026-04-09 至 2026-12-14 共 168 个交易日。四期 MoonFind 历史档案合计 3,023 组匹配。每日筛选合计 5,931 条，提名 720 次（含最后一日尚未执行的候选），14 天无新增候选。预期差仅在 8 天改变入选集合。12 月 14 日的补充日线待对账。

| 持有交易日 | 原排序累计净收益 | 预期差累计净收益 | 预期差最大回撤 | 预期差已退出 / 未退出 |
|---:|---:|---:|---:|---:|
| 1 | −29.39% | −31.43% | 48.15% | 484 / 4 |
| 3 | −11.01% | −12.11% | 30.90% | 378 / 6 |
| 5 | −5.19% | −5.59% | 25.70% | 332 / 10 |
| 10 | −9.92% | −9.84% | 23.56% | 275 / 12 |

净收益包含未到期仓位按收盘估值，非年化。预期差组四个周期的累计费用分别相当于初始资金的 18.62%、5.21%、2.89%、1.13%。两组净收益均为负。十日组差距只有约 0.08 个百分点，不能据此判断有效。仅截至 12 月 11 日的已对账部分，预期差组也全部为负。没有股票获得正式资格。现有估计仅留作筛选诊断，不能支撑对未来五日的盈利预测。

安装版在空目录重建约 20.4 秒，逐日核对 1.66 秒，重复读取约 0.2 至 1 秒。逐日独立运行 168 个受监督进程，各自只拿到一日行情、当日已知的相关公告、前一份计划与账户。比较全部动作、计划和八个最终账户，一致。终值账户摘要为 `a73a697785356aebd157638a52cc7db8e926044a6ae526a07215c3c472178420`。这是执行一致性检验，仍需真正的前瞻观察。

另用 12 月 10 日收盘、11 日开盘和 14 日开盘演练重启。重复封存保持同一名单，漏跑后两个一日账户各退出两笔，其余账户仍持有。未给漏跑日期补计划。12 月 15 日下午的正式日线尚未发布，过期检查返回 stale，非窗口触发返回 outside_window。未来首轮定时执行尚待验证。

## 本机运行

配合 MoonFish `cbf514e` 或其兼容版本。先在各仓库构建原生 debug 程序。使用现有 MoonFish 发布和已挂载的 QuantDB，要求本地 DuckDB。安装脚本把五个命令复制到独立的用户目录，约 44 MB。更新程序时按 remove、install 顺序执行，保留历史。

```sh
moon build --target native src/cmd/main
moon -C ../moonfish build --target native cmd/moonfish_experiment
moon -C ../moonfind build --target native cmd/main
moon -C ../moonproj build --target native cmd/paired_experiment
moon -C ../moonbook build --target native cmd/main
moon run scripts/daily-paper.mbtx -- install
moon run scripts/daily-paper.mbtx -- status
# 停止时使用 moon run scripts/daily-paper.mbtx -- remove
```

用户级 launchd 任务 `com.vectie.moontown.daily-paper` 只在周一至周五 09:00 与 19:10 启动，再核对交易日历。需本机登录、上海时区和行情卷在线。沿用原有数据任务。盘前有效窗口为 09:00 至 09:10 前。晚间从 18:40 起接受当日发布。资料未就绪时不发新计划，重启按原交易日补算已封存的执行与到期退出。恢复日不生成新判断。日志与后续 forward 档案在 `~/.moonsuite/products/moontown/daily/`，历史回放独立存放在指定根目录的 replay 下。

下列命令读取安装时记录的路径。历史文件夹每个季度只放一份带 SHA-256 文件名的 MoonFind 档案。回放不会改动前瞻账本。要从原始数据重新派发，使用新的 RUN。

```sh
APP="$HOME/.moonsuite/products/moontown/daily"
export MOONPROJ_WORKER_MOONFISH="$APP/bin/fish" MOONTOWN_MOONPROJ_BIN="$APP/bin/proj"
export MOONTOWN_MOONBOOK_BIN="$APP/bin/book" MOONTOWN_MOONFIND_BIN="$APP/bin/find"
export MOONFISH_RESEARCH_INDEX="$(jq -r .EnvironmentVariables.MOONFISH_RESEARCH_INDEX "$APP/agent.json")"
export MOONFISH_RESEARCH_RESULTS="$(jq -r .EnvironmentVariables.MOONFISH_RESEARCH_RESULTS "$APP/agent.json")"
export MOONFISH_QUANTDB="$(jq -r .EnvironmentVariables.MOONFISH_QUANTDB "$APP/agent.json")"
RUN="$PWD/.moontown/daily-check"
FEEDS="$PWD/.moontown/training/phase13-20261215/sources"
"$APP/bin/town" moonfish daily collect "$RUN"
"$APP/bin/town" moonfish daily replay "$FEEDS" 2026-04-09 2026-12-14 "$RUN"
"$APP/bin/town" moonfish daily verify "$RUN/replay/2026-04-09_2026-12-14"
MOONTOWN_DAILY_TEST_CATALOGS="$FEEDS" moon test --target native src/addons/moonfish
```

回放窗口上限 200 个交易日。跨版本或更换数据源需另开目录。MoonTown 原生全套测试 2,282 项通过，MoonFish 实验包 13 项通过。其余 MoonFish 改动独立保留。
