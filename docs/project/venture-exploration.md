# 从产业线索到一次小试验

打开 MoonBird 仓库，运行 `npm run studio`，进入 [本机工作区](http://127.0.0.1:18765/)。公司工作台的「应用 → 工作 → 产业探索」也能打开同一界面。静态构建 `dist/opc/ventures.html` 提供 [七轮研究快照](https://github.com/vectie/moonproj/blob/main/frontend/opc_public/ventures.json)，可以本地记想法和试验。实时版本读取当前研究目录，首次运行可从空白开始。

| 入口 | 你可以做的事 |
| --- | --- |
| Explore | 看居民的观察或公开原文。点「继续探索」，留空让居民自己选题，或补一句问题。 |
| Ideas | 同组资料只占一行，详情里可比较不同角度。自己可以随时记一句想法。 |
| Projects | 点「开始本地试验」后，改下一步、记录结果、结束或重开。想继续研究时，先看将发出的文字，再点「运行一轮」。 |

探索允许只有一句话、没有报价、没有引用或没有结论。试验不要求立项、预算、专家票或授权书。旧的[行业核验](industry-research.md)与[固定评审流程](field-research.md)供需要复核的项目单独调用。两种模式各用自己的目录。

## 两个研究项目

- **昌平 · 一人公司**。北京市昌平区内一个人可以开始交付的生意，行业不限。客户可以是大机构。
- **全国 · 半导体与算电结合**。全国范围内的半导体或算电结合，团队规模不限。
- **交叉探索**是两者的交集视图。优先查公告中供应商位于昌平的行业项目。详情里的「跨项目联想」把分散在不同资料里的信息联系起来。仅从昌平路灯推测驱动芯片的观察留在昌平。供应商地址只能说明公告里的地域关联。

## 运行架构

```mermaid
flowchart LR
  F["MoonFind<br/>采集、资料集、按地址筛选和检索"] --> B["MoonBird<br/>组合范围、提出开放问题、归集观察"]
  P["MoonPoly<br/>昌平地域资料"] --> B
  M["MoonProp<br/>行业分类"] --> B
  B -->|资料、上轮问题的检索结果| T["MoonTown<br/>并发对话、共享历史、继续或停止"]
  T -->|观察、接续关系、可选检索词| B
  B -->|公开资料与观察| E["MoonProj · Explore"]
  E --> I["Ideas"]
  I --> J["Projects"]
  J -->|用户选择发回的结果| B
```

MoonTown 的 `field.explore` 控制多轮节奏。每位居民在独立会话中看到最近 14 条历史，可接续、反驳、另起话题或跳过。同行本轮的草稿互不可见。整轮无人发言时自动停止。单个会话失败会标出缺口，其他居民的结果仍然保留。接续关系表示启发来源，多个会话可以使用同一底层模型。

MoonBird 根据上一轮自选关键词查询当前 MoonFind 资料集。采集来源有界，新增关键词不会自动触发全网搜索。MoonProj 的共享数据结构只描述资料、观察和关联。试验写在本机当前浏览器中。MoonLink 可在后续具体项目中参与交付判断，探索没有固定会签。MoonFish 不参与。服务只提供本机页面、研究记录与运行一轮的接口，不提供联系客户、投标、下单、转账或发布的入口。

## 2026-12-19 实跑

两轮并行探索、三轮交叉探索、两轮回到各自项目，其中第五轮从浏览器留空启动。共 39 条资料、22 条观察，按来源和范围合并为 14 组。有 7 条接续，3 条跨居民。6 条标为交叉，其中 5 条有昌平供应商的半导体中标资料，另 1 条把学校服务时限与异地算力调度联系起来。

| 资料 | 条数 | 覆盖限制 |
| --- | ---: | --- |
| 昌平征求意见、采购、成交 | 5 + 13 + 10 | 一个页面未读入 |
| 全国平台按行业词自动采集的中标公告 | 5 | 每词首批，另有一份未解析 |
| 中国政府采购网的昌平供应商中标公告 | 4 | 人工摘录，涉及三家供应商 |
| 国家能源局案例 | 2 | 一次市场交易和一次技术测试 |

### 一人公司能先试什么

[昌平食堂设备采购](https://ggzyfw.beijing.gov.cn/jyxxcggg/20261216/5828035.html)涉及 14 所学校。[智慧食堂采购](https://ggzyfw.beijing.gov.cn/jyxxcggg/20261216/5828033.html)涉及 18 所。两份名单是否重合尚待核对。居民从跨包交接进一步提出，为设备商在报价前测算洗消能力和餐具库存。

**纸面试验，全部参数为假设。** 两轮各 300 人，间隔内能洗消并上架 180 套。初始 360 套时，第二轮有 360 − 300 + 180 = 240 套，缺 60 套。初始 420 套时，缺口消失。若存放空间允许，报价前可比较加购餐具与升级设备。要先查校点时段、库容和设备选型是否已锁定。

### 算电调度能卖什么

[安徽跨城填谷测试](https://www.nea.gov.cn/20261023/975015cebc4c41cfb1171e8c4e5945f4/c.html)给出了任务交接案例。[湖北算电交易](https://www.nea.gov.cn/20261027/8b7696d937f54e07a406c93966d98b2b/c.html)记录了柔性负荷参与交易。居民提出，给运营方比较预留机时和实际使用机时的费用，再检查连续降载与补跑对峰值的影响。

**纸面试验，全部参数为假设。** 两个等长时段基线都是 9.8 MW。相同任务可集中增加 0.5 MW，或分两段各增加 0.25 MW。已有月峰值为 10 MW 时，新增峰值分别为 300 kW 和 50 kW。已有峰值为 10.5 MW 时，两种排程都没有增量。需要真实计量窗口、合同计费方式和交付时限才能推算经济效果。

### 交叉项目为什么值得追

[中国科学院半导体所](https://www.ccgp.gov.cn/cggg/zygg/zbgg/202512/t20251222_25967849.htm)和[高能所](https://www.ccgp.gov.cn/cggg/zygg/zbgg/202511/t20251110_25667669.htm)的公告都列出北京芯微诺达，地址在昌平。先为设备商做一页验收对照。沉积、刻蚀分开测试和同批样片连续加工，对备样量、量测与排期有什么差别？找不到能改变报价或排期的条款，就放下。

[微电子所显微镜](https://www.ccgp.gov.cn/cggg/zygg/zbgg/202606/t20260618_26773655.htm)引出了换机后旧数据复算、维修后双模式复测的问题。[北理工单晶制备系统](https://www.ccgp.gov.cn/cggg/zygg/zbgg/202512/t20251207_25877360.htm)引出了独立耗材采购的问题。可检查首配清单与同一实验室的后续独立采购是否能按料号对应。以上公告都不能证明这些服务有付费客户、已有外包许可或产生复购。

## 运行与复查

需要相邻的 MoonSuite 源码仓库、MoonBit 工具链和配置好的 MoonClaw / MoonGate 会话。`npm run studio` 默认使用 MoonBird 下的 `.moonbird-data/ventures`。`VENTURE_ROOT` 可指定新目录重新采集，`VENTURE_PORT` 可换端口。`MOONTOWN_DISCOVERY_HOME` 和 `MOONTOWN_SESSION_BIN` 可指定会话环境。打开页面不会调用模型，提交一轮最多发出四次会话请求。浏览器里保存的草稿和结果不会随代码发布。实时板可能包含模型对用户反馈的转述，不要公开自己的运行目录。

在 MoonTown 仓库下可以直接操作研究轮次。

```sh
moon build src/cmd/main --target native
moon -C ../moonbird/opportunity build . --target native
BIRD="$(cd ../moonbird && pwd)"
HOST="$BIRD/opportunity/_build/native/debug/build/vectie/moonbird_opportunity/moonbird_opportunity.exe"
TOWN="$PWD/_build/native/debug/build/vectie/moontown/cmd/main/main.exe"
ROOT="$BIRD/.moonbird-data/ventures"
CARDS="$BIRD/docs/changping-awards-20261219.json"
SESSION="$HOME/.moonsuite/products/moontown/daily/bin/session"
"$HOST" collect "$ROOT" "$CARDS"
"$TOWN" discovery field explore "$ROOT" "$HOST" 2 "$HOME/moonsuite" "$SESSION" "$CARDS" all
"$TOWN" discovery field status "$ROOT"
```

`collect` 仅在新目录采集公开资料，无需模型。轮数是累计目标，重复目标不会重复调用。单次最多增加 32 轮。`all` 同时探索两个范围，`cp`、`cn` 和 `both` 分别选择昌平、全国和交集。`pause` 与 `resume` 控制下一轮，恢复后可重新提交原目标。不会安装定时任务。
