// Generated from src/ui/town-web/equipment_campus_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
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
function _M0FP36vectie14moontown_2dweb21equipment__campus__js10initialize(bindings) {
  const v_ink = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_white = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_aluminum = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_screen = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_amber = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_asphalt = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shapes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_finish = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_solid_batch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fixtures = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_transport = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_deposition = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_optics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_etch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_metrology = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_probe = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cleaning = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_coating = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implantation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_polishing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dicing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_test = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_workshops = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shop_shell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_plant = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_landscape = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_service_cart = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspection_room = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_campus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "keys", [v_shapes.val]);
    const _p$2 = (v_shape) => _M0FP36vectie14moontown_2dweb6bridge4list([v_shape, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
    const v_marks = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$2])]);
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Object3D"), []);
    const v_color = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Color"), []);
    const _p$3 = (v_shape, v_shade, v_x, v_y, v_z, v_width, v_height, v_depth, arg_8, arg_9) => {
      const v_yaw = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_8, () => 0);
      const v_pitch = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_9, () => 0);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "position"), "set", [v_x, v_y, v_z]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "rotation"), "set", [v_pitch, v_yaw, 0]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "scale"), "set", [v_width, v_height, v_depth]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "updateMatrix", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_marks, _M0FP36vectie14moontown_2dweb6bridge4text(v_shape)), "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "matrix", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "matrix"), "clone", []) }, { _0: "shade", _1: v_shade }], 2))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$3 = { _0: "add", _1: _p$3 };
    const _p$4 = (v_scene) => {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_marks]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$2) {
          const item_1031 = _bind$3[_];
          _L: {
            const v_shape = _M0FP36vectie14moontown_2dweb6bridge3get(item_1031, "0");
            const v_parts = _M0FP36vectie14moontown_2dweb6bridge3get(item_1031, "1");
            const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_parts, "length"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
              break _L;
            }
            const v_mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_shapes.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_shape)), v_finish.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_parts, "length")]);
            const _p$6 = (arg_0, v_index) => {
              const v_matrix = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "matrix");
              const v_shade = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "shade");
              _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh, "setMatrixAt", [v_index, v_matrix]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh, "setColorAt", [v_index, _M0FP36vectie14moontown_2dweb6bridge4call(v_color, "setHex", [v_shade])]);
              return _M0FP36vectie14moontown_2dweb6bridge7missing;
            };
            _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "forEach", [_p$6]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_scene, "add", [v_mesh]);
            break _L;
          }
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "mount", _1: _p$4 }], 2));
  };
  v_solid_batch.val = _p;
  const _p$2 = (v_add, v_x, v_z) => {
    const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_drum = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_rail = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_bench = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_console = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_rack = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$3 = (v_color, v_dx, v_y, v_dz, v_w, v_h, v_d, arg_7) => {
      const v_yaw = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => 0);
      const _p$4 = "box";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$4, v_color, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_dx), v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_dz), v_w, v_h, v_d, v_yaw]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_box.val = _p$3;
    const _p$4 = (v_color, v_dx, v_y, v_dz, v_r, v_h, arg_6, arg_7) => {
      const v_pitch = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => 0);
      const v_yaw = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => 0);
      const _p$5 = "drum";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$5, v_color, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_dx), v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_dz), v_r, v_h, v_r, v_yaw, v_pitch]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_drum.val = _p$4;
    const _p$5 = (v_color, v_dx, v_y, v_dz, v_r, arg_5, arg_6) => {
      const v_vertical = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => false);
      const v_yaw = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => 0);
      const _p$6 = "torus";
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_dx);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_dz);
      let _tmp$3;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vertical)) {
        _tmp$3 = 0;
      } else {
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _tmp$3 = _p$7;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$6, v_color, _tmp, v_y, _tmp$2, v_r, v_r, v_r, v_yaw, _tmp$3]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_ring.val = _p$5;
    const _p$6 = (v_color, v_dx, v_y, v_dz, v_width, v_depth) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_color, v_dx, v_y, v_dz, v_width, 0.14, v_depth]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_rail.val = _p$6;
    const _p$7 = (v_dx, v_dz, arg_2, arg_3) => {
      const v_width = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 2.2);
      const v_depth = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 1.05);
      const _tmp = v_box.val;
      const _tmp$2 = v_ink.val;
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_tmp$2, v_dx, 0.5, v_dz, _p$8, 0.72, _p$9]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_white.val, v_dx, 0.94, v_dz, v_width, 0.17, v_depth]);
      const _tmp$3 = v_box.val;
      const _tmp$4 = v_mint.val;
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_dz, _p$11)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.09);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$10, 0.53, _p$12, _p$13, 0.36, 0.12]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_bench.val = _p$7;
    const _p$8 = (v_dx, v_dz, arg_2) => {
      const v_tint = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => v_screen.val);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_white.val, v_dx, 0.63, v_dz, 0.56, 0.94, 0.45]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_ink.val, v_dx, 1.18, v_dz, 0.74, 0.42, 0.21]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_tint, v_dx, 1.19, _M0FP36vectie14moontown_2dweb6bridge3add(v_dz, 0.113), 0.57, 0.29, 0.025]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_console.val = _p$8;
    const _p$9 = (v_dx, v_dz, arg_2) => {
      const v_width = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 1.8);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_ink.val, v_dx, 0.9, v_dz, v_width, 1.55, 0.72]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.38, 0.85, 1.32]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_2459 = _bind$3[_];
          const _tmp$2 = v_box.val;
          const _tmp$3 = v_aluminum.val;
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_dz, 0.37);
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, v_dx, item_2459, _tmp$4, _p$10, 0.13, 0.15]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_amber.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_dx, 0.25), _M0FP36vectie14moontown_2dweb6bridge3add(item_2459, 0.15), _M0FP36vectie14moontown_2dweb6bridge3add(v_dz, 0.16), 0.39, 0.26, 0.37]);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_rack.val = _p$9;
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: v_box.val }, { _0: "drum", _1: v_drum.val }, { _0: "ring", _1: v_ring.val }, { _0: "rail", _1: v_rail.val }, { _0: "bench", _1: v_bench.val }, { _0: "console", _1: v_console.val }, { _0: "rack", _1: v_rack.val }], 7));
  };
  v_fixtures.val = _p$2;
  const _p$3 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_rail = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rail");
    const v_bench = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "bench");
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rack");
    const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.75);
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.75);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _p$5, 1.25]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_2769 = _bind$3[_];
        const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.65);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, 1.28]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_2812 = _bind$6[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_aluminum.val, item_2812, 1.65, item_2769, 0.22, 2.9, 0.28]);
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.6);
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.45);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, _p$7]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const item_2891 = _bind$6[_];
        const _tmp$3 = v_amber.val;
        const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.7);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail, [_tmp$3, _p$8, 2.92, item_2891, 6, 0.2]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = v_white.val;
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.5);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$3, _p$8, 2.66, _p$9, 1.54, 0.44, 1.02]);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.5);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail, [v_accent, _p$10, 2.41, _p$11, 1.44, 0.84]);
    const _tmp$4 = v_ink.val;
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.5);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$4, _p$12, 2.08, _p$13, 0.12, 0.66, 0.1]);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.5);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, _p$14, 1.68, _p$15, 0.66, 0.38, 0.58]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.9);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rack, [3.95, _p$16, 1.45]);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.94);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rack, [3.95, _p$17, 1.45]);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bench, [_p$18, 0.35, 2.9]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.13);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 0.38]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$8) {
        const item_3225 = _bind$9[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_ink.val, item_3225, 1.17, 0.35, 0.2, 0.29]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_transport.val = _p$3;
  const _p$4 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "ring");
    const v_bench = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "bench");
    const v_console = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "console");
    const _tmp = v_ink.val;
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.8);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, _p$5, 0.42, _p$6, 6.45, 0.56, 2.36]);
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.8);
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8, 1.62]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_3407 = _bind$3[_];
        const _tmp$3 = v_white.val;
        const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.8);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$3, item_3407, 0.98, _p$9, 0.91, 1.18]);
        const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.8);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_accent, item_3407, 1.55, _p$10, 0.84, 0.24]);
        const _tmp$4 = v_aluminum.val;
        const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.8);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring, [_tmp$4, item_3407, 1.72, _p$11, 0.64]);
        const _tmp$5 = v_ink.val;
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.8);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$5, item_3407, 1.66, _p$12, 0.29, 0.12]);
        const _tmp$6 = v_aluminum.val;
        const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.92);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$6, item_3407, 0.94, _p$13, 0.57, 0.38, 0.26]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.8);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bench, [_p$9, 0.8, 2]);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.8);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_accent, _p$10, 1.17, 0.8, 0.56, 0.27]);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_console, [3.8, _p$11]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_deposition.val = _p$4;
  const _p$5 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "ring");
    const v_rail = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rail");
    const v_bench = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "bench");
    const v_console = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "console");
    const _tmp = v_ink.val;
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, _p$6, 0.37, _p$7, 7.54, 0.44, 2.88]);
    const _tmp$2 = v_white.val;
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$2, _p$8, 0.76, _p$9, 7.45, 0.37, 2.78]);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.65);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _p$11, 1.5, 3.35]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_3918 = _bind$3[_];
        const _tmp$4 = v_aluminum.val;
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$4, item_3918, 1.12, _p$12, 0.26, 0.44, 1.72]);
        const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring, [v_accent, item_3918, 1.83, _p$13, 0.64, true, _p$14]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail, [v_accent, _p$12, 1.82, _p$13, 7.07, 0.085]);
    const _tmp$4 = v_white.val;
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$4, 3.36, 1.13, _p$14, 0.54, 0.48, _p$15, _p$16]);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bench, [_p$17, 0.69, 1.75]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_console, [3.85, 0.35]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_optics.val = _p$5;
  const _p$6 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "ring");
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rack");
    const v_bench = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "bench");
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.03);
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.7);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8]);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.7);
    const v_centers = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$9])]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_centers);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_4350 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_4350, "0");
        const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_4350, "1");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_aluminum.val, v_x, 0.51, v_z, 2.43, 0.72, 2.22]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_ink.val, v_x, 1.08, v_z, 1.07, 0.39]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_white.val, v_x, 1.39, v_z, 0.93, 0.28]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_accent, v_x, 1.6, v_z, 0.58, 0.18]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring, [v_aluminum.val, v_x, 1.71, v_z, 0.38]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, v_x, 0.76, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 1.14), 0.49, 0.29, 0.18]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.89);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rack, [3.74, _p$10, 2.2]);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.55);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bench, [3.4, _p$11, 2.1]);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_accent, 3.35, 1.23, _p$12, 0.48, 0.42]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_etch.val = _p$6;
  const _p$7 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_bench = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "bench");
    const v_console = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "console");
    const _tmp = v_white.val;
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.42);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, _p$8, 0.47, _p$9, 4.78, 0.68, 3.02]);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.45);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$10, 0.58]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_4846 = _bind$3[_];
        const _tmp$3 = v_aluminum.val;
        const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$3, item_4846, 1.36, _p$11, 0.3, 1.52, 2.58]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = v_ink.val;
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.43);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$3, _p$11, 2.13, _p$12, 4.3, 0.25, 1.34]);
    const _tmp$4 = v_ink.val;
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.45);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.35);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$4, _p$13, 0.9, _p$14, 3.36, 0.18, 1.83]);
    const _tmp$5 = v_aluminum.val;
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.46);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$5, _p$15, 1.06, _p$16, 0.63, 0.15]);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.46);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_accent, _p$17, 1.15, _p$18, 0.51, 0.045]);
    const _tmp$6 = v_white.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.46);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$6, _p$19, 1.76, _p$20, 0.38, 0.52]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_console, [2.58, _p$21, v_accent]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bench, [3.69, 0.51, 1.54]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_metrology.val = _p$7;
  const _p$8 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_rail = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rail");
    const v_console = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "console");
    const v_bench = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "bench");
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$9, 0.16]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_5285 = _bind$3[_];
        const _tmp$2 = v_white.val;
        const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.9);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$2, item_5285, 0.48, _p$10, 2.62, 0.65, 2.34]);
        const _tmp$3 = v_ink.val;
        const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.9);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$3, item_5285, 1.05, _p$11, 2.28, 0.3, 2.01]);
        const _tmp$4 = v_aluminum.val;
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.9);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$4, item_5285, 1.27, _p$12, 0.61, 0.16]);
        const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.87);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, item_5285, 1.84, _p$13, 0.68, 1.74, 0.26]);
        const _tmp$5 = v_aluminum.val;
        const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.36);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail, [_tmp$5, item_5285, 2.04, _p$14, 1.04, 0.9]);
        const _tmp$6 = v_amber.val;
        const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.94);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$6, item_5285, 1.78, _p$15, 0.34, 0.52]);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(item_5285, 0.87);
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_console, [_tmp$7, _p$16, v_accent]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.45);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bench, [3.72, _p$10, 1.62]);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.43);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, 3.66, 1.24, _p$11, 0.91, 0.41, 0.65]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_probe.val = _p$8;
  const _p$9 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "ring");
    const v_rail = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rail");
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rack");
    const _tmp = v_white.val;
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.5);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, _p$10, 0.67, _p$11, 6.85, 1.04, 2.75]);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.9);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13, 1.7]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_5824 = _bind$3[_];
        const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.5);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring, [v_accent, item_5824, 1.32, _p$14, 0.82]);
        const _tmp$3 = v_ink.val;
        const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.5);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$3, item_5824, 1.22, _p$15, 0.72, 0.19]);
        const _tmp$4 = v_aluminum.val;
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.5);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$4, item_5824, 1.36, _p$16, 0.42, 0.12]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(item_5824, 0.58);
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, _tmp$5, 1.55, _p$17, 0.18, 0.57, 0.18]);
        const _tmp$6 = v_aluminum.val;
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(item_5824, 0.28);
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail, [_tmp$6, _tmp$7, 1.81, _p$18, 0.64, 0.16]);
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, item_5824, 0.6, _p$19, 1.29, 0.38, 0.07]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.56);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rack, [4.08, _p$14, 1.15]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_cleaning.val = _p$9;
  const _p$10 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "ring");
    const v_console = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "console");
    const _tmp = v_ink.val;
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.63);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, _p$11, 0.37, _p$12, 7.58, 0.44, 2.8]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.8);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 0, 2.8]), "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_6276 = _bind$3[_];
        const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(item_6276, "0");
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_6276, "1");
        const _tmp$3 = v_white.val;
        const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.63);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$3, v_x, 1.12, _p$14, 2.18, 1.31, 2.7]);
        const _tmp$4 = v_aluminum.val;
        const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$4, v_x, 1.26, _p$15, 1.68, 0.77, 0.14]);
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.9, 2.11, 2.32]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$5 = 0;
          while (true) {
            const _$2 = _tmp$5;
            if (_$2 < _bind$5) {
              const item_6458 = _bind$6[_$2];
              const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.65);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, v_x, item_6458, _p$17, 1.75, 0.14, 1.86]);
              _tmp$5 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        } else {
          const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.64);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring, [v_accent, v_x, 1.86, _p$17, 0.71]);
          const _tmp$5 = v_ink.val;
          const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.64);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$5, v_x, 1.78, _p$18, 0.59, 0.15]);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_console, [3.88, 0.65, v_accent]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_coating.val = _p$10;
  const _p$11 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "ring");
    const v_console = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "console");
    const _tmp = v_white.val;
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.36);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.45);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, _p$12, 0.91, _p$13, 2.16, 1.54, 2.3]);
    const _tmp$2 = v_ink.val;
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$2, 3.4, 1.04, _p$14, 1.8, 1.8, 2.3]);
    const _tmp$3 = v_aluminum.val;
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.23);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.43);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$3, _p$15, 1.25, _p$16, 0.38, 2.48, _p$17, _p$18]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.43);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_accent, 0.32, 1.22, _p$19, 0.67, 1.15, _p$20, _p$21]);
    const _tmp$4 = v_aluminum.val;
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.58);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$4, 1.14, 1.24, _p$22, 1.98, 0.56, 0.55, _p$23]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.9);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25, 0.8]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_7059 = _bind$3[_];
        const _tmp$6 = v_ink.val;
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.43);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring, [_tmp$6, item_7059, 1.24, _p$26, 0.46, true, _p$27]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, 3.4, 1.08, 0.85, 1.31, 1.13, 0.08]);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.56);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_console, [_p$26, 0.33, v_accent]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_implantation.val = _p$11;
  const _p$12 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "ring");
    const v_rail = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rail");
    const v_bench = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "bench");
    const _tmp = v_white.val;
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.53);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, _p$13, 0.61, _p$14, 6.7, 0.9, 2.68]);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.9);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, 1.65]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_7339 = _bind$3[_];
        const _tmp$3 = v_ink.val;
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.54);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$3, item_7339, 1.2, _p$17, 0.86, 0.28]);
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.54);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_accent, item_7339, 1.41, _p$18, 0.78, 0.14]);
        const _tmp$4 = v_white.val;
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.54);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring, [_tmp$4, item_7339, 1.48, _p$19, 0.6]);
        const _tmp$5 = v_aluminum.val;
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(item_7339, 0.69);
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.43);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$5, _tmp$6, 1.56, _p$20, 0.2, 0.93, 0.23]);
        const _tmp$7 = v_aluminum.val;
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(item_7339, 0.29);
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.99);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail, [_tmp$7, _tmp$8, 2.02, _p$21, 0.96, 0.19]);
        const _tmp$9 = v_amber.val;
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7339) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.94);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$9, _p$22, 1.92, _p$23, 0.25, 0.2]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.23);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bench, [3.99, _p$17, 1.4, 1.6]);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.24);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_accent, 3.96, 1.16, _p$18, 0.43, 0.3]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_polishing.val = _p$12;
  const _p$13 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_rail = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rail");
    const v_console = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "console");
    const _tmp = v_white.val;
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.09);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, _p$14, 0.6, _p$15, 4.38, 0.9, 2.64]);
    const _tmp$2 = v_ink.val;
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.1);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$2, _p$16, 1.12, _p$17, 3.21, 0.2, 1.55]);
    const _tmp$3 = v_aluminum.val;
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.1);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$3, _p$18, 1.27, _p$19, 0.6, 0.14]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.39);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_7942 = _bind$3[_];
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.65);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, item_7942, 1.88, _p$22, 0.51, 1.56, 0.68]);
        const _tmp$5 = v_amber.val;
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.65);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [_tmp$5, item_7942, 1.59, _p$23, 0.32, 0.09, _p$24, _p$25]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = v_white.val;
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.4);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$5, 2.46, 0.67, _p$22, 2.4, 1.06, 2.36]);
    const _tmp$6 = v_aluminum.val;
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.41);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail, [_tmp$6, 2.46, 2.24, _p$23, 2.4, 0.25]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.41);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, 2.38, 1.93, _p$24, 0.37, 0.6, 0.37]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_console, [3.87, 0.53, v_accent]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_dicing.val = _p$13;
  const _p$14 = (arg_0, v_accent) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_rail = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rail");
    const v_console = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "console");
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "rack");
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.71);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.58);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.45);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_8332 = _bind$3[_];
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.56);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rack, [item_8332, _p$18, 0.87]);
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.17);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, item_8332, 1.47, _p$19, 0.6, 0.16, 0.08]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$2 = v_white.val;
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$2, 2.15, 0.65, _p$18, 4.07, 0.99, 2.79]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.8, 2.14, 3.48]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const item_8501 = _bind$6[_];
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, item_8501, 1.25, _p$19, 1.07, 0.16, 1.03]);
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.58);
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.31);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.04);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21, _p$22]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$8) {
            const item_8590 = _bind$9[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_ink.val, item_8501, 1.36, item_8590, 0.71, 0.08, 0.12]);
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
    const _tmp$4 = v_aluminum.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail, [_tmp$4, 2.15, 2.1, _p$19, 4.1, 0.2]);
    const _tmp$5 = v_amber.val;
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$5, 2.41, 1.72, _p$20, 0.38, 0.78, 0.32]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_console, [4.19, 0.64, v_accent]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_test.val = _p$14;
  const _p$15 = (v_add, v_x, v_z, v_accent, v_serial) => {
    const group_9702 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fixtures.val, [v_add, v_x, v_z]);
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(group_9702, "box");
    const v_bench = _M0FP36vectie14moontown_2dweb6bridge3get(group_9702, "bench");
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge3get(group_9702, "rack");
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [5466465, 0, 0, 0, 12.75, 0.28, 10]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [15789015, 0, 0.16, 0, 12.5, 0.21, 9.76]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [14213585, _p$16, 0.276, _p$17, 10.46, 0.035, 6.77]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [16117472, 0, 0.291, 3.66, 12.13, 0.06, 1.82]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, 0, 0.329, 3.02, 12.1, 0.018, 0.082]);
    const _tmp = v_white.val;
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.74);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, 0, 1.14, _p$18, 12.46, 1.77, 0.29]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.73);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, 0, 1.97, _p$19, 12.46, 0.2, 0.4]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.6);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.8);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21, 0, 2.8, 5.6]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_10087 = _bind$3[_];
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.52);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [14868947, item_10087, 1.21, _p$22, 0.21, 1.53, 0.17]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.05);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 6.05]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const item_10191 = _bind$6[_];
        const _tmp$4 = v_white.val;
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.93);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$4, item_10191, 0.66, _p$23, 0.24, 0.77, 7.48]);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.93);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, item_10191, 1.1, _p$24, 0.33, 0.14, 7.48]);
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.17);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 0.43, 3.8]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$8) {
            const item_10324 = _bind$9[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_aluminum.val, item_10191, 1.26, item_10324, 0.3, 1.9, 0.28]);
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
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.48);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.86);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.24);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, _p$25]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$8) {
        const item_10411 = _bind$9[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_white.val, item_10411, 0.08, 5.23, 0.33, 0.02, 1]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$26 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_serial), _M0FP36vectie14moontown_2dweb6bridge6number(3));
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$26, 0);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.65);
      const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.6);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rack, [_p$28, _p$29, 1.15]);
    } else {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bench, [4.42, 1.72, 1.4, 0.75]);
    }
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_accent, _p$28, 0.54, 3.66, 0.43, 0.48, 0.72]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_amber.val, 5.05, 0.52, 3.68, 0.63, 0.44, 0.65]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_shop_shell.val = _p$15;
  const _p$16 = (v_add, v_x, v_z, v_style) => {
    const v_scale = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4list([0.95, 1.12, 0.82]), _M0FP36vectie14moontown_2dweb6bridge4text(v_style));
    const v_foliage = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4list([8366453, 6131823, 10204790]), _M0FP36vectie14moontown_2dweb6bridge4text(v_style));
    const _p$17 = "drum";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$17, 10858891, v_x, 0.014, v_z, 0.91, 0.04, 0.68]);
    const _p$18 = "drum";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$18, 8613716, v_x, 0.6, v_z, 0.12, 1.19, 0.12]);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_style, 1);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([1.4, 0.87]), _M0FP36vectie14moontown_2dweb6bridge4list([2.04, 0.72]), _M0FP36vectie14moontown_2dweb6bridge4list([2.67, 0.53])]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_10965 = _bind$3[_];
          const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(item_10965, "0");
          const v_radius = _M0FP36vectie14moontown_2dweb6bridge3get(item_10965, "1");
          const _p$20 = "cone";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$20, v_foliage, v_x, v_y, v_z, v_radius, 1.39, v_radius, 0.35]);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _p$20 = "crown";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(0.94) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(1.05) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.88) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$20, v_foliage, v_x, 1.48, v_z, _p$21, _p$22, _p$23, 0.4]);
      const _p$24 = "crown";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.64) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(0.78) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(0.6) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$24, 10665859, _p$25, 1.78, _p$26, _p$27, _p$28, _p$29]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_plant.val = _p$16;
  const _p$17 = (v_add) => {
    const group_11334 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fixtures.val, [v_add, 0, 0]);
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(group_11334, "box");
    const v_rail = _M0FP36vectie14moontown_2dweb6bridge3get(group_11334, "rail");
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [7506801, 0, _p$18, 0, 62.9, 0.48, 48.9]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [13161386, 0, _p$19, 0, 62.9, 0.16, 48.9]);
    const _tmp = v_asphalt.val;
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.082);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp, 0, _p$20, 0, 57.8, 0.032, 43.4]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.2);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(21.67);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 7.4, 21.82, _p$22]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_11512 = _bind$3[_];
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.051);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [14405043, 0, _p$23, item_11512, 57.5, 0.024, 0.62]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(28.86);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, 28.81]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const item_11613 = _bind$6[_];
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.049);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [14536889, item_11613, _p$25, 0, 0.52, 0.024, 43.8]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.6);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 8.15]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$8) {
        const item_11699 = _bind$9[_];
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(25);
        let v_x = _p$26;
        let first_11735 = true;
        while (true) {
          if (first_11735) {
            first_11735 = false;
          } else {
            v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 2);
            v_x;
          }
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 27, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
            break;
          }
          const _tmp$5 = v_x;
          const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.048);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [16116434, _tmp$5, _p$28, item_11699, 0.84, 0.018, 0.095]);
          continue;
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(29.89);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 29.89]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$11) {
        const item_11834 = _bind$12[_];
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.019);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [10400895, item_11834, _p$27, 0, 1.92, 0.08, 45.4]);
        let v_i = 0;
        let first_11922 = true;
        while (true) {
          if (first_11922) {
            first_11922 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 9, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            break;
          }
          const _tmp$6 = v_plant.val;
          const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(19.9);
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(4.86);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$29, _p$30);
          const _p$31 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(3));
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_add, item_11834, _tmp$7, _p$31]);
          continue;
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(23);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 23.04]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$14) {
        const item_11996 = _bind$15[_];
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [11649423, 0, _p$28, item_11996, 57.2, 0.08, 1.8]);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(24);
        let v_x = _p$29;
        let first_12082 = true;
        while (true) {
          if (first_12082) {
            first_12082 = false;
          } else {
            v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 6);
            v_x;
          }
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 24, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
            break;
          }
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_x]), 0.1, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
            const _tmp$7 = v_plant.val;
            const _tmp$8 = v_x;
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) / _M0FP36vectie14moontown_2dweb6bridge6number(6);
            const _p$33 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "abs", [_p$32])), _M0FP36vectie14moontown_2dweb6bridge6number(3));
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_add, _tmp$8, item_11996, _p$33]);
          }
          continue;
        }
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(14.6);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 14.6]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$17) {
        const item_12198 = _bind$18[_];
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.54);
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 7.98]));
        const _bind$20 = _bind$19.len;
        const _bind$21 = _bind$19.buf;
        let _tmp$8 = 0;
        while (true) {
          const _$2 = _tmp$8;
          if (_$2 < _bind$20) {
            const item_12235 = _bind$21[_$2];
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [11518098, item_12198, _p$30, item_12235, 1.45, 0.13, 1.35]);
            const _tmp$9 = v_plant.val;
            let _tmp$10;
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_12198, 0, ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
              _tmp$10 = 1;
            } else {
              _tmp$10 = 0;
            }
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_add, item_12198, item_12235, _tmp$10]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail, [v_white.val, item_12198, 0.28, _M0FP36vectie14moontown_2dweb6bridge3add(item_12235, 0.9), 0.96, 0.26]);
            _tmp$8 = _$2 + 1 | 0;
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
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(26.7);
    let v_x = _p$29;
    let first_12414 = true;
    while (true) {
      if (first_12414) {
        first_12414 = false;
      } else {
        v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 7.6);
        v_x;
      }
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 27, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
        break;
      }
      const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(22.16);
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 22.25]));
      const _bind$20 = _bind$19.len;
      const _bind$21 = _bind$19.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$20) {
          const item_12459 = _bind$21[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_ink.val, v_x, 0.76, item_12459, 0.07, 1.48, 0.07]);
          const _tmp$9 = v_white.val;
          const _tmp$10 = v_x;
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(item_12459) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$9, _tmp$10, 1.49, _p$32, 0.26, 0.1, 0.45]);
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_build_landscape.val = _p$17;
  const _p$18 = (v_scene, v_z, v_color, v_phase) => {
    const v_cart = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_cart, "position"), "z", v_z);
    const v_batch = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_solid_batch.val, []);
    const group_12741 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fixtures.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_batch, "add"), 0, 0]);
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(group_12741, "box");
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_ink.val, 0, 0.27, 0, 1.35, 0.26, 0.63]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_color, _p$19, 0.49, 0, 0.52, 0.41, 0.63]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_amber.val, 0.28, 0.43, 0, 0.48, 0.33, 0.51]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [5732223, _p$20, 0.6, 0.326, 0.33, 0.19, 0.035]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 0.47]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_12954 = _bind$3[_];
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 0.27]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_12989 = _bind$6[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_ink.val, item_12954, 0.1, item_12989, 0.23, 0.2, 0.13]);
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_batch, "mount", [v_cart]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_scene, "add", [v_cart]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cart", _1: v_cart }, { _0: "phase", _1: v_phase }], 2));
  };
  v_service_cart.val = _p$18;
  const _p$19 = (v_id) => {
    const _tmp = v_workshops.val;
    const _p$20 = (arg_0) => {
      const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_id);
      return _p$21;
    };
    const v_match = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "find", [_p$20]);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(v_match, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_match, _M0FP36vectie14moontown_2dweb6bridge4text(1)) }], 2)));
  };
  v_inspection_room.val = _p$19;
  const _p$20 = (v_scene) => {
    const v_carts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_animate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$21 = (arg_0) => {
      const v_time = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => 0);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_carts.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_14063 = _bind$3[_];
          const v_cart = _M0FP36vectie14moontown_2dweb6bridge3get(item_14063, "cart");
          const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(item_14063, "phase");
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_time) / _M0FP36vectie14moontown_2dweb6bridge6number(47);
          const _p$23 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$22, v_phase)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          const _p$24 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$23, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          const v_progress = _p$24;
          let v_out;
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_progress, 0.5, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            v_out = _p$26;
          } else {
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_progress);
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            v_out = _p$27;
          }
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_cart, "position");
          const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(26.4);
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(52.8) * _M0FP36vectie14moontown_2dweb6bridge6number(v_out);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_p$26, _p$27));
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_cart, "rotation");
          let _tmp$4;
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_progress, 0.5, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI");
          } else {
            _tmp$4 = 0;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _tmp$4);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_animate.val = _p$21;
    const v_batch = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_solid_batch.val, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_landscape.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_batch, "add")]);
    const _tmp = v_workshops.val;
    const _p$22 = (arg_0, v_index) => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_name = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const v_work = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "2");
      const v_color = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "3");
      const v_install = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "4");
      const _p$23 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_index), _M0FP36vectie14moontown_2dweb6bridge6number(4));
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) - _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(14.63);
      const v_x = _p$25;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "floor", [_p$26])) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) * _M0FP36vectie14moontown_2dweb6bridge6number(14.84);
      const v_z = _p$28;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_shop_shell.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_batch, "add"), v_x, v_z, v_color, v_index]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_install, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_fixtures.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_batch, "add"), v_x, v_z]), v_color]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "name", _1: v_name }, { _0: "work", _1: v_work }, { _0: "color", _1: v_color }, { _0: "position", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [v_x, 1.3, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 3.54)]) }], 5));
    };
    const v_rooms = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$22]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_batch, "mount", [v_scene]);
    const _tmp$2 = v_service_cart.val;
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.83);
    v_carts.val = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_scene, _p$23, 15656661, 0]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_service_cart.val, [v_scene, 8.53, 8561819, 0.44]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_service_cart.val, [v_scene, 22.4, 12888183, 0.7])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "rooms", _1: v_rooms }, { _0: "animate", _1: v_animate.val }], 2));
  };
  v_build_campus.val = _p$20;
  v_ink.val = 2506050;
  v_white.val = 16249828;
  v_aluminum.val = 11059136;
  v_screen.val = 4948101;
  v_amber.val = 15380828;
  v_asphalt.val = 11056038;
  v_mint.val = 9677205;
  v_shapes.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "BoxGeometry"), []) }, { _0: "drum", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CylinderGeometry"), [1, 1, 1, 16]) }, { _0: "cone", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "ConeGeometry"), [1, 1, 8]) }, { _0: "crown", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "IcosahedronGeometry"), [1, 1]) }, { _0: "torus", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "TorusGeometry"), [1, 0.07, 8, 18]) }], 5));
  v_finish.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "roughness", _1: 0.78 }], 1))]);
  const _p$21 = "ST-01";
  const _p$22 = "天车与库架";
  const _p$23 = "洁净搬运系统从装配、试车到安装和首次接盒。";
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _p$22, _p$23, 1342323, v_transport.val]);
  const _p$24 = "DP-02";
  const _p$25 = "薄膜沉积";
  const _p$26 = "在装配台合装反应腔、气体分布板和转位台，再测膜厚均匀性。";
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25, _p$26, 4685222, v_deposition.val]);
  const _p$27 = "LI-03";
  const _p$28 = "EUV 光刻";
  const _p$29 = "汇合光源、反射光学与工件台，在总装台做整机测试。";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, _p$29, 8022178, v_optics.val]);
  const _p$30 = "ET-04";
  const _p$31 = "等离子刻蚀";
  const _p$32 = "装配真空腔、射频模块和静电吸盘，安排气密及刻蚀检查。";
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31, _p$32, 9069973, v_etch.val]);
  const _p$33 = "IN-05";
  const _p$34 = "光学量测";
  const _p$35 = "在隔振基座上装配光学头、探测器和样品台，用标定片复测。";
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34, _p$35, 4357009, v_metrology.val]);
  const _p$36 = "TE-06";
  const _p$37 = "晶圆探针";
  const _p$38 = "装配承片台和探针卡接口，用参考片验证接触与信号。";
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37, _p$38, 6195546, v_probe.val]);
  const _p$39 = "WC-07";
  const _p$40 = "单片清洗";
  const _p$41 = "成套装配旋转卡盘、喷淋臂和集液杯，再跑一次湿试。";
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40, _p$41, 4035211, v_cleaning.val]);
  const _p$42 = "CT-08";
  const _p$43 = "涂胶显影";
  const _p$44 = "把旋涂、热板和显影单元接入传片机构，验证交接。";
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, _p$43, _p$44, 12088648, v_coating.val]);
  const _p$45 = "IM-09";
  const _p$46 = "离子注入";
  const _p$47 = "分段装配离子源、分析磁铁、束线和晶圆终端。";
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, _p$46, _p$47, 11633990, v_implantation.val]);
  const _p$48 = "CP-10";
  const _p$49 = "CMP 抛光";
  const _p$50 = "把载头、抛光盘、修整器和清洗模块合成整机。";
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$48, _p$49, _p$50, 9598294, v_polishing.val]);
  const _p$51 = "PK-11";
  const _p$52 = "划片与贴装";
  const _p$53 = "独立装配划片主轴和贴装头，再分别验证走台和拾取。";
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$51, _p$52, _p$53, 11562848, v_dicing.val]);
  const _p$54 = "FT-12";
  const _p$55 = "封装终测";
  const _p$56 = "把测试机柜与分选机联调，用参考芯片验证进出盘。";
  v_workshops.val = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55, _p$56, 7629469, v_test.val])]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "inspectionRoom", _1: v_inspection_room.val }, { _0: "buildCampus", _1: v_build_campus.val }], 2));
}

const townModule = _M0FP36vectie14moontown_2dweb21equipment__campus__js10initialize({"Rend": townImport0});
export const inspectionRoom = townModule["inspectionRoom"];
export const buildCampus = townModule["buildCampus"];
