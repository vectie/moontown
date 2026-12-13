///|
/// src/ui/landmark-studio/web/references.js
#export_name("initialize")
pub fn initialize(_bindings : @bridge.V) -> @bridge.V {
  let v_park : @bridge.V = @bridge.value("https://www.kechuangfuwu.com/")
  let v_photo : @bridge.V = @bridge.value((v_file : @bridge.V) => {
    @bridge.add(
      @bridge.add(v_park, @bridge.value("ueditor/fileupload/file/")),
      v_file,
    )
  })
  let v_bridge_source : @bridge.V = @bridge.add(
    v_park,
    @bridge.value("vue/news?id=7526"),
  )
  let v_aerial : @bridge.V = @bridge.value(
    "https://www.beijing.gov.cn/renwen/bjgk/cpgk/cpfg/202304/W020230403544690157686.jpg",
  )
  let v_aerial_source : @bridge.V = @bridge.value(
    "https://www.beijing.gov.cn/renwen/bjgk/cpgk/cpfg/202304/t20230403_2965742.html",
  )
  let v_center_detail : @bridge.V = @bridge.value(
    "https://www.sohu.com/a/358608273_100004382",
  )
  let v_sohu_photo : @bridge.V = @bridge.value(
    "https://5b0988e595225.cdn.sohucs.com/images/20191205/",
  )
  let v_inspection : @bridge.V = @bridge.value(
    "https://www.szgcyjy.com/menu143/newsDetail/14766.html",
  )
  let v_inspection_photo : @bridge.V = @bridge.value(
    "https://file.bmrb.com.cn/file/upload/2023/01/28/",
  )
  let v_references : @bridge.V = @bridge.object([
    (
      "center",
      @bridge.list([
        @bridge.list([
          @bridge.value("石材格栅、内退玻璃与中庭景观"),
          @bridge.value("细部照片 · 2019 年发布"),
          @bridge.add(
            v_sohu_photo,
            @bridge.value("4b8941fb89cd489cb8076f4f03829914.jpeg"),
          ),
          v_center_detail,
        ]),
        @bridge.list([
          @bridge.value("庭院侧玻璃、横梃与室内绿化"),
          @bridge.value("细部照片 · 2019 年发布"),
          @bridge.add(
            v_sohu_photo,
            @bridge.value("8d5162cd9fba47eeae75c16b1320404e.jpeg"),
          ),
          v_center_detail,
        ]),
        @bridge.list([
          @bridge.value("沿街轴线立面"),
          @bridge.value("实景照片"),
          @bridge.invoke(v_photo, [
            @bridge.value("20240726/1721961738519014567.jpg"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=31")),
        ]),
        @bridge.list([
          @bridge.value("园区鸟瞰"),
          @bridge.value("设计效果图"),
          @bridge.invoke(v_photo, [
            @bridge.value("20240725/1721893738640071636.png"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=31")),
        ]),
        @bridge.list([
          @bridge.value("建筑高度与庭院屋顶"),
          @bridge.value("标注效果图"),
          @bridge.invoke(v_photo, [
            @bridge.value("20190821/1566354187609093039.jpg"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=31")),
        ]),
        @bridge.list([
          @bridge.value("建筑群布局与反向斜视"),
          @bridge.value("设计示意图"),
          @bridge.invoke(v_photo, [
            @bridge.value("20190821/1566353869691079929.jpg"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=31")),
        ]),
      ]),
    ),
    (
      "vision",
      @bridge.list([
        @bridge.list([
          @bridge.value("屋顶边缘绿化与琥珀色幕墙"),
          @bridge.value("细部照片 · 园区运营方"),
          @bridge.invoke(v_photo, [
            @bridge.value("20240725/1721893131158088336.jpg"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=36")),
        ]),
        @bridge.list([
          @bridge.value("塔楼玻璃分格与酒店入口雨篷"),
          @bridge.value("地面照片 · 园区运营方"),
          @bridge.invoke(v_photo, [
            @bridge.value("20240725/1721890845348050943.jpg"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=36")),
        ]),
        @bridge.list([
          @bridge.value("入口广场与橙色立面条带"),
          @bridge.value("实景照片"),
          @bridge.invoke(v_photo, [
            @bridge.value("20240725/1721877653174082537.jpg"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=36")),
        ]),
        @bridge.list([
          @bridge.value("创意办公楼与后方办公塔楼"),
          @bridge.value("实景照片"),
          @bridge.invoke(v_photo, [
            @bridge.value("20240725/1721877554142081908.jpg"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=36")),
        ]),
        @bridge.list([
          @bridge.value("连体建筑平面与屋顶花园"),
          @bridge.value("轴测图"),
          @bridge.invoke(v_photo, [
            @bridge.value("20240725/1721878090189018180.png"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=36")),
        ]),
        @bridge.list([
          @bridge.value("六座楼的组合关系"),
          @bridge.value("设计示意图"),
          @bridge.invoke(v_photo, [
            @bridge.value("20190821/1566375938137062237.jpg"),
          ]),
          @bridge.add(v_park, @bridge.value("vue/parkService/project?id=36")),
        ]),
      ]),
    ),
    (
      "east-bridge",
      @bridge.list([
        @bridge.list([
          @bridge.value("河岸仰视的格栅、边梁与 V 形桥墩"),
          @bridge.value("北京旅游网 · SIPA 摄影（保留版权）"),
          @bridge.value(
            "https://r1.visitbeijing.com.cn/vbj-s/2017/1225/20171225051108793.jpg",
          ),
          @bridge.value("https://s.visitbeijing.com.cn/gallery/7172"),
        ]),
        @bridge.list([
          @bridge.value("从河岸看波浪形轮廓"),
          @bridge.value("实景照片"),
          @bridge.invoke(v_photo, [
            @bridge.value("20220713/1657702803678022077.png"),
          ]),
          v_bridge_source,
        ]),
        @bridge.list([
          @bridge.value("步行通道内部格栅"),
          @bridge.value("实景照片"),
          @bridge.invoke(v_photo, [
            @bridge.value("20220713/1657702803895058089.png"),
          ]),
          v_bridge_source,
        ]),
        @bridge.list([
          @bridge.value("车行桥面与河岸鸟瞰"),
          @bridge.value("政府发布照片"),
          v_aerial,
          v_aerial_source,
        ]),
      ]),
    ),
    (
      "arch-bridge",
      @bridge.list([
        @bridge.list([
          @bridge.value("步道铺装、横向栏杆与拱肋板接缝"),
          @bridge.value("市政工程检查 · 2023 年"),
          @bridge.add(v_inspection_photo, @bridge.value("1674887187558.jpg")),
          v_inspection,
        ]),
        @bridge.list([
          @bridge.value("从河岸看拱肋接缝与深色桥面侧板"),
          @bridge.value("市政工程检查 · 2023 年"),
          @bridge.add(v_inspection_photo, @bridge.value("1674887088490.jpg")),
          v_inspection,
        ]),
        @bridge.list([
          @bridge.value("拱肋厚度与吊杆间距"),
          @bridge.value("实景照片"),
          @bridge.invoke(v_photo, [
            @bridge.value("20220713/1657702803493014474.png"),
          ]),
          v_bridge_source,
        ]),
        @bridge.list([
          @bridge.value("从桥头看内倾拱肋夜景"),
          @bridge.value("实景照片"),
          @bridge.invoke(v_photo, [
            @bridge.value("20220713/1657702803546035447.png"),
          ]),
          v_bridge_source,
        ]),
        @bridge.list([
          @bridge.value("远处拱桥鸟瞰"),
          @bridge.value("政府发布照片"),
          v_aerial,
          v_aerial_source,
        ]),
      ]),
    ),
  ])
  @bridge.object([("references", v_references)])
}
