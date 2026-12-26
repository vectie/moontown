# 国内半导体产业链自主研究

[地图与数据](../../../moonprop/docs/project/cn-semiconductors/README.md) · [带页码的研究记录](../../../moonprop/docs/project/cn-semiconductors/research.json) · [检索接口](../../../moonfind/docs/DISCLOSURES.md)

本入口只追查产业事实。独立于昌平一人公司、算电协同、创业试验和二级市场。

```mermaid
flowchart LR
 P[MoonProp 产业链底图] --> T[MoonTown 选择上游或下游的缺口]
 T --> R[产品 / 工厂 / 协作 / 技术演化]
 R --> F[MoonFind 检索双方披露、跨公司关键词及六类公开资料]
 F --> C[按企业和类型保存可复查来源]
 C --> T
 F --> D[索引、公告、正文页、未命中和读取失败]
 D --> V[另开会话对照主体、时间和原文]
 V --> J[研究记录、待查项和同页新主体]
 J --> T
 J --> M[MoonProp 地图的自主研究页]
```

## 运行

三个仓库放在同一父目录。使用 MoonTown 已配置的 MoonClaw 主模型、可用的 session 程序及 MoonFind 的 curl 和 pdftotext。在 MoonTown 根目录执行，按本机配置调整 HOME 参数和 session 路径。

```sh
set -e
moon -C ../moonfind build --target native cmd/dataset
moon build --target native src/cmd/semiconductors
export MOONTOWN_MOONPROP_ROOT="$(cd ../moonprop && pwd)"
P="$MOONTOWN_MOONPROP_ROOT"
F="$(cd ../moonfind && pwd)/_build/native/debug/build/cmd/dataset/dataset.exe"
T="$PWD/_build/native/debug/build/vectie/moontown/cmd/semiconductors/semiconductors.exe"
R="$PWD/.moontown/semiconductors"
"$T" "$P/raw/domains/industry/cn-semiconductors/v1/data.json" "$R" "$F" "$(date +%F)" \
  "$HOME/moonsuite" "$HOME/.moonsuite/products/moontown/daily/bin/session" 27
moon -C "$P" run tools/datasets -- semiconductors validate
"$P/tools/water-map/run.sh" build
```

- 27 是累计目标。已有 26 轮时只补一轮，目标已达不再调用模型。日期是索引缓存批次，不能早于上次运行日期。
- 设置 MOONTOWN_MOONPROP_ROOT 后，首次运行从 MoonProp 发布版续接。以后以 R/research.json 为准，每轮先落盘再更新 MoonProp 的研究记录及 public 页面。使用同一工作目录续跑。单独试验请取消该变量并另选空目录，避免覆盖发布版。发布失败可用已完成的目标重试。
- 用 watch 替换 27 可在前台循环，轮间等五分钟。连续三轮没有引用新文件、整轮无人发言或出现 R/pause 时停止。用 `touch "$R/pause"` 暂停，在途查询可能仍会完成。移除该文件后重新运行可续接。不会自动注册系统任务。每轮最多四次选题和四次复核会话，实时调用会消耗模型额度和网络流量。
- R/find 放检索缓存，R/sessions 放会话。只发布研究记录，保留问题、检索参数、错误数、页码和短摘录。换机可续接问题，离线重放仍需原缓存。

## 晶圆厂地图核实

本模式读取 [MoonProp 晶圆厂样本](../../../moonprop/raw/domains/industry/cn-wafer-fabs/v1/data.json)和既有供需图。沿用上面的 P、T、F 和 MOONTOWN_MOONPROP_ROOT。使用独立的工作目录，避开单品研究的锁和缓存。以下命令在本地记录或发布版基础上继续一轮。

```sh
R="$PWD/.moontown/wafer-fabs"
J="$R/fabs.json"
test -f "$J" || J="$P/docs/project/cn-semiconductors/fab-research.json"
NEXT=$(jq '.waves | length + 1' "$J")
"$T" "$P/raw/domains/industry/cn-semiconductors/v1/data.json" "$R" "$F" "$(date +%F)" \
  "$HOME/moonsuite" "$HOME/.moonsuite/products/moontown/daily/bin/session" "fabs:$NEXT"
jq '.waves[-1].checks[] | select(.learning) | [.query.rows, .learning.history]' "$R/fabs.json"
node "$P/docs/project/cn-semiconductors/verify.mjs"
```

