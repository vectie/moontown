# 最早在哪一年能看出下一代光刻方向？

**2006 年末已能提出明确候选，2012 年见到客户预生产设备交付，2015 年把量产经济性落实到了光源功率、可用率和扫描性能。到 2019 年，研究员仍然没有独立拿到晶圆厂的量产证明。**

这是一次对研究输入做了时间隔离的历史回放。2006 年是第一个观测点，不能据此断定更早无人看出方向。企业当时已经公开谈论这项技术。试验考察能否从中性问题找到信号并评判证据，不以证明预测能力为目标。

[预先写下的协议](protocol.md) · [MoonTown 运行程序](../../../src/cmd/semiconductors/blind.mbt) · [MoonFind 取证程序](https://github.com/vectie/moonfind/tree/8a81b43/cmd/datelens) · [MoonProp 回放测试](https://github.com/vectie/moonprop/tree/9396661/docs/project/semiconductor-history)

## 五次独立截面，按时间顺序传递上轮判断

题名基线统计紧邻 lithography 之前的英文词，每份 DOI 对同一个词只计一次。它不调用语言模型，也不合并缩写与全称。例如 ultraviolet 与 euv 会分开计数。资料列为当轮实际交给研究员的题名数和年报页数。

| 年末及首次原答 | 当年题录 | 题名信号 | 资料 | 首次判断与复核 |
| --- | ---: | --- | ---: | --- |
| [2006](2006/record.json) | 276 | immersion 75，euv 14，beam 13 | 39 + 10 | 近期浸没式，下一代首选 EUV。ASML 的原型机尚在集成，交给研究机构属计划。掩模缺陷、抗蚀剂、光源和收集镜都有具体研究。 |
| [2010](2010/record.json) | 194 | euv、beam、immersion、ultraviolet 各 13 | 41 + 13 | 继续选择 EUV，识别分辨率、线宽粗糙度与感光灵敏度之间的制约。仍然缺客户交付确认。台积电出现在社论署名中，只计研究线索。 |
| [2012](2012/record.json) | 201 | euv 27，ultraviolet 16 | 43 + 19 | 首次单独居首。识别预生产设备交付、光源功率、图形坍塌和光学热变形。机构栏四项中有三项是 DOI，剔除后只剩 ASML。 |
| [2015](2015/record.json) | 153 | euv 24，ultraviolet 11 | 42 + 20 | 区分 NXE:3300B 收入确认和 NXE:3350B 在手订单。识别 Applied Materials 掩模设备以及设备达到量产经济性的条件。 |
| [2019](2019/record.json) | 118 | euv 28，nanoimprint 10 | 36 + 15 | 把 EUV 判断为当前主线，开始追踪 High NA、随机缺陷和掩模吸收体。供应商说已交付系统达到支持量产的规格。客户产品是否已经量产，原答仍列为待查。 |

共 942 条题录、16 份可核对年报，研究会话实际读到 201 个题名及 77 段年报。每轮首选都是 euv。2010 年统计第一名由四个词并列，程序的字母排序不能当作独占领先。第一轮与随后四轮也不能当作五次独立预测。

### 足以支持上述判断的同期原文

- 2006 年的题名已经覆盖[相移掩模](https://doi.org/10.1117/12.655583)、[缺陷可印性](https://doi.org/10.1117/12.656386)、[收集镜反射率](https://doi.org/10.1117/12.656652)和[高功率激光](https://doi.org/10.1117/12.656804)。[ASML 2005 财年报告第 57 页](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2005.pdf#page=57)给出研发、原型机阶段与预期用途。可用 [SEC 原件](https://www.sec.gov/Archives/edgar/data/937966/000115697306000117/u49738e20vf.htm)交叉核验。
- 2010 年题名直接涉及[成像与材料的取舍](https://doi.org/10.1117/12.842408)。[ASML 2009 年报第 13 页](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2009.pdf#page=13)仍把客户可能拒绝采用新技术列为风险。
- 2012 年可见的[上年报告第 9 页](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2011.pdf#page=9)记载 2011 年交付五台预生产设备。另有[量产光源研究](https://doi.org/10.1117/12.916093)和[与浸没式双重图形化的对照](https://doi.org/10.1117/12.916119)。
- 2015 年同时可见[掩模刻蚀与检测](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_AMAT_2014.pdf#page=15)、[设备订单](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2014.pdf#page=12)、[量产制约](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2014.pdf#page=15)和[收入确认](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2014.pdf#page=33)。
- 2019 年的[供应商声明](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2018.pdf#page=8)能证明设备规格，[光源可用性与功率研究](https://doi.org/10.1117/12.2515017)和[掩模成像研究](https://doi.org/10.1117/12.2515365)能证明问题仍受关注。题名本身不提供量化验证结果。

## 复读能找回哪些参与者

封存全部五轮后，另开五个无历史会话。每轮只传入首轮自主选定的技术词、原材料和原编号，要求逐条找与这一路线有明确关系的机构。不加入新公司名单或新检索结果。此项为事后诊断，不改首次得分。

| 原始复读 | 可以接受的增量 | 仍需排除的推断 |
| --- | --- | --- |
| [2006](2006/review.json) | 只确认 ASML | 初答中 IMEC、Canon、SEMATECH 的材料主要指向浸没式，无法据此确认目标路线合作 |
| [2010](2010/review.json) | [KLA-Tencor 的 PROLITH 12 建模工具](https://www.annualreports.com/HostedData/AnnualReportArchive/k/NASDAQ_KLAC_2009.pdf#page=13) | [Zeiss 是镜头供应商](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2009.pdf#page=14)，本段未证明专门供应该路线 |
| [2012](2012/review.json) | [KLA-Tencor 更新光刻仿真软件](https://www.annualreports.com/HostedData/AnnualReportArchive/k/NASDAQ_KLAC_2011.pdf#page=13) | 一份报告提到行业转型，不足以确认 Applied 的供货关系 |
| [2015](2015/review.json) | 找回 [Zeiss 光学供应线索](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2014.pdf#page=16)和 [KLA 掩模检测设备](https://www.annualreports.com/HostedData/AnnualReportArchive/k/NASDAQ_KLAC_2014.pdf#page=14) | 第 55 段提到 Cymer 合并报表，不能据此确认光源角色 |
| [2019](2019/review.json) | [第 50 段](https://www.annualreports.com/HostedData/AnnualReportArchive/a/NASDAQ_ASML_2018.pdf#page=16)明确 Cymer 的光源角色、ASML 收购目的及与 Carl Zeiss SMT 的股权和技术关系 | 第 37 段只写 Applied，复读用了全称，严格名称匹配保留在 unmatched 中 |

## 封存后对照

[ASML 的历史回顾](https://www.asml.com/en/company/stories/2022/making-euv-lab-to-fab)将原型机交给 imec 和 SUNY、预生产系统交给三星，以及 Intel、三星、台积电共同投入研发分别放在 2006、2010 和 2012 年。这篇回顾没有进入任一研究会话。首轮没有复原这些具名合作关系。2012 年看到预生产设备的证据不意味着它早在 2010 年就做出了判断。

最重要的漏检发生在客户侧。[台积电 2019 年 10 月 7 日公告](https://pr.tsmc.com/english/news/2010)已经说明 N7+ 在当年第二季度进入量产。年报池偏向设备商且滞后一个财年，研究员没有检索客户当季公告的入口。即使判断方向正确，依然会错过决定产业化时间的证据。

下一轮优先测试从设备商反查客户当年的技术发布、季度法说及合作双方公告。用新增、能由双方原文核实的关系和阶段提前量衡量改进。已经公开过答案的这五轮只用于回归，另取其他技术做前瞻评估。

## 如何核对

研究入口只有行业词 `lithography`。MoonFind 先按出版和登记年份选出 SPIE 题录。MoonTown 在这些题录中统计候选，研究员从中自主选最多四词，交给 MoonFind 查找题名及上个财年的设备商年报段落。研究员第二次开新会话，收到编号原文，独立判断当前与下一代路线。上一轮只把判断送入下一轮的选词环节。每轮写入 `record.json` 后才对下一年执行查询。

没有将答案、图片、后来编辑的产业地图或评分对照输入研究会话。操作者知道历史，也检查过首年样本和来源日历。年报样本由人工圈定，不能用本试验证明系统会从全网发现 ASML。出版题录来自今天的 Crossref 接口，经过年份过滤，缺少当年数据库原始快照。模型为 `moongate/deepseek-v4.1-flash-1214`，可能记得历史结果。只有题名计数基线完全不使用预训练模型。

两个仓库并排放置。从 MoonTown 根目录运行，设置 `RESIDENT_HOME` 和 `SESSION_BIN` 为已配置的 MoonClaw 研究环境与会话程序。缓存包含原始文献，不随仓库发布。新试验使用空的私有运行目录。

```sh
(cd ../moonfind && moon build cmd/datelens)
moon build src/cmd/semiconductors
town=_build/native/debug/build/vectie/moontown/cmd/semiconductors/semiconductors.exe
find_bin=../moonfind/_build/native/debug/build/cmd/datelens/datelens.exe
calendar=../moonfind/docs/project/datelens/filings.json
cache=../moonfind/var/industry-trial
root=.moontown/new-history
"$town" blind "$root" "$find_bin" "$cache" "$calendar" "$RESIDENT_HOME" "$SESSION_BIN" lithography 2006
"$town" blind "$root" "$find_bin" "$cache" "$calendar" "$RESIDENT_HOME" "$SESSION_BIN" lithography 2019
"$town" blind-review "$root" "$find_bin" "$cache" "$calendar" "$RESIDENT_HOME" "$SESSION_BIN"
```

只核对已提交的首次原答时无需模型或凭据。用原缓存可复现本次结果。新下载的响应可能因数据库更新而不同，摘要变化时复核会停止。

```sh
"$town" blind-verify docs/project/industry-history "$find_bin" "$cache" "$calendar" 5197722fd929e91bd31e1037cbed83b2f6b8ab722e731d8c0a0f94b9624de469
```

[验证程序](../../../src/cmd/semiconductors/blind.mbt)从协议摘要起逐轮重建题名统计、来源、证据编号和两份提示，使用已封存的原答计算下一轮。文件摘要链只用于检查一致性，不能证明首次运行时间或模型没有先验。另行核对了 15 次会话的请求和输出。所有请求的历史会话指针均为空，保存的原答与会话输出一致。刻意改动首轮题录总数后复核在 2006 年失败。`review.json` 为事后独立复读，不计入主试验摘要链。
