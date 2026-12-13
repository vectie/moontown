// Generated from src/ui/town-web/fab_nxe_assemblies_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./fab-assembly-hardware.js?v=1"
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0MPC16double6Double8mod__ffi = (a, b) => (a % b);
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value4null = () => null;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moontown_2dweb6bridge11null__value = _p;
function _M0MPC16string10StringView16lexical__compare(self, other) {
  const self_len = self.end - self.start | 0;
  const other_len = other.end - other.start | 0;
  const min_len = self_len < other_len ? self_len : other_len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < min_len) {
      const x = self.str.charCodeAt(self.start + i | 0);
      const y = other.str.charCodeAt(other.start + i | 0);
      if (x !== y) {
        return x < y ? -1 : 1;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $compare_int(self_len, other_len);
}
function _M0MPC16string6String16lexical__compare(self, other) {
  return _M0MPC16string10StringView16lexical__compare(new _M0TPC16string10StringView(self, 0, self.length), new _M0TPC16string10StringView(other, 0, other.length));
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
}
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, index) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, index);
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, key, args) {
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
function _M0FP36vectie14moontown_2dweb6bridge7entries(item) {
  const items = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [item]);
  const _p$2 = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p$2 <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$3;
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [item]);
}
function _M0FP36vectie14moontown_2dweb6bridge5equal(a, b) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moontown_2dweb6bridge6number(a) === _M0FP36vectie14moontown_2dweb6bridge6number(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "is", [a, b]);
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
function _M0FP36vectie14moontown_2dweb6bridge5truth(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuebE(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [item]);
}
function _M0FP36vectie14moontown_2dweb6bridge6invoke(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moontown_2dweb6bridge3add(a, b) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const _p$2 = `${_M0FP36vectie14moontown_2dweb6bridge4text(a)}${_M0FP36vectie14moontown_2dweb6bridge4text(b)}`;
    return _p$2;
  } else {
    const _p$2 = _M0FP36vectie14moontown_2dweb6bridge6number(a) + _M0FP36vectie14moontown_2dweb6bridge6number(b);
    return _p$2;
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
function _M0FP36vectie14moontown_2dweb6bridge7compare(a, b, op) {
  if (_M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(a) && _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(b)) {
    const order = _M0MPC16string6String16lexical__compare(_M0FP36vectie14moontown_2dweb6bridge4text(a), _M0FP36vectie14moontown_2dweb6bridge4text(b));
    switch (op) {
      case "<": {
        return order < 0;
      }
      case ">": {
        return order > 0;
      }
      case "<=": {
        return order <= 0;
      }
      default: {
        return order >= 0;
      }
    }
  } else {
    const x = _M0FP36vectie14moontown_2dweb6bridge6number(a);
    const y = _M0FP36vectie14moontown_2dweb6bridge6number(b);
    switch (op) {
      case "<": {
        return x < y;
      }
      case ">": {
        return x > y;
      }
      case "<=": {
        return x <= y;
      }
      default: {
        return x >= y;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb24fab__nxe__assemblies__js10initialize(bindings) {
  const v_build_nxe_assemblies = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_parent, arg_1) => {
    const v_stage_a = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "stageA");
    const v_stage_b = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "stageB");
    const v_mask = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "mask");
    const v_upper = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "upper");
    const v_wrist = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "wrist");
    const v_points = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "points");
    const v_mirror_mechanics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$3 = (v_on, v_name, v_indices) => {
      const _p$4 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const v_line = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "line");
        const v_flange = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "flange");
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "plate");
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_indices);
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$2) {
            const item_3675 = _bind$3[_];
            const group_3714 = _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(item_3675));
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_3714, "x");
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_3714, "y");
            const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(group_3714, "z");
            const _p$5 = "body";
            const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.03);
            const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$5, _p$6, _p$7, _p$8, 0.43, 0.32, 0.1]);
            const _p$9 = "steel";
            const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.08);
            const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.091);
            const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$9, _tmp$2, _p$10, _p$11, 0.25, 0.16, 0.061]);
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.113);
            const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.328);
            const _p$14 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [_p$12, _tmp$3, _p$13, 0.19, 0.095, _p$14]);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_indices);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$5) {
            const item_3905 = _bind$6[_];
            const group_3944 = _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(item_3905));
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_3944, "x");
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_3944, "y");
            const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(group_3944, "z");
            const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
            const v_rail_z = _p$5;
            const _p$6 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$6, v_x, v_y, v_rail_z, 0.3, 0.24, 0.074]);
            const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.112);
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, 0.112]));
            const _bind$8 = _bind$7.len;
            const _bind$9 = _bind$7.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$8) {
                const item_4043 = _bind$9[_$2];
                const _p$8 = "steel";
                const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_4043);
                const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.071);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$8, _tmp$4, _p$9, _M0FP36vectie14moontown_2dweb6bridge3add(v_rail_z, 0.1), 0.045, 0.083, 0.31]);
                const _p$10 = "hex";
                const _p$11 = "zinc";
                const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_4043);
                const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.065);
                const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_rail_z, 0.043);
                const _p$12 = "z";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$10, _p$11, _tmp$5, _tmp$6, _tmp$7, 0.018, 0.026, _p$12]);
                const _p$13 = "hex";
                const _p$14 = "zinc";
                const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_4043);
                const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
                const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(v_rail_z, 0.043);
                const _p$16 = "z";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$13, _p$14, _tmp$8, _p$15, _tmp$9, 0.017, 0.026, _p$16]);
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flange, [v_x, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_rail_z, 0.05), 0.072]);
            const _p$8 = "data";
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.12), _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.09), v_rail_z]);
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.2);
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.15);
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_rail_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$6, _p$9]);
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.2);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.15);
            const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [_p$8, 0.014, _tmp$4, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _tmp$9, _p$10])]);
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$5 = (_v__, v_j) => {
          const _p$6 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_j), _M0FP36vectie14moontown_2dweb6bridge6number(2));
          const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$6, 0);
          return _p$7;
        };
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_indices, "filter", [_p$5]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$8) {
            const item_4427 = _bind$9[_];
            const group_4489 = _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(item_4427));
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_4489, "x");
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_4489, "y");
            const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.03);
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.14);
            const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.156);
            const _p$8 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [_p$6, _tmp$4, _p$7, 0.112, 0.095, _p$8]);
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_parent, v_name, _p$4]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_mirror_mechanics.val = _p$3;
    const v_assemblies = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "addAssembly"), "bind", [_M0FP36vectie14moontown_2dweb6bridge11null__value, v_assemblies]);
    const _p$4 = "frame";
    const _p$5 = "机架与隔振";
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.67, _p$6]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([3.4, 2.2, 5.3]);
    const _p$7 = "底部支撑、隔振座和机架连接板。";
    const _p$8 = (v_on) => {
      const _p$9 = "Frame and isolation";
      const _p$10 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "plate");
        const v_screws = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "screws");
        const v_vents = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "vents");
        const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.62);
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _p$12]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$2) {
            const item_381 = _bind$3[_];
            const _p$13 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$13, 0, 0.43, item_381, 5.04, 0.19, 0.16]);
            const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.12);
            const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15, 0.72, 2.12]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$4 = 0;
            while (true) {
              const _$2 = _tmp$4;
              if (_$2 < _bind$5) {
                const item_462 = _bind$6[_$2];
                const _p$16 = "tube";
                const _p$17 = "black";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$16, _p$17, item_462, 0.25, item_381, 0.126, 0.2]);
                const _p$18 = "tube";
                const _p$19 = "steel";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$18, _p$19, item_462, 0.355, item_381, 0.165, 0.052]);
                const _p$20 = "steel";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$20, item_462, 0.133, item_381, 0.39, 0.064, 0.31]);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screws, [item_462, 0.39, _M0FP36vectie14moontown_2dweb6bridge3add(item_381, 0.09), 0.29, 0.12]);
                _tmp$4 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.4);
        const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.38);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14, 1.34, 2.4]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$4 = 0;
        while (true) {
          const _ = _tmp$4;
          if (_ < _bind$5) {
            const item_718 = _bind$6[_];
            const _p$15 = "frame";
            const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.44);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$15, item_718, 1.96, _p$16, 0.114, 2.86, 0.105]);
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.59, 1.3, 2.68, 3.28]));
            const _bind$8 = _bind$7.len;
            const _bind$9 = _bind$7.buf;
            let _tmp$5 = 0;
            while (true) {
              const _$2 = _tmp$5;
              if (_$2 < _bind$8) {
                const item_817 = _bind$9[_$2];
                const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.35);
                const _p$18 = "steel";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [item_718, item_817, _p$17, 0.25, 0.17, _p$18]);
                _tmp$5 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$4 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.55);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, 0.67]);
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 0.73]);
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.04);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, 0.79]), _M0FP36vectie14moontown_2dweb6bridge4list([0.79, 0.81]), _M0FP36vectie14moontown_2dweb6bridge4list([1.55, 0.61])]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$8) {
            const item_977 = _bind$9[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_977, "0");
            const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(item_977, "1");
            const _p$18 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$18, v_x, 0.684, 0.246, v_w, 0.52, 0.09]);
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) - _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
            const _p$20 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [v_x, 0.69, 0.307, _p$19, 0.474, _p$20]);
            const _p$21 = "black";
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$21, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$22), 0.795, 0.343, 0.035, 0.107, 0.032]);
            const _p$23 = "power";
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
            const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
            const _p$25 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$23, _p$25, 0.842, 0.338, 0.065, 0.035, 0.011]);
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vents, [v_x, 0.587, 0.34, _p$26, 3]);
            const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.24]));
            const _bind$11 = _bind$10.len;
            const _bind$12 = _bind$10.buf;
            let _tmp$9 = 0;
            while (true) {
              const _$2 = _tmp$9;
              if (_$2 < _bind$11) {
                const item_1301 = _bind$12[_$2];
                const _p$28 = "body";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$28, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_1301), 0.45, 0.322, 0.051, 0.052, 0.027]);
                _tmp$9 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_parent, _p$9, _p$10]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$4, _p$5, 2, _tmp, _tmp$2, _p$7, _p$8]);
    const _p$9 = "wafer-handler";
    const _p$10 = "晶圆搬运";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.99);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, 1.51, _p$12]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 1.22, 2.85]);
    const _p$14 = "装载口、交换腔、机器人关节和传片叉。";
    const _p$15 = (v_on) => {
      const _p$16 = "Load port and exchange chamber";
      const _p$17 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "plate");
        const v_flange = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "flange");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const v_screws = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "screws");
        const v_line = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "line");
        const v_connectors = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "connectors");
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.12);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [_p$18, 1.18, 0.39, 0.59, 0.48]);
        const _p$19 = "black";
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.12);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$19, _p$20, 1.24, 0.427, 0.4, 0.24, 0.024]);
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.29);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _p$22]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$2) {
            const item_1694 = _bind$3[_];
            const _p$23 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$23, item_1694, 0.997, 0.57, 0.044, 0.039, 0.42]);
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$23 = "body";
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.08);
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.07);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$23, _p$24, 1.41, _p$25, 0.6, 0.59, 0.37]);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.08);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.852);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flange, [_p$26, 1.54, _p$27, 0.159]);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.23);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.855);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flange, [_p$28, 1.24, _p$29, 0.103]);
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.92);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$6 = 0;
        while (true) {
          const _ = _tmp$6;
          if (_ < _bind$5) {
            const item_1898 = _bind$6[_];
            const _p$32 = "steel";
            const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.64);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$32, _p$33, 1.164, item_1898, 0.69, 0.054, 0.071]);
            _tmp$6 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$32 = "tube";
        const _p$33 = "body";
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.08);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$32, _p$33, _p$34, 1.57, _p$35, 0.165, 0.09]);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.08);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screws, [_p$36, 1.13, 0.43, 0.43, 0.31]);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.42);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connectors, [_p$37, 1.01, 0.427, 6, 0.075]);
        const _p$38 = "data";
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.35);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 0.92, 0.33]);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.46);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 0.86, _p$41]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.46);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 1.14, _p$43]);
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.26);
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [_p$38, 0.025, _tmp$7, _tmp$8, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 1.16, _p$45])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_parent, _p$16, _p$17]);
      const _p$18 = "Wafer robot upper drive";
      const _p$19 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const _p$20 = "tube";
        const _p$21 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$20, _p$21, 0, 0.032, 0, 0.09, 0.072]);
        const _p$22 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$22, 0.143, 0.064, 0, 0.23, 0.027, 0.09]);
        const _p$23 = "hex";
        const _p$24 = "zinc";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$23, _p$24, 0.27, 0.054, 0, 0.022, 0.021]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_upper, _p$18, _p$19]);
      const _p$20 = "Wafer robot wrist and grips";
      const _p$21 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const _p$22 = "tube";
        const _p$23 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$22, _p$23, 0, 0.058, 0, 0.057, 0.042]);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.064);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, 0.064]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$2) {
            const item_2567 = _bind$3[_];
            const _p$25 = "black";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$25, 0.39, 0.004, item_2567, 0.072, 0.011, 0.028]);
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_wrist, _p$20, _p$21]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$9, _p$10, 2, _tmp$3, _tmp$4, _p$14, _p$15]);
    const _p$16 = "reticle";
    const _p$17 = "掩模交换与掩模台";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.77);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, 2.94, _p$19]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 0.78, 3.02]);
    const _p$21 = "上层掩模交换仓、导向支架和随扫描移动的掩模框。";
    const _p$22 = (v_on) => {
      const _p$23 = "Reticle handler and guide";
      const _p$24 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "plate");
        const v_flange = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "flange");
        const v_line = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "line");
        const v_screws = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "screws");
        const _p$25 = "frame";
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.21);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$25, _p$26, 2.85, _p$27, 1.74, 0.1, 0.42]);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.54);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29, _p$30]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$2) {
            const item_2897 = _bind$3[_];
            const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [item_2897, 3.02, _p$31, 0.34, 0.22]);
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$8 = 0;
        while (true) {
          const _ = _tmp$8;
          if (_ < _bind$5) {
            const item_2968 = _bind$6[_];
            const _p$33 = "steel";
            const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$33, _p$34, 3.15, item_2968, 1.55, 0.052, 0.064]);
            _tmp$8 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.28);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.92);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34, _p$35, _p$36, 0.18]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$8) {
            const item_3044 = _bind$9[_];
            const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.544);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_screws, [item_3044, 3.14, _p$37, 0.11, 0.045]);
            _tmp$9 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.68);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flange, [_p$37, 2.68, _p$38, 0.126]);
        const _p$39 = "data";
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.78);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.97);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 2.8, _p$41]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.83);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.21);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 3.14, _p$43]);
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.27);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [_p$39, 0.023, _tmp$10, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 3.29, _p$45])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_parent, _p$23, _p$24]);
      const _p$25 = "Scanning mask frame";
      const _p$26 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.26]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$2) {
            const item_3311 = _bind$3[_];
            const _p$28 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$28, item_3311, 0.022, 0, 0.073, 0.084, 0.46]);
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.24]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$8 = 0;
        while (true) {
          const _ = _tmp$8;
          if (_ < _bind$5) {
            const item_3382 = _bind$6[_];
            const _p$29 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$29, 0, 0.021, item_3382, 0.48, 0.075, 0.062]);
            _tmp$8 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.26]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$8) {
            const item_3453 = _bind$9[_];
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.17]));
            const _bind$11 = _bind$10.len;
            const _bind$12 = _bind$10.buf;
            let _tmp$10 = 0;
            while (true) {
              const _$2 = _tmp$10;
              if (_$2 < _bind$11) {
                const item_3479 = _bind$12[_$2];
                const _p$31 = "hex";
                const _p$32 = "zinc";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$31, _p$32, item_3453, 0.071, item_3479, 0.018, 0.023]);
                _tmp$10 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$9 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_mask, _p$25, _p$26]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$16, _p$17, 2, _tmp$5, _tmp$6, _p$21, _p$22]);
    const _p$23 = "illumination";
    const _p$24 = "照明镜组";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([1.05, 2.1, _p$25]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([1.08, 0.63, 3.65]);
    const _p$26 = "集光后的照明镜、调整座和镜架走线。";
    const _p$27 = (v_on) => {
      const _tmp$9 = v_mirror_mechanics.val;
      const _p$28 = "Illuminator mounts";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_on, _p$28, _M0FP36vectie14moontown_2dweb6bridge4list([2, 3, 4, 5])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$23, _p$24, 1, _tmp$7, _tmp$8, _p$26, _p$27]);
    const _p$28 = "projection";
    const _p$29 = "投影镜组";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 1.95, _p$31]);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 0.55, 3.62]);
    const _p$33 = "投影镜、镜架和反射路径。紫线表示不可见的 EUV。";
    const _p$34 = (v_on) => {
      const _tmp$11 = v_mirror_mechanics.val;
      const _p$35 = "Projection mounts";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_on, _p$35, _M0FP36vectie14moontown_2dweb6bridge4list([7, 8, 9, 10, 11, 12])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$28, _p$29, 1, _tmp$9, _tmp$10, _p$33, _p$34]);
    const _p$35 = "stages";
    const _p$36 = "双晶圆台与量测";
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.16);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 1.3, _p$38]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 1.28, 3.24]);
    const _p$40 = "曝光台和量测台共用基座。滑台结构随各自晶圆运动。";
    const _p$41 = (v_on) => {
      const _p$42 = "Dual-stage base and metrology frame";
      const _p$43 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "plate");
        const v_line = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "line");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.17);
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$44, _p$45]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$13 = 0;
        while (true) {
          const _ = _tmp$13;
          if (_ < _bind$2) {
            const item_5090 = _bind$3[_];
            const _p$46 = "frame";
            const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.2);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$46, _p$47, 1.095, item_5090, 2.14, 0.08, 0.1]);
            const _p$48 = "steel";
            const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.2);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$48, _p$49, 1.143, item_5090, 2.11, 0.021, 0.055]);
            let v_i = 0;
            let first_5235 = true;
            while (true) {
              if (first_5235) {
                first_5235 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$50 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 13, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
                break;
              }
              const _p$51 = "hex";
              const _p$52 = "zinc";
              const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.16);
              const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.163);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$51, _p$52, _M0FP36vectie14moontown_2dweb6bridge3add(_p$53, _p$54), 1.16, item_5090, 0.013, 0.018]);
              continue;
            }
            _tmp$13 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.23);
        const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, _p$47]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$14 = 0;
        while (true) {
          const _ = _tmp$14;
          if (_ < _bind$5) {
            const item_5328 = _bind$6[_];
            const _p$48 = "body";
            const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.25);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$48, item_5328, 1.475, _p$49, 0.16, 0.8, 0.16]);
            _tmp$14 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$48 = "frame";
        const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.22);
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.22);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$48, _p$49, 1.9, _p$50, 2.08, 0.105, 0.23]);
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.83);
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.55);
        const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.27);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$51, _p$52, _p$53]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$15 = 0;
        while (true) {
          const _ = _tmp$15;
          if (_ < _bind$8) {
            const item_5456 = _bind$9[_];
            const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.083);
            const _p$55 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [item_5456, 1.87, _p$54, 0.2, 0.126, _p$55]);
            _tmp$15 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$54 = "data";
        const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.78);
        const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$55, 1.84, _p$56]);
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
        const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.4);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$57, 1.94, _p$58]);
        const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
        const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.44);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [_p$54, 0.021, _tmp$16, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, 0.63, _p$60])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_parent, _p$42, _p$43]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([v_stage_a, v_stage_b]), "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$13 = 0;
      while (true) {
        const _ = _tmp$13;
        if (_ < _bind$2) {
          const item_5629 = _bind$3[_];
          const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_5629, "0");
          const v_stage = _M0FP36vectie14moontown_2dweb6bridge3get(item_5629, "1");
          const _p$44 = "Moving wafer table ";
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$44, _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1));
          const _p$45 = (arg_0) => {
            const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
            const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
            const v_connectors = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "connectors");
            const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 0.31]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$15 = 0;
            while (true) {
              const _$2 = _tmp$15;
              if (_$2 < _bind$5) {
                const item_5766 = _bind$6[_$2];
                const _p$47 = "black";
                const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.132);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$47, item_5766, _p$48, 0, 0.12, 0.05, 0.67]);
                const _p$49 = "steel";
                const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$49, item_5766, _p$50, 0, 0.093, 0.027, 0.62]);
                const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
                const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
                const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$51, _p$52, 0.08, 0.24]));
                const _bind$8 = _bind$7.len;
                const _bind$9 = _bind$7.buf;
                let _tmp$16 = 0;
                while (true) {
                  const _$3 = _tmp$16;
                  if (_$3 < _bind$8) {
                    const item_5905 = _bind$9[_$3];
                    const _p$53 = "hex";
                    const _p$54 = "zinc";
                    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.015);
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$53, _p$54, item_5766, _p$55, item_5905, 0.015, 0.016]);
                    _tmp$16 = _$3 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _tmp$15 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
            const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.067);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connectors, [_p$47, _p$48, 0.407, 7, 0.081]);
            let v_p = 0;
            let first_6052 = true;
            while (true) {
              if (first_6052) {
                first_6052 = false;
              } else {
                v_p = _M0FP36vectie14moontown_2dweb6bridge3add(v_p, 1);
                v_p;
              }
              const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 8, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
                break;
              }
              const _p$50 = "brass";
              const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
              const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(0.079);
              const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$51, _p$52);
              const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.108);
              const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$50, _tmp$16, _p$53, _p$54, 0.044, 0.03, 0.057]);
              continue;
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_stage, _tmp$14, _p$45]);
          _tmp$13 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$35, _p$36, 2, _tmp$11, _tmp$12, _p$40, _p$41]);
    const _p$42 = "source";
    const _p$43 = "激光与锡滴光源";
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([1.88, 0.95, _p$44]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.83, 0.95, 2.7]);
    const _p$45 = "激光接口、锡滴发生器、集光镜容器和可见管线。";
    const _p$46 = (v_on) => {
      const _p$47 = "Source vessel and beam delivery";
      const _p$48 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "plate");
        const v_flange = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "flange");
        const v_line = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "line");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const v_connectors = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "connectors");
        const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([1.92, 0.72, _p$49, 0.34]);
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([2.26, 1.24, _p$50, 0.133]);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([1.85, 1.08, 0.16, 0.123]);
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.28);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _tmp$16, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([2.12, 0.91, _p$51, 0.15])]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$18 = 0;
        while (true) {
          const _ = _tmp$18;
          if (_ < _bind$2) {
            const item_6348 = _bind$3[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_6348, "0");
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(item_6348, "1");
            const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_6348, "2");
            const v_r = _M0FP36vectie14moontown_2dweb6bridge3get(item_6348, "3");
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flange, [v_x, v_y, v_z, v_r]);
            _tmp$18 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [1.79, 0.62, _p$52, 0.91, 0.23]);
        const _p$53 = "body";
        const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.02);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$53, 2.23, 0.8, _p$54, 0.4, 0.47, 0.65]);
        const _p$55 = "tube";
        const _p$56 = "steel";
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$55, _p$56, 1.93, 0.64, _p$57, 0.306, 0.1]);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.68, 1.79, 1.9, 2.01]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$19 = 0;
        while (true) {
          const _ = _tmp$19;
          if (_ < _bind$5) {
            const item_6635 = _bind$6[_];
            const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.265);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connectors, [item_6635, 0.66, _p$58, 1, 0.02]);
            _tmp$19 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$58 = "water";
        const _p$59 = "return";
        const _p$60 = "data";
        const _p$61 = "power";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$58, _p$59, _p$60, _p$61]), "entries", []));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$20 = 0;
        while (true) {
          const _ = _tmp$20;
          if (_ < _bind$8) {
            const item_6709 = _bind$9[_];
            const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_6709, "0");
            const v_m = _M0FP36vectie14moontown_2dweb6bridge3get(item_6709, "1");
            const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(2.36);
            const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.074);
            const _p$63 = _tmp$21 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$62);
            const v_x = _p$63;
            const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
            const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 1.18, _p$64]);
            const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
            const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 1.28, _p$65]);
            const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.4);
            const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.92, _p$66]);
            const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
            const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.43);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [v_m, 0.015, _tmp$22, _tmp$23, _tmp$24, _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, 0.52, _p$68])]);
            _tmp$20 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_parent, _p$47, _p$48]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$42, _p$43, 0, _tmp$13, _tmp$14, _p$45, _p$46]);
    const _p$47 = "vacuum";
    const _p$48 = "真空与波纹管";
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.07);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([2.12, 1.63, _p$49]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([1.71, 0.71, 2.95]);
    const _p$50 = "真空隔离阀、法兰、波纹管和压力取样口。";
    const _p$51 = (v_on) => {
      const _p$52 = "Vacuum manifold and valves";
      const _p$53 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const v_line = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "line");
        const v_flange = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "flange");
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "plate");
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([2.29, 0.57, 2.88]), _M0FP36vectie14moontown_2dweb6bridge4list([2.08, 1.42, 2.92]), _M0FP36vectie14moontown_2dweb6bridge4list([1.86, 2.09, 3.18])]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$17 = 0;
        while (true) {
          const _ = _tmp$17;
          if (_ < _bind$2) {
            const item_7083 = _bind$3[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_7083, "0");
            const v_start = _M0FP36vectie14moontown_2dweb6bridge3get(item_7083, "1");
            const v_end = _M0FP36vectie14moontown_2dweb6bridge3get(item_7083, "2");
            const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.16);
            const v_z = _p$54;
            const _p$55 = "steel";
            const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_start, v_z]);
            const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_end, v_z]);
            const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
            const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.42);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [_p$55, 0.048, _tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, v_end, _p$57])]);
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_start, 0.08);
            const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, _p$58]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$21 = 0;
            while (true) {
              const _$2 = _tmp$21;
              if (_$2 < _bind$5) {
                const item_7263 = _bind$6[_$2];
                const _p$59 = "y";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flange, [v_x, item_7263, v_z, 0.085, _p$59]);
                const _p$60 = "body";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$60, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(item_7263, 0.05), _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.08), 0.132, 0.115, 0.182]);
                const _p$61 = "tube";
                const _p$62 = "brass";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$61, _p$62, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(item_7263, 0.111), _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.16), 0.03, 0.073]);
                _tmp$21 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            let v_i = 0;
            let first_7465 = true;
            while (true) {
              if (first_7465) {
                first_7465 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$59 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 12, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
                break;
              }
              const _p$60 = "tube";
              const _p$61 = "body";
              const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3add(v_start, 0.21);
              const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$60, _p$61, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$22, _p$62), v_z, 0.064, 0.012]);
              continue;
            }
            const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_start, v_end)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.26);
            const _p$61 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [v_x, _p$59, _p$60, 0.13, 0.154, _p$61]);
            _tmp$17 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_parent, _p$52, _p$53]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$47, _p$48, 0, _tmp$15, _tmp$16, _p$50, _p$51]);
    const _p$52 = "temperature";
    const _p$53 = "冷却与温控";
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0.47, 0.79, _p$54]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([1.81, 1.65, 4.16]);
    const _p$55 = "后部供回水支路、底部温控接口及软管。";
    const _p$56 = (v_on) => {
      const _p$57 = "Thermal manifold and plumbing";
      const _p$58 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "plate");
        const v_line = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "line");
        const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "cylinder");
        const v_flange = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "flange");
        const _p$59 = "water";
        const _p$60 = "return";
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$59, _p$60]), "entries", []));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$19 = 0;
        while (true) {
          const _ = _tmp$19;
          if (_ < _bind$2) {
            const item_7820 = _bind$3[_];
            const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_7820, "0");
            const v_m = _M0FP36vectie14moontown_2dweb6bridge3get(item_7820, "1");
            const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3add(0.77, _p$61);
            const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
            const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.061);
            const v_z = _M0FP36vectie14moontown_2dweb6bridge3add(_p$62, _p$63);
            const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.58);
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$64, v_y, v_z]);
            const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([1.59, v_y, v_z]);
            const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
            const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3add(0.69, _p$65);
            const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [v_m, 0.026, _tmp$20, _tmp$21, _M0FP36vectie14moontown_2dweb6bridge4list([1.8, _tmp$22, _p$66])]);
            const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.29);
            const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
            const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$67, _p$68, _p$69, 0.24, 0.75, 1.26]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$23 = 0;
            while (true) {
              const _$2 = _tmp$23;
              if (_$2 < _bind$5) {
                const item_7987 = _bind$6[_$2];
                const _p$70 = "hex";
                const _p$71 = "brass";
                const _p$72 = "x";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cylinder, [_p$70, _p$71, item_7987, v_y, v_z, 0.045, 0.057, _p$72]);
                const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([item_7987, v_y, v_z]);
                const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
                const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([item_7987, _p$73, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.12)]);
                const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
                const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
                const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([item_7987, _p$74, _p$75]);
                const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
                const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [v_m, 0.016, _tmp$24, _tmp$25, _tmp$26, _M0FP36vectie14moontown_2dweb6bridge4list([item_7987, _p$76, _p$77])]);
                const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.052);
                const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.216);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flange, [item_7987, _p$78, _p$79, 0.036]);
                _tmp$23 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$19 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.35);
        const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$61, _p$62, 0.3, 1.13]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$20 = 0;
        while (true) {
          const _ = _tmp$20;
          if (_ < _bind$5) {
            const item_8231 = _bind$6[_];
            const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [item_8231, 0.61, _p$63, 0.58, 0.22]);
            const _p$64 = "black";
            const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.117);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$64, item_8231, 0.64, _p$65, 0.062, 0.028, 0.013]);
            _tmp$20 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_parent, _p$57, _p$58]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$52, _p$53, 2, _tmp$17, _tmp$18, _p$55, _p$56]);
    const _p$57 = "controls";
    const _p$58 = "电源、控制与线缆";
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([1.73, 2.61, _p$59]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([1.65, 0.84, 3.9]);
    const _p$60 = "控制柜、模块插接件及电源与数据线束。";
    const _p$61 = (v_on) => {
      const _p$62 = "Control racks and harnesses";
      const _p$63 = (arg_0) => {
        const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "plate");
        const v_connectors = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "connectors");
        const v_line = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "line");
        const v_vents = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "vents");
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.63, 3.18, 0.6]), _M0FP36vectie14moontown_2dweb6bridge4list([1.25, 3.18, 0.56]), _M0FP36vectie14moontown_2dweb6bridge4list([1.89, 3.15, 0.58]), _M0FP36vectie14moontown_2dweb6bridge4list([2.21, 2.46, 0.43]), _M0FP36vectie14moontown_2dweb6bridge4list([2.23, 1.87, 0.4]), _M0FP36vectie14moontown_2dweb6bridge4list([2.23, 1.29, 0.4])]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$21 = 0;
        while (true) {
          const _ = _tmp$21;
          if (_ < _bind$2) {
            const item_8554 = _bind$3[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_8554, "0");
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(item_8554, "1");
            const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(item_8554, "2");
            const _p$64 = "frame";
            const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$64, v_x, v_y, _p$65, v_w, 0.41, 0.43]);
            const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
            const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.95);
            const _p$68 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [v_x, v_y, _p$66, _p$67, 0.38, _p$68]);
            const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.087);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$69, 0.077]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$22 = 0;
            while (true) {
              const _$2 = _tmp$22;
              if (_$2 < _bind$5) {
                const item_8766 = _bind$6[_$2];
                const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
                const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
                const _p$71 = _tmp$23 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$70);
                const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, item_8766);
                const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.641);
                const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.125);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connectors, [_p$71, _tmp$24, _p$72, 6, _p$73]);
                _tmp$22 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.146);
            const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.642);
            const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.79);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vents, [v_x, _tmp$23, _p$70, _p$71, 2]);
            let v_i = 0;
            let first_8883 = true;
            while (true) {
              if (first_8883) {
                first_8883 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$72)) {
                break;
              }
              const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
              const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.33);
              const _p$74 = _tmp$24 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$73);
              const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
              const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$75) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
              const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$74, _p$76);
              const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
              const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
              const v_start = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _p$77, _p$78]);
              let _tmp$26;
              const _p$79 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$79)) {
                const _p$80 = "power";
                _tmp$26 = _p$80;
              } else {
                const _p$80 = "data";
                _tmp$26 = _p$80;
              }
              const _tmp$27 = _tmp$26;
              const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(v_start, _M0FP36vectie14moontown_2dweb6bridge4text(0));
              const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
              const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
              const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$28, _p$80, _p$81]);
              const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_start, _M0FP36vectie14moontown_2dweb6bridge4text(0)), 0.16);
              const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
              const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
              const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$30, _p$82, _p$83]);
              const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_start, _M0FP36vectie14moontown_2dweb6bridge4text(0)), 0.19);
              const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
              const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.51);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [_tmp$27, 0.014, v_start, _tmp$29, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$32, _p$84, _p$85])]);
              continue;
            }
            const _p$72 = "display";
            const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
            const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$73);
            const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.136);
            const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$72, _tmp$24, _tmp$25, _p$74, 0.067, 0.021, 0.014]);
            _tmp$21 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.21);
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$64, 2.02]);
        const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.81);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, 2.28]);
        const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.7);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$22, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([_p$66, 0.83]), _M0FP36vectie14moontown_2dweb6bridge4list([1.95, 0.54])]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$24 = 0;
        while (true) {
          const _ = _tmp$24;
          if (_ < _bind$5) {
            const item_9178 = _bind$6[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_9178, "0");
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(item_9178, "1");
            const _p$67 = "body";
            const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_p$67, v_x, v_y, _p$68, 0.32, 0.25, 0.29]);
            const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
            const _p$70 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_plate, [v_x, v_y, _p$69, 0.295, 0.218, _p$70]);
            const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.105);
            const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.022);
            const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.563);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connectors, [_p$71, _p$72, _p$73, 4, 0.064]);
            let v_i = 0;
            let first_9391 = true;
            while (true) {
              if (first_9391) {
                first_9391 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$74 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$74)) {
                break;
              }
              const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.085);
              const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.083);
              const v_at = _M0FP36vectie14moontown_2dweb6bridge3add(_p$75, _p$76);
              let _tmp$25;
              const _p$77 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 1);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$77)) {
                const _p$78 = "power";
                _tmp$25 = _p$78;
              } else {
                const _p$78 = "data";
                _tmp$25 = _p$78;
              }
              const _tmp$26 = _tmp$25;
              const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.054);
              const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.546);
              const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([v_at, _p$78, _p$79]);
              const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
              const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.521);
              const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([v_at, _p$80, _p$81]);
              const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(v_at) - _M0FP36vectie14moontown_2dweb6bridge6number(0.058);
              const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
              const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
              const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, _p$83, _p$84]);
              const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(v_at) - _M0FP36vectie14moontown_2dweb6bridge6number(0.075);
              const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
              const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.97);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line, [_tmp$26, 0.014, _tmp$27, _tmp$28, _tmp$29, _M0FP36vectie14moontown_2dweb6bridge4list([_p$85, _p$86, _p$87])]);
              continue;
            }
            _tmp$24 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_parent, _p$62, _p$63]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$57, _p$58, 2, _tmp$19, _tmp$20, _p$60, _p$61]);
    return v_assemblies;
  };
  v_build_nxe_assemblies.val = _p$2;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildNxeAssemblies", _1: v_build_nxe_assemblies.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb24fab__nxe__assemblies__js10initialize({"addAssembly": townImport0["addAssembly"]});
export const buildNxeAssemblies = townModule["buildNxeAssemblies"];