- `fabs:scan` 仅通过 MoonFind 查询全图和相邻企业，可预热当天缓存。按图中行号保留城市、尺寸、分期和产品。同名行共享一次名称检索，互不继承地址和状态。
- 每轮把五项字段都没有证据的行交给 MoonFind。仅有差异的行继续查。MoonTown 提供地图的行号、城市、名称、尺寸、产品、图示状态、已用页和最近五次批量查证的反馈。图示状态只用于区分待核目标。MoonFind 检查资料缺口、检索是否可用和前几轮的收益，再自行选择改进采集器、寻找新来源或委托 MoonClaw 开发数据接口。普通采集器每批至多送审 64 页。
- 批量问题启用 [自主发现发布机构](../../../moonfind/docs/DISCLOSURES.md#不预登记发布机构)。MoonTown 不传入口或采集任务。MoonFind 从披露文件、已读站点和新的公开链接中选机构，读取网站声明的查询方式，再调用 MoonClaw 生成、测试或复用 MoonBit。网络受限时保留失败和可用原文。独立复读可以找回被导航或列表遮住的正文。
- 启用 [研究宿主的对照试验](../../../moonfind/docs/DISCLOSURES.md#研究宿主的对照试验) 后，MoonFind 自选是否改动调度代码。每组最多取得 10 份披露原件、送审 48 页，两组合并去重后再加网站正文。MoonTown 的阅读会话看不到分组。保留两组全部有效证据用于地图，独立反馈页码与字段。宿主能否保留由 MoonFind 比较两组独有字段决定。地图总增量、批量查证独立增量和宿主独有增量应分别解读。
- 在[研究改进](../../../moonprop/public/semiconductors/index.html#fabs/traces?field=研究改进)展开决策、测试和补证结果。按版本查看程序可用 `"$F" "$R/find" collectors 版本前缀`。查看「发布机构与入口依据」可回到引出站点的原件。一个程序通过自测、选到更多候选、取回新文件，都可能没有新增知识。
- 现场归属要对齐具体项目和原图名称。无法确认简称、相似名称和同城分期的对应关系时，可独立保留增补候选。网页只从连续的已选原文截取引文。项目规划、设备商转述和实际运行状态需分别解读。
- 独立复核后，MoonTown 向 MoonFind 提交已接受的原文页、历史已有的行与字段、常规检索同时支持的字段和共享页。MoonFind 计算独有的新增行和新增字段。原图已有字段获得更新的进度或另一份佐证仍可保留，但不重复得分。争议和图外候选单列。没有命中也回传零收益。任何一路获得的有效证据都可以缩小下一轮的待核集合。
- 只有索引命中且原图行仍缺证据时，交给 MoonFind 按连续名称复查。对环评中已出现但尚缺量产或停产依据的项目，先追附件、环保验收和排污许可，再回读本地企业正文对照生产进度。每轮最多选 4 个索引复查词、2 个附件复查项目、3 次后续政府查询，每批进度复查最多 8 个名称。同一查询路径有记录后轮换。查到许可名录、供电工程中标或验收要求，仍需另找实际投产证据。
- 首轮按原图、晶圆制造角色及相邻企业取证。后续每轮沿供需图双向各选择至多两家，先查直接相邻的企业，再沿已取得年报正文的企业同向向外追查。路径仅解释检索来源。厂址复读和项目线索追查与这两路并行。缺口、检索失败及新线索保存在每轮记录中。
- MoonClaw 分批阅读，再用独立会话对照其他页面。只接收能在原文中逐字定位的摘录。多份文件可能来自同一披露方。进度、实际产能、计划、投片量分别列出。地图缺项保留候选，不推断订单或已投产。
- 私有目录保存 `find/`、`reads-*/`、`sessions/` 和逐轮落盘的 `fabs.json`。同一目录同时只跑一个研究；创建 `pause` 可暂停。网络读取和模型会话分别最多三个并行。目标为累计轮数，未注册常驻任务。正文取回、模型调用和复核会消耗网络与模型额度。
- 目标达成后调用 MoonProp 的 `build-fabs.mjs --publish` 发布新轮次，核对序号与实际页。不覆盖 JD79657 的研究快照。保留完整原缓存的机器可另跑 `node "$P/docs/project/cn-semiconductors/build-fabs.mjs" --audit "$R/fabs.json"` 复查所有轮次。新机器从已发布的记录续跑，只需要为新增轮次提供本地原文。

- [研究方法试验](../../../moonfind/docs/DISCLOSURES.md#连续零收益后的方法试验)由 MoonFind 依据独立回评发起。MoonTown 仍只提交问题和对照结果，沿供需关系查找的同期证据继续单列。重复运行中即使待核名称相同，批量回执也必须与当天的完整问题和回评历史对应。查看每次试验的程序可用 `"$F" "$R/find" collectors 版本前缀`。在 MoonProp「研究改进」展开当轮记录，对照改动设想、实际查询、原件和新增字段。

## 持续探索

使用上面的构建和变量，以下命令可以代替指定轮数的调用。每个 R 只启动一个进程。首次从 MoonProp 装入研究记录和可复查目录，随后按本机日期更新查询批次。每轮写入独立预览，保留仓库的发布快照。

```sh
mkdir -p "$R/live"
cp -R "$P/dist/." "$R/live/"
MOONTOWN_CHIPS_PREVIEW="$R/live/semiconductors" \
  "$T" "$P/raw/domains/industry/cn-semiconductors/v1/data.json" "$R" "$F" "$(date +%F)" \
  "$HOME/moonsuite" "$HOME/.moonsuite/products/moontown/daily/bin/session" follow
```

另一个终端可用 `python3 -m http.server 18769 --bind 127.0.0.1 --directory "$PWD/.moontown/semiconductors/live"` 提供[实时地图](http://127.0.0.1:18769/semiconductors/index.html#research/sources)。刷新查看最近完成的一轮。不要把会话和缓存目录作为网站根目录。

follow 通常等 30 分钟再查。整轮没有记录或连续三轮没有新引用时，改为等 6 小时。有新引用后恢复。用 `touch .moontown/semiconductors/pause` 请求退出，删除 pause 后重启命令可继续。断电或重启后需要重新启动。检查本地记录后用 `moon -C "$P" run tools/datasets -- semiconductors project "$R/research.json"` 更新发布版，再执行 build。

## 单品模式

先按上文构建，准备变量和预览目录。在同一个 R 下停掉全图任务后运行以下命令。保留全图的轮次与笔记，单品调查另计轮次。

```sh
MOONTOWN_CHIPS_PREVIEW="$R/live/semiconductors" \
  "$T" "$P/raw/domains/industry/cn-semiconductors/v1/data.json" "$R" "$F" "$(date +%F)" \
  "$HOME/moonsuite" "$HOME/.moonsuite/products/moontown/daily/bin/session" product:follow
```

- 首次选品需要已有全图研究。MoonFind 从曾引用的披露提取候选型号，缓存为空时回查至多五家企业的招股书。MoonTown 根据原文和已有上下游自主选一个具体产品，随后固定型号。已有发布快照会直接续接。用 `product:0` 仅选品，`product:9` 追到累计第九轮。需要独立重复选品时，将保留全图的 `jq 'del(.product)' "$R/research.json"` 输出写到新工作目录的 research.json，勿覆盖原件。
- 第一次并行追查材料、设备、工厂、工艺、验证和下游应用。以后每轮根据原文里出现的伙伴和未解问题选至多三个方向。MoonFind 尝试资料目录、企业披露、跨公司检索和缓存原文邻页。失败与空结果分别保存，命中只表示取得材料。
- 每轮通常有一次规划、每个问题一次判读，出现新原文时再用会话核对关系。引用页按正文摘要和页码去重计算活跃程度。间隔和暂停方法同上。模型调用和网络检索持续消耗额度。打开[单品地图](http://127.0.0.1:18769/semiconductors/index.html#product)刷新查看结果。
- 2026-12-20 的前 10 轮单品基线保留全图 27 轮。自主选出的天德钰 JD79657 共追问 29 次、检索 114 次。首选读取失败且零命中的 21 次均有其他途径提供材料，其中 12 次留下企业或品类证据。8 次引用了当次替代检索返回的文件，另 4 次依据此前已读的原文。16 条关系中仅 2 条明确涉及型号，均来自天德钰。4 个旁证问题留在追查记录中。详见[原文与未解问题](../../../moonprop/wiki/queries/cn-semiconductors.md)。

## 从料号追到模组

继续用 `product:follow`。第 11 至 20 轮仍锁定 JD79657，未提供下游模组、品牌、网址或设备名。这一阶段的规划会话根据各次失败、命中和引用自行选择下一问。第 21 至 25 轮使用研究员编写的行式采集器，保留历史记录供回放。

1. MoonTown 统计目录读取失败、空结果与整批重复。前十轮 12 次目录查询中，8 次只拿到相同两页，另 4 次没有命中。规划器看到这些结果后，转向跨站查完整料号。新问题的检索对象可以是已读原件中出现的型号、署名或品牌。
2. [MoonFind](../../../moonfind/docs/DISCLOSURES.md)按关键词排序公开索引中的候选，读取原文核对。跨站查证、原件追读、页眉识别每轮各至多一次。没有可用索引时，可以用新词重排当日旧结果。访问受拒、未匹配、取得正文分别记入[跨站查证](http://127.0.0.1:18769/semiconductors/index.html#product/lookup)。仅有索引结果不能引用。
3. 使用 curl 和 pdftotext 获取正文。根据已引用的文档摘要在本地追读其他章节和表注，保留页码。扉页署名为图片时，另需 pdftoppm、Tesseract 及 eng 模型。识别结果仅供追问。独立工作区缺少 MoonFind 原件缓存时，须先重新取得来源才能复查全文。
4. 新证据增量更新[单品网络](http://127.0.0.1:18769/semiconductors/index.html#product)。第 20 轮累计 58 个问题、202 次检索、41 条关系，其中 3 条直接具名 JD79657。[模组图纸](http://127.0.0.1:18769/semiconductors/index.html#product/5)明确指定了驱动，随后的验证方法和测量仪器属于模组。尚无批次与生产厂区的对应证据。

## 从批复追项目

`product:follow` 续跑同一型号。可用 `MOONTOWN_PRODUCT_FOCUS` 临时限定本轮问题，规划时同时提供以往引用的批复原文与披露主体。每轮最多一个「项目查证」。MoonTown 提问、判读和维护关系，不指定编写任务或决定哪个采集器上线。首次运行将 MoonProp 的人工入口清单复制到 `find/origins/references.json`，已有工作区保留本地文件。

MoonFind 在独立会话中复核原件、选取正反例、自拟修复任务，用 MoonClaw 生成读取与自检代码。可复查 [接口、测试规则和运行依赖](../../../moonfind/docs/DISCLOSURES.md#项目查证)。`checks[].details.inspection` 留下候选规模、附件和待核 OCR，`history` 记录失败、复测和选用情况。批复、规划、开工与投产分别核对。不同批复和同一企业不同年份的机台不能直接合并，型号对应仍须原件直接支持。

## 自主研读

用 `product:study` 立即发起一次[自主研读](../../../moonfind/docs/DISCLOSURES.md#自主研读)。有存量附件时，`product:follow` 每个研究日尝试一次，失败后继续常规研究。两种方式都只发送选定型号和任务类型。MoonFind 承接自己保留的问题，选择替代检索渠道、打开原件、独立核读并委托 MoonClaw 写阅读程序。MoonTown 保留 `product.study`，优先把新问题交给下一轮规划。研究目录中的 `pause` 对单次命令也有效。

[项目对照](../../../moonprop/wiki/queries/cn-semiconductors.md#jd79657-项目环评与实装核对)沿用之前的设备预算，和 MoonFind 从新来源独立读到的记录逐项核对。项目原件、设备实装和特定芯片批次是三个不同的证据层次。复查不会修改协作关系或增加产品轮次。

## 单品存量复查

沿用单品命令的参数，把最后一项改为 `product:inventory`，对已选型号执行一次[存量复查](../../../moonfind/docs/DISCLOSURES.md#存量复查)。需要重建预算基线时可单独运行。复查不增加波次，不修改关系或升级任何型号证据。

MoonTown 只传 `kind` 与选中的 `subject`，不传研究笔记、关键词、批复、网址、页码或期望数量。复查模式也跳过人工来源清单的初始化。MoonFind 负责自查、请 MoonClaw 编程、核对总数和跨版复用，独立补查进展与工序。结果保存在 `product.inventory`，最新未决问题带着实施主体和项目名返回下一轮规划。MoonProp 的[设备明细](http://127.0.0.1:18769/semiconductors/index.html#product/inventory)可按组核对出处。

2026 年 12 月 20 日第 32 轮后的复查中，独立资料目录和正式工作区读回的 24 行设备预算逐行一致。历史摘录对同一清单各版本合并命中 11 行。同一检索词重放旧窗口的成绩随词表变化，不能当作历史命中。[复查记录与限制](../../../moonprop/wiki/queries/cn-semiconductors.md#jd79657-存量复查)列明工程进度和实际装机的分界。

## 站内查证

从单品第 26 轮起，MoonTown 选问题和已取得的企业网页，把入口摘要、主体、主题、提问词交给 MoonFind 的 `discover`。MoonFind 自行决定直接读取、复用或开发，调用 MoonClaw 写 MoonBit，测试、试读并保留更好的版本。MoonTown 只接收原文和过程记录，判断证据对应型号、品类还是企业。站内查证每轮最多一项，空回时仍可转向其他资料。同一企业的中英文站按同一披露方处理。

[独立运行 MoonFind](../../../moonfind/docs/DISCLOSURES.md)需要 MoonBit 工具链和可用的 MoonClaw 会话入口。沿用单品命令时默认传递现有套件目录和会话程序，也可指定 `MOONFIND_SUITE_HOME` 与 `MOONFIND_MOONCLAW_SESSION`。开发任务、模型回执和已安装版本均在工作区的 `find/origins/moonbit` 下。新问题按入口主机选择版本。冷启动缺少网页原件时尝试原检索，若网站撤下或内容改变，仅凭摘要无法恢复原件。

在[跨站查证](http://127.0.0.1:18769/semiconductors/index.html#product/lookup)展开 MoonFind · MoonBit，查看源码、测试和本轮动作。`checks[].details` 中的 `history` 记录本次尝试，`collector` 保存选中版本，`task` 仅在发起开发时出现。第 26 轮直接复用了 MoonFind 独立试跑时改进的版本。第 27 轮另查凸块材料和晶圆厂。累计 75 个问题、260 次检索，53 条关系中仍只有 3 条直接指向型号。见[逐轮证据](../../../moonprop/wiki/queries/cn-semiconductors.md)。

## 怎样沿产业链走

`field.explore` 让四名居民并行阅读最近 14 条记录。完整记录用于重建线索和标记已追查的关系。各自优先回访相关邻居，轮换探索其他分支。按层从全部历史找出还有问题、尚未查到对应资料或已有新来源的主体对，最多把五个旧问题补回对话。模型选择关系、拟定可查问题、文件类型、正文词与跨公司检索词。模型可指定两条资料路线和查哪一方，程序最多再补一条历次覆盖较少的路线。MoonFind 只接收结构化检索条件。复核会话可以使用之前引用过的相关页面，仍可能与提问使用同一个模型。

当新企业名称逐字出现在相关主体引用的原文中，下一轮可调查这对主体，先不假定方向。多人分头追查。重启时从已有页面重建线索。互证要求不同披露主体和不同正文共同支持同一件事。各自说明不同部分为互补。模型判断仍需回到原文复查，只有另行核对的关系加入地图路径。

## 2026-12-19 第 15 至 26 轮

48 个问题涉及 26 对主体，235 次检索中有 86 次来自六类扩展资料。33 次取得材料（其中 31 次有材料通过后续筛选），3 次空回，50 次有读取问题且无材料。13 个问题引用了扩展资料。全部新问题中有 2 项同一事实互证、6 项互补、37 项单方、2 项未找到、1 项读取不全。互证来自双方披露，扩展资料另补工厂位置、技术主题和接下来应查的问题。详见[来源及结论](../../../moonprop/wiki/queries/cn-semiconductors.md)。

有验证码时暂停该批次的搜索入口。直接目录和已知页面仍可查。材料的类型说明查询用途，找到客户认证相关页面不一定能确认具名客户。对企业简称、作者单位、设备型号和项目阶段仍需逐一复查。

## 2026-12-19 前 14 轮

分段运行至 14 轮，共 56 个问题，涉及 31 对主体。179 次检索中有 17 次存在读取失败。正文命中 97 个不同 PDF 链接，最终引用 14 个披露主体的 28 份不同正文、53 个不同文件页。12 条新组合均有后续调查，共 21 个问题。跨站转载按正文摘要去重。

|研究角度|互补|单方|未找到|读取不全|
|---|---:|---:|---:|---:|
|产品|3|9|2|0|
|工厂|3|10|1|0|
|协作|2|8|3|1|
|技术演化|1|12|1|0|

本轮没有自动判为同一事实互证的记录。第 7 轮追查华天与思特威时发现晶方，第 10 轮明确封测采购方向。未发现某关系不能用来排除其存在。现有搜索集中在境内上市公司及其披露提到的伙伴，项目环评、园区公告、客户认证与非上市主体仍有明显缺口。
