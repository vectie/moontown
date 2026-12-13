// Generated from src/ui/town-web/references_js/module.mbt by scripts/build-web.mbtx
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0FP36vectie14moontown_2dweb6bridge6global(name) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
}
function _M0FP36vectie14moontown_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [item]);
}
function _M0FP36vectie14moontown_2dweb6bridge4text(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [item]);
}
function _M0FP36vectie14moontown_2dweb6bridge6invoke(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moontown_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p = `${_M0FP36vectie14moontown_2dweb6bridge4text(a)}${_M0FP36vectie14moontown_2dweb6bridge4text(b)}`;
    return _p;
  } else {
    const _p = _M0FP36vectie14moontown_2dweb6bridge6number(a) + _M0FP36vectie14moontown_2dweb6bridge6number(b);
    return _p;
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6object(items) {
  const obj = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind = items.len;
  const _bind$2 = items.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _foreach_element = _bind$2[_];
      const _k = _foreach_element._0;
      const _v = _foreach_element._1;
      _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, _k, _v);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return obj;
}
function _M0FP36vectie14moontown_2dweb6bridge4list(items) {
  return items;
}
function _M0FP36vectie14moontown_2dweb14references__js10initialize(_bindings) {
  const _p = "https://www.kechuangfuwu.com/";
  const v_park = _p;
  const _p$2 = (v_file) => {
    const _p$3 = "ueditor/fileupload/file/";
    return _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$3), v_file);
  };
  const v_photo = _p$2;
  const _p$3 = "vue/news?id=7526";
  const v_bridge_source = _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$3);
  const _p$4 = "https://www.beijing.gov.cn/renwen/bjgk/cpgk/cpfg/202304/W020230403544690157686.jpg";
  const v_aerial = _p$4;
  const _p$5 = "https://www.beijing.gov.cn/renwen/bjgk/cpgk/cpfg/202304/t20230403_2965742.html";
  const v_aerial_source = _p$5;
  const _p$6 = "https://www.sohu.com/a/358608273_100004382";
  const v_center_detail = _p$6;
  const _p$7 = "https://5b0988e595225.cdn.sohucs.com/images/20191205/";
  const v_sohu_photo = _p$7;
  const _p$8 = "https://www.szgcyjy.com/menu143/newsDetail/14766.html";
  const v_inspection = _p$8;
  const _p$9 = "https://file.bmrb.com.cn/file/upload/2023/01/28/";
  const v_inspection_photo = _p$9;
  const _p$10 = "石材格栅、内退玻璃与中庭景观";
  const _p$11 = "细部照片 · 2019 年发布";
  const _p$12 = "4b8941fb89cd489cb8076f4f03829914.jpeg";
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _p$11, _M0FP36vectie14moontown_2dweb6bridge3add(v_sohu_photo, _p$12), v_center_detail]);
  const _p$13 = "庭院侧玻璃、横梃与室内绿化";
  const _p$14 = "细部照片 · 2019 年发布";
  const _p$15 = "8d5162cd9fba47eeae75c16b1320404e.jpeg";
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14, _M0FP36vectie14moontown_2dweb6bridge3add(v_sohu_photo, _p$15), v_center_detail]);
  const _p$16 = "沿街轴线立面";
  const _p$17 = "实景照片";
  const _p$18 = "20240726/1721961738519014567.jpg";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$18]);
  const _p$19 = "vue/parkService/project?id=31";
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$19)]);
  const _p$20 = "园区鸟瞰";
  const _p$21 = "设计效果图";
  const _p$22 = "20240725/1721893738640071636.png";
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$22]);
  const _p$23 = "vue/parkService/project?id=31";
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21, _tmp$5, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$23)]);
  const _p$24 = "建筑高度与庭院屋顶";
  const _p$25 = "标注效果图";
  const _p$26 = "20190821/1566354187609093039.jpg";
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$26]);
  const _p$27 = "vue/parkService/project?id=31";
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$27)]);
  const _p$28 = "建筑群布局与反向斜视";
  const _p$29 = "设计示意图";
  const _p$30 = "20190821/1566353869691079929.jpg";
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$30]);
  const _p$31 = "vue/parkService/project?id=31";
  const _tmp$10 = { _0: "center", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _tmp$4, _tmp$6, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$31)])]) };
  const _p$32 = "屋顶边缘绿化与琥珀色幕墙";
  const _p$33 = "细部照片 · 园区运营方";
  const _p$34 = "20240725/1721893131158088336.jpg";
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$34]);
  const _p$35 = "vue/parkService/project?id=36";
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _p$33, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$35)]);
  const _p$36 = "塔楼玻璃分格与酒店入口雨篷";
  const _p$37 = "地面照片 · 园区运营方";
  const _p$38 = "20240725/1721890845348050943.jpg";
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$38]);
  const _p$39 = "vue/parkService/project?id=36";
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$39)]);
  const _p$40 = "入口广场与橙色立面条带";
  const _p$41 = "实景照片";
  const _p$42 = "20240725/1721877653174082537.jpg";
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$42]);
  const _p$43 = "vue/parkService/project?id=36";
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, _p$41, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$43)]);
  const _p$44 = "创意办公楼与后方办公塔楼";
  const _p$45 = "实景照片";
  const _p$46 = "20240725/1721877554142081908.jpg";
  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$46]);
  const _p$47 = "vue/parkService/project?id=36";
  const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, _p$45, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$47)]);
  const _p$48 = "连体建筑平面与屋顶花园";
  const _p$49 = "轴测图";
  const _p$50 = "20240725/1721878090189018180.png";
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$50]);
  const _p$51 = "vue/parkService/project?id=36";
  const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$48, _p$49, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$51)]);
  const _p$52 = "六座楼的组合关系";
  const _p$53 = "设计示意图";
  const _p$54 = "20190821/1566375938137062237.jpg";
  const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$54]);
  const _p$55 = "vue/parkService/project?id=36";
  const _tmp$22 = { _0: "vision", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _tmp$14, _tmp$16, _tmp$18, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53, _tmp$21, _M0FP36vectie14moontown_2dweb6bridge3add(v_park, _p$55)])]) };
  const _p$56 = "河岸仰视的格栅、边梁与 V 形桥墩";
  const _p$57 = "北京旅游网 · SIPA 摄影（保留版权）";
  const _p$58 = "https://r1.visitbeijing.com.cn/vbj-s/2017/1225/20171225051108793.jpg";
  const _p$59 = "https://s.visitbeijing.com.cn/gallery/7172";
  const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, _p$57, _p$58, _p$59]);
  const _p$60 = "从河岸看波浪形轮廓";
  const _p$61 = "实景照片";
  const _p$62 = "20220713/1657702803678022077.png";
  const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$60, _p$61, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$62]), v_bridge_source]);
  const _p$63 = "步行通道内部格栅";
  const _p$64 = "实景照片";
  const _p$65 = "20220713/1657702803895058089.png";
  const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, _p$64, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$65]), v_bridge_source]);
  const _p$66 = "车行桥面与河岸鸟瞰";
  const _p$67 = "政府发布照片";
  const _tmp$26 = { _0: "east-bridge", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$23, _tmp$24, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([_p$66, _p$67, v_aerial, v_aerial_source])]) };
  const _p$68 = "步道铺装、横向栏杆与拱肋板接缝";
  const _p$69 = "市政工程检查 · 2023 年";
  const _p$70 = "1674887187558.jpg";
  const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$68, _p$69, _M0FP36vectie14moontown_2dweb6bridge3add(v_inspection_photo, _p$70), v_inspection]);
  const _p$71 = "从河岸看拱肋接缝与深色桥面侧板";
  const _p$72 = "市政工程检查 · 2023 年";
  const _p$73 = "1674887088490.jpg";
  const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$71, _p$72, _M0FP36vectie14moontown_2dweb6bridge3add(v_inspection_photo, _p$73), v_inspection]);
  const _p$74 = "拱肋厚度与吊杆间距";
  const _p$75 = "实景照片";
  const _p$76 = "20220713/1657702803493014474.png";
  const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74, _p$75, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$76]), v_bridge_source]);
  const _p$77 = "从桥头看内倾拱肋夜景";
  const _p$78 = "实景照片";
  const _p$79 = "20220713/1657702803546035447.png";
  const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$77, _p$78, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_photo, [_p$79]), v_bridge_source]);
  const _p$80 = "远处拱桥鸟瞰";
  const _p$81 = "政府发布照片";
  const v_references = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$22, _tmp$26, { _0: "arch-bridge", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, _tmp$28, _tmp$29, _tmp$30, _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, _p$81, v_aerial, v_aerial_source])]) }], 4));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "references", _1: v_references }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb14references__js10initialize({});
export const references = townModule["references"];
