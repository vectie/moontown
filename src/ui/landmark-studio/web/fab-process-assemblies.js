// Generated from src/ui/town-web/fab_process_assemblies_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb6bridge9defaulted(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : item;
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
function _M0FP36vectie14moontown_2dweb28fab__process__assemblies__js10initialize(bindings) {
  const v_motor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rail = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_chuck = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_manifold = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rack = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_builders = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_process_assemblies = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_k, v_x, v_y, v_z, v_r) => {
    const _p$3 = "tube";
    const _p$4 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$3, _p$4, v_x, v_y, v_z, v_r, 0.17]);
    const _p$5 = "tube";
    const _p$6 = "steel";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.106);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.83);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$5, _p$6, v_x, _tmp, v_z, _p$7, 0.052]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.137);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [v_x, _tmp$2, v_z, _p$8, 8]);
    let v_i = 0;
    let first_378 = true;
    while (true) {
      if (first_378) {
        first_378 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 7, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        break;
      }
      const _p$10 = "tube";
      const _p$11 = "body";
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.072);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$12, _p$13);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(1.04);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$10, _p$11, v_x, _tmp$3, v_z, _p$14, 0.008]);
      continue;
    }
    const _p$9 = "black";
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$9, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$10), v_y, v_z, 0.079, 0.11, 0.083]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_motor.val = _p$2;
  const _p$3 = (v_k, v_x, v_y, v_z, v_length) => {
    const _p$4 = "frame";
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$4, v_x, _p$5, v_z, 0.105, 0.085, v_length]);
    const _p$6 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$6, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.016), v_z, 0.063, 0.027, v_length]);
    let v_i = 0;
    let first_627 = true;
    while (true) {
      if (first_627) {
        first_627 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 8, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
        break;
      }
      const _p$8 = "hex";
      const _p$9 = "zinc";
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.035);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(9);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) - _M0FP36vectie14moontown_2dweb6bridge6number(0.445);
      const _p$12 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$8, _p$9, v_x, _tmp, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$12), 0.012, 0.016]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_rail.val = _p$3;
  const _p$4 = (v_k, v_x, v_y, v_z, v_r) => {
    const _p$5 = "tube";
    const _p$6 = "steel";
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$5, _p$6, v_x, _p$7, v_z, v_r, 0.06]);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.88);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [v_x, v_y, v_z, _p$8, 12]);
    let v_i = 0;
    let first_825 = true;
    while (true) {
      if (first_825) {
        first_825 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        break;
      }
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_a = _p$11;
      const _p$12 = "zinc";
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.74);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$14);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.005);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.74);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$12, _tmp, _p$15, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$17), 0.037, 0.023, 0.034]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_chuck.val = _p$4;
  const _p$5 = (v_k, v_material, v_x, v_y, v_z, v_ports, v_spacing) => {
    const _p$6 = "body";
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_ports) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spacing);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$9);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_ports) - _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spacing);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$6, _tmp, v_y, v_z, _p$11, 0.121, 0.19]);
    let v_i = 0;
    let first_1084 = true;
    while (true) {
      if (first_1084) {
        first_1084 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_ports, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        break;
      }
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spacing);
      const v_at = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$13);
      const _p$14 = "hex";
      const _p$15 = "brass";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$14, _p$15, v_at, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.082), v_z, 0.041, 0.05]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [v_at, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.103), 0.037]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([v_at, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.103), v_z]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([v_at, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.23), v_z]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.23);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [v_material, 0.014, _tmp$2, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge4list([v_at, _tmp$4, _p$16])]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_manifold.val = _p$5;
  const _p$6 = (v_k, v_x, v_y, v_z, v_width, v_rows, v_columns) => {
    const _p$7 = "frame";
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_rows) * _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$7, v_x, v_y, v_z, v_width, _M0FP36vectie14moontown_2dweb6bridge3add(_p$8, 0.065), 0.24]);
    let v_i = 0;
    let first_1392 = true;
    while (true) {
      if (first_1392) {
        first_1392 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_rows, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        break;
      }
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_rows) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) - _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) * _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
      const v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$13);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.13);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.039);
      const _p$15 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [v_x, v_row, _tmp, _p$14, 0.143, _p$15]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _p$17 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.177);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.6);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) / _M0FP36vectie14moontown_2dweb6bridge6number(v_columns);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$17, v_row, _tmp$3, v_columns, _p$19]);
      const _p$20 = "display";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$20, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$21), v_row, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.177), 0.039, 0.022, 0.015]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_rack.val = _p$6;
  const _p$7 = (v_id, v_base, arg_2) => {
    const v_anchors = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_assemblies = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_builders.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_id), [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "addAssembly"), "bind", [_M0FP36vectie14moontown_2dweb6bridge11null__value, v_assemblies]), v_base, v_anchors]);
    return v_assemblies;
  };
  v_build_process_assemblies.val = _p$7;
  const _p$8 = (v_add, v_base, arg_2) => {
    const v_lift = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "lift");
    const v_fork = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "fork");
    const v_transfer = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "transfer");
    const _p$9 = "load";
    const _p$10 = "入库与吊具";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, 1.96, _p$12]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 1, 3.3]);
    const _p$14 = "来料检测挡块、卷带轴与吊具壳体。";
    const _p$15 = (v_on) => {
      const _p$16 = "Receiving and carrier sensors";
      const _p$17 = (v_k) => {
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
        const _p$20 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$18, 1, _p$19, 0.77, 0.21, _p$20]);
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.04);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.237);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$21, 0.998, _p$22, 8, 0.083]);
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.16);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$2) {
            const item_1934 = _bind$3[_];
            const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_1934, 1.36, _p$25, 0.16, 0.26]);
            const _p$26 = "display";
            const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.503);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$26, item_1934, 1.42, _p$27, 0.058, 0.043, 0.022]);
            const _p$28 = "data";
            const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([item_1934, 1.3, _p$29]);
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([item_1934, 1.09, _p$30]);
            const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$28, 0.02, _tmp$4, _tmp$5, _M0FP36vectie14moontown_2dweb6bridge4list([item_1934, 0.79, _p$31])]);
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$16, _p$17]);
      const _p$18 = "Hoist casing and spool";
      const _p$19 = (v_k) => {
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 0.2]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$2) {
            const item_2209 = _bind$3[_];
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [item_2209, 2.49, 0.33, 0.076]);
            const _p$21 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_2209, 2.41, 0.23, 0.22, 0.12, _p$21]);
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_transfer, _p$18, _p$19]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$9, _p$10, 0, _tmp, _tmp$2, _p$14, _p$15]);
    const _p$16 = "lift";
    const _p$17 = "升降导轨与滑台";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, 1.69, _p$19]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 1.11, 3.35]);
    const _p$21 = "双导轨、限位座、滑块与线缆拖链。";
    const _p$22 = (v_on) => {
      const _p$23 = "Lift guides and limits";
      const _p$24 = (v_k) => {
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.17);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$25, _p$26]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$2) {
            const item_2487 = _bind$3[_];
            const _p$27 = "steel";
            const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.98);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$27, item_2487, 1.82, _p$28, 0.047, 2.39, 0.048]);
            let v_i = 0;
            let first_2580 = true;
            while (true) {
              if (first_2580) {
                first_2580 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 11, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
                break;
              }
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.216);
              const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(0.66, _p$30);
              const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.017);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_2487, _tmp$6, _p$31, 0.121, 0.097]);
              continue;
            }
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$6 = v_motor.val;
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.99);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_k, _p$27, 2.87, _p$28, 0.115]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$23, _p$24]);
      const _p$25 = "Travelling carriage";
      const _p$26 = (v_k) => {
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.39]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$2) {
            const item_2748 = _bind$3[_];
            const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.03);
            const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
            const _p$30 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_2748, _p$28, _p$29, 0.15, 0.14, _p$30]);
            const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.065);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [item_2748, _p$31, 0.23, 0.056]);
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        let v_i = 0;
        let first_2880 = true;
        while (true) {
          if (first_2880) {
            first_2880 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 8, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            break;
          }
          const _p$29 = "data";
          const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
          const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.043);
          const _p$33 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$32);
          const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$29, _p$30, _p$33, _p$34, 0.05, 0.035, 0.071]);
          continue;
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_lift, _p$25, _p$26]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$16, _p$17, 1, _tmp$3, _tmp$4, _p$21, _p$22]);
    const _p$23 = "fork";
    const _p$24 = "伸缩叉与入位导向";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 2.16, _p$26]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.38, 0.87, 3.18]);
    const _p$27 = "伸缩叉、滑条和密封盒承托面。";
    const _p$28 = (v_on) => {
      const _p$29 = "Telescoping fork";
      const _p$30 = (v_k) => {
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.13]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$2) {
            const item_3089 = _bind$3[_];
            const _p$32 = "steel";
            const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$32, 0.04, _p$33, item_3089, 0.75, 0.042, 0.064]);
            const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
            const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35, 0.13, 0.3]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$8 = 0;
            while (true) {
              const _$2 = _tmp$8;
              if (_$2 < _bind$5) {
                const item_3175 = _bind$6[_$2];
                const _p$36 = "hex";
                const _p$37 = "zinc";
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$36, _p$37, item_3175, 0.041, item_3089, 0.015, 0.012]);
                const _p$38 = "tube";
                const _p$39 = "body";
                const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
                const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(item_3089, 0.042);
                const _p$41 = "z";
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$38, _p$39, item_3175, _p$40, _tmp$9, 0.026, 0.024, _p$41]);
                _tmp$8 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$36 = "black";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$36, 0.34, 0.042, item_3089, 0.11, 0.016, 0.075]);
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_fork, _p$29, _p$30]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$23, _p$24, 2, _tmp$5, _tmp$6, _p$27, _p$28]);
    const _p$29 = "shelves";
    const _p$30 = "货架与在位检测";
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.93);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.61, 2.15, _p$31]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.65, 1.05, 3.5]);
    const _p$32 = "四层货位支架、线束和每层的在位传感器。";
    const _p$33 = (v_on) => {
      const _p$34 = "Storage slots and sensors";
      const _p$35 = (v_k) => {
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.93, 1.53, 2.13, 2.73]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$2) {
            const item_3544 = _bind$3[_];
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.23, 1]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$10 = 0;
            while (true) {
              const _$2 = _tmp$10;
              if (_$2 < _bind$5) {
                const item_3590 = _bind$6[_$2];
                const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3544) - _M0FP36vectie14moontown_2dweb6bridge6number(0.095);
                const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
                const _p$38 = "steel";
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_3590, _p$36, _p$37, 0.19, 0.14, _p$38]);
                const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(item_3544, 0.073);
                const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.2);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_3590, _tmp$11, _p$39, 0.147, 0.113]);
                const _p$40 = "black";
                const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(item_3544, 0.08);
                const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.537);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$40, item_3590, _tmp$12, _p$41, 0.071, 0.065, 0.054]);
                const _p$42 = "display";
                const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(item_3544, 0.096);
                const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.498);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$42, item_3590, _tmp$13, _p$43, 0.043, 0.018, 0.011]);
                const _p$44 = "data";
                const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(item_3544, 0.055);
                const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
                const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([item_3590, _tmp$14, _p$45]);
                const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(item_3544, 0.03);
                const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.33);
                const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([item_3590, _tmp$16, _p$46]);
                const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(item_3544, 0.03);
                const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.33);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$44, 0.012, _tmp$15, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([1.32, _tmp$18, _p$47])]);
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
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$34, _p$35]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$29, _p$30, 2, _tmp$7, _tmp$8, _p$32, _p$33]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp = { _0: "ST-01", _1: _p$8 };
  const _p$9 = (v_add, v_base, arg_2) => {
    const v_rotor = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "rotor");
    const v_heads = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "heads");
    const v_sites = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "sites");
    const _p$10 = "transfer";
    const _p$11 = "装载口与隔离阀";
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, 1.43, _p$13]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([0.38, 0.86, 2.9]);
    const _p$14 = "隔离阀驱动、门框密封与装载缓冲区。";
    const _p$15 = (v_on) => {
      const _p$16 = "Load lock and slit valve";
      const _p$17 = (v_k) => {
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
        const _p$19 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$18, 1.42, 0.06, 0.73, 0.5, _p$19]);
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.22);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$20, 1.38, 0.106, 7, 0.084]);
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.06);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _p$22]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$4 = 0;
        while (true) {
          const _ = _tmp$4;
          if (_ < _bind$2) {
            const item_4204 = _bind$3[_];
            const _p$23 = "zinc";
            const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$23, _p$24, 1.52, item_4204, 0.095, 0.62, 0.071]);
            const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_p$25, 1.72, item_4204, 0.058]);
            _tmp$4 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.09);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$5) {
            const item_4333 = _bind$6[_];
            const _tmp$6 = v_rail.val;
            const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_k, item_4333, 1.11, _p$25, 0.83]);
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$25 = "data";
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.98);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 1.38, 0.07]);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.19);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.87, 0.03]);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.19);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.23);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$25, 0.02, _tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.87, _p$29])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$16, _p$17]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$10, _p$11, 0, _tmp$2, _tmp$3, _p$14, _p$15]);
    const _p$16 = "rotor";
    const _p$17 = "四工位转位盘";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.57, 1.24, _p$18]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0.58, 1.1, 3.1]);
    const _p$19 = "固定驱动带动转盘和四个承片座依次转位。";
    const _p$20 = (v_on) => {
      const _p$21 = "Fixed indexing drive";
      const _p$22 = (v_k) => {
        const _tmp$6 = v_motor.val;
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_k, 0.57, 1.012, _p$23, 0.22]);
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$21, _p$22]);
      const _p$23 = "Indexing table and carrier seats";
      const _p$24 = (v_k) => {
        const _p$25 = "tube";
        const _p$26 = "steel";
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$25, _p$26, 0, _p$27, 0, 0.091, 0.118]);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_sites);
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$6 = 0;
        while (true) {
          const _ = _tmp$6;
          if (_ < _bind$2) {
            const item_4747 = _bind$3[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_4747, "0");
            const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_4747, "1");
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_chuck.val, [v_k, v_x, 0.1, v_z, 0.311]);
            const _p$28 = "frame";
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(0.57);
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.079);
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.57);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$28, _p$29, _p$30, _p$31, 0.123, 0.11, 0.12]);
            const _p$32 = "data";
            const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.113);
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$33, 0]);
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
            const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.113);
            const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35, _p$36]);
            const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$32, 0.015, _tmp$7, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _p$37, v_z])]);
            _tmp$6 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_rotor, _p$23, _p$24]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$16, _p$17, 1, _tmp$4, _tmp$5, _p$19, _p$20]);
    const _p$21 = "heads";
    const _p$22 = "气体分配与反应头";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.57, 1.79, _p$23]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.42, 0.82, 3.1]);
    const _p$24 = "四个气体分配头的腔盖、分段进气和固定螺栓。";
    const _p$25 = (v_on) => {
      const _p$26 = "Four gas distribution heads";
      const _p$27 = (v_k) => {
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_sites);
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$8 = 0;
        while (true) {
          const _ = _tmp$8;
          if (_ < _bind$2) {
            const item_5104 = _bind$3[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_5104, "0");
            const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_5104, "1");
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [v_x, 0.061, v_z, 0.265, 12]);
            const _p$28 = "y";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [v_x, 0.146, v_z, 0.111, _p$28]);
            const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.12]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$9 = 0;
            while (true) {
              const _$2 = _tmp$9;
              if (_$2 < _bind$5) {
                const item_5216 = _bind$6[_$2];
                const _p$30 = "water";
                const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_5216), 0.069, v_z]);
                const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_5216), 0.2, v_z]);
                const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_5216);
                const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$30, 0.017, _tmp$10, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, 0.2, _p$31])]);
                _tmp$9 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$30 = "body";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$30, v_x, 0.065, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.25), 0.12, 0.092, 0.082]);
            _tmp$8 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_heads, _p$26, _p$27]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$21, _p$22, 1, _tmp$6, _tmp$7, _p$24, _p$25]);
    const _p$26 = "services";
    const _p$27 = "腔体、抽气与水路";
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.61, 0.98, _p$28]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.8, 1.23, 3.28]);
    const _p$29 = "共用腔体底座、排气总管和值守接口。";
    const _p$30 = (v_on) => {
      const _p$31 = "Shared vessel services";
      const _p$32 = (v_k) => {
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0.57, 1.188, _p$33, 0.858, 24]);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([1.41, _p$34]);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.54);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.57, _p$35]);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([0.6, _p$36])]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$12 = 0;
        while (true) {
          const _ = _tmp$12;
          if (_ < _bind$2) {
            const item_5551 = _bind$3[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_5551, "0");
            const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_5551, "1");
            const _p$37 = "y";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [v_x, 0.989, v_z, 0.106, _p$37]);
            const _p$38 = "return";
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 1, v_z]);
            const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.61, v_z]);
            const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.46);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$38, 0.045, _tmp$13, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.61, _p$39])]);
            _tmp$12 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$13 = v_manifold.val;
        const _p$37 = "water";
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_k, _p$37, _p$38, 0.81, 0.13, 8, 0.149]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$31, _p$32]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$26, _p$27, 2, _tmp$8, _tmp$9, _p$29, _p$30]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$2 = { _0: "DP-02", _1: _p$9 };
  const _p$10 = (v_add, v_base, arg_2) => {
    const v_chamber = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "chamber");
    const _p$11 = "slit";
    const _p$12 = "传片口与隔离驱动";
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 1.44, _p$14]);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, 0.83, 2.9]);
    const _p$16 = "左右导向杆、闸门致动器和定位传感器。";
    const _p$17 = (v_on) => {
      const _p$18 = "Wafer transfer gate";
      const _p$19 = (v_k) => {
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.04);
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$2) {
            const item_5939 = _bind$3[_];
            const _p$22 = "tube";
            const _p$23 = "steel";
            const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$22, _p$23, _p$24, 1.52, item_5939, 0.059, 0.41]);
            const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(item_5939, 0.028);
            const _p$26 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$25, 1.37, _tmp$6, 0.15, 0.26, _p$26]);
            const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
            const _p$28 = "y";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_p$27, 1.74, item_5939, 0.068, _p$28]);
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$22, 1.79, _p$23, 0.44, 0.137]);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.328);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$24, 1.8, _p$25, 5, 0.072]);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$6 = 0;
        while (true) {
          const _ = _tmp$6;
          if (_ < _bind$5) {
            const item_6215 = _bind$6[_];
            const _tmp$7 = v_rail.val;
            const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_k, item_6215, 1.168, _p$28, 0.66]);
            _tmp$6 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$18, _p$19]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$11, _p$12, 0, _tmp$3, _tmp$4, _p$16, _p$17]);
    const _p$18 = "plasma";
    const _p$19 = "等离子腔与射频馈入";
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0.67, 1.79, _p$20]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.74, 0.78, 3.1]);
    const _p$21 = "腔口密封、射频馈通、上导体和独立传感器。";
    const _p$22 = (v_on) => {
      const _p$23 = "Chamber and RF feedthrough";
      const _p$24 = (v_k) => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0, 2.079, 0, 0.59, 22]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0, 1.245, 0, 0.67, 22]);
        const _p$25 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0, 2.19, 0, 0.208, _p$25]);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0.37]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$2) {
            const item_6527 = _bind$3[_];
            const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [item_6527, 1.93, _p$27, 0.085]);
            const _p$28 = "power";
            const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([item_6527, 1.93, _p$29]);
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([item_6527, 2.17, _p$30]);
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6527) * _M0FP36vectie14moontown_2dweb6bridge6number(0.52);
            const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$28, 0.028, _tmp$8, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 2.23, _p$32])]);
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_chamber, _p$23, _p$24]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$18, _p$19, 1, _tmp$5, _tmp$6, _p$21, _p$22]);
    const _p$23 = "chuck";
    const _p$24 = "静电吸盘与边缘环";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.67, 1.31, _p$25]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.51, 0.84, 2.67]);
    const _p$26 = "承片台支撑和围绕晶圆设置的边缘环。";
    const _p$27 = (v_on) => {
      const _p$28 = "Chuck and edge ring fixtures";
      const _p$29 = (v_k) => {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_chuck.val, [v_k, 0, 1.215, 0, 0.442]);
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.16]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$2) {
            const item_6852 = _bind$3[_];
            const _p$31 = "tube";
            const _p$32 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$31, _p$32, 0, 1.117, item_6852, 0.083, 0.12]);
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6852) - _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0, 1.115, _p$33, 0.072]);
            const _p$34 = "water";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$34, 0.024, _M0FP36vectie14moontown_2dweb6bridge4list([0, 1.08, item_6852]), _M0FP36vectie14moontown_2dweb6bridge4list([0.35, 0.96, item_6852]), _M0FP36vectie14moontown_2dweb6bridge4list([0.59, 0.89, item_6852])]);
            _tmp$9 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.37]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$10 = 0;
        while (true) {
          const _ = _tmp$10;
          if (_ < _bind$5) {
            const item_7052 = _bind$6[_];
            const _p$32 = "body";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$32, item_7052, 1.132, 0.31, 0.12, 0.089, 0.102]);
            _tmp$10 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_chamber, _p$28, _p$29]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$23, _p$24, 1, _tmp$7, _tmp$8, _p$26, _p$27]);
    const _p$28 = "exhaust";
    const _p$29 = "真空与工艺气体";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.89, _p$31]);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 0.96, 3.27]);
    const _p$33 = "进气分配、抽气歧管和独立的冷却支路。";
    const _p$34 = (v_on) => {
      const _p$35 = "Gas and vacuum rack";
      const _p$36 = (v_k) => {
        const _tmp$11 = v_rack.val;
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_k, _p$37, 0.74, 0.096, 0.68, 3, 5]);
        const _tmp$12 = v_manifold.val;
        const _p$38 = "water";
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_k, _p$38, _p$39, 0.69, _p$40, 7, 0.171]);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.37);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.13);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42, 1.25]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$13 = 0;
        while (true) {
          const _ = _tmp$13;
          if (_ < _bind$2) {
            const item_7341 = _bind$3[_];
            const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
            const _p$44 = "y";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [item_7341, 1.18, _p$43, 0.105, _p$44]);
            const _p$45 = "return";
            const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
            const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([item_7341, 1.18, _p$46]);
            const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
            const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([item_7341, 0.72, _p$47]);
            const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.4);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$45, 0.051, _tmp$14, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([item_7341, 0.55, _p$48])]);
            _tmp$13 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$35, _p$36]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$28, _p$29, 2, _tmp$9, _tmp$10, _p$33, _p$34]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$3 = { _0: "ET-04", _1: _p$10 };
  const _p$11 = (v_add, v_base, arg_2) => {
    const v_stage = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "stage");
    const v_head = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "head");
    const v_optics = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "optics");
    const _p$12 = "transport";
    const _p$13 = "载具交换与平台导轨";
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.16, 1.14, _p$14]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0.46, 1, 3.2]);
    const _p$15 = "载具检测板、样台导向和基座隔振。";
    const _p$16 = (v_on) => {
      const _p$17 = "Loading and isolation platform";
      const _p$18 = (v_k) => {
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.79);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 0.78]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$6 = 0;
        while (true) {
          const _ = _tmp$6;
          if (_ < _bind$2) {
            const item_7692 = _bind$3[_];
            const _p$20 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_7692, 1.19, 0.28, 0.56, 0.245, _p$20]);
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7692) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$21, 1.19, 0.326, 6, 0.073]);
            _tmp$6 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.2, 1.13]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$5) {
            const item_7826 = _bind$6[_];
            const _tmp$8 = v_rail.val;
            const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_k, item_7826, 1.065, _p$20, 0.92]);
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.15, 1.18]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$8 = 0;
        while (true) {
          const _ = _tmp$8;
          if (_ < _bind$8) {
            const item_7884 = _bind$9[_];
            const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.04);
            const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21]));
            const _bind$11 = _bind$10.len;
            const _bind$12 = _bind$10.buf;
            let _tmp$9 = 0;
            while (true) {
              const _$2 = _tmp$9;
              if (_$2 < _bind$11) {
                const item_7910 = _bind$12[_$2];
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_motor.val, [v_k, item_7884, 0.98, item_7910, 0.079]);
                _tmp$9 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$8 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$17, _p$18]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$12, _p$13, 0, _tmp$4, _tmp$5, _p$15, _p$16]);
    const _p$17 = "stage";
    const _p$18 = "套刻标记定位台";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.67, 1.31, _p$19]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.55, 0.77, 2.61]);
    const _p$20 = "定位台、编码器条和随晶圆移动的承片面。";
    const _p$21 = (v_on) => {
      const _p$22 = "Moving alignment stage";
      const _p$23 = (v_k) => {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_chuck.val, [v_k, 0, 0.03, 0, 0.415]);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.091);
        const _p$25 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, _p$24, 0.402, 0.69, 0.14, _p$25]);
        let v_i = 0;
        let first_8175 = true;
        while (true) {
          if (first_8175) {
            first_8175 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 13, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
            break;
          }
          const _p$27 = "data";
          const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.047);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$28, _p$29);
          const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.085);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$27, _tmp$8, _p$30, 0.438, 0.014, 0.042, 0.012]);
          continue;
        }
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.134);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$26, _p$27, 0.44, 8, 0.067]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_stage, _p$22, _p$23]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$17, _p$18, 0, _tmp$6, _tmp$7, _p$20, _p$21]);
    const _p$22 = "optics";
    const _p$23 = "物镜与衍射接收";
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.66, 1.61, _p$24]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.7, 0.61, 2.66]);
    const _p$25 = "物镜固定座、接收器支架及数据线。";
    const _p$26 = (v_on) => {
      const _p$27 = "Objective carrier";
      const _p$28 = (v_k) => {
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.088);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _p$30, _p$31]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$10 = 0;
        while (true) {
          const _ = _tmp$10;
          if (_ < _bind$2) {
            const item_8433 = _bind$3[_];
            const _p$32 = "tube";
            const _p$33 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$32, _p$33, 0, item_8433, 0, 0.151, 0.023]);
            _tmp$10 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.078);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0, _p$32, 0, 0.151, 12]);
        const _p$33 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, 0.085, 0.124, 0.31, 0.15, _p$33]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_head, _p$27, _p$28]);
      const _p$29 = "Diffraction receiver carriers";
      const _p$30 = (v_k) => {
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.31]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$10 = 0;
        while (true) {
          const _ = _tmp$10;
          if (_ < _bind$2) {
            const item_8668 = _bind$3[_];
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_8668, 1.76, 0.24, 0.157, 0.182]);
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(item_8668) - _M0FP36vectie14moontown_2dweb6bridge6number(0.047);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$32, 1.79, 0.279, 3, 0.046]);
            const _p$33 = "data";
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([item_8668, 1.78, 0.245]);
            const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([item_8668, 1.95, 0.255]);
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(item_8668) * _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
            const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$33, 0.015, _tmp$11, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 2.04, _p$35])]);
            _tmp$10 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_optics, _p$29, _p$30]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$22, _p$23, 1, _tmp$8, _tmp$9, _p$25, _p$26]);
    const _p$27 = "controller";
    const _p$28 = "信号处理与电控";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.87, 1.23, _p$29]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.69, 0.97, 3.12]);
    const _p$30 = "接收器接线面、信号处理模块和状态灯。";
    const _p$31 = (v_on) => {
      const _p$32 = "Detector electronics";
      const _p$33 = (v_k) => {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rack.val, [v_k, 1.07, 0.99, 0.124, 0.51, 4, 5]);
        const _tmp$12 = v_rack.val;
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.55);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_k, _p$34, 1.61, _p$35, 0.54, 3, 6]);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.79);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37, _p$38]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$13 = 0;
        while (true) {
          const _ = _tmp$13;
          if (_ < _bind$2) {
            const item_9097 = _bind$3[_];
            const _p$39 = "data";
            const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.405);
            const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([item_9097, 1.64, _p$40]);
            const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.443);
            const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([item_9097, 1.43, _p$41]);
            const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
            const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([item_9097, 0.89, _p$42]);
            const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$39, 0.017, _tmp$14, _tmp$15, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([1.05, 0.89, _p$43])]);
            _tmp$13 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$32, _p$33]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$27, _p$28, 2, _tmp$10, _tmp$11, _p$30, _p$31]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$4 = { _0: "IN-05", _1: _p$11 };
  const _p$12 = (v_add, v_base, arg_2) => {
    const v_stage = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "stage");
    const v_head = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "head");
    const _p$13 = "positioner";
    const _p$14 = "晶圆台与精密定位";
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0.67, 1.23, _p$15]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.61, 0.97, 2.96]);
    const _p$16 = "导向滑轨、承片面和定位编码器。";
    const _p$17 = (v_on) => {
      const _p$18 = "XY base";
      const _p$19 = (v_k) => {
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.31, 1.03]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$2) {
            const item_9386 = _bind$3[_];
            const _tmp$8 = v_rail.val;
            const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_k, item_9386, 1.085, _p$20, 0.9]);
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.19, 1.15]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$8 = 0;
        while (true) {
          const _ = _tmp$8;
          if (_ < _bind$5) {
            const item_9446 = _bind$6[_];
            const _tmp$9 = v_motor.val;
            const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_k, item_9446, 0.97, _p$20, 0.085]);
            _tmp$8 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$18, _p$19]);
      const _p$20 = "Moving wafer support";
      const _p$21 = (v_k) => {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_chuck.val, [v_k, 0, 0.036, 0, 0.421]);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
        const _p$23 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, _p$22, 0.386, 0.76, 0.111, _p$23]);
        let v_i = 0;
        let first_9640 = true;
        while (true) {
          if (first_9640) {
            first_9640 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 14, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
            break;
          }
          const _p$25 = "black";
          const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.049);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$26, _p$27);
          const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.087);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$25, _tmp$7, _p$28, 0.421, 0.019, 0.034, 0.011]);
          continue;
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_stage, _p$20, _p$21]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$13, _p$14, 0, _tmp$5, _tmp$6, _p$16, _p$17]);
    const _p$18 = "probe";
    const _p$19 = "探针卡与支架";
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.67, 1.57, _p$20]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.55, 0.68, 2.71]);
    const _p$21 = "探针卡固定环、周边信号接线和压接支架。";
    const _p$22 = (v_on) => {
      const _p$23 = "Probe-card and contact head";
      const _p$24 = (v_k) => {
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.034);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0, _p$25, 0, 0.354, 18]);
        const _p$26 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, 0.11, 0.136, 0.52, 0.18, _p$26]);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.207);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$27, 0.107, 0.177, 10, 0.046]);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.29]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$2) {
            const item_9993 = _bind$3[_];
            const _p$29 = "data";
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([item_9993, 0.11, 0.15]);
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([item_9993, 0.24, 0.12]);
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$29, 0.018, _tmp$10, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([item_9993, 0.26, _p$30])]);
            _tmp$9 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_head, _p$23, _p$24]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$18, _p$19, 1, _tmp$7, _tmp$8, _p$21, _p$22]);
    const _p$23 = "tester";
    const _p$24 = "测试仪与探针信号线";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.77);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 1.43, _p$26]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.64, 3.15]);
    const _p$28 = "信号卡、同轴接口及连到探针头的线束。";
    const _p$29 = (v_on) => {
      const _p$30 = "ATE instrumentation";
      const _p$31 = (v_k) => {
        const _tmp$11 = v_rack.val;
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.41);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_k, _p$32, 1.3, _p$33, 0.71, 4, 8]);
        let v_i = 0;
        let first_10255 = true;
        while (true) {
          if (first_10255) {
            first_10255 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 5, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
            break;
          }
          const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.24);
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.081);
          const v_x = _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, _p$36);
          let _tmp$12;
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
            const _p$38 = "power";
            _tmp$12 = _p$38;
          } else {
            const _p$38 = "data";
            _tmp$12 = _p$38;
          }
          const _tmp$13 = _tmp$12;
          const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.232);
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 1.49, _p$38]);
          const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 1.64, _p$39]);
          const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.99);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 1.95, _p$40]);
          const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.99);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_tmp$13, 0.015, _tmp$14, _tmp$15, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([0.65, 1.95, _p$41])]);
          continue;
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$30, _p$31]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$23, _p$24, 2, _tmp$9, _tmp$10, _p$28, _p$29]);
    const _p$30 = "load";
    const _p$31 = "供片与维护接口";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 1.19, _p$33]);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 0.74, 3.18]);
    const _p$35 = "供片分区、缓冲支座和底部接插面。";
    const _p$36 = (v_on) => {
      const _p$37 = "Prober loader hardware";
      const _p$38 = (v_k) => {
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.22);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$13 = 0;
        while (true) {
          const _ = _tmp$13;
          if (_ < _bind$2) {
            const item_10553 = _bind$3[_];
            const _p$41 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_10553, 0.86, 0.097, 0.59, 0.4, _p$41]);
            _tmp$13 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42, _p$43]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$14 = 0;
        while (true) {
          const _ = _tmp$14;
          if (_ < _bind$5) {
            const item_10624 = _bind$6[_];
            const _tmp$15 = v_rail.val;
            const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_k, item_10624, 1.12, _p$44, 0.76]);
            _tmp$14 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$15 = v_manifold.val;
        const _p$44 = "return";
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_k, _p$44, _p$45, 0.67, 0.11, 6, 0.192]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$37, _p$38]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$30, _p$31, 0, _tmp$11, _tmp$12, _p$35, _p$36]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$5 = { _0: "TE-06", _1: _p$12 };
  const _p$13 = (v_add, v_base, arg_2) => {
    const v_cup = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "cup");
    const v_nozzle = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "nozzle");
    const _p$14 = "chuck";
    const _p$15 = "旋转卡盘与集液杯";
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.62, 1.23, _p$16]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.54, 1.13, 2.91]);
    const _p$17 = "带边缘夹具的卡盘、杯口及下方旋转驱动。";
    const _p$18 = (v_on) => {
      const _p$19 = "Spin cup and drive";
      const _p$20 = (v_k) => {
        const _tmp$8 = v_motor.val;
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.263);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_k, 0, _p$21, 0, 0.139]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0, 0.064, 0, 0.49, 18]);
        let v_i = 0;
        let first_10973 = true;
        while (true) {
          if (first_10973) {
            first_10973 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
            break;
          }
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
          const v_a = _p$24;
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(0.378) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
          const v_x = _p$25;
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(0.378) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
          const v_z = _p$26;
          const _p$27 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$27, v_x, 0.117, v_z, 0.055, 0.044, 0.056]);
          const _p$28 = "hex";
          const _p$29 = "zinc";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$28, _p$29, v_x, 0.144, v_z, 0.012, 0.014]);
          continue;
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_cup, _p$19, _p$20]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$14, _p$15, 0, _tmp$6, _tmp$7, _p$17, _p$18]);
    const _p$19 = "spray";
    const _p$20 = "扫掠喷臂与转轴";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.98);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.65, 1.6, _p$21]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.64, 0.77, 2.79]);
    const _p$22 = "旋转接头、随摆臂移动的供液管和喷嘴。";
    const _p$23 = (v_on) => {
      const _p$24 = "Moving spray arm";
      const _p$25 = (v_k) => {
        const _p$26 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0, 0.061, 0.013, 0.095, _p$26]);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.045]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$10 = 0;
        while (true) {
          const _ = _tmp$10;
          if (_ < _bind$2) {
            const item_11342 = _bind$3[_];
            const _p$28 = "water";
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([item_11342, 0.087, 0.033]);
            const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([item_11342, 0.081, 0.49]);
            const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.036);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$28, 0.015, _tmp$11, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([item_11342, _p$29, 0.59])]);
            _tmp$10 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.13, 0.26, 0.39, 0.52]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$11 = 0;
        while (true) {
          const _ = _tmp$11;
          if (_ < _bind$5) {
            const item_11439 = _bind$6[_];
            const _p$28 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$28, 0, 0.051, item_11439, 0.118, 0.037, 0.036]);
            const _p$29 = "hex";
            const _p$30 = "zinc";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$29, _p$30, 0.04, 0.072, item_11439, 0.011, 0.014]);
            _tmp$11 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.079);
        const _p$29 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0, _p$28, 0.588, 0.054, _p$29]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_nozzle, _p$24, _p$25]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$19, _p$20, 1, _tmp$8, _tmp$9, _p$22, _p$23]);
    const _p$24 = "rinse";
    const _p$25 = "超纯水与排液管";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.44, 0.83, _p$26]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.92, 0.93, 3.13]);
    const _p$27 = "供水和回收管口分开，排液从杯壁下方引出。";
    const _p$28 = (v_on) => {
      const _p$29 = "Rinse and drain manifold";
      const _p$30 = (v_k) => {
        const _tmp$12 = v_manifold.val;
        const _p$31 = "water";
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_k, _p$31, _p$32, 0.82, 0.036, 8, 0.168]);
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.62]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$13 = 0;
        while (true) {
          const _ = _tmp$13;
          if (_ < _bind$2) {
            const item_11813 = _bind$3[_];
            const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(item_11813, 0.43);
            const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
            const v_start = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$14, 1.18, _p$34]);
            const _p$35 = "return";
            const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(item_11813, 0.43);
            const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
            const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, 0.7, _p$36]);
            const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.18);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$35, 0.041, v_start, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([item_11813, 0.63, _p$37])]);
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(item_11813, 0.43);
            const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
            const _p$39 = "y";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_tmp$17, 0.798, _p$38, 0.082, _p$39]);
            const _p$40 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_11813, 0.66, 0.137, 0.49, 0.24, _p$40]);
            _tmp$13 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$29, _p$30]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$24, _p$25, 2, _tmp$10, _tmp$11, _p$27, _p$28]);
    const _p$29 = "service";
    const _p$30 = "清洗模块分区与阀组";
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 1.33, _p$32]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.95, 3.25]);
    const _p$34 = "隔离的清洗杯、阀组和防液挡板。";
    const _p$35 = (v_on) => {
      const _p$36 = "Wet process service bay";
      const _p$37 = (v_k) => {
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [_p$38, 1.22, _p$39, 0.405, 16]);
        const _tmp$14 = v_rack.val;
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.17);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.13);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_k, _p$40, 1.55, _p$41, 0.41, 4, 5]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$42, _p$43]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$15 = 0;
        while (true) {
          const _ = _tmp$15;
          if (_ < _bind$2) {
            const item_12270 = _bind$3[_];
            const _p$44 = "zinc";
            const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.77);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$44, item_12270, 1.45, _p$45, 0.042, 0.56, 0.83]);
            _tmp$15 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$16 = v_manifold.val;
        const _p$44 = "return";
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.95);
        const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.24);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_k, _p$44, _p$45, 0.72, _p$46, 5, 0.146]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$36, _p$37]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$29, _p$30, 1, _tmp$12, _tmp$13, _p$34, _p$35]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$6 = { _0: "WC-07", _1: _p$13 };
  const _p$14 = (v_add, v_base, arg_2) => {
    const v_shuttle = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "shuttle");
    const v_applicator = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "applicator");
    const _p$15 = "transfer";
    const _p$16 = "轨道与传片滑台";
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, 1.22, _p$18]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.53, 0.92, 3.22]);
    const _p$19 = "横向传片轨、编码条、移动叉和末端挡块。";
    const _p$20 = (v_on) => {
      const _p$21 = "Coat track rail";
      const _p$22 = (v_k) => {
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$2) {
            const item_12581 = _bind$3[_];
            const _p$25 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$25, 0, 1.076, item_12581, 2.65, 0.071, 0.05]);
            let v_i = 0;
            let first_12670 = true;
            while (true) {
              if (first_12670) {
                first_12670 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 18, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
                break;
              }
              const _p$27 = "hex";
              const _p$28 = "zinc";
              const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.23);
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.144);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$27, _p$28, _M0FP36vectie14moontown_2dweb6bridge3add(_p$29, _p$30), 1.115, item_12581, 0.012, 0.016]);
              continue;
            }
            _tmp$9 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$21, _p$22]);
      const _p$23 = "Moving shuttle and blade supports";
      const _p$24 = (v_k) => {
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.054);
        const _p$26 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, 1.23, _p$25, 0.319, 0.118, _p$26]);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.109);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.015);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$27, 1.23, _p$28, 4, 0.066]);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.071);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.071]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$2) {
            const item_12930 = _bind$3[_];
            const _p$30 = "black";
            const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$30, item_12930, 1.312, _p$31, 0.039, 0.021, 0.15]);
            _tmp$9 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_shuttle, _p$23, _p$24]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$15, _p$16, 0, _tmp$7, _tmp$8, _p$19, _p$20]);
    const _p$21 = "coat";
    const _p$22 = "涂胶杯与分配头";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1.41, _p$24]);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 0.83, 2.68]);
    const _p$26 = "涂胶杯夹环、旋转驱动和移动点胶管。";
    const _p$27 = (v_on) => {
      const _p$28 = "Coat bowl";
      const _p$29 = (v_k) => {
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [_p$30, 1.226, _p$31, 0.408, 18]);
        const _tmp$11 = v_motor.val;
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_k, _p$32, 0.99, _p$33, 0.132]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$28, _p$29]);
      const _p$30 = "Moving dispense fittings";
      const _p$31 = (v_k) => {
        const _p$32 = "power";
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.25);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.04, 1.65, _p$33]);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([0.046, 1.645, _p$34]);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$32, 0.016, _tmp$11, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([0.046, 1.505, _p$35])]);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.99);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37, _p$38]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$13 = 0;
        while (true) {
          const _ = _tmp$13;
          if (_ < _bind$2) {
            const item_13373 = _bind$3[_];
            const _p$39 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$39, 0, 1.636, item_13373, 0.115, 0.026, 0.034]);
            _tmp$13 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_applicator, _p$30, _p$31]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$21, _p$22, 0, _tmp$9, _tmp$10, _p$26, _p$27]);
    const _p$28 = "bake";
    const _p$29 = "烘烤层架与热板";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.11);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.03, 1.97, _p$30]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([0.57, 0.74, 3.18]);
    const _p$31 = "堆叠热板托架、温控接头和层间导向。";
    const _p$32 = (v_on) => {
      const _p$33 = "Bake and chill module stack";
      const _p$34 = (v_k) => {
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 0.47]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$13 = 0;
        while (true) {
          const _ = _tmp$13;
          if (_ < _bind$2) {
            const item_13597 = _bind$3[_];
            let v_i = 0;
            let first_13623 = true;
            while (true) {
              if (first_13623) {
                first_13623 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
                break;
              }
              const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
              const v_y = _M0FP36vectie14moontown_2dweb6bridge3add(1.705, _p$37);
              const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.831);
              const _p$39 = "steel";
              _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_13597, v_y, _p$38, 0.77, 0.114, _p$39]);
              const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(item_13597) - _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
              const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.789);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$40, v_y, _p$41, 8, 0.075]);
              const _p$42 = "display";
              const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(item_13597, 0.308);
              const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.788);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$42, _tmp$14, v_y, _p$43, 0.074, 0.02, 0.014]);
              continue;
            }
            _tmp$13 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$14 = v_chuck.val;
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_k, 0.3, 1.255, _p$36, 0.387]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$33, _p$34]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$28, _p$29, 1, _tmp$11, _tmp$12, _p$31, _p$32]);
    const _p$33 = "develop";
    const _p$34 = "显影杯与废液支路";
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.95, 1.13, _p$35]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.81, 0.94, 2.83]);
    const _p$36 = "显影杯、独立集液口和废液阀组。";
    const _p$37 = (v_on) => {
      const _p$38 = "Develop bowl and effluent";
      const _p$39 = (v_k) => {
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0.95, 1.228, _p$40, 0.413, 18]);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        const _p$42 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [1.36, 0.992, _p$41, 0.092, _p$42]);
        const _p$43 = "return";
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([1.36, 1.07, _p$44]);
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([1.36, 0.65, _p$45]);
        const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.26);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$43, 0.036, _tmp$15, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([0.83, 0.64, _p$46])]);
        const _tmp$17 = v_manifold.val;
        const _p$47 = "return";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_k, _p$47, 0.45, 0.76, 0.121, 6, 0.149]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$38, _p$39]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$33, _p$34, 2, _tmp$13, _tmp$14, _p$36, _p$37]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$7 = { _0: "CT-08", _1: _p$14 };
  const _p$15 = (v_add, v_base, arg_2) => {
    const v_extraction = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "extraction");
    const v_separator = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "separator");
    const _p$16 = "source";
    const _p$17 = "离子源与抽取电极";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.16);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, 1.98, _p$19]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 0.66, 2.79]);
    const _p$21 = "源盒支撑、抽取级固定环和电源馈通。";
    const _p$22 = (v_on) => {
      const _p$23 = "Source body and feedthroughs";
      const _p$24 = (v_k) => {
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.38);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.625);
        const _p$27 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$25, 1.94, _p$26, 0.37, 0.37, _p$27]);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.37);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_p$28, 2.048, _p$29, 0.109]);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.63, 1.77, 2.24]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$10 = 0;
        while (true) {
          const _ = _tmp$10;
          if (_ < _bind$2) {
            const item_14507 = _bind$3[_];
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
            const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$30, item_14507, _p$31, 0.32, 0.104]);
            _tmp$10 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$11 = v_manifold.val;
        const _p$30 = "power";
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.48);
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_k, _p$30, _p$31, 1.32, _p$32, 4, 0.126]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$23, _p$24]);
      const _p$25 = "Extraction stage mounts";
      const _p$26 = (v_k) => {
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.31);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.98);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, _p$29]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$10 = 0;
        while (true) {
          const _ = _tmp$10;
          if (_ < _bind$2) {
            const item_14692 = _bind$3[_];
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.784);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_14692, 2.1, _p$30, 0.122, 0.219]);
            const _p$31 = "power";
            const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([item_14692, 2.19, _p$32]);
            const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
            const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([item_14692, 2.33, _p$33]);
            const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.32);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$31, 0.016, _tmp$11, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([item_14692, 2.33, _p$34])]);
            _tmp$10 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_extraction, _p$25, _p$26]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$16, _p$17, 0, _tmp$8, _tmp$9, _p$21, _p$22]);
    const _p$23 = "analyzer";
    const _p$24 = "分析磁铁与束流选择";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 1.75, _p$26]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.26, 0.77, 3.01]);
    const _p$27 = "弯转段磁极支架、冷却接头和被截获束流端。";
    const _p$28 = (v_on) => {
      const _p$29 = "Analyzer magnet and pole support";
      const _p$30 = (v_k) => {
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.19);
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$12 = 0;
        while (true) {
          const _ = _tmp$12;
          if (_ < _bind$2) {
            const item_15031 = _bind$3[_];
            const _p$33 = "frame";
            const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$33, _p$34, 1.7, item_15031, 0.53, 0.49, 0.16]);
            let v_i = 0;
            let first_15121 = true;
            while (true) {
              if (first_15121) {
                first_15121 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 14, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
                break;
              }
              const _p$36 = "brass";
              const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.847);
              const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$36, _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, _p$38), 1.927, item_15031, 0.018, 0.059, 0.116]);
              continue;
            }
            const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(item_15031, 0.09);
            const _p$36 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$35, 1.49, _tmp$13, 0.47, 0.161, _p$36]);
            _tmp$12 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
        const _p$35 = "x";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_p$33, 1.53, _p$34, 0.121, _p$35]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$29, _p$30]);
      const _p$31 = "Rejected beam collector";
      const _p$32 = (v_k) => {
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.282);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_p$33, 1.94, _p$34, 0.095]);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$35, 1.78, _p$36, 0.22, 0.139]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_separator, _p$31, _p$32]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$23, _p$24, 1, _tmp$10, _tmp$11, _p$27, _p$28]);
    const _p$29 = "scan";
    const _p$30 = "扫描端站与晶圆座";
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([0.77, 1.37, _p$31]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.73, 0.89, 2.89]);
    const _p$32 = "承片台、平移基座和扫描接口。";
    const _p$33 = (v_on) => {
      const _p$34 = "End station mechanics";
      const _p$35 = (v_k) => {
        const _tmp$14 = v_chuck.val;
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_k, 0.81, 1.256, _p$36, 0.399]);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.43, 1.18]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$15 = 0;
        while (true) {
          const _ = _tmp$15;
          if (_ < _bind$2) {
            const item_15619 = _bind$3[_];
            const _tmp$16 = v_rail.val;
            const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_k, item_15619, 1.082, _p$37, 0.78]);
            _tmp$15 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$16 = v_motor.val;
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_k, 1.19, 1.108, _p$37, 0.095]);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
        const _p$39 = "x";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0.31, 1.53, _p$38, 0.11, _p$39]);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        const _p$41 = "z";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0.51, 1.52, _p$40, 0.1, _p$41]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$34, _p$35]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$29, _p$30, 2, _tmp$12, _tmp$13, _p$32, _p$33]);
    const _p$34 = "vacuum";
    const _p$35 = "真空管线与维护区";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.32, 0.8, _p$36]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.68, 1.04, 3.29]);
    const _p$37 = "可拆卸抽气段、支架、压力测点和辅助机柜。";
    const _p$38 = (v_on) => {
      const _p$39 = "Implanter vacuum services";
      const _p$40 = (v_k) => {
        const _tmp$16 = v_rack.val;
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_k, _p$41, 0.76, 0.071, 0.92, 4, 6]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.08);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$42, _p$43, 0.71, 1.39]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$17 = 0;
        while (true) {
          const _ = _tmp$17;
          if (_ < _bind$2) {
            const item_15968 = _bind$3[_];
            const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
            const _p$45 = "y";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [item_15968, 1.14, _p$44, 0.103, _p$45]);
            const _p$46 = "return";
            const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
            const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([item_15968, 1.18, _p$47]);
            const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
            const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([item_15968, 0.72, _p$48]);
            const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.39);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$46, 0.041, _tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([item_15968, 0.53, _p$49])]);
            const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_15968, 0.71, _p$50, 0.154, 0.15]);
            _tmp$17 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$39, _p$40]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$34, _p$35, 1, _tmp$14, _tmp$15, _p$37, _p$38]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$8 = { _0: "IM-09", _1: _p$15 };
  const _p$16 = (v_add, v_base, arg_2) => {
    const v_pad = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "pad");
    const v_spindle = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "spindle");
    const v_cleaner = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "cleaner");
    const v_brushes = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "brushes");
    const v_conditioner = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "conditioner");
    const _p$17 = "head";
    const _p$18 = "载头与压接";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.65, 1.47, _p$19]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.57, 0.88, 2.76]);
    const _p$20 = "随载头转动的固定环、压接座和轴套。";
    const _p$21 = (v_on) => {
      const _p$22 = "Rotating carrier head";
      const _p$23 = (v_k) => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0, 0.069, 0, 0.32, 18]);
        const _p$24 = "tube";
        const _p$25 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$24, _p$25, 0, 0.071, 0, 0.243, 0.083]);
        const _p$26 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0, 0.152, 0, 0.138, _p$26]);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.28]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$11 = 0;
        while (true) {
          const _ = _tmp$11;
          if (_ < _bind$2) {
            const item_16497 = _bind$3[_];
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_16497, 0.045, 0.087, 0.115, 0.095]);
            _tmp$11 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_spindle, _p$22, _p$23]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$17, _p$18, 0, _tmp$9, _tmp$10, _p$20, _p$21]);
    const _p$22 = "platen";
    const _p$23 = "抛光盘与垫环";
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.65, 1.21, _p$24]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([0.69, 1.06, 2.79]);
    const _p$25 = "固定驱动、传动轴、旋转盘和垫环。";
    const _p$26 = (v_on) => {
      const _p$27 = "Fixed platen motor";
      const _p$28 = (v_k) => {
        const _tmp$13 = v_motor.val;
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_k, 0.65, 0.919, _p$29, 0.206]);
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$27, _p$28]);
      const _p$29 = "Rotating polishing platen";
      const _p$30 = (v_k) => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0, 0.121, 0, 0.614, 28]);
        const _p$31 = "tube";
        const _p$32 = "steel";
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.054);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$31, _p$32, 0, _p$33, 0, 0.081, 0.106]);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 0.32]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$13 = 0;
        while (true) {
          const _ = _tmp$13;
          if (_ < _bind$2) {
            const item_16867 = _bind$3[_];
            const _p$35 = "body";
            const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.091);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$35, item_16867, _p$36, 0.45, 0.184, 0.07, 0.088]);
            _tmp$13 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_pad, _p$29, _p$30]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$22, _p$23, 1, _tmp$11, _tmp$12, _p$25, _p$26]);
    const _p$27 = "slurry";
    const _p$28 = "浆料与抛光垫修整";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([1.02, 1.42, _p$29]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.78, 0.86, 2.83]);
    const _p$30 = "修整盘末端接头和独立浆料供给。";
    const _p$31 = (v_on) => {
      const _p$32 = "Slurry delivery";
      const _p$33 = (v_k) => {
        const _tmp$15 = v_manifold.val;
        const _p$34 = "water";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_k, _p$34, 0.34, 0.77, 0.077, 6, 0.146]);
        const _p$35 = "water";
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.29);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([1.26, 0.98, _p$36]);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.24);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([1.34, 1.53, _p$37]);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.94);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$35, 0.019, _tmp$16, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([1.29, 1.5, _p$38])]);
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.26);
        const _p$40 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [1.34, 1.35, _p$39, 0.074, _p$40]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$32, _p$33]);
      const _p$34 = "Conditioner bearing and arm";
      const _p$35 = (v_k) => {
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.006);
        const _p$38 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_p$36, _p$37, 0.035, 0.087, _p$38]);
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$39, 0.032, 0.078, 0.19, 0.081]);
        const _p$40 = "data";
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.055, 0.05]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 0.06, 0.05]);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.005);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$40, 0.011, _tmp$15, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, _p$44, 0.04])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_conditioner, _p$34, _p$35]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$27, _p$28, 1, _tmp$13, _tmp$14, _p$30, _p$31]);
    const _p$32 = "scrub";
    const _p$33 = "上下刷辊与清洗";
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 1.34, _p$35]);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 0.99, 2.88]);
    const _p$37 = "双辊端轴、刷毛轮廓与集液管路。";
    const _p$38 = (v_on) => {
      const _p$39 = "Roller cleaning head";
      const _p$40 = (v_k) => {
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.32]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$17 = 0;
        while (true) {
          const _ = _tmp$17;
          if (_ < _bind$2) {
            const item_17636 = _bind$3[_];
            const _p$42 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, 0.06, item_17636, 0.2, 0.255, _p$42]);
            _tmp$17 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_cleaner, _p$39, _p$40]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_brushes);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$17 = 0;
      while (true) {
        const _ = _tmp$17;
        if (_ < _bind$2) {
          const item_17713 = _bind$3[_];
          const _p$41 = "Driven scrub roller";
          const _p$42 = (v_k) => {
            const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.301);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 0.301]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$18 = 0;
            while (true) {
              const _$2 = _tmp$18;
              if (_$2 < _bind$5) {
                const item_17784 = _bind$6[_$2];
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0, 0, item_17784, 0.051]);
                _tmp$18 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            let v_i = 0;
            let first_17842 = true;
            while (true) {
              if (first_17842) {
                first_17842 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 7, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
                break;
              }
              const _p$45 = "tube";
              const _p$46 = "body";
              const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
              const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.077);
              const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$47, _p$48);
              const _p$49 = "z";
              _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$45, _p$46, 0, 0, _tmp$19, 0.073, 0.022, _p$49]);
              continue;
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [item_17713, _p$41, _p$42]);
          _tmp$17 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$41 = "Cleaner drain";
      const _p$42 = (v_k) => {
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        const _p$45 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_p$43, 1.043, _p$44, 0.098, _p$45]);
        const _p$46 = "return";
        const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 1.05, _p$48]);
        const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 0.72, _p$50]);
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.28);
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.16);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$46, 0.04, _tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_p$51, 0.66, _p$52])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$41, _p$42]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$32, _p$33, 2, _tmp$15, _tmp$16, _p$37, _p$38]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$9 = { _0: "CP-10", _1: _p$16 };
  const _p$17 = (v_add, v_base, arg_2) => {
    const v_dicing_table = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "dicingTable");
    const v_clamps = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "clamps");
    const v_saws = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "saws");
    const v_head = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "head");
    const _p$18 = "table";
    const _p$19 = "环形夹具与走刀平台";
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 1.22, _p$21]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 1.01, 2.82]);
    const _p$23 = "夹具随台面移动，夹爪、导轨与标记随各自机构运动。";
    const _p$24 = (v_on) => {
      const _p$25 = "Dicing stage rails";
      const _p$26 = (v_k) => {
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$12 = 0;
        while (true) {
          const _ = _tmp$12;
          if (_ < _bind$2) {
            const item_18311 = _bind$3[_];
            const _tmp$13 = v_rail.val;
            const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_k, item_18311, 1.079, _p$29, 1.19]);
            _tmp$12 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$13 = v_motor.val;
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.2);
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.28);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_k, _p$29, 1.08, _p$30, 0.093]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$25, _p$26]);
      const _p$27 = "Travelling dicing table";
      const _p$28 = (v_k) => _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0, 1.219, 0, 0.43, 24]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_dicing_table, _p$27, _p$28]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_clamps);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$2) {
          const item_18505 = _bind$3[_];
          const _p$29 = "Moving clamp";
          const _p$30 = (v_k) => {
            const _p$31 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, 0.026, 0.116, 0.113, 0.116, _p$31]);
            const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.066);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 0.066]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$13 = 0;
            while (true) {
              const _$2 = _tmp$13;
              if (_$2 < _bind$5) {
                const item_18616 = _bind$6[_$2];
                const _p$33 = "hex";
                const _p$34 = "zinc";
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$33, _p$34, 0, 0.069, item_18616, 0.013, 0.02]);
                _tmp$13 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [item_18505, _p$29, _p$30]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$18, _p$19, 0, _tmp$10, _tmp$11, _p$23, _p$24]);
    const _p$25 = "spindles";
    const _p$26 = "对置主轴与冷却喷嘴";
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 1.5, _p$28]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.76, 2.9]);
    const _p$30 = "两组对置主轴设有轴承罩、紧固环和冷却支管，台面从下方通过。";
    const _p$31 = (v_on) => {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_saws, "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$14 = 0;
      while (true) {
        const _ = _tmp$14;
        if (_ < _bind$2) {
          const item_18817 = _bind$3[_];
          const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_18817, "0");
          const v_saw = _M0FP36vectie14moontown_2dweb6bridge3get(item_18817, "1");
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_saw, "head");
          const _p$32 = "Driven spindle ";
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$32, _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1));
          const _p$33 = (v_k) => {
            let v_side;
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
              const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
              v_side = _p$35;
            } else {
              v_side = 1;
            }
            const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.157);
            const _p$36 = "x";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_p$35, 0, 0, 0.112, _p$36]);
            const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.203);
            const _p$38 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [_p$37, 0.042, 0.131, 0.213, 0.193, _p$38]);
            const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.083);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 0.083]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$17 = 0;
            while (true) {
              const _$2 = _tmp$17;
              if (_$2 < _bind$5) {
                const item_19031 = _bind$6[_$2];
                const _p$40 = "water";
                const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
                const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.13, item_19031]);
                const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.032);
                const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 0.13, item_19031]);
                const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.021);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$40, 0.015, _tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$43, item_19031])]);
                _tmp$17 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.13, 0.17, 0.21, 0.25]));
            const _bind$8 = _bind$7.len;
            const _bind$9 = _bind$7.buf;
            let _tmp$18 = 0;
            while (true) {
              const _$2 = _tmp$18;
              if (_$2 < _bind$8) {
                const item_19136 = _bind$9[_$2];
                const _p$40 = "tube";
                const _p$41 = "body";
                const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(item_19136);
                const _p$43 = "x";
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$40, _p$41, _p$42, 0, 0, 0.091, 0.013, _p$43]);
                _tmp$18 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [_tmp$15, _tmp$16, _p$33]);
          _tmp$14 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$25, _p$26, 1, _tmp$12, _tmp$13, _p$30, _p$31]);
    const _p$32 = "bond";
    const _p$33 = "贴装头与真空拾取";
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.36, 1.59, _p$34]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.39, 0.93, 3.13]);
    const _p$35 = "移动拾取头、真空接管和贴装基板导向。";
    const _p$36 = (v_on) => {
      const _p$37 = "Moving die attach head";
      const _p$38 = (v_k) => {
        const _p$39 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, 0.186, 0.093, 0.3, 0.179, _p$39]);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.056);
        const _p$41 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0, _p$40, 0.012, 0.084, _p$41]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.105);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$42, 0.177, 0.138, 5, 0.051]);
        const _p$43 = "return";
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([0.059, 0.256, _p$44]);
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0.155, 0.123, _p$45]);
        const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.115);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$43, 0.017, _tmp$16, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([0.09, _p$46, 0.015])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_head, _p$37, _p$38]);
      const _p$39 = "Substrate nest";
      const _p$40 = (v_k) => {
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.63, 1.33]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$16 = 0;
        while (true) {
          const _ = _tmp$16;
          if (_ < _bind$2) {
            const item_19640 = _bind$3[_];
            const _tmp$17 = v_rail.val;
            const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_k, item_19640, 1.192, _p$41, 0.71]);
            _tmp$16 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.312);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0.99, 1.105, _p$41, 0.52, 0.122]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.268);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [0.78, 1.105, _p$42, 7, 0.063]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$39, _p$40]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$32, _p$33, 2, _tmp$14, _tmp$15, _p$35, _p$36]);
    const _p$37 = "service";
    const _p$38 = "切割排液与贴装机电控";
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([0.22, 0.83, _p$39]);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0.7, 0.83, 3.22]);
    const _p$40 = "切割侧排液接口、真空馈通和维护接线。";
    const _p$41 = (v_on) => {
      const _p$42 = "Dicer and bonder services";
      const _p$43 = (v_k) => {
        const _tmp$18 = v_manifold.val;
        const _p$44 = "water";
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.38);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_k, _p$44, _p$45, 0.73, 0.124, 7, 0.127]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rack.val, [v_k, 0.93, 0.76, 0.04, 1.03, 3, 8]);
        const _p$46 = "return";
        const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.32);
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 1.1, _p$48]);
        const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 0.67, _p$50]);
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.35);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$46, 0.042, _tmp$19, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge4list([_p$51, 0.56, _p$52])]);
        const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
        const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        const _p$55 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [_p$53, 0.72, _p$54, 0.085, _p$55]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$42, _p$43]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$37, _p$38, 1, _tmp$16, _tmp$17, _p$40, _p$41]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$10 = { _0: "PK-11", _1: _p$17 };
  const _p$18 = (v_add, v_base, arg_2) => {
    const v_trays = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "trays");
    const v_arm = _M0FP36vectie14moontown_2dweb6bridge3get(arg_2, "arm");
    const _p$19 = "transport";
    const _p$20 = "上料、分选与托盘";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.44, 1.25, _p$21]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([0.58, 1.07, 3.27]);
    const _p$22 = "输入、合格与复核托盘分别有导向和定位销。";
    const _p$23 = (v_on) => {
      const _p$24 = "Carrier trays and stops";
      const _p$25 = (v_k) => {
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0]);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([1.1, _p$27]), _M0FP36vectie14moontown_2dweb6bridge4list([1.1, 0.29])]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$14 = 0;
        while (true) {
          const _ = _tmp$14;
          if (_ < _bind$2) {
            const item_20321 = _bind$3[_];
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_20321, "0");
            const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_20321, "1");
            const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.35]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$15 = 0;
            while (true) {
              const _$2 = _tmp$15;
              if (_$2 < _bind$5) {
                const item_20385 = _bind$6[_$2];
                const _p$29 = "steel";
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$29, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_20385), 0.046, v_z, 0.047, 0.103, 0.49]);
                const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
                const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.2]));
                const _bind$8 = _bind$7.len;
                const _bind$9 = _bind$7.buf;
                let _tmp$16 = 0;
                while (true) {
                  const _$3 = _tmp$16;
                  if (_$3 < _bind$8) {
                    const item_20476 = _bind$9[_$3];
                    const _p$31 = "hex";
                    const _p$32 = "zinc";
                    _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$31, _p$32, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_20385), 0.103, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, item_20476), 0.016, 0.019]);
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
            const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.235);
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.235]));
            const _bind$8 = _bind$7.len;
            const _bind$9 = _bind$7.buf;
            let _tmp$16 = 0;
            while (true) {
              const _$2 = _tmp$16;
              if (_$2 < _bind$8) {
                const item_20572 = _bind$9[_$2];
                const _p$30 = "steel";
                _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$30, v_x, 0.059, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, item_20572), 0.62, 0.065, 0.043]);
                _tmp$16 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [v_x, _p$30, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.266), 0.51, 0.108]);
            _tmp$14 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_trays, _p$24, _p$25]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$19, _p$20, 2, _tmp$11, _tmp$12, _p$22, _p$23]);
    const _p$24 = "handler";
    const _p$25 = "取放横梁与压接头";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 1.63, _p$27]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.94, 3.33]);
    const _p$29 = "取放头沿横梁运动，夹持机构和气管随头移动。";
    const _p$30 = (v_on) => {
      const _p$31 = "Handler gantry and track";
      const _p$32 = (v_k) => {
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$15 = 0;
        while (true) {
          const _ = _tmp$15;
          if (_ < _bind$2) {
            const item_20850 = _bind$3[_];
            const _p$35 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$35, 0, 1.985, item_20850, 2.87, 0.058, 0.068]);
            let v_i = 0;
            let first_20940 = true;
            while (true) {
              if (first_20940) {
                first_20940 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 15, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
                break;
              }
              const _p$37 = "hex";
              const _p$38 = "zinc";
              const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.29);
              const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.183);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "cylinder", [_p$37, _p$38, _M0FP36vectie14moontown_2dweb6bridge3add(_p$39, _p$40), 2.024, item_20850, 0.012, 0.018]);
              continue;
            }
            _tmp$15 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.39);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 1.39]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$16 = 0;
        while (true) {
          const _ = _tmp$16;
          if (_ < _bind$5) {
            const item_21036 = _bind$6[_];
            const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
            const _p$37 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [item_21036, 1.75, _p$36, 0.15, 0.5, _p$37]);
            _tmp$16 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$31, _p$32]);
      const _p$33 = "Moving pick head";
      const _p$34 = (v_k) => {
        const _p$35 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, 0.17, 0.194, 0.24, 0.231, _p$35]);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.043);
        const _p$37 = "y";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "flange", [0, _p$36, 0, 0.067, _p$37]);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 0.11]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$15 = 0;
        while (true) {
          const _ = _tmp$15;
          if (_ < _bind$2) {
            const item_21241 = _bind$3[_];
            const _p$39 = "return";
            const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
            const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([item_21241, 0.25, _p$40]);
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([item_21241, 0.125, 0.019]);
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(item_21241) * _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
            const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.081);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_p$39, 0.015, _tmp$16, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42, 0.019])]);
            _tmp$15 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_arm, _p$33, _p$34]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$24, _p$25, 0, _tmp$13, _tmp$14, _p$29, _p$30]);
    const _p$31 = "socket";
    const _p$32 = "测试插座与接口板";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1.35, _p$33]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([0.51, 0.88, 2.64]);
    const _p$34 = "插座固定件、载板和测试头连接座。";
    const _p$35 = (v_on) => {
      const _p$36 = "Test socket and interface board";
      const _p$37 = (v_k) => {
        const _p$38 = "frame";
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$38, 0, 1.265, _p$39, 0.47, 0.068, 0.44]);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "boltCircle", [0, 1.314, _p$40, 0.168, 12]);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.09]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$17 = 0;
        while (true) {
          const _ = _tmp$17;
          if (_ < _bind$2) {
            const item_21579 = _bind$3[_];
            let v_i = 0;
            let first_21605 = true;
            while (true) {
              if (first_21605) {
                first_21605 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 8, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
                break;
              }
              const _p$43 = "brass";
              const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.77);
              const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "box", [_p$43, item_21579, 1.329, _M0FP36vectie14moontown_2dweb6bridge3add(_p$44, _p$45), 0.021, 0.012, 0.01]);
              continue;
            }
            _tmp$17 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.447);
        const _p$43 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "plate", [0, 1.205, _p$42, 0.36, 0.132, _p$43]);
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.153);
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.409);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "connectors", [_p$44, 1.194, _p$45, 7, 0.05]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$36, _p$37]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$31, _p$32, 1, _tmp$15, _tmp$16, _p$34, _p$35]);
    const _p$36 = "ate";
    const _p$37 = "自动测试设备与连线";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.04);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0.02, 1.51, _p$38]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([0.44, 0.8, 3.31]);
    const _p$39 = "测试仪插槽、供电和连到测试插座的信号接口。";
    const _p$40 = (v_on) => {
      const _p$41 = "ATE instrument rack";
      const _p$42 = (v_k) => {
        const _tmp$19 = v_rack.val;
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.105);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_k, 0, 1.42, _p$43, 1.28, 4, 12]);
        let v_i = 0;
        let first_21964 = true;
        while (true) {
          if (first_21964) {
            first_21964 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 7, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
            break;
          }
          const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
          const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.143);
          const v_x = _M0FP36vectie14moontown_2dweb6bridge3add(_p$45, _p$46);
          let _tmp$20;
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
            const _p$48 = "power";
            _tmp$20 = _p$48;
          } else {
            const _p$48 = "data";
            _tmp$20 = _p$48;
          }
          const _tmp$21 = _tmp$20;
          const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.932);
          const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 1.27, _p$48]);
          const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.9);
          const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 1.16, _p$49]);
          const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
          const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_k, "line", [_tmp$21, 0.018, _tmp$22, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, 1.17, _p$51])]);
          continue;
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on, [v_base, _p$41, _p$42]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$36, _p$37, 1, _tmp$17, _tmp$18, _p$39, _p$40]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_builders.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "FT-12", _1: _p$18 }], 11));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildProcessAssemblies", _1: v_build_process_assemblies.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb28fab__process__assemblies__js10initialize({"addAssembly": townImport0["addAssembly"]});
export const buildProcessAssemblies = townModule["buildProcessAssemblies"];
