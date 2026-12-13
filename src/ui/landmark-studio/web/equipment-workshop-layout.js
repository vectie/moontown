// Generated from src/ui/town-web/equipment_workshop_layout_js/module.mbt by scripts/build-web.mbtx
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moontown_2dweb6bridge11null__value = _p;
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
}
function _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, name, args);
}
function _M0FP36vectie14moontown_2dweb6bridge6global(name) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
}
function _M0FP36vectie14moontown_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [item]);
}
function _M0FP36vectie14moontown_2dweb6bridge7present(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item);
}
function _M0FP36vectie14moontown_2dweb6bridge3get(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP36vectie14moontown_2dweb6bridge7missing;
}
function _M0FP36vectie14moontown_2dweb6bridge4text(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [item]);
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
function _M0FP36vectie14moontown_2dweb31equipment__workshop__layout__js10initialize(_bindings) {
  const _p$2 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
  const _p$3 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.6);
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$2, _p$3]);
  const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(6);
  const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.6);
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _p$5]);
  const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.8);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _M0FP36vectie14moontown_2dweb6bridge4list([6, _p$6]), _M0FP36vectie14moontown_2dweb6bridge4list([16, 0.2])]);
  const _p$7 = "gas";
  const _p$8 = "roughing";
  const _p$9 = "gas";
  const _tmp$4 = { _0: "DP-02", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8, _p$9, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(15);
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, 0.3]);
  const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
  const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.8);
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _p$12]);
  const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.8);
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([6, _p$13]);
  const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([16, _p$14])]);
  const _p$15 = "isolation";
  const _p$16 = "isolation";
  const _p$17 = "roughing";
  const _tmp$9 = { _0: "LI-03", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
  const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19]);
  const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
  const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.1);
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21]);
  const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.8);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([6, _p$22]);
  const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([16, _p$23])]);
  const _p$24 = "rf";
  const _p$25 = "roughing";
  const _p$26 = "rf";
  const _tmp$14 = { _0: "ET-04", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25, _p$26, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(15);
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.4]);
  const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
  const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29]);
  const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.6);
  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([5, _p$30]), _M0FP36vectie14moontown_2dweb6bridge4list([16, 0.4])]);
  const _p$31 = "isolation";
  const _p$32 = "optics";
  const _p$33 = "optics";
  const _tmp$18 = { _0: "IN-05", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32, _p$33, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
  const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.9);
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35]);
  const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(6);
  const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37]);
  const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.6);
  const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([5, _p$38]);
  const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$19, _tmp$20, _tmp$21, _M0FP36vectie14moontown_2dweb6bridge4list([16, _p$39])]);
  const _p$40 = "thermal";
  const _p$41 = "optics";
  const _p$42 = "rf";
  const _tmp$23 = { _0: "TE-06", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$22, _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, _p$41, _p$42, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
  const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 0.1]);
  const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
  const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, _p$45]);
  const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.9);
  const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([6, _p$46]);
  const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
  const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _tmp$26, _M0FP36vectie14moontown_2dweb6bridge4list([16, _p$47])]);
  const _p$48 = "fluid";
  const _p$49 = "fluid";
  const _p$50 = "dualDrain";
  const _tmp$28 = { _0: "WC-07", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, _M0FP36vectie14moontown_2dweb6bridge4list([_p$48, _p$49, _p$50, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
  const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.5);
  const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$51, _p$52]);
  const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(6);
  const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.8);
  const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, _p$54]);
  const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([6, 0.25]);
  const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.95);
  const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$29, _tmp$30, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([16, _p$55])]);
  const _p$56 = "thermal";
  const _p$57 = "thermal";
  const _p$58 = "dualDrain";
  const _tmp$33 = { _0: "CT-08", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, _p$57, _p$58, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(15);
  const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.9);
  const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, _p$60]);
  const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
  const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.75);
  const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$61, _p$62]);
  const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.9);
  const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$34, _tmp$35, _M0FP36vectie14moontown_2dweb6bridge4list([6, _p$63]), _M0FP36vectie14moontown_2dweb6bridge4list([16, 0.35])]);
  const _p$64 = "beam";
  const _p$65 = "beam";
  const _p$66 = "roughing";
  const _tmp$37 = { _0: "IM-09", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$36, _M0FP36vectie14moontown_2dweb6bridge4list([_p$64, _p$65, _p$66, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
  const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
  const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, _p$68]);
  const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(6);
  const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.7);
  const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$69, _p$70]);
  const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.2);
  const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$38, _tmp$39, _M0FP36vectie14moontown_2dweb6bridge4list([5, _p$71]), _M0FP36vectie14moontown_2dweb6bridge4list([16, 0.15])]);
  const _p$72 = "slurry";
  const _p$73 = "fluid";
  const _p$74 = "slurry";
  const _tmp$41 = { _0: "CP-10", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$40, _M0FP36vectie14moontown_2dweb6bridge4list([_p$72, _p$73, _p$74, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(15);
  const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.7);
  const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$75, _p$76]);
  const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
  const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$77, 0.35]);
  const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.35);
  const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([6, _p$78]);
  const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.5);
  const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$42, _tmp$43, _tmp$44, _M0FP36vectie14moontown_2dweb6bridge4list([16, _p$79])]);
  const _p$80 = "optics";
  const _p$81 = "optics";
  const _p$82 = "dualDrain";
  const _tmp$46 = { _0: "PK-11", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$45, _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, _p$81, _p$82, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) };
  const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
  const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$83, 0.4]);
  const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
  const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.6);
  const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$84, _p$85]);
  const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge4list([5, _p$86]);
  const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.6);
  const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$47, _tmp$48, _tmp$49, _M0FP36vectie14moontown_2dweb6bridge4list([16, _p$87])]);
  const _p$88 = "thermal";
  const _p$89 = "optics";
  const _p$90 = "rf";
  const v_workshop_layouts = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$9, _tmp$14, _tmp$18, _tmp$23, _tmp$28, _tmp$33, _tmp$37, _tmp$41, _tmp$46, { _0: "FT-12", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$50, _M0FP36vectie14moontown_2dweb6bridge4list([_p$88, _p$89, _p$90, _M0FP36vectie14moontown_2dweb6bridge11null__value])]) }], 11));
  const _p$91 = (v_id) => {
    const group_1176 = _M0FP36vectie14moontown_2dweb6bridge3get(v_workshop_layouts, _M0FP36vectie14moontown_2dweb6bridge4text(v_id));
    const v_positions = _M0FP36vectie14moontown_2dweb6bridge3get(group_1176, "0");
    const v_services = _M0FP36vectie14moontown_2dweb6bridge3get(group_1176, "1");
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _p$92 = "assembly";
    const _p$93 = "calibration";
    const _p$94 = "test";
    const _p$95 = "release";
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$92, _p$93, _p$94, _p$95]);
    const _p$96 = (v_kind, v_index) => {
      const group_1320 = _M0FP36vectie14moontown_2dweb6bridge3get(v_positions, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_1320, "0");
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(group_1320, "1");
      return _M0FP36vectie14moontown_2dweb6bridge4list([v_kind, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: v_x }, { _0: "z", _1: v_z }, { _0: "service", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_services, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)) }], 3))]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "map", [_p$96])]);
  };
  const v_workshop_layout = _p$91;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workshopLayout", _1: v_workshop_layout }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb31equipment__workshop__layout__js10initialize({});
export const workshopLayout = townModule["workshopLayout"];
