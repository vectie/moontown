///|
/// Preserve the document and language suffix of each published reference.
fn patent(record : String) -> @bridge.V {
  @bridge.value("https://patents.google.com/patent/" + record)
}

///|
/// src/ui/landmark-studio/web/equipment-cutaway-references.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_machine_references : @bridge.V = @bridge.object([
    (
      "ST-01",
      @bridge.list([
        @bridge.list([
          @bridge.value("Daifuku · Cleanway CLA701 车体与轨道实机"),
          @bridge.value(
            "https://www.daifuku.com/daifuku-square/assets/images/article/000999/innovation09_img002.jpg",
          ),
        ]),
        @bridge.list([
          @bridge.value("Daifuku · HID 接收线圈与轨道供电"),
          @bridge.value(
            "https://www.daifuku.com/solution/technology/wirelesspower/",
          ),
        ]),
        @bridge.list([
          @bridge.value("Entegris · Spectra 晶圆盒外廓尺寸"),
          @bridge.value(
            "https://www.entegris.com/content/dam/product-assets/spectrafoups/datasheet-spectrafoups-A4.pdf#page=1",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "TDK · TAS300 J1 三视图、对接行程与 6 mm 气路",
          ),
          @bridge.value(
            "https://product.tdk.com/info/en/catalog/datasheets/fa_foup_tas300-j1_en.pdf#page=2",
          ),
        ]),
        @bridge.list([
          @bridge.value("Daifuku · 吊带与收放机构"),
          patent("US20240339346A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Murata Machinery · 图 6–9，夹爪、滑槽与缓冲垫",
          ),
          patent("US8579128B2/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Murata Machinery · 吊带厚度、有效卷径与升降量",
          ),
          patent("US20220108905A1/en"),
        ]),
      ]),
    ),
    (
      "DP-02",
      @bridge.list([
        @bridge.list([
          @bridge.value("Novellus · VECTOR 四工位布置"),
          patent("US20030143823A1/en"),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · QSM 公用顶板和喷淋头开孔"),
          patent("US20230420289A1/en"),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · VECTOR 机柜及装载面实机"),
          @bridge.value(
            "https://newsroom.lamresearch.com/virtual-sensor-innovation-for-higher-productivity",
          ),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · 四工位转位与分配盘附图"),
          patent("US20160358808A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Lam Research · 图 2–4，叉臂从下方托起承载环",
          ),
          patent("US20170121819A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Lam Research · 图 35–37，升降转位与波纹管密封",
          ),
          patent("US20240213070A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "升降与旋转机构 · 丝杆、导轨与运动馈通",
          ),
          patent("EP4018473A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Lam Research · 图 2A–3B，独立中央腔与边缘环腔",
          ),
          patent("US20160340781A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Novellus · 图 2、4，单片装载锁与压力交接",
          ),
          patent("US6722835B1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Lam Research · 图 2A–2C，装载锁与真空传送模块",
          ),
          patent("US20090142163A1/en"),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · VECTOR 四工位设备资料"),
          @bridge.value(
            "https://www.lamresearch.com/product/vector-product-family/",
          ),
        ]),
        @bridge.list([
          @bridge.value("NGK · 氮化铝盘、双区电热和顶针孔"),
          patent("WO2025154185A1/en"),
        ]),
        @bridge.list([
          @bridge.value("Watlow · 分区加热与下层走线"),
          patent("US20220338305A1/en"),
        ]),
        @bridge.list([
          @bridge.value("沉积腔顶针机构 · 升降环剖面"),
          patent("US20060156987A1/en"),
        ]),
      ]),
    ),
    (
      "ET-04",
      @bridge.list([
        @bridge.list([
          @bridge.value(
            "Lam 2300 Versys Kiyo · 实机配置中的观察窗与终点检测",
          ),
          @bridge.value(
            "https://tw.caeonline.com/buy/etchers-ashers/lam-research-2300-versys/9301851",
          ),
        ]),
        @bridge.list([
          @bridge.value("光发射检测 · 径向孔、窗口和光纤"),
          patent("US10541184B2/en"),
        ]),
        @bridge.list([
          @bridge.value("Kurt J. Lesker · ISO-F 法兰尺寸表"),
          @bridge.value(
            "https://www.lesker.com/newweb/flanges/flanges_technicalnotes_iso_1.cfm?pgid=0",
          ),
        ]),
        @bridge.list([
          @bridge.value("VAT · 613 蝶阀轴封与驱动"),
          @bridge.value(
            "https://www.vatgroup.com/series/butterfly-control-vacuum-valve/61344-PAGE-0001",
          ),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · 2300 Kiyo 机台实机"),
          @bridge.value(
            "https://newsroom.lamresearch.com/2025-04-16-Lam-Research-Donates-Leading-Edge-Etch-System-to-Accelerate-Nanofabrication-R-D-at-UC-Berkeley",
          ),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · Kiyo 刻蚀系统实机"),
          @bridge.value(
            "https://www.lamresearch.com/product/kiyo-product-family/",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "Lam Research · 图 2–4B，双区绕组与匹配拓扑",
          ),
          patent("US9059678B2/en"),
        ]),
        @bridge.list([
          @bridge.value("Comet · 可变真空电容机械图"),
          @bridge.value(
            "https://comet.tech/getContentAsset/d4d2195f-07cc-4f98-940c-64f14fe160b6/8453dbad-8de3-45d3-9ff0-774682f4f15b/LAMi-Con-Example-data-sheet.pdf?language=en#page=1",
          ),
        ]),
        @bridge.list([
          @bridge.value("Comet · 丝杆、波纹管与活动电极剖面"),
          @bridge.value(
            "https://data.epo.org/publication-server/rest/v1.0/publication-dates/20230531/patents/EP4187565NWA1/document.pdf#page=1",
          ),
        ]),
        @bridge.list([
          @bridge.value("Texas Instruments · Lam 静电吸盘实物剖面"),
          @bridge.value(
            "https://www.plasmetrex.com/ref/applications/2016/Texas%20Instruments%20-%20ESC_Improvement%20-%20apcmReutlingne2016.pdf#page=3",
          ),
        ]),
        @bridge.list([
          @bridge.value("NTK Ceratec · 陶瓷吸盘实物与分层图"),
          @bridge.value(
            "https://www.ceratech.co.jp/wp-content/uploads/2023/03/ESC_E.pdf#page=1",
          ),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · 晶圆背氦双区与液冷底座"),
          patent("US8520360B2/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Lam Research · 图 11A–B，晶圆支撑台与环形密封",
          ),
          patent("WO2026106861A2/en"),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · 静电吸盘与环电极"),
          patent("US20170018411A1/en"),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · 边缘环和冷却结构"),
          patent("US10923380B2/en"),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · 图 1、2A–2C，双层排气槽"),
          patent("US8900398B2/en"),
        ]),
        @bridge.list([
          @bridge.value("Leybold · 图 2.52，涡轮分子泵动叶与静叶"),
          @bridge.value(
            "https://www.leybold.com/en/knowledge/vacuum-fundamentals/vacuum-generation/how-does-a-turbomolecular-pump-work",
          ),
        ]),
        @bridge.list([
          @bridge.value("VAT · 61.3 蝶阀与压力控制示意"),
          @bridge.value(
            "https://www.vatgroup.com/uploads/downloads/file/613_HV_Butterfly_Control_Valve_61332_KEAN_0001_Manual-613_Butterfly_Control_Valve_61332_KEAN_0001_Manual-1140589eb-8.pdf#page=12",
          ),
        ]),
      ]),
    ),
    (
      "LI-03",
      @bridge.list([
        @bridge.list([
          @bridge.value("AGC · EUV 掩模基板的 6 英寸尺寸"),
          patent("JP5136647B2/en"),
        ]),
        @bridge.list([
          @bridge.value("ASML · NXE:3400C 分舱与整机照片"),
          @bridge.value("https://www.euvlitho.com/2019/S1.pdf#page=11"),
        ]),
        @bridge.list([
          @bridge.value("ASML · NXE 开盖照片与光路"),
          @bridge.value(
            "https://www.asml.com/en/products/euv-lithography-systems",
          ),
        ]),
        @bridge.list([
          @bridge.value("ASML · 锡滴整形与双脉冲"),
          @bridge.value(
            "https://www.asml.com/en/technology/lithography-principles/light-and-lasers",
          ),
        ]),
        @bridge.list([
          @bridge.value("ASML · 光源附图，集光镜与中间焦点"),
          patent("US9860966B2/en"),
        ]),
        @bridge.list([
          @bridge.value("ZEISS · 图 2，反射掩模与六面投影镜"),
          patent("US9188771B2/en"),
        ]),
        @bridge.list([
          @bridge.value("ASML · 晶圆台实机与双台架构"),
          @bridge.value(
            "https://www.asml.com/technology/lithography-principles/mechanics-and-mechatronics",
          ),
        ]),
        @bridge.list([
          @bridge.value("ASML · 长短行程台与磁力驱动"),
          patent("EP4752627A1/en"),
        ]),
        @bridge.list([
          @bridge.value("ASML · 机械臂、升降销通孔与陶瓷吸盘"),
          patent("WO2026092957A1/en"),
        ]),
      ]),
    ),
    (
      "IN-05",
      @bridge.list([
        @bridge.list([
          @bridge.value("Entegris · Spectra 三向外廓与装载基准"),
          @bridge.value(
            "https://www.entegris.com/content/dam/product-assets/spectrafoups/datasheet-spectrafoups-A4.pdf#page=2",
          ),
        ]),
        @bridge.list([
          @bridge.value("ASML · YieldStar 1385H 三装载位外形"),
          @bridge.value(
            "https://edge.sitecorecloud.io/asmlnetherlaaea-asmlcom-prd-5369/media/project/asmlcom/asmlcom/asml/images/products/metrology-and-inspection/yieldstar-1385h.png?mw=1200",
          ),
        ]),
        @bridge.list([
          @bridge.value("ASML · 图 3，瞳面光阑与暗场相机"),
          patent("US20160334715A1/en"),
        ]),
        @bridge.list([
          @bridge.value("ASML · YieldStar 500 实机"),
          @bridge.value(
            "https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-500",
          ),
        ]),
        @bridge.list([
          @bridge.value("Nikon · OPTISTATION 实机与狭缝投影规格"),
          @bridge.value(
            "https://www.nikon.com/business/semi/lineup/pdf/OPTISTATION-3200_3100_3000_e.pdf#page=2",
          ),
        ]),
        @bridge.list([
          @bridge.value("Nikon · 图 2，斜入射发射与接收光路"),
          patent("US8111406B2/en"),
        ]),
        @bridge.list([
          @bridge.value("PI · 压电升降台、柔性导向与电容测量"),
          @bridge.value(
            "https://www.physikinstrumente.com/en/products/nanopositioning-piezo-flexure-stages/linear-piezo-flexure-stages/p-733z-high-dynamics-z-nanopositioner-scanner-201270/",
          ),
        ]),
        @bridge.list([
          @bridge.value("PI · 晶圆检测直驱 XY 平台实机"),
          @bridge.value(
            "https://www.pi-usa.us/fileadmin/user_upload/pi_us/files/catalogs/Motion_Control_Electronics-Semiconductor_Test_Inspection_Manufacturing_BRO64-R1-.pdf#page=14",
          ),
        ]),
        @bridge.list([
          @bridge.value("THK · 正交滚子与半行程保持架"),
          @bridge.value(
            "https://tech.thk.com/en/products/pdf/en_a07_002.pdf#page=2",
          ),
        ]),
        @bridge.list([
          @bridge.value("Newport · 滚动膜、气室与阻尼件剖面"),
          @bridge.value(
            "https://www.newport.com/medias/sys_master/npresources/h3a/h25/9954514108446/DS-042104%20BT%20Platform%20Datasheet/DS-042104-BT-Platform-Datasheet.pdf#page=2",
          ),
        ]),
        @bridge.list([
          @bridge.value("ASML · 衍射光瞳数据附图"),
          patent("WO2024160479A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Hitachi High-Tech · 图 2–3，透射边缘传感器与 XY 预对准",
          ),
          patent("JP2010123824A/en"),
        ]),
        @bridge.list([
          @bridge.value("Logosol · 预对准器实机照片"),
          @bridge.value("https://logosolinc.com/prealigners/"),
        ]),
      ]),
    ),
    (
      "TE-06",
      @bridge.list([
        @bridge.list([
          @bridge.value("Nippon Chemi-Con · 300 mm 晶圆与 775 µm 厚度"),
          @bridge.value("https://www.chemi-con.co.jp/en/products/siliconwafer/"),
        ]),
        @bridge.list([
          @bridge.value("TEL · Prexa 装载塔和探针台外观"),
          @bridge.value(
            "https://www.tel.com/news/product/2021/20210830_001.html",
          ),
        ]),
        @bridge.list([
          @bridge.value("TEL · Prexa 台面、探针与温控"),
          @bridge.value("https://www.tel.com/product/prexa.html"),
        ]),
        @bridge.list([
          @bridge.value("图 1–2 · 竖直探针、双导板与过行程"),
          patent("WO2023105553A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Brooks Automation · 图 2-6，前开式装载口、定位销和开门钥匙",
          ),
          @bridge.value(
            "https://www.brooks.com/getmedia/8b4d6e7b-59fd-463d-b0ff-aa9e2c4f325d/606712.pdf#page=66",
          ),
        ]),
        @bridge.list([
          @bridge.value("FOUP 专利附图 · 双凸轮与滑动锁舌"),
          patent("US8833806B2/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Credence Systems · 图 1–3，对接横梁、凸轮与定位孔",
          ),
          patent("US6304092B1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Advantest · 图 1、3–4，弹簧触点模组和信号路径",
          ),
          patent("US12467970B2/en"),
        ]),
        @bridge.list([
          @bridge.value("Advantest · 测试头与探针台的实机装配图"),
          @bridge.value(
            "https://www3.advantest.com/documents/11348/146007/pdf-direct-probe-solution-overview.pdf/147c9a9b-d96d-41eb-aae0-90f7aba2519e#page=1",
          ),
        ]),
      ]),
    ),
    (
      "WC-07",
      @bridge.list([
        @bridge.list([
          @bridge.value("TEL · CELLESTA-i 分类回收与循环供液"),
          @bridge.value(
            "https://www.tel.com/sustainability/report/hq95qj0000001ldj-att/er2014_09.pdf#page=3",
          ),
        ]),
        @bridge.list([
          @bridge.value("TEL · 升降挡液罩与分层回收槽"),
          patent("JP5844681B2/en"),
        ]),
        @bridge.list([
          @bridge.value("TEL · CELLESTA-i 装载口与侧面实机"),
          @bridge.value(
            "https://www.tel.com/product/pv8va20000001ci7-img/pv8va20000001cz0.jpg",
          ),
        ]),
        @bridge.list([
          @bridge.value("SCREEN · 图 4A–5，偏心夹持销和 V 槽"),
          patent("US20140261162A1/en"),
        ]),
        @bridge.list([
          @bridge.value("SCREEN · SU-3400 实机与配置"),
          @bridge.value("https://www.screen.co.jp/spe/en/products/su-3400"),
        ]),
        @bridge.list([
          @bridge.value("TEL · 图 3，喷嘴内的纯水与气体通道"),
          patent("US7803230B2/en"),
        ]),
        @bridge.list([
          @bridge.value("TEL · 喷嘴摆扫与独立背洗流路"),
          patent("US20250046627A1/en"),
        ]),
        @bridge.list([
          @bridge.value("TEL · 背面喷嘴、回液和排雾剖面"),
          patent("US6357457B1/en"),
        ]),
        @bridge.list([
          @bridge.value("CKD · SWD 气控隔膜阀剖面与常闭动作"),
          @bridge.value("https://www.ckd.co.jp/kiki/en/file/22102#page=2"),
        ]),
        @bridge.list([
          @bridge.value(
            "TEL · 图 1、3–4，回液导流环与气液分离挡板",
          ),
          patent("US20240085813A1/en"),
        ]),
        @bridge.list([
          @bridge.value("TEL · 清洗杯的独立环形集液与排气通道"),
          patent("US8042560B2/en"),
        ]),
      ]),
    ),
    (
      "CT-08",
      @bridge.list([
        @bridge.list([
          @bridge.value(
            "LITHIUS Pro Z · Z122477 的实际双喷嘴和排液配置",
          ),
          @bridge.value(
            "https://find-and-update.company-information.service.gov.uk/company/07423954/filing-history/MzQzODE1NDA4NWFkaXF6a2N4/document#page=17",
          ),
        ]),
        @bridge.list([
          @bridge.value("TEL · Pro Z 晶圆背面清洗"),
          @bridge.value(
            "https://euvlsymposium.lbl.gov/pdf/2015/Posters/P-IM-03_Kawakami.pdf#page=1",
          ),
        ]),
        @bridge.list([
          @bridge.value("TEL · 热处理台、顶针、盖板和排气"),
          patent("US20050173396A1/en"),
        ]),
        @bridge.list([
          @bridge.value("TEL · 涂胶显影线的加热与冷却模块"),
          patent("US6475279B1/en"),
        ]),
        @bridge.list([
          @bridge.value("TEL · 热板、顶针和排气附图"),
          patent("US6815647B2/en"),
        ]),
        @bridge.list([
          @bridge.value("TEL · LITHIUS Pro Z 外壳照片"),
          @bridge.value(
            "https://www.tel.com/product/pv8va20000001boh-img/pv8va20000001d6c.jpg",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "TEL · 图 1–4，旋涂杯导流环、集液槽及环形排气",
          ),
          patent("US10699919B2/en"),
        ]),
        @bridge.list([
          @bridge.value("SCREEN · 图 6–7，狭缝显影及逆向冲洗"),
          patent("US6749351B2/en"),
        ]),
      ]),
    ),
    (
      "IM-09",
      @bridge.list([
        @bridge.list([
          @bridge.value("Axcelis · Purion H 双连杆、束线与末端剖面"),
          @bridge.value(
            "https://www.axcelis.com/wp-content/uploads/2019/03/IntroducingThePurionH_Vanderberg_FINAL.pdf",
          ),
        ]),
        @bridge.list([
          @bridge.value("Axcelis · Purion H 实机"),
          @bridge.value(
            "https://www.axcelis.com/products/purion-h-high-current-ion-implantation/",
          ),
        ]),
        @bridge.list([
          @bridge.value("Axcelis · 图 1，离子源实物、进气与狭缝"),
          @bridge.value(
            "https://www.axcelis.com/wp-content/uploads/2024/10/Low_metals_ion_source.pdf#page=2",
          ),
        ]),
        @bridge.list([
          @bridge.value("Varian · 图 1，灯丝、阴极与弧腔反射极"),
          patent("EP1299895B1/en"),
        ]),
        @bridge.list([
          @bridge.value("图 1、2B · 电离轴与侧向引出缝"),
          patent("WO2020123071A1/en"),
        ]),
        @bridge.list([
          @bridge.value("Axcelis · 离子束线与剂量监测"),
          @bridge.value(
            "https://www.axcelis.com/wp-content/uploads/2019/03/Major-Innovations-in-Beamline-Design.pdf#page=3",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "Axcelis · 图 3–4，双轴扫描与两侧法拉第杯",
          ),
          patent("US10395889B2/en"),
        ]),
        @bridge.list([
          @bridge.value("Axcelis · 选质磁铁、弧形束线与拦截挡片"),
          patent("US6670624B1/en"),
        ]),
        @bridge.list([
          @bridge.value("Axcelis · 图 1，扫描磁铁和双段校正磁铁"),
          @bridge.value(
            "https://www.axcelis.com/wp-content/uploads/2023/01/Ion_Implanter_Beam_Optics_Design_Using_Global_Optimization_Techniques.pdf#page=2",
          ),
        ]),
        @bridge.list([
          @bridge.value("Axcelis · 图 3，减速间隙和角度能量筛选"),
          @bridge.value(
            "https://www.axcelis.com/wp-content/uploads/2019/03/IntroducingThePurionH_Vanderberg_FINAL.pdf#page=3",
          ),
        ]),
      ]),
    ),
    (
      "CP-10",
      @bridge.list([
        @bridge.list([
          @bridge.value("Applied Materials · Opta Quad 在位测量"),
          @bridge.value(
            "https://www.appliedmaterials.com/us/en/newsroom/press-releases/062526-applied-materials-introduces-new-systems-accelerate-dram-adv-pkg-ai-chips.html",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "Applied Materials · 固定光学头和随盘观察窗",
          ),
          patent("US6876454B1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Applied Materials · Opta Quad 整机外壳与装载口",
          ),
          @bridge.value(
            "https://appliedmaterials.widen.net/s/g2pvdwrgx6/opta-quad-cmp-rendering",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "Applied Materials · 图 1–3，三分区载头剖面",
          ),
          patent("EP2926365B1/en"),
        ]),
        @bridge.list([
          @bridge.value("Applied Materials · 多区柔性膜载头"),
          patent("US8088299B2/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Applied Materials · 图 1–4，限位环底部斜槽与圆顶",
          ),
          patent("WO2005058545A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Applied Materials · 聚合物磨耗层与刚性背板",
          ),
          patent("US8470125B2/en"),
        ]),
        @bridge.list([
          @bridge.value("Ensinger · PEEK 与 PPS 限位环实物"),
          @bridge.value(
            "https://www.ensingerplastics.com/en/semiconductor/cmp-retaining-rings",
          ),
        ]),
        @bridge.list([
          @bridge.value("Entegris · 斜槽实物与染色浆料实验"),
          @bridge.value(
            "https://nccavs-usergroups.avs.org/wp-content/uploads/CMPUG2009/cmp2009_5wargo.pdf#page=6",
          ),
        ]),
        @bridge.list([
          @bridge.value("Lam Research · 双面刷辊与晶圆旋转边轮"),
          patent("US6425158B2/en"),
        ]),
        @bridge.list([
          @bridge.value("图 1–3 · 中空刷轴供液剖面"),
          patent("US5806126A/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "EBARA · 图 4–6，球面轴承、传扭销与弹簧",
          ),
          patent("US20100190417A1/en"),
        ]),
        @bridge.list([
          @bridge.value("3M · 环面金刚石修整盘实物"),
          @bridge.value(
            "https://multimedia.3m.com/mws/media/974538O/3m-tm-diamond-pad-conditioner-a2812.pdf#page=1",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "Applied Materials · 多喷嘴供浆、冲洗及末端斜喷",
          ),
          patent("WO2010051284A2/en"),
        ]),
      ]),
    ),
    (
      "PK-11",
      @bridge.list([
        @bridge.list([
          @bridge.value(
            "哈尔滨工业大学（深圳） · AD830 Plus 购置配置及引线框范围",
          ),
          @bridge.value(
            "https://zhengxin-pub.cdn.bcebos.com/tender/8eba453df2582c55c8ff070d35af96c6/%E9%99%84%E4%BB%B61%EF%BC%9A%E5%93%88%E5%B0%94%E6%BB%A8%E5%B7%A5%E4%B8%9A%E5%A4%A7%E5%AD%A6%EF%BC%88%E6%B7%B1%E5%9C%B3%EF%BC%89%E5%85%A8%E8%87%AA%E5%8A%A8%E5%9B%BA%E6%99%B6%E6%9C%BA%E9%87%87%E8%B4%AD%E5%90%88%E5%90%8C.pdf#page=18",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "AD830 Plus · 同型号装载端及打开后的实机照片",
          ),
          @bridge.value(
            "https://caeonline.com/buy/die-attachers/asm-ad-830-plus/9355620",
          ),
        ]),
        @bridge.list([
          @bridge.value("DISCO · DFD6363 自动换刀选件与原厂剖视图"),
          @bridge.value(
            "https://discochina.com/products/catalog/pdf/dfd6363.pdf",
          ),
        ]),
        @bridge.list([
          @bridge.value("DISCO · DFD6363 机内换刀选件实机近照"),
          @bridge.value(
            "https://disco.co.jp/eg/products/dicer/img/dfd6363_1.jpg",
          ),
        ]),
        @bridge.list([
          @bridge.value("ASMPT AD830 Plus · 同型号吸嘴和固晶头近照"),
          @bridge.value(
            "https://cdn.caeonline.com/images/asm_ad-830-plus_7494675.webp",
          ),
        ]),
        @bridge.list([
          @bridge.value("ASMPT AD830 Plus · 同一台设备的维修舱近照"),
          @bridge.value(
            "https://cdn.caeonline.com/images/asm_ad-830-plus_7494673.jpg",
          ),
        ]),
        @bridge.list([
          @bridge.value("DISCO · 每轴六个备刀位与选件照片"),
          @bridge.value(
            "https://www.discousa.com/jp/ir/movie/doc/E_Tech_Briefing_2023.pdf#page=18",
          ),
        ]),
        @bridge.list([
          @bridge.value("DISCO · DTF2‑12 贴膜框尺寸"),
          @bridge.value(
            "https://www-hq.disco.co.jp/eg/products/related/tapeframe.html",
          ),
        ]),
        @bridge.list([
          @bridge.value("DISCO · DFD6363 料匣、双搬送臂与预对准"),
          @bridge.value(
            "https://www.disco.co.jp/eg/products/dicer/img/dfd6363_3.png",
          ),
        ]),
        @bridge.list([
          @bridge.value("DISCO · 非接触式刀尖测高照片"),
          @bridge.value(
            "https://www.disco.co.jp/jp/products/dicer/dfd6363.html",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "犹他大学纳米中心 · DISCO 走台与贴膜框架实机",
          ),
          @bridge.value(
            "https://www.nanofab.utah.edu/assets/svn/__svn__/equipment/public/packaging/dicing/disco-dad641/SOP/Disco%2BDAD641%2BSOP/Disco%2BDAD641%2BSOP.pdf#page=4",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "DISCO · 图 2–3，多孔盘、贴膜与真空通路",
          ),
          patent("JP2024145232A/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "DISCO · 图 3–4，旋转密封、轴承与直驱电机",
          ),
          patent("JP6726473B2/en"),
        ]),
        @bridge.list([
          @bridge.value("DISCO · 图 2、7，框架压爪与定位"),
          patent("JP3424052B2/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "DISCO · 图 4–5，发射端、接收端与刀片通槽",
          ),
          patent("US6552811B2/en"),
        ]),
        @bridge.list([
          @bridge.value("DISCO · 图 1，气浮轴承、电机与刀片法兰"),
          patent("JP2000046054A/en"),
        ]),
        @bridge.list([
          @bridge.value("DISCO · 图 2–3，气封、转轴与夹刀法兰"),
          patent("JP2016004811A/en"),
        ]),
        @bridge.list([
          @bridge.value("东京精密 · 图 3，刀刃供液与两面冷却"),
          patent("US20020158158A1/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "ASM · 图 3、4C，四角顶针、真空托台与吸嘴",
          ),
          patent("EP1429372A1/en"),
        ]),
        @bridge.list([
          @bridge.value("ASMPT · AD830 Plus 旋转贴装头与实机"),
          @bridge.value(
            "https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/",
          ),
        ]),
      ]),
    ),
    (
      "FT-12",
      @bridge.list([
        @bridge.list([
          @bridge.value("MultiLane · AT93000 对接外廓尺寸"),
          @bridge.value(
            "https://www.multilaneinc.com/img/solutions/ATE-Twinning-Frame-Site-Preparation.pdf#page=7",
          ),
        ]),
        @bridge.list([
          @bridge.value("MultiLane · AT93000 卡匣、弹针段和负载板"),
          @bridge.value(
            "https://www.multilaneinc.com/img/solutions/AT93000-System-User-Guide-rev0.9.4.pdf#page=5",
          ),
        ]),
        @bridge.list([
          @bridge.value("Advantest · V93000 实机、通道卡与水冷架构"),
          @bridge.value(
            "https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "Teradyne · 可换仪器卡、液冷和器件接口板",
          ),
          @bridge.value("https://www.teradyne.com/products/ultraflex/"),
        ]),
        @bridge.list([
          @bridge.value("Teradyne · 供回液歧管与测试卡快接"),
          patent("WO2014105242A1/en"),
        ]),
        @bridge.list([
          @bridge.value("CPC · 快接两端阀门和断开止流"),
          @bridge.value(
            "https://www.cpcworldwide.com/Portals/0/Downloadable-Content/TRM/Literature/Catalogs/CPC-Everis-Liquid-Cooling-Catalog.pdf#page=27",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "Yamaichi Electronics · 图 7–9，弹簧触针压接焊球",
          ),
          patent("US9105994B2/en"),
        ]),
        @bridge.list([
          @bridge.value("Advantest · 换型套件、插座导向和压头"),
          @bridge.value(
            "https://www.advantest.com/en/products/component-test-system/test-handler/change-kit/",
          ),
        ]),
        @bridge.list([
          @bridge.value("Advantest · M4871 温控与分选"),
          @bridge.value(
            "https://www3.advantest.com/documents/11348/146262/pdf_datasheet_M4871_8.5x11.pdf/de6ee0b4-cc6e-a8ca-4d2c-0442b885877f#page=2",
          ),
        ]),
        @bridge.list([
          @bridge.value("Advantest · M4872 压接与主动温控"),
          @bridge.value(
            "https://www.advantest.com/en/products/component-test-system/test-handler/m4872/",
          ),
        ]),
        @bridge.list([
          @bridge.value(
            "Delta Design · 图 3–7，交错逆流冷槽、加热片与测温",
          ),
          patent("US7355428B2/en"),
        ]),
        @bridge.list([
          @bridge.value(
            "Micron · 图 1–3，料盘堆栈、挡爪和升降台",
          ),
          patent("US6866470B2/en"),
        ]),
      ]),
    ),
  ])
  @bridge.object([("machineReferences", v_machine_references)])
}
