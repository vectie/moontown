# 设备还原度评审

2026-12-03 · MoonTown `main` · 制造园区

## 设备还原度排名

评分针对 Three.js 设备本体。闭合时检查机壳轮廓、面板与接口，打开后检查主要总成、零件接触、线管连接和部件动作。尺度以公开尺寸与照片为依据，型号依据单独核对。装配产线、搬运路线、校准门槛和放行记录的历史验收见下文。

### 评分标准

各项 0–5 级。1 为通用占位或只有同类依据。2 为能辨认的简化结构。3 为主要特征可对应参考。4 为多处可见细节或可复现的接触、动作能逐项核对。5 要求对应具体机型的关键部件及接口、尺寸或运动数据，并逐项验证。0 为该项缺失。公开专利可支持机构和动作，对应型号需另有资料确认。总分按权重乘等级并除以 5 后加总，同分并列。这是基于公开证据的建模审核分。

| 项目 | 权重 | 核对内容 |
| --- | ---: | --- |
| 外轮廓 | 15 | 正面和侧面形状、机柜分段、占地与高低关系 |
| 门板与接口 | 10 | 装载口、观察窗、门缝、把手、操作屏、外接面板 |
| 内部机构 | 20 | 主体总成拆分、剖面层次和零件几何 |
| 零件怎么装 | 15 | 滑轨、轴承、法兰、定位件及实际接触 |
| 线管怎么接 | 10 | 电缆、真空、液路各自接入对应实体部件 |
| 零件怎么动 | 10 | 真实运动类型、方向、支承和接触的变化 |
| 尺寸比例 | 10 | 整机包络、总成间距和有公开尺寸的部件比例 |
| 实机资料 | 10 | 来自对应型号的照片、剖面、图纸或规格覆盖程度 |

### 十二台设备复评 · 2026-12-03

逐台检查设备本体。全部 12 台有几何改动，9 台提升，平均分 **73.25 → 74.92**，最高 **86**。8 项权重和等级定义沿用上表。兼容部件的尺寸仅用于部件，原厂相近产品的专利仅用于解释机构原理。

