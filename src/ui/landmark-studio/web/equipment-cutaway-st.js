// Generated from src/ui/town-web/equipment_cutaway_st_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./equipment-cutaway-geometry.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function $oob() {
  throw new Error("Index out of bounds");
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, name, args);
}
function _M0FP36vectie14moontown_2dweb6bridge9construct(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
}
function _M0FP36vectie14moontown_2dweb6bridge6global(name) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP319moonbit_2dcommunity7rabbita2js10globalThis, name);
}
function _M0FP36vectie14moontown_2dweb6bridge7entries(item) {
  const items = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [item]);
  const _p = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        const _p$4 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$3);
        _p$2.buf[_p$3] = _p$4;
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$2;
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
function _M0FP36vectie14moontown_2dweb6bridge3put(target, key, item) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key, item);
  return item;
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
    const _p = `${_M0FP36vectie14moontown_2dweb6bridge4text(a)}${_M0FP36vectie14moontown_2dweb6bridge4text(b)}`;
    return _p;
  } else {
    const _p = _M0FP36vectie14moontown_2dweb6bridge6number(a) + _M0FP36vectie14moontown_2dweb6bridge6number(b);
    return _p;
  }
}
function _M0FP36vectie14moontown_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moontown_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(item) ? item : f();
}
function _M0FP36vectie14moontown_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? f() : item;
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
function _M0FP36vectie14moontown_2dweb6bridge6spread(items) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(items), "flat", []);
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(p, key) {
  return _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(p, key));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes3has(p, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(p, key));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes4norm(a, b) {
  let sum = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "x") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "x") + _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "y") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "y");
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(a, "z")) {
    sum = sum + _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "z") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "z");
  }
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(a, "w")) {
    sum = sum + _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "w") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "w");
  }
  return sum;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  let scale;
  if (key === "normalize") {
    const length = Math.sqrt(_M0FP36vectie14moontown_2dweb17equipment__shapes4norm(item, item));
    scale = length > 0 ? 1 / length : 1;
  } else {
    scale = _M0FP36vectie14moontown_2dweb6bridge6number(0 >>> 0 < args.length ? args[0] : $oob());
  }
  const _p = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(item, "x") * scale;
  const _p$2 = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(item, "y") * scale;
  return _M0FP36vectie14moontown_2dweb6bridge4call(item, "set", [_p, _p$2]);
}
function _M0FP36vectie14moontown_2dweb18equipment__support8required(target, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key);
}
function _M0FP36vectie14moontown_2dweb26equipment__cutaway__st__js10initialize(bindings) {
  const v_group = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_drum = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_link = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bolts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_trolley_serial = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dock_face_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pad_base_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pad_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cushion_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_reel_radius = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_belt_thickness = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_roller_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_roller_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_roller_radius = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_trolley_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_spectra_carrier = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_timing_loop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_hoist_floor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_strap_span = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_spur_gear = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_trolley_mechanics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_armature = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_set_hoist_tape = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_set_trolley_motion = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_induction_receiver = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_tdk_dock = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_cutaway = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_parent) => {
    const _tmp = v_group.val;
    const _p$2 = "Cleanway-style open-bottom enclosure";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$2]);
    const v_skirt = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_skirt, "moveTo", [0.54, 0.312]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_skirt, "lineTo", [0.647, 0.312]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_skirt, "quadraticCurveTo", [0.755, 0.312, 0.755, 0.202]);
    const _p$3 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.725);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_skirt, "lineTo", [0.755, _p$3]);
    const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.798);
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.798);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_skirt, "quadraticCurveTo", [0.755, _p$4, 0.688, _p$5]);
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.798);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_skirt, "lineTo", [0.542, _p$6]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_skirt, "lineTo", [0.542, 0.268]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_skirt, "closePath", []);
    const v_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_skirt, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 1.006 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 8 }], 3))]);
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_1069 = _bind$3[_];
        const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rig");
        const _p$8 = "pearl";
        const v_cheek = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [v_geometry, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "material", [_p$8])]);
        const _p$9 = "Rounded end cowl";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_cheek, "name", _p$9);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cheek, "position");
        const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.503);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "z", _p$10);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cheek, "scale"), "x", item_1069);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_shell, "add", [v_cheek]);
        const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$11, 1]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$5) {
            const item_1282 = _bind$6[_$2];
            const _tmp$7 = v_box.val;
            const _p$12 = "rubber";
            const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1069) * _M0FP36vectie14moontown_2dweb6bridge6number(0.655);
            const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.648);
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1282) * _M0FP36vectie14moontown_2dweb6bridge6number(0.511);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$12, _p$13, _p$14, _p$15, 0.066, 0.105, 0.017]);
            const _tmp$8 = v_bolts.val;
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1069) * _M0FP36vectie14moontown_2dweb6bridge6number(0.602);
            const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.255);
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1282) * _M0FP36vectie14moontown_2dweb6bridge6number(0.515);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17, _p$18]);
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1069) * _M0FP36vectie14moontown_2dweb6bridge6number(0.685);
            const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.767);
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1282) * _M0FP36vectie14moontown_2dweb6bridge6number(0.515);
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20, _p$21])]);
            const _p$22 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shell, _tmp$10, _p$22, 0.026]);
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$7 = v_box.val;
        const _p$12 = "silver";
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1069) * _M0FP36vectie14moontown_2dweb6bridge6number(0.566);
        const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$12, _p$13, _p$14, 0, 0.052, 0.036, 0.89]);
        const _tmp$8 = v_link.val;
        const _p$15 = "silver";
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1069) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17, _p$18]);
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1069) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shell, _p$15, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20, 0.43]), 0.028]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = v_box.val;
    const _p$8 = "pearl";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _p$8, 0, 0.272, 0, 1.11, 0.08, 1.002]);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.493);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$9, 0.493]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$5) {
        const item_1653 = _bind$6[_];
        const _tmp$5 = v_box.val;
        const _p$10 = "pearl";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_shell, _p$10, 0, 0.146, item_1653, 1.094, 0.256, 0.05]);
        const _tmp$6 = v_box.val;
        const _p$11 = "rubber";
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.023);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$11, 0, _p$12, item_1653, 1.086, 0.079, 0.046]);
        const _tmp$7 = v_bolts.val;
        const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 0.212, item_1653]), _M0FP36vectie14moontown_2dweb6bridge4list([0.49, 0.212, item_1653])]);
        const _p$14 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _tmp$8, _p$14, 0.026]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = v_box.val;
    const _p$10 = "rubber";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.173);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_shell, _p$10, 0, _p$11, _p$12, 1.06, 0.21, 0.028]);
    const _tmp$6 = v_box.val;
    const _p$13 = "silver";
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$13, 0, _p$14, 0.507, 0.117, 0.23, 0.027]);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.105);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.174);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.238);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$8) {
        const item_1945 = _bind$9[_];
        const _tmp$8 = v_drum.val;
        const _p$18 = "rubber";
        const _p$19 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shell, _p$18, 0, item_1945, 0.524, 0.043, 0.011, _p$19]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_shell;
  };
  v_build_trolley_cover.val = _p;
  const _p$2 = (v_parent, v_width, v_flange_bottom, v_flange_height, v_flange_width, v_flange_depth, arg_6) => {
    const v_inspectable = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => false);
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(333);
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$3) / _M0FP36vectie14moontown_2dweb6bridge6number(416);
    const v_depth = _p$4;
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(335);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$5) / _M0FP36vectie14moontown_2dweb6bridge6number(416);
    const v_height = _p$6;
    const v_flange_top = _M0FP36vectie14moontown_2dweb6bridge3add(v_flange_bottom, v_flange_height);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_flange_top) - _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
    const v_bottom = _p$7;
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.077);
    const v_plinth = _p$8;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(v_flange_bottom);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    const _p$10 = _tmp - _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
    const v_housing_top = _p$10;
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_housing_top) - _M0FP36vectie14moontown_2dweb6bridge6number(v_bottom);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) - _M0FP36vectie14moontown_2dweb6bridge6number(v_plinth);
    const v_skin_height = _p$12;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_bottom, v_plinth);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_middle = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$13);
    const _tmp$3 = v_box.val;
    const _p$14 = "silver";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_flange_height) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_flange = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$14, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_flange_bottom, _p$15), 0, v_flange_width, v_flange_height, v_flange_depth]);
    const _p$16 = "Spectra carrier lifting flange";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_flange, "name", _p$16);
    const _tmp$4 = v_box.val;
    const _p$17 = "steel";
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.02);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_housing_top, _p$18);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_flange_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_flange_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$17, 0, _tmp$5, 0, _p$19, _p$20, _p$21]);
    const _tmp$6 = v_box.val;
    const _p$22 = "navy";
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_plinth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_parent, _p$22, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_bottom, _p$23), 0, v_width, v_plinth, v_depth]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspectable)) {
      const _tmp$7 = v_box.val;
      const _p$24 = "rubber";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.433);
      const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.054);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.846);
      const v_near_side = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_parent, _p$24, _p$25, v_middle, _p$27, _p$28, v_skin_height, _p$29]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_near_side, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_near_side, "material"), "clone", []));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_near_side, "material"), "transparent", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_near_side, "material"), "opacity", 0.28);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_near_side, "material"), "depthWrite", false);
      const _tmp$8 = v_box.val;
      const _p$30 = "rubber";
      const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) * _M0FP36vectie14moontown_2dweb6bridge6number(0.433);
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.054);
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.846);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_parent, _p$30, _p$32, v_middle, _p$34, _p$35, v_skin_height, _p$36]);
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.467);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0.467]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$2) {
          const item_3398 = _bind$3[_];
          const _tmp$10 = v_box.val;
          const _p$38 = "rubber";
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3398) * _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height);
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(v_middle, _p$39);
          const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
          const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) * _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.827);
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.066);
          const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.846);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_parent, _p$38, 0, _tmp$11, _p$41, _p$42, _p$43, _p$44]);
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$10 = v_box.val;
      const _p$38 = "rubber";
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) * _M0FP36vectie14moontown_2dweb6bridge6number(0.428);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.827);
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.87);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.044);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_parent, _p$38, 0, v_middle, _p$40, _p$41, _p$42, _p$43]);
    } else {
      const _tmp$7 = v_box.val;
      const _p$24 = "rubber";
      const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) * _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.92);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.846);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_parent, _p$24, 0, v_middle, _p$26, _p$27, v_skin_height, _p$28]);
    }
    const _tmp$7 = v_group.val;
    const _p$24 = "Spectra removable door";
    const v_door = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_parent, _p$24, 0, v_middle, 0]);
    const _tmp$8 = v_box.val;
    const _p$25 = "navy";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.436);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.906);
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.853);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.071);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_door, _p$25, 0, 0, _p$26, _p$27, _p$28, _p$29]);
    const _tmp$9 = v_box.val;
    const _p$30 = "rubber";
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.482);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.754);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_door, _p$30, 0, 0, _p$31, _p$32, _p$33, _p$34]);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$2) {
        const item_3916 = _bind$3[_];
        const _tmp$11 = v_box.val;
        const _p$38 = "teal";
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.497);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.026);
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.006);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_door, _p$38, item_3916, 0, _p$39, _p$40, _p$41, _p$42]);
        const _tmp$12 = v_drum.val;
        const _p$43 = "steel";
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3916) * _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.496);
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.085);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.008);
        const _p$48 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_door, _p$43, _p$44, 0, _p$45, _p$46, _p$47, _p$48]);
        const _tmp$13 = v_box.val;
        const _p$49 = "rubber";
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3916) * _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.497);
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.044);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.013);
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.006);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_door, _p$49, _p$50, 0, _p$51, _p$52, _p$53, _p$54]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(0.476);
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.476);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$5) {
        const item_4183 = _bind$6[_];
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) * _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$43) * _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$42, _p$44, _p$45, _p$46]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$12 = 0;
        while (true) {
          const _$2 = _tmp$12;
          if (_$2 < _bind$8) {
            const item_4231 = _bind$9[_$2];
            const _tmp$13 = v_box.val;
            const _p$47 = "navy";
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.048);
            const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.95);
            const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.031);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_parent, _p$47, item_4183, v_middle, item_4231, _p$48, _p$49, _p$50]);
            _tmp$12 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42, 0, 0.13, 0.26]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$8) {
        const item_4380 = _bind$9[_];
        const _tmp$13 = v_box.val;
        const _p$43 = "navy";
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height) * _M0FP36vectie14moontown_2dweb6bridge6number(item_4380);
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.499);
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.53);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_skin_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.034);
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.002);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_door, _p$43, 0, _p$44, _p$45, _p$46, _p$47, _p$48]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_flange;
  };
  v_build_spectra_carrier.val = _p$2;
  const _p$3 = (v_parent) => {
    const _p$4 = (v_path, v_radius) => {
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16) - _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "moveTo", [0, _p$5]);
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16) - _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "lineTo", [0.23, _p$6]);
      const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "absarc", [0.23, 0.16, v_radius, _p$8, _p$9]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "lineTo", [0, _M0FP36vectie14moontown_2dweb6bridge3add(0.16, v_radius)]);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "absarc", [0, 0.16, v_radius, _p$10, _p$11]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "closePath", []);
      return v_path;
    };
    const v_loop = _p$4;
    const v_shape = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_loop, [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), 0.059]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shape, "holes"), "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_loop, [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []), 0.047])]);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.027 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 12 }], 3))]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rig");
    const _p$5 = "rubber";
    const v_belt = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "material", [_p$5])]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_belt, "rotation");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "y", _p$6);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_belt, "position"), "x", 0.291);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_belt]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_timing_loop.val = _p$3;
  const _p$4 = (v_parent, v_y, v_width, v_height, v_depth, v_paint) => {
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$5, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_5226 = _bind$3[_];
        const _tmp$2 = v_box.val;
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(item_5226) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_depth, 0.13));
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$7, 0.055);
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, v_paint, 0, v_y, _tmp$3, v_width, v_height, _p$9]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_parent, v_paint, 0, v_y, 0.055, 0.264, v_height, 0.13]);
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, 1]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const item_5385 = _bind$6[_];
        const _tmp$3 = v_box.val;
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(item_5385) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_width, 0.496));
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.496);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, v_paint, _p$8, v_y, 0.055, _p$10, v_height, 0.13]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_hoist_floor.val = _p$4;
  const _p$5 = (v_panel, v_ax, v_ay, v_az, v_bx, v_by, v_bz) => {
    const v_direction = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_panel, "userData"), "direction");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bx) - _M0FP36vectie14moontown_2dweb6bridge6number(v_ax);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_by) - _M0FP36vectie14moontown_2dweb6bridge6number(v_ay);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bz) - _M0FP36vectie14moontown_2dweb6bridge6number(v_az);
    v_direction.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "set", [_p$6, _p$7, _p$8]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_panel, "position");
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_ax, v_bx)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_ay, v_by)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_az, v_bz)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_p$9, _p$10, _p$11]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_panel, "scale"), "y", _M0FP36vectie14moontown_2dweb6bridge4call(v_direction.val, "length", []));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_panel, "quaternion"), "setFromUnitVectors", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_panel, "userData"), "axis"), _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(v_direction.val, "normalize", [])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_strap_span.val = _p$5;
  const _p$6 = (v_parent, v_name, v_paint, v_x, v_y, v_z, v_teeth) => {
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_teeth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.006);
    const v_pitch = _p$7;
    const v_shape = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    let first_5917 = true;
    while (true) {
      if (first_5917) {
        first_5917 = false;
      } else {
        v_i.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1);
        v_i.val;
      }
      const _tmp = v_i.val;
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_teeth) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$8, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        break;
      }
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_teeth) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$12 = _tmp$2 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
      const v_a = _p$12;
      let _tmp$3;
      const _p$13 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i.val), _M0FP36vectie14moontown_2dweb6bridge6number(4));
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$13, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$14, () => {
        const _p$15 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i.val), _M0FP36vectie14moontown_2dweb6bridge6number(4));
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$15, 2);
        return _p$16;
      }))) {
        _tmp$3 = 0.007;
      } else {
        const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.007);
        _tmp$3 = _p$15;
      }
      const v_r = _M0FP36vectie14moontown_2dweb6bridge3add(v_pitch, _tmp$3);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
      const v_px = _p$15;
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
      const v_py = _p$16;
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i.val, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_shape, "moveTo", [v_px, v_py]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_shape, "lineTo", [v_px, v_py]);
      }
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_shape, "closePath", []);
    const v_bore = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_bore, "absarc", [0, 0, 0.014, 0, _p$8, true]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shape, "holes"), "push", [v_bore]);
    const v_gear = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.022 }, { _0: "bevelEnabled", _1: false }], 2))]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rig"), "material", [v_paint])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_gear, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gear, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_gear]);
    return v_gear;
  };
  v_spur_gear.val = _p$6;
  const _p$7 = (v_body) => {
    const _tmp = v_group.val;
    const _p$8 = "走行轮架";
    const v_drive = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_body, _p$8]);
    const _tmp$2 = v_box.val;
    const _p$9 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_drive, _p$9, 0, 0.26, 0, 1.28, 0.18, 0.54]);
    const v_wheels = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_guide_rollers = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$10, 0.47]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_6820 = _bind$3[_];
        const _tmp$4 = v_drum.val;
        const _p$11 = "silver";
        const _p$12 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_drive, _p$11, item_6820, 0.38, 0, 0.065, 0.87, _p$12]);
        const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 0.45]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$5) {
            const item_6901 = _bind$6[_$2];
            const v_side = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [item_6901]);
            const _tmp$6 = v_box.val;
            const _p$14 = "steel";
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6901);
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.134);
            const _p$16 = _tmp$7 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_drive, _p$14, item_6820, 0.29, _p$16, 0.17, 0.15, 0.09]);
            const _tmp$8 = v_ring.val;
            const _p$17 = "copper";
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6901);
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.119);
            const _p$19 = _tmp$9 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
            const _p$20 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_drive, _p$17, item_6820, 0.38, _p$19, _p$20, 0.128]);
            const _tmp$10 = v_drum.val;
            const _p$21 = "navy";
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6901);
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.144);
            const _p$23 = _tmp$11 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$22);
            const _p$24 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_drive, _p$21, item_6820, 0.38, _p$23, 0.086, 0.045, _p$24]);
            const _tmp$12 = v_group.val;
            const _p$25 = "走行轮";
            const v_pivot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_drive, _p$25, item_6820, 0.38, item_6901]);
            const _tmp$13 = v_drum.val;
            const _p$26 = "rubber";
            const _p$27 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_pivot, _p$26, 0, 0, 0, 0.236, 0.1, _p$27]);
            const _tmp$14 = v_drum.val;
            const _p$28 = "silver";
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [item_6901])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
            const _p$30 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_pivot, _p$28, 0, 0, _p$29, 0.148, 0.038, _p$30]);
            const _tmp$15 = v_drum.val;
            const _p$31 = "navy";
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [item_6901])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.086);
            const _p$33 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_pivot, _p$31, 0, 0, _p$32, 0.065, 0.018, _p$33]);
            const _tmp$16 = v_ring.val;
            const _p$34 = "steel";
            const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [item_6901])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.082);
            const _p$36 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_pivot, _p$34, 0, 0, _p$35, _p$36, 0.15]);
            let v_i = 0;
            let first_7416 = true;
            while (true) {
              if (first_7416) {
                first_7416 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 5, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
                break;
              }
              const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
              const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) / _M0FP36vectie14moontown_2dweb6bridge6number(5);
              const v_theta = _p$40;
              const _tmp$17 = v_drum.val;
              const _p$41 = "amber";
              const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(0.049) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_theta]));
              const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(0.049) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_theta]));
              const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [item_6901])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.086);
              const _p$45 = "z";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_pivot, _p$41, _p$42, _p$43, _p$44, 0.026, 0.018, _p$45]);
              continue;
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_wheels, "push", [v_pivot]);
            _tmp$5 = _$2 + 1 | 0;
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
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$11, 0.58]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$5) {
        const item_7632 = _bind$6[_];
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$12, 1]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$8) {
            const item_7660 = _bind$9[_$2];
            const _tmp$6 = v_box.val;
            const _p$13 = "navy";
            const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7660) * _M0FP36vectie14moontown_2dweb6bridge6number(0.247);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_drive, _p$13, item_7632, 0.303, _p$14, 0.14, 0.13, 0.13]);
            const _tmp$7 = v_group.val;
            const _p$15 = "Rail side guide roller";
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7660) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2975);
            const v_roller = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_drive, _p$15, item_7632, 0.283, _p$16]);
            const _tmp$8 = v_drum.val;
            const _p$17 = "teal";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_roller, _p$17, 0, 0, 0, 0.135, 0.059]);
            const _tmp$9 = v_drum.val;
            const _p$18 = "silver";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_roller, _p$18, 0.027, 0.03, 0, 0.035, 0.009]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_guide_rollers, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "roller", _1: v_roller }, { _0: "side", _1: item_7660 }], 2))]);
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
    const _tmp$5 = v_bolts.val;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.53, 0.36, 0.2]);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, 0.36, 0.2]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.53, 0.36, _p$13]);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_drive, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$7, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, 0.36, _p$15])])]);
    const _tmp$9 = v_group.val;
    const _p$16 = "走行电机与减速箱";
    const v_motor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_body, _p$16]);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
    const v_axle_x = _p$17;
    const v_input_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_axle_x, 0.216);
    const v_shaft_y = 0.38;
    const _tmp$10 = v_box.val;
    const _p$18 = "navy";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_shaft_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_motor, _p$18, v_input_x, _p$19, 0.05, 0.32, 0.14, 0.3]);
    const _tmp$11 = v_drum.val;
    const _p$20 = "teal";
    const _p$21 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_motor, _p$20, v_input_x, v_shaft_y, 0.075, 0.195, 0.2, _p$21]);
    let v_i = 0;
    let first_8232 = true;
    while (true) {
      if (first_8232) {
        first_8232 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        break;
      }
      const _tmp$12 = v_drum.val;
      const _p$23 = "steel";
      const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.017);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.032);
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$24, _p$25);
      const _p$26 = "z";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_motor, _p$23, v_input_x, v_shaft_y, _tmp$13, 0.213, 0.012, _p$26]);
      continue;
    }
    const _tmp$12 = v_drum.val;
    const _p$22 = "navy";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
    const _p$24 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_motor, _p$22, v_input_x, v_shaft_y, _p$23, 0.174, 0.033, _p$24]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_armature.val, [v_motor, v_input_x, v_shaft_y, 0.2]);
    const _tmp$13 = v_group.val;
    const _p$25 = "输出联轴器";
    const v_coupling = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_motor, _p$25, v_input_x, v_shaft_y, 0.225]);
    const _tmp$14 = v_drum.val;
    const _p$26 = "amber";
    const _p$27 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_coupling, _p$26, 0, 0, 0, 0.133, 0.094, _p$27]);
    const _tmp$15 = v_box.val;
    const _p$28 = "navy";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_coupling, _p$28, 0.042, 0.018, 0.05, 0.036, 0.025, 0.012]);
    const _tmp$16 = v_group.val;
    const _p$29 = "编码器盘";
    const v_encoder = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_motor, _p$29, v_input_x, v_shaft_y, 0.287]);
    const _tmp$17 = v_drum.val;
    const _p$30 = "silver";
    const _p$31 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_encoder, _p$30, 0, 0, 0, 0.127, 0.023, _p$31]);
    let v_i$2 = 0;
    let first_8674 = true;
    while (true) {
      if (first_8674) {
        first_8674 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 10, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        break;
      }
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
      const v_angle = _p$35;
      const _tmp$18 = v_box.val;
      const _p$36 = "navy";
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(0.047) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(0.047) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_encoder, _p$36, _p$37, _p$38, 0.014, 0.014, 0.017, 0.012]);
      continue;
    }
    const _tmp$18 = v_box.val;
    const _p$32 = "amber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_motor, _p$32, _M0FP36vectie14moontown_2dweb6bridge3add(v_input_x, 0.07), _M0FP36vectie14moontown_2dweb6bridge3add(v_shaft_y, 0.065), 0.304, 0.047, 0.034, 0.04]);
    const _tmp$19 = v_box.val;
    const _p$33 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_motor, _p$33, _M0FP36vectie14moontown_2dweb6bridge3add(v_input_x, 0.11), _M0FP36vectie14moontown_2dweb6bridge3add(v_shaft_y, 0.105), 0.314, 0.127, 0.05, 0.063]);
    const _tmp$20 = v_spur_gear.val;
    const _p$34 = "减速箱输入小齿轮";
    const _p$35 = "amber";
    const v_pinion = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_motor, _p$34, _p$35, v_input_x, v_shaft_y, 0.339, 12]);
    const _tmp$21 = v_spur_gear.val;
    const _p$36 = "减速箱输出齿轮";
    const _p$37 = "steel";
    const v_reduction = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_motor, _p$36, _p$37, v_axle_x, v_shaft_y, 0.339, 24]);
    const _tmp$22 = v_drum.val;
    const _p$38 = "silver";
    const _p$39 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_motor, _p$38, v_input_x, v_shaft_y, 0.322, 0.027, 0.14, _p$39]);
    const _tmp$23 = v_drum.val;
    const _p$40 = "silver";
    const _p$41 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_motor, _p$40, v_axle_x, v_shaft_y, 0.31, 0.027, 0.15, _p$41]);
    const _tmp$24 = v_link.val;
    const _p$42 = "rubber";
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([v_input_x, 0.33, _p$43]);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_motor, _p$42, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([v_input_x, 0.24, _p$44]), 0.027]);
    const _tmp$26 = v_link.val;
    const _p$45 = "rubber";
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([v_input_x, 0.24, _p$46]);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_motor, _p$45, _tmp$27, _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 0.16, _p$48]), 0.027]);
    const _tmp$28 = v_bolts.val;
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 0.322, 0.14]);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, 0.322, 0.14]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$51, 0.322, _p$52]);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$29, _tmp$30, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, 0.322, _p$54])]);
    const _p$55 = "y";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_motor, _tmp$32, _p$55, 0.044]);
    const _tmp$33 = v_group.val;
    const _p$56 = "卷筒与双吊带";
    const v_hoist = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_body, _p$56]);
    const _tmp$34 = v_box.val;
    const _p$57 = "silver";
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_hoist, _p$57, 0.15, 0.064, _p$58, 0.66, 0.065, 0.16]);
    const _tmp$35 = v_drum.val;
    const _p$59 = "teal";
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _p$61 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_hoist, _p$59, 0.13, 0.162, _p$60, 0.163, 0.22, _p$61]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.048, 0.092, 0.136, 0.18, 0.224]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$36 = 0;
    while (true) {
      const _ = _tmp$36;
      if (_ < _bind$8) {
        const item_9583 = _bind$9[_];
        const _tmp$37 = v_drum.val;
        const _p$62 = "steel";
        const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
        const _p$64 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_hoist, _p$62, item_9583, 0.162, _p$63, 0.175, 0.02, _p$64]);
        _tmp$36 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$37 = v_drum.val;
    const _p$62 = "silver";
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _p$64 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_hoist, _p$62, 0.272, 0.16, _p$63, 0.041, 0.111, _p$64]);
    const _tmp$38 = v_drum.val;
    const _p$65 = "silver";
    const _p$66 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_hoist, _p$65, 0.02, 0.16, 0, 0.051, 0.57, _p$66]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_timing_loop.val, [v_hoist]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$67]);
    const _p$68 = (v_z) => {
      const _tmp$40 = v_group.val;
      const _p$69 = "Hoist timing pulley";
      const v_pulley = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_hoist, _p$69, 0.305, 0.16, v_z]);
      const _tmp$41 = v_drum.val;
      const _p$70 = "steel";
      const _p$71 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_pulley, _p$70, 0, 0, 0, 0.098, 0.046, _p$71]);
      const _tmp$42 = v_drum.val;
      const _p$72 = "navy";
      const _p$73 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_pulley, _p$72, 0, 0, 0, 0.037, 0.058, _p$73]);
      const _tmp$43 = v_box.val;
      const _p$74 = "amber";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_pulley, _p$74, 0.026, 0.031, 0, 0.009, 0.023, 0.011]);
      return v_pulley;
    };
    const v_drive_pulleys = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "map", [_p$68]);
    const v_reels = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$69, 0.19]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$40 = 0;
    while (true) {
      const _ = _tmp$40;
      if (_ < _bind$11) {
        const item_10091 = _bind$12[_];
        const _tmp$41 = v_group.val;
        const _p$70 = "Suspension tape reel";
        const v_spool = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_hoist, _p$70, item_10091, 0.16, 0]);
        const _tmp$42 = v_drum.val;
        const _p$71 = "navy";
        const _p$72 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_spool, _p$71, 0, 0, 0, 0.128, 0.109, _p$72]);
        const _tmp$43 = v_drum.val;
        const _p$73 = "amber";
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reel_radius.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$75 = "x";
        const v_winding = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_spool, _p$73, 0, 0, 0, _p$74, 0.075, _p$75]);
        const _p$76 = "Wound suspension tape";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_winding, "name", _p$76);
        const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.051);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$77, 0.051]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$44 = 0;
        while (true) {
          const _$2 = _tmp$44;
          if (_$2 < _bind$14) {
            const item_10345 = _bind$15[_$2];
            const _tmp$45 = v_ring.val;
            const _p$78 = "steel";
            const _p$79 = "x";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_spool, _p$78, item_10345, 0, 0, _p$79, 0.204]);
            const _tmp$46 = v_drum.val;
            const _p$80 = "navy";
            const _p$81 = "x";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_spool, _p$80, item_10345, 0, 0, 0.155, 0.016, _p$81]);
            _tmp$44 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$45 = v_box.val;
        const _p$78 = "pearl";
        const v_mark = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_spool, _p$78, 0, v_reel_radius.val, 0, 0.071, 0.006, 0.025]);
        const _tmp$46 = v_group.val;
        const _p$79 = "Suspension tape guide roller";
        const v_roller = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_hoist, _p$79, item_10091, v_roller_y.val, v_roller_z.val]);
        const _tmp$47 = v_drum.val;
        const _p$80 = "steel";
        const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_radius.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$82 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_roller, _p$80, 0, 0, 0, _p$81, 0.108, _p$82]);
        const _tmp$48 = v_box.val;
        const _p$83 = "navy";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_roller, _p$83, 0, 0.027, 0.027, 0.098, 0.012, 0.013]);
        const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.057);
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$84, 0.057]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$49 = 0;
        while (true) {
          const _$2 = _tmp$49;
          if (_$2 < _bind$17) {
            const item_10743 = _bind$18[_$2];
            const _tmp$50 = v_drum.val;
            const _p$85 = "navy";
            const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3add(item_10091, item_10743);
            const _tmp$52 = v_roller_y.val;
            const _tmp$53 = v_roller_z.val;
            const _p$86 = "x";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_hoist, _p$85, _tmp$51, _tmp$52, _tmp$53, 0.051, 0.024, _p$86]);
            _tmp$49 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$50 = v_box.val;
        const _p$85 = "navy";
        const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
        const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_z.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.008);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_hoist, _p$85, item_10091, _p$86, _p$87, 0.14, 0.034, 0.073]);
        const _p$88 = (v_parent, v_name) => {
          const _tmp$51 = v_box.val;
          const _p$89 = "amber";
          const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
          const v_tape = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_parent, _p$89, item_10091, _p$90, 0.08, 0.073, 0.1, 0.011]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_tape, "name", v_name);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tape, "userData"), "direction", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), []));
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tape, "userData"), "axis", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [0, 1, 0]));
          return v_tape;
        };
        const v_ribbon = _p$88;
        const _p$89 = "Reel-to-roller tape span";
        const v_lead = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ribbon, [v_hoist, _p$89]);
        const _p$90 = "Tape at guide roller";
        const v_wrap = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ribbon, [v_hoist, _p$90]);
        const _p$91 = "Hanging tape span";
        const v_tail = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ribbon, [v_body, _p$91]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_reels, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: item_10091 }, { _0: "spool", _1: v_spool }, { _0: "winding", _1: v_winding }, { _0: "mark", _1: v_mark }, { _0: "roller", _1: v_roller }, { _0: "lead", _1: v_lead }, { _0: "wrap", _1: v_wrap }, { _0: "tail", _1: v_tail }], 8))]);
        _tmp$40 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$41 = v_box.val;
    const _p$70 = "navy";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_hoist, _p$70, 0.32, 0.19, 0.15, 0.1, 0.085, 0.1]);
    const _tmp$42 = v_bolts.val;
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$71, 0.095, 0.16]);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([0.4, 0.095, 0.16]);
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$72, 0.095, _p$73]);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$43, _tmp$44, _tmp$45, _M0FP36vectie14moontown_2dweb6bridge4list([0.4, 0.095, _p$74])]);
    const _p$75 = "y";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_hoist, _tmp$46, _p$75, 0.05]);
    const _tmp$47 = v_group.val;
    const _p$76 = "Hoist dock stops";
    const v_dock = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_body, _p$76]);
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$77, 1]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$48 = 0;
    while (true) {
      const _ = _tmp$48;
      if (_ < _bind$14) {
        const item_11567 = _bind$15[_];
        const _tmp$49 = v_box.val;
        const _p$78 = "navy";
        const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(item_11567) * _M0FP36vectie14moontown_2dweb6bridge6number(0.243);
        const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.267);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_dock, _p$78, _p$79, _p$80, v_cushion_z.val, 0.145, 0.133, 0.151]);
        const _tmp$50 = v_box.val;
        const _p$81 = "silver";
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(item_11567) * _M0FP36vectie14moontown_2dweb6bridge6number(0.243);
        const v_stop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_dock, _p$81, _p$82, _M0FP36vectie14moontown_2dweb6bridge3add(v_dock_face_y.val, 0.018), v_cushion_z.val, 0.146, 0.036, 0.163]);
        const _p$83 = "Hoist dock face";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_stop, "name", _p$83);
        const _tmp$51 = v_bolts.val;
        const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(item_11567) * _M0FP36vectie14moontown_2dweb6bridge6number(0.243);
        const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.205);
        const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_cushion_z.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.053);
        const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$84, _p$85, _p$86]);
        const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(item_11567) * _M0FP36vectie14moontown_2dweb6bridge6number(0.243);
        const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.205);
        const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$52, _M0FP36vectie14moontown_2dweb6bridge4list([_p$87, _p$88, _M0FP36vectie14moontown_2dweb6bridge3add(v_cushion_z.val, 0.053)])]);
        const _p$89 = "y";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_dock, _tmp$53, _p$89, 0.036]);
        _tmp$48 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$49 = v_group.val;
    const _p$78 = "抓具总成";
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const v_hook = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_body, _p$78, 0, _p$79, 0]);
    const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 0.19]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$50 = 0;
    while (true) {
      const _ = _tmp$50;
      if (_ < _bind$17) {
        const item_11921 = _bind$18[_];
        const _tmp$51 = v_box.val;
        const _p$81 = "navy";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_hook, _p$81, item_11921, 0.085, _M0FP36vectie14moontown_2dweb6bridge3add(v_roller_z.val, v_roller_radius.val), 0.104, 0.064, 0.053]);
        const _tmp$52 = v_drum.val;
        const _p$82 = "silver";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_hook, _p$82, item_11921, 0.114, _M0FP36vectie14moontown_2dweb6bridge3add(v_roller_z.val, v_roller_radius.val), 0.067, 0.021]);
        _tmp$50 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$51 = v_box.val;
    const _p$81 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_hook, _p$81, 0, 0.016, 0, 0.69, 0.09, 0.115]);
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.172);
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$82, 0.172]));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$52 = 0;
    while (true) {
      const _ = _tmp$52;
      if (_ < _bind$20) {
        const item_12273 = _bind$21[_];
        const _tmp$53 = v_box.val;
        const _p$83 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [v_hook, _p$83, 0, 0.016, item_12273, 0.69, 0.09, 0.072]);
        _tmp$52 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.327);
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$83, 0.327]));
    const _bind$23 = _bind$22.len;
    const _bind$24 = _bind$22.buf;
    let _tmp$53 = 0;
    while (true) {
      const _ = _tmp$53;
      if (_ < _bind$23) {
        const item_12346 = _bind$24[_];
        const _tmp$54 = v_box.val;
        const _p$84 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_hook, _p$84, item_12346, 0.016, 0, 0.037, 0.09, 0.42]);
        _tmp$53 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$54 = v_box.val;
    const _p$84 = "navy";
    const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_hook, _p$84, 0, 0.074, _p$85, 0.34, 0.088, 0.22]);
    const _tmp$55 = v_drum.val;
    const _p$86 = "teal";
    const _p$87 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [v_hook, _p$86, 0.03, 0.09, 0.086, 0.09, 0.18, _p$87]);
    const _tmp$56 = v_drum.val;
    const _p$88 = "silver";
    const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.029);
    const _p$90 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [v_hook, _p$88, 0, _p$89, 0, 0.055, 0.59, _p$90]);
    const _tmp$57 = v_box.val;
    const _p$91 = "amber";
    const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [v_hook, _p$91, 0, _p$92, 0.113, 0.14, 0.028, 0.062]);
    const _tmp$58 = v_box.val;
    const _p$93 = "silver";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [v_hook, _p$93, 0, 0.073, 0, 0.61, 0.034, 0.057]);
    const _tmp$59 = v_bolts.val;
    const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.172);
    const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$94, 0.074, _p$95]);
    const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.172);
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge4list([0.29, 0.074, _p$96]);
    const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$60, _tmp$61, _M0FP36vectie14moontown_2dweb6bridge4list([_p$97, 0.074, 0.172]), _M0FP36vectie14moontown_2dweb6bridge4list([0.29, 0.074, 0.172])]);
    const _p$98 = "y";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_hook, _tmp$62, _p$98, 0.047]);
    const v_pads = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$99, 1]);
    const _p$100 = (v_side) => {
      const _tmp$64 = v_group.val;
      const _p$101 = "夹爪";
      const _p$102 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
      const v_jaw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [v_hook, _p$101, _p$102, _p$103, 0]);
      const _tmp$65 = v_box.val;
      const _p$104 = "navy";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [v_jaw, _p$104, 0, 0.129, 0.032, 0.104, 0.028, 0.301]);
      const _tmp$66 = v_box.val;
      const _p$105 = "teal";
      const _tmp$67 = v_pad_base_y.val;
      const _p$106 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_height.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [v_jaw, _p$105, 0, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$67, _p$106), v_cushion_z.val, 0.091, v_pad_height.val, 0.108]);
      const _p$107 = "Jaw docking cushion";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pad, "name", _p$107);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pads, "push", [v_pad]);
      const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.103);
      const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$108, 0.103]));
      const _bind$26 = _bind$25.len;
      const _bind$27 = _bind$25.buf;
      let _tmp$68 = 0;
      while (true) {
        const _ = _tmp$68;
        if (_ < _bind$26) {
          const item_13042 = _bind$27[_];
          const _tmp$69 = v_box.val;
          const _p$109 = "navy";
          const _p$110 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.004);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [v_jaw, _p$109, 0, _p$110, item_13042, 0.079, 0.263, 0.058]);
          _tmp$68 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$69 = v_box.val;
      const _p$109 = "steel";
      const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
      const _p$110 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
      const _p$111 = _tmp$70 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$110);
      const _p$112 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.122);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [v_jaw, _p$109, _p$111, _p$112, 0, 0.191, 0.055, 0.29]);
      const _tmp$71 = v_box.val;
      const _p$113 = "rubber";
      const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
      const _p$114 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
      const _p$115 = _tmp$72 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$114);
      const _p$116 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.089);
      const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [v_jaw, _p$113, _p$115, _p$116, 0, 0.147, 0.02, 0.252]);
      const _p$117 = "Jaw flange contact pad";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$73, "name", _p$117);
      return v_jaw;
    };
    const v_jaws = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$63, "map", [_p$100]);
    const _tmp$64 = v_spur_gear.val;
    const _p$101 = "夹爪同步齿轮";
    const _p$102 = "amber";
    const v_jaw_gear = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [v_hook, _p$101, _p$102, 0, 0.098, 0.044, 12]);
    const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$103, 1]);
    const _p$104 = (v_side) => {
      const _tmp$66 = v_group.val;
      const _p$105 = "夹爪滑动齿条";
      const _p$106 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.071);
      const v_rack = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [v_hook, _p$105, 0, _M0FP36vectie14moontown_2dweb6bridge3add(0.098, _p$106), 0.061]);
      const _tmp$67 = v_box.val;
      const _p$107 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [v_rack, _p$107, 0, 0, 0, 0.3, 0.032, 0.029]);
      const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
      let v_i$3 = _p$108;
      let first_13569 = true;
      while (true) {
        if (first_13569) {
          first_13569 = false;
        } else {
          v_i$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$3, 1);
          v_i$3;
        }
        const _p$109 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$3, 4, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$109)) {
          break;
        }
        const _tmp$68 = v_box.val;
        const _p$110 = "amber";
        const _p$111 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) * _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
        const _p$112 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_side);
        const _p$113 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$112) * _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$68, [v_rack, _p$110, _p$111, _p$113, 0, 0.015, 0.023, 0.024]);
        continue;
      }
      return v_rack;
    };
    const v_racks = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$65, "map", [_p$104]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "drive", _1: v_drive }, { _0: "motor", _1: v_motor }, { _0: "hoist", _1: v_hoist }, { _0: "wheels", _1: v_wheels }, { _0: "guideRollers", _1: v_guide_rollers }, { _0: "coupling", _1: v_coupling }, { _0: "encoder", _1: v_encoder }, { _0: "pinion", _1: v_pinion }, { _0: "reduction", _1: v_reduction }, { _0: "reels", _1: v_reels }, { _0: "drivePulleys", _1: v_drive_pulleys }, { _0: "hook", _1: v_hook }, { _0: "jaws", _1: v_jaws }, { _0: "pads", _1: v_pads }, { _0: "jawGear", _1: v_jaw_gear }, { _0: "racks", _1: v_racks }], 16));
  };
  v_build_trolley_mechanics.val = _p$7;
  const _p$8 = (v_parent, v_x, v_y, v_z) => {
    const _tmp = v_drum.val;
    const _p$9 = "silver";
    const _p$10 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$9, v_x, v_y, v_z, 0.07, 0.19, _p$10]);
    const _tmp$2 = v_ring.val;
    const _p$11 = "amber";
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
    const _p$13 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$11, v_x, v_y, _p$12, _p$13, 0.16]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_armature.val = _p$8;
  const _p$9 = (v_parts, v_drop) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_drop) - _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const v_paid_out = _p$10;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [0.064, 2]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_reel_radius.val, 2]));
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_belt_thickness.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_paid_out);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$13 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
    const v_radius = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "sqrt", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [_tmp$3, _p$13])]);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reel_radius.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
    const _p$16 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) / _M0FP36vectie14moontown_2dweb6bridge6number(v_belt_thickness.val);
    const v_rotation = _p$17;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "drivePulleys");
    const _p$18 = (v_pulley) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pulley, "rotation"), "x", v_rotation);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "forEach", [_p$18]);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const v_dy = _p$19;
    const v_distance = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dy, v_roller_z.val]);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_radius.val);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) / _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
    const v_along = _p$21;
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_along) * _M0FP36vectie14moontown_2dweb6bridge6number(v_along);
    const _p$23 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$22);
    const v_across = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "sqrt", [_p$23]);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dy) * _M0FP36vectie14moontown_2dweb6bridge6number(v_along);
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_z.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_across);
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$24, _p$25)) / _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
    const v_ny = _p$26;
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_z.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_along);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27);
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dy) * _M0FP36vectie14moontown_2dweb6bridge6number(v_across);
    const _p$29 = _tmp$9 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
    const v_nz = _p$30;
    const v_end_z = _M0FP36vectie14moontown_2dweb6bridge3add(v_roller_z.val, v_roller_radius.val);
    const v_offset = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "hoist"), "position");
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "reels"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$2) {
        const item_14560 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_14560, "x");
        const v_spool = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_14560, "spool");
        const v_winding = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_14560, "winding");
        const v_mark = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_14560, "mark");
        const v_roller = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_14560, "roller");
        const v_lead = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_14560, "lead");
        const v_wrap = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_14560, "wrap");
        const v_tail = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_14560, "tail");
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spool, "rotation"), "x", v_rotation);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_winding, "scale");
        const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_winding, "scale");
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "x", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "z", _p$31));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mark, "position"), "y", v_radius);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_roller, "rotation");
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_paid_out) / _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_radius.val);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "x", _p$32);
        const _tmp$14 = v_roller_y.val;
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_ny) * _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_radius.val);
        const v_contact_y = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$14, _p$33);
        const _tmp$15 = v_roller_z.val;
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nz) * _M0FP36vectie14moontown_2dweb6bridge6number(v_roller_radius.val);
        const v_contact_z = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$34);
        const _tmp$16 = v_strap_span.val;
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_ny) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(0.16, _p$35);
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nz) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_lead, v_x, _tmp$17, _p$36, v_x, v_contact_y, v_contact_z]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_strap_span.val, [v_wrap, v_x, v_contact_y, v_contact_z, v_x, v_roller_y.val, v_end_z]);
        const _tmp$18 = v_strap_span.val;
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_offset, "x"));
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_roller_y.val, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_offset, "y"));
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3add(v_end_z, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_offset, "z"));
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_drop);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_tail, _tmp$19, _tmp$20, _tmp$21, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, 0.124), v_end_z]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_set_hoist_tape.val = _p$9;
  const _p$10 = (v_parts, v_wheel_angle, v_drop, v_closed) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "wheels");
    const _p$11 = (v_wheel) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wheel, "rotation"), "z", v_wheel_angle);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "forEach", [_p$11]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "guideRollers");
    const _p$12 = (arg_0) => {
      const v_roller = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "roller");
      const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "side");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_roller, "rotation");
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(v_wheel_angle);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) * _M0FP36vectie14moontown_2dweb6bridge6number(0.118);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) / _M0FP36vectie14moontown_2dweb6bridge6number(0.0675);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _p$15);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "forEach", [_p$12]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "coupling"), "rotation");
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_wheel_angle);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "z", _p$14);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "encoder"), "rotation");
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_wheel_angle);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "z", _p$16);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "pinion"), "rotation");
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_wheel_angle);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "z", _p$18);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "reduction"), "rotation");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(24);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "z", _M0FP36vectie14moontown_2dweb6bridge3add(v_wheel_angle, _p$19));
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "hook"), "position");
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_drop);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "y", _p$20);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_hoist_tape.val, [v_parts, v_drop]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "jaws");
    const _p$21 = (v_jaw, v_index) => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_jaw, "position");
      let _tmp$10;
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        _tmp$10 = _p$23;
      } else {
        _tmp$10 = 1;
      }
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$10);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_closed) * _M0FP36vectie14moontown_2dweb6bridge6number(0.117);
      const _p$24 = _tmp$12 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$23);
      const _p$25 = _tmp$11 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "x", _p$25);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "forEach", [_p$21]);
    const v_pad_top = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "hook"), "position"), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "jaws"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position"), "y")), v_pad_base_y.val), v_pad_height.val);
    let v_compression;
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_closed, 0.94, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_top) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dock_face_y.val);
      v_compression = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "max", [0, _p$23]);
    } else {
      v_compression = 0;
    }
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_height.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_compression);
    const v_height = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "max", [0.016, _p$23]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "pads");
    const _p$24 = (v_pad) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pad, "scale"), "y", v_height);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pad, "position");
      const _tmp$12 = v_pad_base_y.val;
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$12, _p$25));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "forEach", [_p$24]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "jawGear"), "rotation");
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_closed) * _M0FP36vectie14moontown_2dweb6bridge6number(0.117);
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) / _M0FP36vectie14moontown_2dweb6bridge6number(0.072);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "z", _p$26);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "racks");
    const _p$27 = (v_rack, v_index) => {
      const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rack, "position");
      let _tmp$14;
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        _tmp$14 = 1;
      } else {
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        _tmp$14 = _p$29;
      }
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$14) * _M0FP36vectie14moontown_2dweb6bridge6number(v_closed);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) * _M0FP36vectie14moontown_2dweb6bridge6number(0.117);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "x", _p$30);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "forEach", [_p$27]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_set_trolley_motion.val = _p$10;
  const _p$11 = (v_body, v_stand) => {
    const _tmp = v_group.val;
    const _p$12 = "HID pickup and inverter";
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const v_pickup = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_body, _p$12, 0.27, 0.48, _p$13]);
    const _tmp$2 = v_group.val;
    const _p$14 = "Open ferrite core";
    const v_core = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_pickup, _p$14]);
    const _tmp$3 = v_box.val;
    const _p$15 = "rubber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_core, _p$15, 0, 0, 0, 0.23, 0.23, 0.062]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.105);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 0, 0.105]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_16525 = _bind$3[_];
        const _tmp$5 = v_box.val;
        const _p$17 = "navy";
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.074);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_core, _p$17, 0, item_16525, _p$18, 0.23, 0.035, 0.148]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = v_box.val;
    const _p$17 = "steel";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.132);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_pickup, _p$17, 0, _p$18, 0.025, 0.29, 0.045, 0.21]);
    const _tmp$6 = v_bolts.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20, 0.058]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([0.11, _p$21, 0.058])]);
    const _p$22 = "y";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_pickup, _tmp$8, _p$22, 0.034]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.051);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 0.051]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$5) {
        const item_16711 = _bind$6[_];
        const _tmp$10 = v_group.val;
        const _p$24 = "Pickup winding";
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        const v_winding = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_pickup, _p$24, 0, item_16711, _p$25]);
        const _tmp$11 = v_box.val;
        const _p$26 = "copper";
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.022);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_winding, _p$26, 0, 0, _p$27, 0.205, 0.049, 0.019]);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.109);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.109]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$12 = 0;
        while (true) {
          const _$2 = _tmp$12;
          if (_$2 < _bind$8) {
            const item_16861 = _bind$9[_$2];
            const _tmp$13 = v_box.val;
            const _p$29 = "copper";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_winding, _p$29, item_16861, 0, 0.023, 0.018, 0.049, 0.104]);
            _tmp$12 = _$2 + 1 | 0;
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
    const _tmp$10 = v_box.val;
    const _p$24 = "navy";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.206);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_pickup, _p$24, 0.17, _p$25, 0.12, 0.202, 0.098, 0.182]);
    const _p$26 = "Pickup power converter";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "name", _p$26);
    const _tmp$12 = v_link.val;
    const _p$27 = "rubber";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.11, 0.045, 0.042]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_pickup, _p$27, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([0.18, _p$28, 0.101]), 0.022]);
    const _tmp$14 = v_link.val;
    const _p$29 = "rubber";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.18, _p$30, 0.101]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.207);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_pickup, _p$29, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([0.17, _p$31, 0.216]), 0.022]);
    const _tmp$16 = v_group.val;
    const _p$32 = "Fixed insulated HID induction feed";
    const v_feed = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_stand, _p$32]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.051);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.051]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$8) {
        const item_17218 = _bind$9[_];
        const _tmp$18 = v_box.val;
        const _p$34 = "amber";
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.48, item_17218));
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3add(2.8, _p$35);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.674);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_feed, _p$34, 0, _tmp$19, _p$36, 4.57, 0.034, 0.035]);
        const _p$37 = "Insulated induction conductor";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "name", _p$37);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.77);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.88);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35, 0.88, 1.77]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$18 = 0;
    while (true) {
      const _ = _tmp$18;
      if (_ < _bind$11) {
        const item_17355 = _bind$12[_];
        const _tmp$19 = v_box.val;
        const _p$36 = "steel";
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_feed, _p$36, item_17355, 3.562, _p$37, 0.068, 0.45, 0.051]);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([3.658, 3.862]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$20 = 0;
        while (true) {
          const _$2 = _tmp$20;
          if (_$2 < _bind$14) {
            const item_17450 = _bind$15[_$2];
            const _tmp$21 = v_box.val;
            const _p$38 = "pearl";
            const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.766);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_feed, _p$38, item_17355, item_17450, _p$39, 0.061, 0.046, 0.14]);
            _tmp$20 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$18 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_pickup;
  };
  v_induction_receiver.val = _p$11;
  const _p$12 = (v_root) => {
    const v_deck = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_stroke = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_face = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lower_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_panel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_slide = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_door = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_carrier_door_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_hold = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fims_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fims = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_smooth = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_run = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_mount = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$13 = (v_p) => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smooth.val, [v_p, 0.05, 0.17])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smooth.val, [v_p, 0.91, 1]));
      const v_engage = _p$14;
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smooth.val, [v_p, 0.18, 0.34])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smooth.val, [v_p, 0.83, 0.92]));
      const v_dock = _p$15;
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smooth.val, [v_p, 0.38, 0.47])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smooth.val, [v_p, 0.73, 0.82]));
      const v_release = _p$16;
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smooth.val, [v_p, 0.47, 0.61])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smooth.val, [v_p, 0.64, 0.73]));
      const v_opened = _p$17;
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(0.136) * _M0FP36vectie14moontown_2dweb6bridge6number(v_release);
      const v_pull = _p$18;
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(0.781) * _M0FP36vectie14moontown_2dweb6bridge6number(v_opened);
      const v_lower = _p$19;
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_slide.val, "position");
      const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_stroke.val);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dock);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "z", _p$21);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_hold.val, "position");
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.044);
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.047) * _M0FP36vectie14moontown_2dweb6bridge6number(v_engage);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$22, _p$23));
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_door.val, "position");
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_carrier_door_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_lower);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _p$24);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_door.val, "position"), "z", v_pull);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fims.val, "position");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_fims_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_lower);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_face.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pull);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", [0, _p$25, _p$26]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_panel.val, "material");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.73) * _M0FP36vectie14moontown_2dweb6bridge6number(v_release);
      const _p$28 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$27);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "opacity", _p$28);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_panel.val, "material");
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_release, 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "depthWrite", _p$29);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_run.val = _p$13;
    const _p$14 = (v_p) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_run.val, [0]);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_slide.val, "position");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$16 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "z", _p$16);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fims.val, "position");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fims.val, "position"), "y");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$18 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$18));
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fims.val, "position");
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fims.val, "position"), "z");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$20 = _tmp$8 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$20));
      const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lower_cover.val, "position");
      const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$23 = _tmp$10 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$22);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$25 = _tmp$11 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "set", [_p$23, 0, _p$25]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_mount.val = _p$14;
    const _tmp = v_group.val;
    const _p$15 = "TAS300 J1 with Spectra carrier";
    const v_scene = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$15]);
    const v_mm = 0.003;
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(472) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    const v_width = _p$16;
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(1386) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    const v_top = _p$17;
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(493) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    const v_reach = _p$18;
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(900) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    v_deck.val = _p$19;
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(70) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    v_stroke.val = _p$20;
    v_face.val = 0.198;
    const _tmp$2 = v_group.val;
    const _p$21 = "TAS300 J1 measured enclosure";
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_scene, _p$21]);
    const _tmp$3 = v_box.val;
    const _p$22 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_frame, _p$22, 0, 0.081, 0.137, v_width, 0.162, 0.274]);
    const _tmp$4 = v_box.val;
    const _p$23 = "pearl";
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.085);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_frame, _p$23, 0, _p$24, 0.075, v_width, 0.17, 0.15]);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_17963 = _bind$3[_];
        const _tmp$6 = v_box.val;
        const _p$26 = "pearl";
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17963);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) - _M0FP36vectie14moontown_2dweb6bridge6number(0.073);
        const _p$29 = _tmp$7 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_frame, _p$26, _p$29, _p$30, 0.085, 0.146, _p$31, 0.17]);
        const _tmp$8 = v_box.val;
        const _p$32 = "silver";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17963) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reach) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_frame, _p$32, _p$33, _p$34, _p$35, 0.084, 0.12, v_reach]);
        const _tmp$9 = v_box.val;
        const _p$36 = "rubber";
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17963) * _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.099);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_frame, _p$36, _p$37, _p$38, 0.77, 0.105, 0.069, 0.93]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = v_box.val;
    const _p$26 = "pearl";
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_frame, _p$26, 0, _p$27, 0.083, 1.15, 0.21, 0.16]);
    const _tmp$7 = v_box.val;
    const _p$28 = "pearl";
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.367);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_frame, _p$28, 0, _p$29, 0.086, 1.16, 0.391, 0.16]);
    const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    let first_18301 = true;
    while (true) {
      if (first_18301) {
        first_18301 = false;
      } else {
        v_i.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1);
        v_i.val;
      }
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i.val, 8, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
        break;
      }
      const _tmp$8 = v_drum.val;
      let _tmp$9;
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i.val, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => {
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i.val, 5);
        return _p$32;
      }))) {
        const _p$32 = "copper";
        _tmp$9 = _p$32;
      } else {
        const _p$32 = "green";
        _tmp$9 = _p$32;
      }
      const _tmp$10 = _tmp$9;
      const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.402);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(0.114) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i.val);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$32, _p$33);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
      const _p$35 = "z";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_frame, _tmp$10, _tmp$11, _p$34, 0.179, 0.053, 0.033, _p$35]);
      continue;
    }
    const _tmp$8 = v_group.val;
    const _p$30 = "Power, communication, CDA, vacuum and exhaust";
    const v_services = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_scene, _p$30]);
    const _tmp$9 = v_box.val;
    const _p$31 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_services, _p$31, 0, 0.511, 0.095, 1.04, 0.41, 0.105]);
    const _p$32 = "TAS300 serial connector";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$34 = "amber";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _p$33, 0.56, 0.16, _p$34]);
    const _p$35 = "TAS300 power connector";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$37 = "copper";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36, 0.43, 0.1, _p$37])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$5) {
        const item_18541 = _bind$6[_];
        const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_18541, "0");
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_18541, "1");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_18541, "2");
        const v_w = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_18541, "3");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_18541, "4");
        const v_connector = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_services, v_name, v_x, v_y, 0.151]);
        const _tmp$12 = v_box.val;
        const _p$38 = "silver";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_connector, _p$38, 0, 0, 0, v_w, 0.06, 0.05]);
        const _tmp$13 = v_box.val;
        const _p$39 = "navy";
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_connector, _p$39, 0, 0, 0.031, _p$40, 0.043, 0.029]);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 1]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$14 = 0;
        while (true) {
          const _$2 = _tmp$14;
          if (_$2 < _bind$8) {
            const item_18845 = _bind$9[_$2];
            const _tmp$15 = v_drum.val;
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(item_18845) * _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$42) * _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
            const _p$44 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_connector, v_color, _p$43, 0, 0.032, 0.018, 0.017, _p$44]);
            _tmp$14 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = v_group.val;
    const _p$38 = "TAS300 three pneumatic connections";
    const v_utility = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_services, _p$38, 0.28, 0.464, 0.15]);
    const _tmp$13 = v_box.val;
    const _p$39 = "navy";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_utility, _p$39, 0, 0, 0, 0.37, 0.102, 0.065]);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$41 = "CDA";
    const _p$42 = "teal";
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, _p$41, _p$42]);
    const _p$43 = "VAC";
    const _p$44 = "amber";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$43, _p$44]);
    const _p$45 = "EXH";
    const _p$46 = "rubber";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$14, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([1, _p$45, _p$46])]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$8) {
        const item_19062 = _bind$9[_];
        const v_i$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_19062, "0");
        const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_19062, "1");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_19062, "2");
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(0.105) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
        const v_x = _p$47;
        const _tmp$17 = v_drum.val;
        const _p$48 = "silver";
        const _p$49 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_utility, _p$48, v_x, 0, 0.051, 0.063, 0.038, _p$49]);
        const _tmp$18 = v_drum.val;
        const _p$50 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_utility, v_color, v_x, 0, 0.073, 0.052, 0.019, _p$50]);
        const _tmp$19 = v_link.val;
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0, 0.082]);
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0, 0.144]);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(6) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_utility, v_color, _tmp$20, _tmp$21, _p$51]);
        const _p$52 = "TAS300 ";
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$52, v_name);
        const _p$53 = " 6 mm tube";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$23, _p$53));
        const _tmp$24 = v_link.val;
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0, 0.144]);
        const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.278);
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _p$54, 0.144]);
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(6) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_utility, v_color, _tmp$25, _tmp$26, _p$55]);
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$17 = v_group.val;
    const _p$47 = "Removable lower service panel";
    v_lower_cover.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_scene, _p$47]);
    const _tmp$18 = v_box.val;
    const _tmp$19 = v_lower_cover.val;
    const _p$48 = "white";
    v_panel.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _p$48, 0, 1.3, 0.358, 1.169, 2.24, 0.105]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_panel.val, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_panel.val, "material"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_panel.val, "material"), "transparent", true);
    const _tmp$20 = v_box.val;
    const _tmp$21 = v_lower_cover.val;
    const _p$49 = "navy";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_tmp$21, _p$49, 0, 0.53, 0.42, 0.239, 0.145, 0.018]);
    const _tmp$22 = v_group.val;
    const _p$50 = "Pneumatic docking table";
    v_slide.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_scene, _p$50]);
    const _tmp$23 = v_group.val;
    const _tmp$24 = v_slide.val;
    const _p$51 = "Mounted Spectra carrier";
    const v_pod = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$51, 0, v_deck.val, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pod, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _tmp$25 = v_build_spectra_carrier.val;
    const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(416) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(300) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(35) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_pod, _p$52, _p$53, _p$54, 0.463, 0.385, true]);
    const _p$55 = "Spectra removable door";
    v_door.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_pod, "getObjectByName", [_p$55]);
    v_carrier_door_y.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_door.val, "position"), "y");
    const _tmp$26 = v_face.val;
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(333) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$56, 70)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    const v_ready_z = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$26, _p$57);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pod, "position"), "z", v_ready_z);
    const _tmp$27 = v_box.val;
    const _tmp$28 = v_slide.val;
    const _p$58 = "silver";
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.037);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_tmp$28, _p$58, 0, _p$59, v_ready_z, 1.294, 0.074, 1.09]);
    const _tmp$29 = v_group.val;
    const _p$60 = "Docking cylinder and fixed bracket";
    const v_actuator = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_scene, _p$60]);
    const _tmp$30 = v_drum.val;
    const _p$61 = "navy";
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.203);
    const _p$63 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_actuator, _p$61, 0, _p$62, 0.486, 0.119, 0.372, _p$63]);
    const _tmp$31 = v_drum.val;
    const _p$64 = "silver";
    const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.203);
    const _p$66 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_actuator, _p$64, 0, _p$65, 0.683, 0.177, 0.041, _p$66]);
    const _tmp$32 = v_box.val;
    const _p$67 = "steel";
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.268);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_actuator, _p$67, 0, _p$68, 0.42, 0.286, 0.096, 0.248]);
    const _tmp$33 = v_link.val;
    const _p$69 = "teal";
    const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.262);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$70, 0.392]);
    const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_actuator, _p$69, _tmp$34, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$71, 0.257]), 0.027]);
    const _tmp$35 = v_drum.val;
    const _tmp$36 = v_slide.val;
    const _p$72 = "silver";
    const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.203);
    const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_ready_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    const _p$75 = "z";
    const v_rod = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_tmp$36, _p$72, 0, _p$73, _p$74, 0.051, 0.387, _p$75]);
    const _p$76 = "Docking rod following the 70 mm table travel";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_rod, "name", _p$76);
    const _tmp$37 = v_box.val;
    const _tmp$38 = v_slide.val;
    const _p$77 = "steel";
    const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.113);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_tmp$38, _p$77, 0, _p$78, _M0FP36vectie14moontown_2dweb6bridge3add(v_ready_z, 0.039), 0.124, 0.226, 0.105]);
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$79, _p$80]);
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$39, _M0FP36vectie14moontown_2dweb6bridge4list([0.38, _p$81]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.33])]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$40 = 0;
    while (true) {
      const _ = _tmp$40;
      if (_ < _bind$11) {
        const item_20631 = _bind$12[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20631, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20631, "1");
        const _tmp$41 = v_drum.val;
        const _tmp$42 = v_slide.val;
        const _p$82 = "navy";
        const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.01);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_tmp$42, _p$82, v_x, _p$83, _M0FP36vectie14moontown_2dweb6bridge3add(v_ready_z, v_z), 0.078, 0.02]);
        _tmp$40 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$41 = v_box.val;
    const _tmp$42 = v_slide.val;
    const _p$82 = "copper";
    const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.044);
    v_hold.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_tmp$42, _p$82, 0, _p$83, _M0FP36vectie14moontown_2dweb6bridge3add(v_ready_z, 0.404), 0.159, 0.078, 0.086]);
    const _tmp$43 = v_hold.val;
    const _p$84 = "Pneumatic front retainer";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "name", _p$84);
    let v_i$2 = 0;
    let first_20855 = true;
    while (true) {
      if (first_20855) {
        first_20855 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$85 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$85)) {
        break;
      }
      const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(10);
      const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(93, _p$86)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
      const v_y = _p$87;
      const _tmp$44 = v_drum.val;
      const _p$88 = "glass";
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(300) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_pod, _p$88, 0, v_y, 0.023, _p$89, 0.004]);
      const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$90, 0.44]));
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$45 = 0;
      while (true) {
        const _ = _tmp$45;
        if (_ < _bind$14) {
          const item_20953 = _bind$15[_];
          const _tmp$46 = v_box.val;
          const _p$91 = "white";
          const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.011);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_pod, _p$91, item_20953, _p$92, 0, 0.1, 0.016, 0.72]);
          _tmp$45 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    v_fims_y.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_deck.val, v_carrier_door_y.val);
    const _tmp$44 = v_group.val;
    const _p$85 = "FIMS linear guide below the wafer plane";
    const v_guide = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_scene, _p$85]);
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$86, 0.37]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$45 = 0;
    while (true) {
      const _ = _tmp$45;
      if (_ < _bind$14) {
        const item_21139 = _bind$15[_];
        const _tmp$46 = v_box.val;
        const _p$87 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_guide, _p$87, item_21139, 1.66, 0.019, 0.069, 2.77, 0.069]);
        _tmp$45 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$46 = v_group.val;
    const _p$87 = "FIMS vacuum door and keys";
    v_fims.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_scene, _p$87, 0, v_fims_y.val, v_face.val]);
    const _tmp$47 = v_box.val;
    const _tmp$48 = v_fims.val;
    const _p$88 = "steel";
    const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.099);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_tmp$48, _p$88, 0, 0, _p$89, 1.159, 0.672, 0.19]);
    const _tmp$49 = v_box.val;
    const _tmp$50 = v_fims.val;
    const _p$90 = "rubber";
    const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.004);
    const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_tmp$50, _p$90, 0, 0, _p$91, 1.129, 0.647, 0.008]);
    const _p$92 = "FIMS door contact plane";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pad, "name", _p$92);
    const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$93, 1]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$51 = 0;
    while (true) {
      const _ = _tmp$51;
      if (_ < _bind$17) {
        const item_21432 = _bind$18[_];
        const _tmp$52 = v_drum.val;
        const _tmp$53 = v_fims.val;
        const _p$94 = "navy";
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(item_21432) * _M0FP36vectie14moontown_2dweb6bridge6number(0.289);
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(item_21432) * _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
        const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.006);
        const _p$98 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_tmp$53, _p$94, _p$95, _p$96, _p$97, 0.141, 0.012, _p$98]);
        const _tmp$54 = v_box.val;
        const _tmp$55 = v_fims.val;
        const _p$99 = "amber";
        const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(item_21432) * _M0FP36vectie14moontown_2dweb6bridge6number(0.336);
        const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.002);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_tmp$55, _p$99, _p$100, 0, _p$101, 0.061, 0.019, 0.009]);
        const _tmp$56 = v_box.val;
        const _tmp$57 = v_fims.val;
        const _p$102 = "silver";
        const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(item_21432) * _M0FP36vectie14moontown_2dweb6bridge6number(0.374);
        const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
        const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.101);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [_tmp$57, _p$102, _p$103, _p$104, _p$105, 0.129, 0.101, 0.17]);
        _tmp$51 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    v_smooth.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep");
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "scene", _1: v_scene }, { _0: "mount", _1: v_mount.val }, { _0: "run", _1: v_run.val }], 3));
  };
  v_build_tdk_dock.val = _p$12;
  const _p$13 = () => {
    const v_body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_core = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_foup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_rest = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$14 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body.val, "position"), "x", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_foup.val, "position"), "y", 0.4);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_trolley_motion.val, [v_core.val, 0, 0.48, 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_rest.val = _p$14;
    const v_root = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_root, "name", v_trolley_serial.val);
    const _tmp = v_group.val;
    const _p$15 = "天车";
    v_body.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$15, 0, 2.8]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body.val, "scale"), "setScalar", [2]);
    v_core.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_trolley_mechanics.val, [v_body.val]);
    const _tmp$2 = v_hoist_floor.val;
    const _tmp$3 = v_body.val;
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.044);
    const _p$17 = "navy";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$16, 1.45, 0.1, 0.81, _p$17]);
    const _tmp$4 = v_box.val;
    const _tmp$5 = v_body.val;
    const _p$18 = "steel";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_tmp$5, _p$18, 0, 0.083, _p$19, 1.38, 0.25, 0.047]);
    const _tmp$6 = v_box.val;
    const _tmp$7 = v_body.val;
    const _p$20 = "navy";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    const v_travel_control = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$7, _p$20, 0.44, 0.15, _p$21, 0.23, 0.22, 0.27]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 0.7]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$2) {
        const item_22878 = _bind$3[_];
        const _tmp$9 = v_box.val;
        const _tmp$10 = v_body.val;
        const _p$23 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$23, item_22878, 0.12, 0, 0.054, 0.35, 0.77]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_trolley_cover.val, [v_body.val]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_shell, "visible", false);
    const _tmp$9 = v_group.val;
    const _p$23 = "试验支架";
    const v_stand = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_root, _p$23]);
    const _tmp$10 = v_box.val;
    const _p$24 = "pearl";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_stand, _p$24, 0, _p$25, 0, 5.6, 0.24, 3.45]);
    const _tmp$11 = v_box.val;
    const _p$26 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_stand, _p$26, 0, 0.012, 0, 5.34, 0.024, 3.18]);
    const _tmp$12 = v_group.val;
    const _p$27 = "Front rail section";
    const v_front_rail = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_stand, _p$27]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.96]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$5) {
        const item_23194 = _bind$6[_];
        let v_beam;
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_23194, 0, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
          v_beam = v_front_rail;
        } else {
          v_beam = v_stand;
        }
        const _tmp$14 = v_box.val;
        const _p$30 = "navy";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_beam, _p$30, 0, 3.283, item_23194, 4.7, 0.082, 0.103]);
        const _tmp$15 = v_box.val;
        const _p$31 = "amber";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_beam, _p$31, 0, 3.239, item_23194, 4.7, 0.027, 0.12]);
        const v_side = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [item_23194]);
        const _tmp$16 = v_box.val;
        const _p$32 = "steel";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.853);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_beam, _p$32, 0, 3.245, _p$33, 4.7, 0.052, 0.246]);
        const _tmp$17 = v_box.val;
        const _p$34 = "copper";
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7525);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_beam, _p$34, 0, 3.325, _p$35, 4.7, 0.139, 0.045]);
        const _p$36 = "Guide rail contact face";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "name", _p$36);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.23);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 2.23]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$19 = 0;
        while (true) {
          const _$2 = _tmp$19;
          if (_$2 < _bind$8) {
            const item_23540 = _bind$9[_$2];
            const _tmp$20 = v_box.val;
            const _p$38 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_stand, _p$38, item_23540, 1.65, item_23194, 0.15, 3.3, 0.154]);
            const _tmp$21 = v_box.val;
            const _p$39 = "navy";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_stand, _p$39, item_23540, 0.11, item_23194, 0.37, 0.1, 0.35]);
            _tmp$19 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = v_group.val;
    const _p$29 = "试验晶圆盒";
    v_foup.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_root, _p$29, 0, 0.4, 0.05]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_spectra_carrier.val, [v_foup.val, 0.976, 0.33, 0.08, 0.78, 0.61]);
    const v_pickup = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_induction_receiver.val, [v_body.val, v_stand]);
    const v_dock = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const object_23965 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "assembly");
    const _p$30 = "轮组";
    const _p$31 = "走行轮压在轨面上，四枚侧向滚轮沿竖直导向面滚动，限制横向偏移。";
    const _p$32 = (v_p) => {
      const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_core.val, "drive"), "position");
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(0.62);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$34 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$33);
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35);
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$37 = _tmp$19 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$36);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "set", [0, _p$34, _p$37]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$33 = (v_p) => {
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$36 = _tmp$17 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "sin", [_p$35]));
      const v_travel = _p$36;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body.val, "position"), "x", v_travel);
      const _tmp$19 = v_set_trolley_motion.val;
      const _tmp$20 = v_core.val;
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) / _M0FP36vectie14moontown_2dweb6bridge6number(0.236);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _p$38, 0.48, 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "assign", [object_23965, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$30, _p$31, 0, 3.45, 0.32, _p$32, _p$33])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_23965, "view", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [4.21, 1.12, 1.61]));
    const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "assembly");
    const _p$34 = "电机与编码器";
    const _p$35 = "输入小齿轮带动同轴连接车轮的大齿轮。编码盘随输入轴转动，读头保持固定。";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    const _p$37 = (v_p) => {
      const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_core.val, "motor"), "position");
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$40 = _tmp$19 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$39);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$42 = _tmp$20 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(0.67);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$44 = _tmp$21 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$43);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "set", [_p$40, _p$42, _p$44]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$38 = (v_p) => {
      const _tmp$18 = v_set_trolley_motion.val;
      const _tmp$19 = v_core.val;
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _p$41, 0.48, 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$34, _p$35, _p$36, 3.52, 0.5, _p$37, _p$38]);
    const object_24505 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "assembly");
    const _p$39 = "卷筒与吊带";
    const _p$40 = "电机通过同步带带动共轴的两个卷筒。吊带越放越薄，并贴着导向轮下行到抓具。";
    const _p$41 = (v_p) => {
      const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_core.val, "hoist"), "position");
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$43 = _tmp$22 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$42);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$45 = _tmp$23 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$44);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$47 = _tmp$24 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$46);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "set", [_p$43, _p$45, _p$47]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_hoist_tape.val, [v_core.val, 0.48]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$42 = (v_p) => {
      const _tmp$21 = v_set_trolley_motion.val;
      const _tmp$22 = v_core.val;
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$44 = _tmp$23 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "pow", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "sin", [_p$43]), 2]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$22, 0, _M0FP36vectie14moontown_2dweb6bridge3add(0.48, _p$44), 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "assign", [object_24505, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$39, _p$40, 0.23, 2.76, 0.14, _p$41, _p$42])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_24505, "view", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [1.75, 1.36, 4.16]));
    const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "assembly");
    const _p$43 = "抓具";
    const _p$44 = "夹爪托住顶法兰。抓具升至车体后，止挡压紧两侧缓冲垫，限制夹爪张开；下降后解除。";
    const _p$45 = (v_p) => {
      const _tmp$22 = v_set_trolley_motion.val;
      const _tmp$23 = v_core.val;
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$47 = _tmp$24 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$46);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(0.48, _p$47);
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(0.6) * _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$23, 0, _tmp$25, _p$48]);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_core.val, "jaws");
      const _p$49 = (v_jaw, v_index) => {
        const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_jaw, "position");
        const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_jaw, "position"), "x");
        let _tmp$29;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
          _tmp$29 = 1;
        } else {
          const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          _tmp$29 = _p$50;
        }
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$29) * _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$50);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
        const _p$52 = _tmp$30 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$51);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$28, _p$52));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "forEach", [_p$49]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$46 = (v_p) => {
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_p, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$48 = (v_from, v_to) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_p, v_from, v_to]);
      const v_step = _p$48;
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [0.34, 0.55])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [0.56, 0.76]));
      const v_lift = _p$49;
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [0.22, 0.34]));
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [0.76, 0.86]));
      const _p$51 = _tmp$22 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$50);
      const v_closed = _p$51;
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.416);
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [0.03, 0.22])) - _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [0.86, 1]));
      const _p$54 = _tmp$23 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$53);
      const v_drop = _M0FP36vectie14moontown_2dweb6bridge3add(0.48, _p$54);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_trolley_motion.val, [v_core.val, 0, v_drop, v_closed]);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_foup.val, "position");
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.832) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.4, _p$55));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$43, _p$44, 0, 1.58, 0.3, _p$45, _p$46]);
    const object_25477 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "assembly");
    const _p$47 = "感应供电";
    const _p$48 = "随车磁芯和绕组沿固定的两根绝缘供电线移动。供电线穿过磁芯开口，保留空气间隙，不发生滑动接触。";
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.55);
    const _p$50 = (v_p) => {
      const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "position");
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$52 = _tmp$26 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$51);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3add(0.27, _p$52);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$54 = _tmp$28 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$53);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3add(0.48, _p$54);
      const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6number(0.52);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$57 = _tmp$30 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$56);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "set", [_tmp$27, _tmp$29, _M0FP36vectie14moontown_2dweb6bridge3add(_p$55, _p$57)]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$51 = (v_p) => {
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6number(0.52);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$54 = _tmp$25 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "sin", [_p$53]));
      const v_travel = _p$54;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body.val, "position"), "x", v_travel);
      const _tmp$27 = v_set_trolley_motion.val;
      const _tmp$28 = v_core.val;
      const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$55) / _M0FP36vectie14moontown_2dweb6bridge6number(0.236);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_tmp$28, _p$56, 0.48, 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "assign", [object_25477, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$47, _p$48, 0.4, 3.72, _p$49, _p$50, _p$51])]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3");
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.75);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_25477, "view", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$25, [3.42, 1.6, _p$52]));
    const v_steps = _M0FP36vectie14moontown_2dweb6bridge4list([object_23965, _tmp$18, object_24505, _tmp$22, object_25477]);
    const _p$53 = "装载口与真空开门";
    const _tmp$26 = { _0: "name", _1: _p$53 };
    const _p$54 = "TDK TAS300 J1 对接台推进 70 毫米。夹紧后，两扇门贴合、一起缩回并下沉，晶圆盒留在承台上。面板半透显示门的去向。";
    const _tmp$27 = { _0: "detail", _1: _p$54 };
    const _tmp$28 = { _0: "target", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [0, 2.15, 0.39]) };
    const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3");
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.55);
    const v_dock_chapter = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, _tmp$27, _tmp$28, { _0: "view", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$29, [_p$55, 1.7, 7.2]) }], 4));
    const _tmp$30 = { _0: "root", _1: v_root };
    const _tmp$31 = { _0: "shell", _1: v_shell };
    const _tmp$32 = { _0: "assemblies", _1: _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_steps]), _M0FP36vectie14moontown_2dweb6bridge4list([v_dock_chapter])])) };
    const _tmp$33 = { _0: "serial", _1: v_trolley_serial.val };
    const _p$56 = (v_index, v_mode, v_phase) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rest.val, []);
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_steps, "length"));
      const v_dock_focus = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$57, () => {
        const _p$58 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "visible"));
        return _p$58;
      });
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_dock_focus)) {
        v_dock.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(v_dock.val, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_tdk_dock.val, [v_root]));
        v_dock.val;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_dock.val)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dock.val, "scene"), "visible", v_dock_focus);
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_body.val, v_stand, v_foup.val]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$34 = 0;
      while (true) {
        const _ = _tmp$34;
        if (_ < _bind$8) {
          const item_26361 = _bind$9[_];
          const _p$58 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_dock_focus);
          _M0FP36vectie14moontown_2dweb6bridge3put(item_26361, "visible", _p$58);
          _tmp$34 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_dock_focus)) {
        const _p$58 = "assemble";
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$58);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_dock.val, "mount", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_phase, 0, 1])]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_dock.val, "mount", [1]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_dock.val, "run", [v_phase]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_core.val, "drive"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_core.val, "motor"), v_travel_control, v_front_rail]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$35 = 0;
      while (true) {
        const _ = _tmp$35;
        if (_ < _bind$11) {
          const item_26711 = _bind$12[_];
          const _p$58 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
          _M0FP36vectie14moontown_2dweb6bridge3put(item_26711, "visible", _p$58);
          _tmp$35 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$58 = (v_step) => _M0FP36vectie14moontown_2dweb6bridge4call(v_step, "mount", [1]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_steps, "forEach", [_p$58]);
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_steps, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$60 = "assemble";
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$60);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_steps, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "mount", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_phase, 0, 1])]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_steps, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "run", [v_phase]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, _tmp$31, _tmp$32, _tmp$33, { _0: "animate", _1: _p$56 }], 5));
  };
  v_build_cutaway.val = _p$13;
  const group_121 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rig");
  v_group.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_121, "group");
  v_box.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_121, "box");
  v_drum.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_121, "drum");
  v_ring.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_121, "ring");
  v_link.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_121, "link");
  v_bolts.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_121, "bolts");
  const _p$14 = "OHT-ST01-0027";
  v_trolley_serial.val = _p$14;
  const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
  v_dock_face_y.val = _p$15;
  v_pad_base_y.val = 0.143;
  v_pad_height.val = 0.064;
  v_cushion_z.val = 0.125;
  v_reel_radius.val = 0.096;
  v_belt_thickness.val = 0.008;
  const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.157);
  v_roller_y.val = _p$16;
  v_roller_z.val = 0.057;
  v_roller_radius.val = 0.039;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "trolleySerial", _1: v_trolley_serial.val }, { _0: "buildTrolleyCover", _1: v_build_trolley_cover.val }, { _0: "buildSpectraCarrier", _1: v_build_spectra_carrier.val }, { _0: "hoistFloor", _1: v_hoist_floor.val }, { _0: "buildTrolleyMechanics", _1: v_build_trolley_mechanics.val }, { _0: "setTrolleyMotion", _1: v_set_trolley_motion.val }, { _0: "buildCutaway", _1: v_build_cutaway.val }], 7));
}

const townModule = _M0FP36vectie14moontown_2dweb26equipment__cutaway__st__js10initialize({"Rend": townImport0, "assembly": townImport1["assembly"], "rig": townImport1["rig"]});
export const trolleySerial = townModule["trolleySerial"];
export const buildTrolleyCover = townModule["buildTrolleyCover"];
export const buildSpectraCarrier = townModule["buildSpectraCarrier"];
export const hoistFloor = townModule["hoistFloor"];
export const buildTrolleyMechanics = townModule["buildTrolleyMechanics"];
export const setTrolleyMotion = townModule["setTrolleyMotion"];
export const buildCutaway = townModule["buildCutaway"];