| 设备 | 前 → 后 | 外形 | 门板 | 内部 | 装配 | 线管 | 运动 | 尺寸 | 资料 | 本轮变化与依据 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| PK-11 划片贴装 | **84 → 86** | 4 | 4 | 4 | 4 | 4 | 5 | 5 | 5 | 同型号证据覆盖两台机柜与关键内件，分别核对下文的换刀盘、固晶头、砧座和维修舱。安装和走线级别仍为 4。 |
| ST-01 天车 | 78 → 78 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 4 | TAS300 J1 装载口下盖内加入独立串口、电源和三条 6 mm 管路。天车原厂尺寸仍待核对。[TDK 三视图和接口](https://product.tdk.com/info/en/catalog/datasheets/fa_foup_tas300-j1_en.pdf#page=2) |
| LI-03 EUV 光刻 | 76 → 78 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 反射掩模基板按 152.4 × 152.4 × 6.35 mm 与晶圆使用同一局部比例，保留反射面和原有光路。[AGC 掩模基板](https://patents.google.com/patent/JP5136647B2/en) |
| IN-05 光学量测 | 74 → 76 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 两个兼容晶圆盒按 416 × 333 × 335 mm 建模，逐一验证三个定位接点，第三装载位保留空位。[Entegris Spectra 外廓](https://www.entegris.com/content/dam/product-assets/spectrafoups/datasheet-spectrafoups-A4.pdf#page=2) |
| TE-06 晶圆探针 | 74 → 76 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 采用 300 mm、775 µm 的晶圆实体，保持搬运下表面，与探针台吸盘准确贴合。[TEL Prexa](https://www.tel.com/news/product/2021/20210830_001.html) · [硅片公开尺寸](https://www.chemi-con.co.jp/en/products/siliconwafer/) |
| FT-12 封装终测 | 73 → 73 | 3 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 还原 M4871 基础八工位并行压接，验证八个工件分别贴合插座与压头。间距与排列方式为示意。[Advantest M4871 数据表](https://www3.advantest.com/documents/11348/146262/pdf_datasheet_M4871_8.5x11.pdf/de6ee0b4-cc6e-a8ca-4d2c-0442b885877f#page=2) |
| WC-07 单片清洗 | 71 → 73 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 4 | CELLESTA-i 分类回收加入升降导流杯、两层集液槽和独立通孔，分别排向回收及废液口。[TEL 设备报告第 3 页](https://www.tel.com/sustainability/report/hq95qj0000001ldj-att/er2014_09.pdf#page=3) · [TEL 导流结构](https://patents.google.com/patent/JP5844681B2/en) |
| CT-08 涂胶显影 | 69 → 73 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 4 | 指定 Pro Z 配置的两个背洗喷嘴采用贯通孔，朝向晶圆底部，杯底接直排口。[设备 Z122477 配置第 17 页](https://find-and-update.company-information.service.gov.uk/company/07423954/filing-history/MzQzODE1NDA4NWFkaXF6a2N4/document#page=17) · [TEL 背面清洗研究](https://euvlsymposium.lbl.gov/pdf/2015/Posters/P-IM-03_Kawakami.pdf#page=1) |
| IM-09 离子注入 | 71 → 73 | 3 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 电子泛流组件由盲盖改为与束线隧道底部对正的贯通口，用射线核对管口和周围实体。截面尺寸为示意。[Axcelis Purion H 图 4](https://www.axcelis.com/wp-content/uploads/2019/03/IntroducingThePurionH_Vanderberg_FINAL.pdf#page=3) |
| CP-10 CMP 抛光 | 71 → 71 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 3 | 固定光头与跟抛光盘旋转的齐平窗口对正时，显示通过贯通孔的光路。原厂确认型号具备在位监控，孔位按专利示意。[Opta Quad](https://www.appliedmaterials.com/us/en/newsroom/press-releases/062526-applied-materials-introduces-new-systems-accelerate-dram-adv-pkg-ai-chips.html) · [Applied 光学窗口图](https://patents.google.com/patent/US6876454B1/en) |
| DP-02 薄膜沉积 | 69 → 71 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 3 | 转位剖视加入共用 QSM 顶板，四个喷淋头各占独立开孔，孔之间有实体撑板。[Novellus VECTOR 工位图](https://patents.google.com/patent/US20030143823A1/en) · [Lam 顶板结构](https://patents.google.com/patent/US20230420289A1/en) |
| ET-04 等离子刻蚀 | 69 → 71 | 3 | 3 | 4 | 4 | 4 | 4 | 3 | 3 | 根据 2300 Versys Kiyo 的实机配置补石英观察窗、光纤和接收端，验证窗口位于通孔的光路上。机型资料确认存在观察窗，剖面参考代表性结构。[Kiyo 实机配置](https://tw.caeonline.com/buy/etchers-ashers/lam-research-2300-versys/9301851) · [光发射检测图](https://patents.google.com/patent/US10541184B2/en) |

#### PK-11 实机依据

- **DFD6363 自动换刀**。旧模型是四向换刀头加矩形刀架。同型号原厂近照确认应为竖直圆盘、平行刀轴、侧板与指示灯。新版沿圆盘放置六个备刀位，验证旧刀交接、新刀沿同轴回装和撤回后的透射检查。分度角、轴向行程、紧固与安装坐标仍为示意，尚未取得带尺寸的安装图。[DISCO DFD6363 近照](https://disco.co.jp/eg/products/dicer/img/dfd6363_1.jpg) · [原厂技术说明第 18 页](https://www.discousa.com/jp/ir/movie/doc/E_Tech_Briefing_2023.pdf#page=18)
- **AD830 Plus 固晶头与砧座**。同型号近照支持旋转吸嘴的阶梯轮廓和亮色接环。按原厂的快换磁座说明，将砧座做成可拆件。验证吸嘴中心通孔和环形接触面、芯片吸附与落座、砧座与引线框贴合。磁座内件、吸嘴孔径和装配公差仍为示意。[ASMPT 型号说明](https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/) · [同型号固晶头近照](https://cdn.caeonline.com/images/asm_ad-830-plus_7494675.webp)
- **AD830 Plus 维修舱**。按同一实机照片还原两组三列抽屉、上部四个插头、线槽和底部橙色线。独立后视可查看六束主线，模型验证 12 个插接端点。线槽之后及其它舱段的实际走线和接线图仍缺。[实机开舱照](https://cdn.caeonline.com/images/asm_ad-830-plus_7494673.jpg) · [同机铭牌](https://cdn.caeonline.com/images/asm_ad-830-plus_7494672.jpg)

PK-11 距 90 还差 4 分。设备内部机构项权重 20，从 4 到 5 可补足这一差距。需要更多可核实的机内安装和部件资料，包括 DFD6363 原厂换刀组件的安装基准，以及 AD830 Plus 的固晶头、磁吸砧座装配图。

[十二台设备截图对照](http://127.0.0.1:17919/equipment-fidelity-20261203/) · [PK-11 三维剖视](http://127.0.0.1:17883/landmark-studio/equipment.html#pk-11)

释放包内的剖视文件共 467,818 字节，含原文件、gzip 和 ETag。PK-11 的按需脚本传输量由 29,817 降到 20,564 字节。独立打开 FT-12 需要 14,858 字节。两者的共享几何脚本可在同一会话复用。统计范围为剖视代码与其实际依赖，首开预算仍为 74 KiB JavaScript 和 30 KiB gzip。

### PK-11 上一轮复评 · 2026-12-02

本轮集中在排名第一的 PK-11，按同一标准从 **82 提到 84 分**。尺寸比例从 4 提到 5。两台机柜及选定工件有可核对的外廓或零件尺寸。其它各项的升级继续以能够验证的整机证据为依据。

| 设备 | 原分 → 当前 | 外形 | 门板 | 内部 | 装配 | 线管 | 运动 | 尺寸 | 资料 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| PK-11 划片贴装 | 82 → 84 | 4 | 4 | 4 | 4 | 4 | 5 | 5 | 4 |

- **DISCO DFD6363** 的主柜体按 1200×1550×1800 mm 核对。新增 ABC 选件剖视，分别建模主轴端面、四向吸盘和六个备刀位。浏览器验证同一片旧刀从主轴移到吸盘，转位 90° 后备用刀贴合原主轴，换刀头退开后才显示被刀片截断的透射光路。公开专利支撑换刀机构原理。具体出厂配置的换刀机构安装坐标仍待核对。 [DISCO 产品规格](https://www.disco.co.jp/eg/products/dicer/dfd6363.html) · [换刀机构专利](https://patents.google.com/patent/US11224986B2/en) · [DISCO 备刀位照片](https://www.discousa.com/jp/ir/movie/doc/E_Tech_Briefing_2023.pdf#page=18)
- **ASMPT AD830 Plus** 的外廓按公开的 1740×1240×2080 mm 核对。建模两个料匣上料端和两组固定光学端口，并将购置配置里的 300×102×0.76 mm 引线框与磁性砧座贴合。两台机柜分别使用适合各自视图的显示比例，工作件尺寸在独立的局部比例下验证。 [ASMPT 机构说明](https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/) · [公开设备尺寸](https://www.bestsoon-china.com/en/products/268.html) · [购置规格第 18 页](https://zhengxin-pub.cdn.bcebos.com/tender/8eba453df2582c55c8ff070d35af96c6/%E9%99%84%E4%BB%B61%EF%BC%9A%E5%93%88%E5%B0%94%E6%BB%A8%E5%B7%A5%E4%B8%9A%E5%A4%A7%E5%AD%A6%EF%BC%88%E6%B7%B1%E5%9C%B3%EF%BC%89%E5%85%A8%E8%87%AA%E5%8A%A8%E5%9B%BA%E6%99%B6%E6%9C%BA%E9%87%87%E8%B4%AD%E5%90%88%E5%90%8C.pdf#page=18)

进入 90 分段的主要缺项是两台机型的安装与装配资料。DFD6363 缺 ABC 在生产机内的安装基准和服务连接图。AD830 Plus 缺磁性砧座、双驱动固晶头的具体装配尺寸和背面线管接口图。

同型号开舱照片也用于重建 AD830 Plus 的控制维修舱，包括双风扇电源、竖装驱动器、端子排和六条接到插头的线束。这一部分按可见结构建模，线路在设备内部的走向和引脚定义仍未取得。 [AD830 Plus 实机开舱照片](https://cdn.caeonline.com/images/asm_ad-830-plus_7494673.jpg) · [同一台设备的铭牌](https://cdn.caeonline.com/images/asm_ad-830-plus_7494672.jpg)

### 两轮注重尺寸与机械接合的更新

第一轮用可核对的厂商参数校正几何与行程。第二轮补齐零件在不同姿态下的真实接合，包括门、托叉、夹具、滤镜及测试头。按上表权重重评，平均分由 **70.50 提高到 73.08**，最高 **82 分**。十二台均有模型改动，其中三台原分保留。型号内部图、整机布局和装配公差仍是进入 90 分段的主要缺口。

| 名次 | 设备 | 上轮 → 现在 /100 | 外形 | 门板 | 内部 | 装配 | 线管 | 运动 | 尺寸 | 资料 | 本轮模型证据 |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | PK-11 划片贴装 | 80 → 82 | 4 | 4 | 4 | 4 | 4 | 5 | 4 | 4 | DFD6363 的 X、Y1、Y2 各 310 mm，Z1、Z2 各 14.7 mm，转台 380°。用两把 2 英寸刀轮验证落刀截面。贴装机把固定镜组、粗进给和独立压接拆开建模。 [DISCO 规格](https://www.disco.co.jp/eg/products/dicer/dfd6363.html) · [ASMPT AD830Plus](https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/) |
| 2 | ST-01 天车 | 74 → 78 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 4 | 加入兼容 Spectra 的独立 TAS300 J1 剖视。按 472×493×1386 mm 外形、900 mm 承台基准和 70 mm 对接行程建模。先夹紧，再滑台对接，验证两门贴合后一起退回、下沉，盒体仍留在承台。此装载口为单独参考设备。 [TDK 三视图与规格](https://product.tdk.com/system/files/dam/doc/product/fa/fa/foup/catalog/fa_foup_tas300-j1_en.pdf#page=2) |
| 3 | LI-03 EUV 光刻 | 71 → 76 | 4 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | 以 300 mm 晶圆统一四个 26×33 mm 曝光轮廓与 4:1 反射掩模。在晶圆台加入 57 个支承凸点及六个实际顶针通孔。 [ASML NXE:3400C](https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe3400c) · [ASML 晶圆支承结构](https://patents.google.com/patent/WO2022144144A1/en) |
| 4 | IN-05 光学量测 | 74 → 74 | 4 | 4 | 4 | 4 | 4 | 4 | 2 | 3 | 两枚实体中继镜接住照明光路。图像与瞳面相机分别装在可拆导轨上，抽出与插入时核对滑靴与止挡。 [ASML 光路图 3(a)](https://patents.google.com/patent/US20160334715A1/en) |
| 4 | TE-06 晶圆探针 | 72 → 74 | 4 | 4 | 4 | 4 | 4 | 4 | 2 | 3 | 加入两轴光栅尺与随动读头，三根外侧导向轴和同步丝杆。晶圆台升降时，独立冷却供、回软管仍接在端口。 [TEL 三点升降图](https://patents.google.com/patent/US6501289B1/en) · [晶圆台冷却供回](https://patents.google.com/patent/JP2007180412A/en) |
| 6 | FT-12 封装终测 | 67 → 73 | 3 | 4 | 4 | 4 | 4 | 4 | 3 | 3 | AT93000 对接框按 520×380×160 mm 建模。验证定位销、框体、卡匣与负载板依次就位，已装弹针段与板底接触。该剖视单独表示 V93000 CTH 可用的对接配置。 [MultiLane 安装规格](https://www.multilaneinc.com/img/solutions/ATE-Twinning-Frame-Site-Preparation.pdf#page=7) · [机构图](https://www.multilaneinc.com/img/solutions/AT93000-System-User-Guide-rev0.9.4.pdf#page=5) |
| 7 | CP-10 CMP 抛光 | 71 → 71 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 3 | 加装空心刷轴旋转接头、固定供液端和气动边轮滑座。晶圆盒采用 Spectra 外廓比例。 [刷轴旋转供液](https://patents.google.com/patent/US20060276108A1/en) · [Applied Materials 气动支承](https://patents.google.com/patent/US9581532B2/en) |
| 7 | IM-09 离子注入 | 69 → 71 | 3 | 4 | 4 | 4 | 3 | 4 | 3 | 3 | 将选质磁铁和通过束线的进出方向改成 Purion H 公布的 110°，保持解析缝中心和末端承片机基准。弯曲半径按剖视布局布置。 [Axcelis Purion H 束线图](https://www.axcelis.com/wp-content/uploads/2019/03/IntroducingThePurionH_Vanderberg_FINAL.pdf#page=2) |
| 7 | WC-07 单片清洗 | 68 → 71 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 3 | 托叉增加短行程伸缩支承与升降导轨。防溅杯让出托叉路径后再随两侧活塞复位。 [TEL 晶圆搬送结构](https://patents.google.com/patent/JP2008277553A/en) · [TEL 防溅杯结构](https://patents.google.com/patent/US5685039A/en) |
| 10 | CT-08 涂胶显影 | 66 → 69 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 2 | 水平搬送加入四个轨道滑块和垂直滑座，显影和冲洗装入独立丝杆与导向轴。核对运行间隙。 [THK 导轨尺寸资料](https://tech.thk.com/en/products/pdfs/en_a01_108.pdf#page=1) · [TEL 搬送与升降](https://patents.google.com/patent/JP2008277553A/en) |
| 10 | DP-02 薄膜沉积 | 69 → 69 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 2 | 把五条实体计量支路接入四工位的上游供气总管，区分中心与边缘支路。整机实际安装管线仍待核图。 [Lam VECTOR Extreme](https://newsroom.lamresearch.com/2011-07-11-NOVELLUS-SHIPS-100TH-VECTOR-EXTREME-SYSTEM) |
| 10 | ET-04 等离子刻蚀 | 65 → 69 | 3 | 3 | 4 | 4 | 4 | 4 | 3 | 2 | 按 DN160 ISO-F 实体比例制作两片法兰及真贯通螺栓孔。蝶阀连上双轴封、阀轴、联轴器及编码器。 [ISO-F 法兰尺寸表](https://www.lesker.com/newweb/flanges/flanges_technicalnotes_iso_1.cfm?pgid=0) · [VAT 613 结构](https://www.vatgroup.com/series/butterfly-control-vacuum-valve/61344-PAGE-0001) |

### 上一轮设备基线

| 名次 | 设备 | 上上轮 → 上轮 /100 | 外形 | 门板 | 内部 | 装配 | 线管 | 运动 | 尺寸 | 资料 | 上轮实体改动与依据 |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | PK-11 划片贴装 | 71 → 80 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 4 | 划片机与贴片机分别重做外壳。DFD6363 机身按 1200×1550×1800 mm 外廓比例建模，加入料匣升降、上下搬送臂、预对准夹爪和甩干台。DTF2‑12 贴膜框按 400 mm 外径、350 mm 内径和 1.5 mm 厚度建模，并与 300 mm 晶圆按同一局部比例绘制。[DISCO 整机规格](https://www.disco.co.jp/eg/products/dicer/dfd6363.html) · [DISCO 内部图](https://www.disco.co.jp/eg/products/dicer/img/dfd6363_3.png) · [贴膜框规格](https://www-hq.disco.co.jp/eg/products/related/tapeframe.html) |
| 2 | IN-05 光学量测 | 53 → 74 | 4 | 4 | 4 | 4 | 4 | 4 | 2 | 3 | 1385H 分段机柜和三位装载面，加入截开的接收镜筒、继像套、独立传感器安装座与线缆。[ASML 1385H 外观](https://edge.sitecorecloud.io/asmlnetherlaaea-asmlcom-prd-5369/media/project/asmlcom/asmlcom/asml/images/products/metrology-and-inspection/yieldstar-1385h.png?mw=1200) · [ASML 光路图 3(a)](https://patents.google.com/patent/US20160334715A1/en) |
| 2 | ST-01 天车 | 65 → 74 | 4 | 4 | 4 | 4 | 4 | 4 | 2 | 3 | 按 Cleanway 实机照片换成圆角低裙板、开放吊运舱和侧撑。加入固定轨道感应线、随车开口磁芯与绕组。晶圆盒按 Spectra 公布的 416×333×335 mm 外廓比例重建。[Daifuku 照片](https://www.daifuku.com/daifuku-square/assets/images/article/000999/innovation09_img002.jpg) · [Daifuku HID](https://www.daifuku.com/solution/technology/wirelesspower/) · [Entegris Spectra](https://www.entegris.com/content/dam/product-assets/spectrafoups/datasheet-spectrafoups-A4.pdf#page=2) |
| 4 | TE-06 晶圆探针 | 60 → 72 | 4 | 4 | 4 | 4 | 3 | 4 | 2 | 3 | 按 Prexa 重做高低机身、独立装载塔、装载凹槽、探针台外门与摆臂屏。[TEL Prexa 照片](https://www.tel.com/news/product/2021/20210830_001.html) |
| 5 | LI-03 EUV 光刻 | 66 → 71 | 4 | 4 | 4 | 3 | 4 | 4 | 2 | 3 | 按 NXE:3400C 实机分舱重做机壳、凹入装载面、门缝、检修面与控制台，并核对机壳开口和内部光源与晶圆处理分区。[ASML 型号页](https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe3400c) · [ASML 分舱照片](https://www.euvlitho.com/2019/S1.pdf#page=11) |
| 5 | CP-10 CMP 抛光 | 60 → 71 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 3 | 按 Opta Quad 外观重做四个 FOUP 装载位、蓝饰条、散热柱与双扇检修门。[Applied Materials Opta Quad](https://appliedmaterials.widen.net/s/g2pvdwrgx6/opta-quad-cmp-rendering) |
| 7 | DP-02 薄膜沉积 | 62 → 69 | 3 | 4 | 4 | 4 | 4 | 4 | 2 | 2 | 加入 VECTOR 前端装载柜、三处装载口与四工位模块机壳。模型表现前端和一个代表性模块。[Lam 系统照片](https://newsroom.lamresearch.com/virtual-sensor-innovation-for-higher-productivity) · [Lam 系统拓扑](https://newsroom.lamresearch.com/2011-07-11-NOVELLUS-SHIPS-100TH-VECTOR-EXTREME-SYSTEM) |
| 7 | IM-09 离子注入 | 51 → 69 | 3 | 4 | 4 | 4 | 3 | 4 | 2 | 3 | 用 Purion H 统一机壳和内部参考，加入四装载口、双四极透镜、束线屏蔽通道和双连杆承片台。复测腕部对位与晶圆片面方向。[Axcelis 外观](https://www.axcelis.com/wp-content/uploads/2019/02/The_Power_of_Purion.pdf#page=1) · [Axcelis 图 1、3、4](https://www.axcelis.com/wp-content/uploads/2019/03/IntroducingThePurionH_Vanderberg_FINAL.pdf) |
| 9 | WC-07 单片清洗 | 59 → 68 | 3 | 4 | 4 | 3 | 4 | 4 | 2 | 3 | 按 CELLESTA-i 重做四装载口、载具定位件、转角屏和有独立饰带的右侧机壳。[TEL 实机照片](https://www.tel.com/product/pv8va20000001ci7-img/pv8va20000001cz0.jpg) |
| 10 | FT-12 封装终测 | 58 → 67 | 3 | 4 | 4 | 4 | 4 | 3 | 2 | 2 | 按 M4871 重做双观察窗、操作面、散热面和灯柱，测试仪器柜保留为独立模块。[Advantest M4871](https://www3.advantest.com/documents/11348/146262/pdf_datasheet_M4871_8.5x11.pdf/de6ee0b4-cc6e-a8ca-4d2c-0442b885877f#page=1) |
| 11 | CT-08 涂胶显影 | 64 → 66 | 3 | 4 | 4 | 3 | 4 | 4 | 2 | 2 | 在阶梯机壳和双列检修门上补锁扣与急停。补独立排液、排气的穿板接头及显影废液活接。[TEL Pro Z 机壳](https://www.tel.com/product/pv8va20000001boh-img/pv8va20000001d6c.jpg) · [TEL 收集环及流路](https://patents.google.com/patent/US10699919B2/en) |
| 12 | ET-04 等离子刻蚀 | 60 → 65 | 3 | 3 | 4 | 4 | 4 | 3 | 2 | 2 | 参考 2300 Kiyo 实机的机台分区，重做可辨的腔盖、把手和服务柜。[Lam 实机案例](https://newsroom.lamresearch.com/2025-04-16-Lam-Research-Donates-Leading-Edge-Etch-System-to-Accelerate-Nanofabrication-R-D-at-UC-Berkeley) |

### 达到 90 分所需的资料

当前范围为 71–86 分。八项全部达到 4 级时为 80 分。若其余各项为 4 级，要达到 90 分，须有合计 50 权重的项目达到 5 级。5 级需要按具体机型的资料逐项核对模型。

| 设备 | 继续核对需要的资料 |
| --- | --- |
| ST-01 | 指定 Cleanway 车体与轨道的安装尺寸、车轮与抓具公差、车载接线图 |
| DP-02、ET-04 | 指定配置下的整机与单模块尺寸、泵组和射频／气路端口位置、维护拆装图 |
| LI-03、IN-05、TE-06 | NXE 投影镜组安装距离与角度、1385H 接收头机械图、Prexa 探针台与对接定位图。还需三台的机柜背面尺寸和接口图 |
| WC-07、CT-08、CP-10 | CELLESTA-i、LITHIUS Pro Z、Opta Quad 的安装图、各舱间距、组件及管束接点 |
| IM-09 | Purion H 机械臂两段的轴间距、末端卡盘和传片件安装公差、机柜及束道外廓与维修面 |
| PK-11、FT-12 | DFD6363 内部机构尺寸、AD830Plus 整机及运动轴尺寸。FT-12 需固定同一套仪器、测试头和 M4871 配置，再核对实际接合与引脚 |

### 前一轮发布包核对

桌面通过十二台外壳、77 个可操作总成和返回原视角的验证。手机通过进入、切换总成、运转和返回。发布包首次剖视路径的 JavaScript 与 gzip 上界实测分别为 74,805 和 30,599 字节。资料在展开时读取，ST-01 装载口在选择对应总成时生成。全套剖视文件与预压缩副本共 431,017 字节。

[本地 3D 查看器](http://127.0.0.1:17883/landmark-studio/equipment.html) · [ST-01 装载口开门](http://127.0.0.1:17919/equipment-fidelity-rounds-20261202/cutaway-ST-01-fims-open.png) · [PK-11 划片机轴行程](http://127.0.0.1:17919/equipment-fidelity-rounds-20261202/precision-PK-11.png) · [FT-12 测试头对接](http://127.0.0.1:17919/equipment-fidelity-rounds-20261202/precision-FT-12.png)

## 返工与多工况升级后复评

沿用下文六项机械标准和六项制造标准。两列分项按 M1–M6 与 F1–F6 排列，分别合计 24 分。每台保留单独的机构依据、模拟测量与放行记录。

| 设备 | M1–M6 | 机械 /24 | F1–F6 | 制造 /24 | 本轮可复核的变化 |
| --- | --- | ---: | --- | ---: | --- |
| ST-01 天车 | 3、4、4、4、4、2 | **20 → 21** | 3、4、4、4、4、2 | **17 → 21** | 短轨往返和带盒制动各五个状态。实测示教夹具偏移改变了后续抓具高度，同一台车抓取、抬升、制动后保留同一个 FOUP。[大福搬运系统](https://www.daifuku.com/solution/cleanroom/) · [村田示教夹具](https://patents.google.com/patent/JP2015086019A/en) |
| DP-02 薄膜沉积 | 4、4、4、4、4、3 | **22 → 23** | 3、3、3、4、4、2 | **14 → 19** | 四块加热盘各测中心和四边，双阀分别松动都会切断抽空与真空传片。压力时序与五点膜厚分别验收。[Lam 间隙与膜厚检测](https://patents.google.com/patent/US12421602B2/en) |
| LI-03 EUV 光刻 | 4、4、4、4、4、2 | **20 → 22** | 4、4、3、4、4、2 | **15 → 21** | 新装双阀装载锁和实际掩模导轨。同一块反射掩模由滑车送到三点定位座。另检真空联锁和四个不同晶圆曝光位置。[ASML 掩模运输](https://patents.google.com/patent/US7278817B2/en) · [SEMATECH 多视场量测](https://euvlsymposium.lbl.gov/pdf/2009/poster/P072_Ren_SEMATECH.pdf#page=2) |
| ET-04 等离子刻蚀 | 4、4、4、4、4、3 | **22 → 23** | 3、3、3、4、4、2 | **14 → 19** | 同一晶圆入站、关门刻蚀、出站，刻蚀结果随晶圆保留。双区射频、背氦、排气关断、四点台阶和实际叉手交接均分开验收。[Lam Kiyo 实机](https://www.lamresearch.com/product/kiyo-product-family/) · [Lam 双区射频](https://patents.google.com/patent/US9059678B2/en) |
| IN-05 光学量测 | 4、4、4、4、4、2 | **19 → 22** | 4、3、3、4、4、2 | **14 → 20** | 加入旋转缺口预对准，跟踪同片经过叉手至量测台。三个已知正负偏差的参考区各从衍射量回读。[预对准与传片结构](https://patents.google.com/patent/US20090148604A1/en) · [衍射套刻量测](https://patents.google.com/patent/WO2018215177A1/en) |
| TE-06 晶圆探针 | 4、4、4、4、4、2 | **21 → 22** | 3、4、3、4、4、2 | **16 → 20** | 测力台经过四根探针，另有独立四线参考片和两工况五点温度片。改变一根针、一条力端或一个传感器会分别拦截。[Keysight 四线测量](https://www.keysight.com/us/en/assets/9018-04582/reference-guides/9018-04582.pdf#page=18) · [MPI 温度校准片](https://www.mpi-corporation.com/wp-content/uploads/ASTPDF/MPI-Temperature-Calibration-Wafer-Data-Sheet.pdf#page=1) |
| WC-07 单片清洗 | 4、4、4、4、4、3 | **22 → 23** | 4、4、3、4、4、2 | **14 → 21** | 同一片经真实叉垫接触再落到旋转卡盘。四角度盘沿跳动、喷口高度、隔膜阀三态和从中心到边缘的喷淋覆盖有各自证据。[TEL 上料机构](https://patents.google.com/patent/JP2012018980A/en) · [TEL 喷嘴从中心到边缘](https://patents.google.com/patent/JP2007067080A/en) |
| CT-08 涂胶显影 | 3、4、4、4、4、3 | **21 → 22** | 4、3、3、4、4、2 | **16 → 20** | 热板三时刻五测点和膜厚三时刻五测点分开展示。同一片经实体叉托进入及离开曝光接口，再返回显影位置。[TEL 热处理测量片](https://patents.google.com/patent/US12154798B2/en) · [TEL 晶圆交接示教](https://patents.google.com/patent/US20260084304A1/en) |
| IM-09 离子注入 | 4、4、4、4、4、2 | **20 → 22** | 4、4、3、4、4、2 | **16 → 21** | 实体双狭缝标定纵向束角，同一片完成入座和卸片。双法拉第杯和中性挡块分别被束线命中。另有九区模拟扫束剂量。[Axcelis 束角与收集器](https://www.axcelis.com/wp-content/uploads/2019/02/Axcelis_AnglePerformanceControl.pdf#page=2) |
| CP-10 CMP 抛光 | 4、4、4、4、4、3 | **23 → 23** | 4、3、3、3、4、2 | **15 → 19** | 三方位多姿态检查贴垫，修整盘复验接触，五区抛前、抛后厚度分别显示。末端核对两刷辊及三只边轮接触。[Applied Materials 多区膜厚计量](https://patents.google.com/patent/US20100130100A1/en) |
| PK-11 划片贴装 | 4、4、4、4、4、3 | **22 → 23** | 4、4、4、4、4、2 | **15 → 22** | 同一框、同一裸晶实际交接和移入基板。测高偏置用于后续试切。切槽宽、深、崩边模型和贴装偏角独立验收。[DISCO DFD6363 三维轮廓仪](https://www.disco.co.jp/eg/news/corp/2023_3d_profiler.html) |
| FT-12 封装终测 | 4、4、4、4、4、2 | **21 → 22** | 3、4、4、4、4、2 | **15 → 21** | 两只参考件的四线增益用于后续分盘，两个温区和多个采样时刻检温控，实体弹簧、载荷传感器检查压接。[Advantest Kelvin 接触](https://www.advantest.com/en/news/2018/20180502.html) · [压接载荷图纸](https://patents.google.com/patent/US6445201B1/en) |

F5 的 4 分针对同一浏览器内的逐序列号故障、复位、复测和放行履历。F6 的 2 分针对独立停靠位、可复核的搬运转向、安全通道和按工艺配置的服务台。实际生产线图、装机工单和具体型号的关键尺寸及公差仍是提升 F6 与 M6 的依据。某些模拟测试还留有专门扣分，例如 CMP 载头压力和封装结合强度需要更完整的模型或实测数据。

### 发布包复测与前后画面

| 核对项 | 升级前 | 升级后 |
| --- | ---: | ---: |
| 时间轴工序 | 96 | 135 |
| 有实物出现顺序检查的部件组 | 60 | 70 |
| 浏览器已验证通过和故障拦截的模拟关卡 | 44 | 75 |

75 个关卡共采样 174 个模型状态，其中 41 个关卡独立比较多个状态。逐项验证了故障拦截、倒放后再次拦截、复位、重测及保留原序列号后的交付。另有 70 次量规操作验证了手套与控制键、测头与参考件及复位位置，33 段搬运验证了实际停靠线和四只转向架。抽测的设备与实心工装包围盒最小间距为 0.906 模型单位。

封装终测的真实浏览器流程另外验证了刷新继续保持故障、进入剖视并返回、复位复测、交付后再刷新能读回四条记录，以及涂胶显影的不同序列号不读取该履历。生产包桌面和手机工作流复测耗时 16.14 秒。对照页包含 24 张同为 1440×900 的真实画面，以及装配、校准和故障复测的截图。[逐台前后画面](http://127.0.0.1:17919/equipment-manufacturing-rework-20261202/) · [测量状态和路线数据](http://127.0.0.1:17919/equipment-manufacturing-rework-20261202/workshop-stages.json)

## 返工与多工况升级前逐项评分

这组评分以冻结的前一版发布包截图、机械剖视源码、车间工序和 44 项模拟测量为依据。机械与制造各有 6 项，每项 0–4 分，分别合计 24 分。两项总分各自比较，同分保留。缺项为 0，示意为 1，能够核对部分关键行为为 2，典型流程取得独立证据为 3。下表明确各项得分条件。测试数据包括模型距离、角度和错盘件数。接近 0 的几何读数代表模拟名义对位。

| 项 | 评什么 | 2 分 | 3 分 | 4 分 |
| --- | --- | --- | --- | --- |
| M1 总成分解 | 关键功能件和支撑件的建模 | 主要模块有独立几何 | 多个传动、执行或工艺总成可拆看 | 关键链的支撑、传动、执行及可耗件均有独立几何 |
| M2 实体接口 | 孔、面、轴、触点与装配关系 | 有一个可核验的关键接口 | 多个接口有接触或对位证据 | 多处关键接口在不同状态均可核验 |
| M3 动作连续 | 同一件物体经过动作和交接 | 局部运动可跟随 | 关键动作连续，部分工序交接省略 | 可跟踪同一对象跨多个关键工位，改变姿态可复核 |
| M4 工作路径 | 光、束、液、气、电或力实际经过哪些部件 | 路径有示意及部分几何锚点 | 关键路径有明确实体起点、终点或传递关系 | 路径有介质分支、机械联动或实体拦截的多状态验证 |
| M5 剖视可查 | 分件、定点回看与操作复现 | 可以打开或切换至少一个主要部件 | 主要工作动作可单独定位和回看 | 总成、装配与运转均可独立回看，关键姿态可复现 |
| M6 实机对应 | 照片、图纸和模型的对应程度 | 实机外观和相关机构原理有公开依据 | 主要机构能对应同系列资料，或各子机有各自的实机与机构图 | 关键尺寸、安装接口和公差能逐项对应具体型号 |
| F1 装配顺序 | 实体总成是否按依赖装入 | 若干设备专属装配动作 | 多道工序能核对总成先后 | 主要安装依赖有连续实体表现，后续工序能核对已装件 |
| F2 工装与工位 | 设备专用工具、夹具及操作员动作 | 有对应类别的工位和量规 | 有可核验的设备专用工装或试验场景 | 能观察实际夹装、接线或量规的完整使用和复位过程 |
| F3 校准 | 独立基准及覆盖范围 | 一个独立基准，或只检一个关键误差类型 | 两类及以上独立基准有模型读数 | 多工况独立复测，校准结果可追踪到后续测试 |
| F4 功能验收 | 不同工况与功能验收覆盖 | 单项功能或同一类别两次检查 | 有两类不同的功能或联锁验收 | 多工况验证关键指标，并覆盖主要失效模式 |
| F5 放行与追溯 | 故障拦截、序列号、返工和记录 | 有固定序列号或单点放行条件 | 序列号贯穿，故障可复现并阻止交付 | 有可操作的返工复测和设备级持久记录 |
| F6 厂内流程 | 实际布局、搬运、交接及工艺依据 | 有设备专用布局、搬运和安装交接 | 关键工位与交接可对应公开的实际试验线 | 有可核的具体生产线布局、搬运与调试工艺依据 |

### 机械细节

| 设备 | M1 总成 | M2 接口 | M3 动作 | M4 路径 | M5 剖视 | M6 实机 | 总分 /24 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ST-01 天车 | 3 | 4 | 4 | 3 | 4 | 2 | **20** |
| DP-02 薄膜沉积 | 4 | 4 | 4 | 3 | 4 | 3 | **22** |
| LI-03 EUV 光刻 | 3 | 4 | 3 | 4 | 4 | 2 | **20** |
| ET-04 等离子刻蚀 | 4 | 4 | 3 | 4 | 4 | 3 | **22** |
| IN-05 光学量测 | 3 | 3 | 3 | 4 | 4 | 2 | **19** |
| TE-06 晶圆探针 | 4 | 4 | 4 | 3 | 4 | 2 | **21** |
| WC-07 单片清洗 | 4 | 4 | 3 | 4 | 4 | 3 | **22** |
| CT-08 涂胶显影 | 3 | 4 | 4 | 3 | 4 | 3 | **21** |
| IM-09 离子注入 | 4 | 3 | 3 | 4 | 4 | 2 | **20** |
| CP-10 CMP 抛光 | 4 | 4 | 4 | 4 | 4 | 3 | **23** |
| PK-11 划片贴装 | 4 | 4 | 3 | 4 | 4 | 3 | **22** |
| FT-12 封装终测 | 4 | 4 | 4 | 3 | 4 | 2 | **21** |

### 制造真实性

| 设备 | F1 装配 | F2 工装 | F3 校准 | F4 验收 | F5 放行 | F6 厂内流程 | 总分 /24 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| ST-01 天车 | 3 | 3 | 3 | 3 | 3 | 2 | **17** |
| DP-02 薄膜沉积 | 3 | 2 | 2 | 3 | 3 | 1 | **14** |
| LI-03 EUV 光刻 | 3 | 2 | 3 | 3 | 3 | 1 | **15** |
| ET-04 等离子刻蚀 | 3 | 2 | 3 | 2 | 3 | 1 | **14** |
| IN-05 光学量测 | 3 | 2 | 3 | 2 | 3 | 1 | **14** |
| TE-06 晶圆探针 | 3 | 3 | 3 | 3 | 3 | 1 | **16** |
| WC-07 单片清洗 | 3 | 2 | 2 | 3 | 3 | 1 | **14** |
| CT-08 涂胶显影 | 4 | 2 | 3 | 3 | 3 | 1 | **16** |
| IM-09 离子注入 | 4 | 2 | 3 | 3 | 3 | 1 | **16** |
| CP-10 CMP 抛光 | 4 | 2 | 3 | 2 | 3 | 1 | **15** |
| PK-11 划片贴装 | 3 | 2 | 3 | 3 | 3 | 1 | **15** |
| FT-12 封装终测 | 3 | 2 | 3 | 3 | 3 | 1 | **15** |

### 逐台证据和扣分

| 设备 | 机械分的依据与缺口 | 制造分的依据与缺口 |
| --- | --- | --- |
| ST-01 | 四只轮的承轨和两只夹爪的法兰接触可测，同一 FOUP 随车离站。编码器、传动和卷带可追踪，动力负载和控制线路为示意，公开资料来自不同设备方案。 | 有短轨和装载口两套独立基准。空载往返和首次接盒各自拦截故障，防震车和升轨安装有独立空间。缺带载反复启停、摆动与制动测试，工位以模拟布局为基础。 |
| DP-02 | 有装载锁、真实顶针孔、波纹管、转位机构和双区分气盘。同一晶圆从装载锁通到转位台和成膜位置。流量和膜厚变化按示意驱动。 | 四道合装可检查七个部件组。校准仅检查晶圆对中。双阀检查取抽空动画阶段的阀位置，泵动画本身独立于阀的联锁状态。见证片检查模型膜几何，缺多工位高度、漏率和膜厚均匀性。 |
| LI-03 | 集光、反射、像面、顶针和吸盘有几何证据，光路可检查。掩模物流、真空附件与连续晶圆行程仍有省略。像面图出自早期 ASML 样机，现代 NXE 资料主要验证架构。 | 加入中间焦点和像面两个独立基准。验收覆盖落片及双台交换，曝光成像与多视场量测未进入验收。外置设施、模块吊装和对轴设备为代表性摆设。 |
| ET-04 | 射频组件、静电吸盘、边缘环、蝶阀及涡轮泵能分开检查。限域环至泵的排气与背氦、液冷分开。晶圆出站和部分联动仍按单章演示。 | 测蝶阀全开角和吸盘接触零点。唯一功能验收是一个时刻的刻蚀见证片台阶；缺射频匹配、背氦、漏率和全片刻蚀均匀性。 |
| IN-05 | 对焦图像和正负一级光路穿过实体光阑，零级光受阻。双轴台与接收器可观察，完整预对准与量测样片交接仍省略。 | 有双轴回零、参考片对焦。两条验收检查的是同一衍射功能的两个分支。缺已知套刻偏差的参考片、实测偏差回读和多点重复性。 |
| TE-06 | 可见双导板、探针挠曲、凸轮、弹簧触点及 FOUP 取片至吸盘。电信号以针尖和信号终点的接触几何表示。 | 测力台和上视相机是模型内的专用工装。独立验证针尖高度、针位、FOUP 上料和压接回路。校准主要覆盖选定针尖，缺多针平面度、接触电阻和温控验收。 |
| WC-07 | 旋转卡盘、喷嘴、隔膜阀、回液和排雾分支有真实开口及多状态流迹。上料动作较简化。 | 校准只做干跑找片心。湿试和隔膜阀关断可分别拦截故障，读数体现出口几何及阀座位置。缺喷口高度、主轴跳动、漏流和湿洗覆盖率。 |
| CT-08 | 同一片可跟踪到八个位置，三根顶针、热板和托叉接触可核验。旋涂膜和显影流水有实体示意，温度过程简化。 | 搬送、涂胶、热板、显影四道装配各有实体总成。校准热板接片与喷口对中，再验曝光接口和显影接片。缺测膜厚的量规、热板温度剖面以及跨设备实际曝光交接。 |
| IM-09 | 离子源、极靴、校正磁铁、法拉第杯、中性拦截及晶圆着点可查。晶圆自动上下料、终端密封与磁体安装细节较少，参考跨设备系列。 | 四道装配能跟踪关键依赖。解析缝束心和出射平行度有独立基准，验收检查收集和着点。缺垂直束角、实际束流和全片剂量分布。 |
| CP-10 | 压环、修整盘、沟槽垫、刷辊及边轮都有独立几何，同一片经托叉交接到刷洗，浆料和清洗路径可跟随。 | 四道装配，两个贴垫接触零位校准。唯一功能验收集中在试片交接和刷洗。缺多方位平面度、载头压力和抛光前后去除量。 |
| PK-11 | 轴、轴承、真空走台、双测高光路、顶针孔和落片点可查。试切与贴装各自使用试件，同一框架跨机转运尚未出现。 | 双刀对射与顶针孔分别校准，再核验两条切槽和一颗裸晶落片。缺槽宽、槽深、崩边、贴装偏角和结合强度的验收。 |
| FT-12 | 料盘升降、取放桥、热靴、触针、冷却快接和卡架可看，两颗样件可追到各自料盘。回测值为模拟设定，部分内构依据系列资料重建。 | 仰视对位和热靴零点各有独立量规。快接与回路位置、分盘均会阻止错误交付。缺参考电阻、真实温度曲线和压接载荷测试。 |

CP-10 的机械细节最高（23），制造验收只有 2 分。ST-01 的制造流程最高（17），因为校准、运输和升轨有专用工位。DP-02、ET-04、IN-05、WC-07 的制造分同为 14。DP-02 和 WC-07 的主要扣分是校准覆盖，ET-04 和 IN-05 的主要扣分是功能验收覆盖。另外 11 台共用通用厂房路线，因此 F6 为 1 分。设备专用工装动作与返工复测记录也是共同缺口。

M5 与 F5 的同分反映当时的共用能力。58 个总成有剖视操作和姿态回归，44 个检查点有可重复读数和故障拦截。车间用同一序列号追踪放行，操作员返工后的持久设备履历是下一轮的缺口。各项试验名称与阈值可在冻结的工序记录和画面对照中核对。[工序记录](http://127.0.0.1:17919/equipment-manufacturing-pre-rework-20261202/workshop-stages.json) · [画面对照](http://127.0.0.1:17919/equipment-manufacturing-pre-rework-20261202/)

## 历史分档

以下 1–5 分用于读取升级前的记录。当时每个方向只有一个总档位。

| 分数 | 机械细节 | 制造真实性 |
| --- | --- | --- |
| 1 | 外壳和一些静态形状 | 只有设备陈列或通用工位 |
| 2 | 能识别主要模块，接口与运动很少可检 | 通用装配路线加一道产品功能展示 |
| 3 | 可看清部分机构运动和部件接合 | 有设备专属装配或接触检查，工装、校准和功能验收还没有连成工作流 |
| 4 | 关键模块、机电接口和工作动作能依公开图纸和模型分别核验 | 有设备专属装配、独立校准和功能测试，使用模型测量，有可重现的失败拦截 |
| 5 | 可与特定型号的尺寸、接口及允差逐项对照 | 有可追溯的实际工艺规程、工装配置和实测验收记录 |

## 升级前逐项评分

以下基线使用原 1440×900 车间截图、原机械剖视及其运行逻辑。剖视模型的工程细节已能说明不少机械原理。11 个车间仍共用同一段装配台到测试台再到交付台的路线。此前的功能检查多以一帧的光路、流路或粒子可见性为通过条件。ST-01 已有单独的试验轨、运输和安装流程。

| 设备 | 机械细节 | 制造真实性 | 基线证据和缺口 |
| --- | --- | --- | --- |
| ST-01 天车 | 4 | 3 | 驱动轮、吊带、钩爪和 FOUP 接合都可看。试验轨和安装区独立，原车间用时间触发放行。没有独立的轨道几何校准和带载验收读数。 |
| DP-02 薄膜沉积 | 4 | 2 | 波纹管、升降转位机构、四工位承载环、双区分气盘和装载锁可观察。车间只看形成膜层和两路流动示意，缺装载锁与转位基准的独立校准。 |
| LI-03 EUV 光刻 | 4 | 2 | 集光、中继、投影镜、独立双台与交接机构已建出。车间只校验光线和曝光狭缝的可见性，未分开验证结构安装、台面和投影基准。 |
| ET-04 等离子刻蚀 | 4 | 2 | 匹配机构、静电吸盘层、边缘环、蝶阀和分层泵叶轮可看。原验收看刻蚀膜层和抽排示意，没有机械阀位或装配基准测试。 |
| IN-05 光学量测 | 4 | 2 | 对焦成像、双轴台、定位、明暗场光路可检查。通过条件是对焦和主光两个显示状态，缺独立参考片标定与测量核验。 |
| TE-06 晶圆探针 | 4 | 3 | FOUP 开门取片、对接凸轮、弹簧接触与探针挠曲有可见几何。原测试能拦截焊盘偏移，仍缺对接基准与通电验收的独立工位。 |
| WC-07 单片清洗 | 4 | 2 | 摆臂、背洗、隔膜阀、回液与排雾几何可追踪。原测试只看三种流迹的启用状态，缺装机后的喷淋或回液校准。 |
| CT-08 涂胶显影 | 3 | 3 | 同片搬送、热板交接和显影薄膜在不同剖视中连续可看，模块内部的基准和配套量规较简化。原终点检查能拦截接片偏移，缺热板与搬送独立验收。 |
| IM-09 离子注入 | 4 | 2 | 离子源、分析磁铁、校正磁铁、末端真空和中性束分支可检查。原通过条件是束斑和中性束示意可见，缺束路校准和独立功能验收。 |
| CP-10 CMP 抛光 | 4 | 2 | 载头分区、修整盘、浆料通路和双面刷辊都有细节。原车间只看双辊反转和供液，没有独立的装配对位、平面或刷辊校准。 |
| PK-11 划片贴装 | 4 | 2 | 气浮主轴、保护罩、冷却喷流、顶针和吸头都可观察。原车间只做湿切试走，缺切割基准与贴装头的独立校准或试件验证。 |
| FT-12 封装终测 | 3 | 3 | 有压接头、测试卡、带液冷的仪器和实物分盘，接口为代表性示意。原验收能拦截坏响应，缺分开标定压头或信号链和验证分选。 |

厂商公开信息支持研发试验线、子系统装配及校验、整机工艺验证这些环节。各设备的公开产品资料和专利支撑机构原理，车间具体排布、时长和验收阈值采用模拟值。[大福洁净试验线](https://www.daifuku.com/company/news/2026/0403_01/) · [ASML 子系统装配和校验](https://www.asml.com/en/company/stories/2020/inside-high-tech-manufacturing) · [东京电子产品实机与工艺图](https://www.tel.com/ir/library/ar/g4alje00000000pq-att/ir2026_chapter1_en.pdf#page=8)

## 前次升级的工序和参考资料

“装配 / 校准 / 测试”计数只统计对应动作与工位。ST-01 的运输和其余车间的锁固交付另计。所有数值均取自模拟模型；例如接触端面间距、角度偏差、轨迹交点，或落进错误料盘的件数。

| 设备 | 装配 / 校准 / 测试 | 实机与图纸依据 |
| --- | --- | --- |
| ST-01 | 3 / 2 / 2 | [大福试验线实图](https://www.daifuku.com/ir/assets/FY2026Q1e_presentation.pdf#page=19) · [村田装载口示教图](https://patents.google.com/patent/JP2015086019A/en) |
| DP-02 | 4 / 1 / 2 | [Lam VECTOR](https://www.lamresearch.com/product/vector-product-family/) · [Lam 晶圆找正和测距](https://patents.google.com/patent/US20220282380A1/en) |
| LI-03 | 3 / 2 / 2 | [ASML NXE 实机](https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe-3600d) · [ASML 中间焦点相机](https://patents.google.com/patent/US8766212B2/en) · [ASML 像面狭缝示意](https://euvlsymposium.lbl.gov/pdf/2006/pres/1ET04%20Groeneveld.pdf#page=5) |
| ET-04 | 3 / 2 / 1 | [Lam Kiyo](https://www.lamresearch.com/product/kiyo-product-family/) · [Lam 静电吸盘剖面](https://patents.google.com/patent/US8520360B2/en) · [VAT 蝶阀图纸及手册](https://www.vatgroup.com/series/butterfly-control-vacuum-valve/61344-PAGE-0001) |
| IN-05 | 3 / 2 / 2 | [ASML YieldStar 1385](https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385) · [ASML 光阑与标定基板图](https://patents.google.com/patent/US7557934B2/en) |
| TE-06 | 3 / 2 / 2 | [TEL Prexa](https://www.tel.com/product/prexa.html) · [TEL 测力台和上视相机图](https://patents.google.com/patent/JP2019110259A/en) |
| WC-07 | 3 / 1 / 2 | [SCREEN SU-3400](https://www.screen.co.jp/spe/en/products/su-3400) · [TEL 回液与排雾剖面](https://patents.google.com/patent/US20240085813A1/en) |
| CT-08 | 4 / 2 / 2 | [TEL LITHIUS](https://www.tel.com/product/lithius.html) · [TEL 顶针与搬运示教](https://patents.google.com/patent/US20260084304A1/en) |
| IM-09 | 4 / 2 / 2 | [Applied Materials VIISta](https://www.appliedmaterials.com/us/en/product-library/viista-trident.html) · [Axcelis 束角与法拉第杯图](https://www.axcelis.com/wp-content/uploads/2019/02/Axcelis_AnglePerformanceControl.pdf#page=2) |
| CP-10 | 4 / 2 / 1 | [Applied Materials Opta CMP](https://www.appliedmaterials.com/us/en/product-library/opta-cmp.html) · [Applied Materials 修整盘图](https://patents.google.com/patent/US8758085B2/en) |
| PK-11 | 3 / 2 / 2 | [DISCO DFD6363](https://www.disco.co.jp/eg/products/dicer/dfd6363.html) · [DISCO 测高图](https://patents.google.com/patent/US6552811B2/en) · [ASM 顶针图](https://patents.google.com/patent/US20210354355A1/en) |
| FT-12 | 3 / 2 / 2 | [Advantest 实机与资料](https://www3.advantest.com/documents/11348/146262/pdf_datasheet_M4871_8.5x11.pdf/de6ee0b4-cc6e-a8ca-4d2c-0442b885877f#page=1) · [Advantest V93000 维护和校准](https://www.advantest.com/en/customer-services/customer-training/onsite-training-na/maintenance-training/v93000/) |

在机械细节上，LI-03 的光源和投影光路可追到实际挂载的传感基准，机柜附件和内部物流仍用代表性结构。制造园区的设备共用厂房建筑，校准项目、安装动作和功能验收各有专属流程。公开参考给出结构和校验原理，原厂装配作业书、精确尺寸、现场实测数据未公开。

## 前次升级的图像与验收证据

前后对照采用同为 1440×900 的真实浏览器画面。ST-01 用首次接盒与离站画面，其余设备用升级前功能示范的静帧和升级后功能验收静帧。升级后画面保留车间自己的工位位置与目标，视角和拍摄时刻随工序变化。对照页另附各台装配和校准截图，点击可查看原图。

生产包的浏览器复测通过。60 个分阶段安装部件组在装入前隐藏，并在装配后的视图里出现。44 个校准和测试点能重复读出结果。逐项注入故障后，直接跳到末尾或倒放再快进都无法交付。桌面和手机还核对了园区按需加载、进入车间、机械剖视返回和继续播放。

制造时间轴从原有 49 道增加到 96 道。发布包的 Chromium 回归验证了 60 个实体总成按阶段出现。44 项测量均在正常路径上通过，逐项注入独立故障时均能拦截。直接拖到末尾和回退后再拖到末尾均不能越过失败工位。另有 58 个机械剖视总成通过装配和运转回归，桌面与手机入口及返回流程通过。

- 基线截图 `output/equipment-workshop-final/`
- 冻结截图与对照页 `output/equipment-manufacturing-pre-rework-20261202/index.html`
- 逐台步骤、模拟读数与阈值 `output/equipment-manufacturing-pre-rework-20261202/workshop-stages.json`
