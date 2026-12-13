// Generated from src/ui/town-web/fab_assembly_hardware_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb6bridge8variadic(f) {
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Proxy");
  const _p = (_discard_, _discard_$2, args) => _M0FP36vectie14moontown_2dweb6bridge6invoke(f, [args]);
  return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [f, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p }], 1))]);
}
function _M0FP36vectie14moontown_2dweb27fab__assembly__hardware__js10initialize(bindings) {
  const v_materials = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_geometries = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_y_axis = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_vector = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_hardware = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_add_assembly = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_parent, v_name) => {
    const v_group = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_batches = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_matrix = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_size = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_orientation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_count = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_add = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cylinder = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_line = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_screws = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_plate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_flange = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_vents = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_connectors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_bolt_circle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_finish = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$2 = (v_shape, v_material, v_at, v_scale, arg_4) => {
      const v_rotation = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_orientation.val, "identity", []));
      const _p$3 = "/";
      const v_key = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_shape, _p$3), v_material);
      const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches.val, "has", [v_key]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_batches.val, "set", [v_key, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "shape", _1: v_shape }, { _0: "material", _1: v_material }, { _0: "items", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 3))]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_matrix.val, "compose", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [v_at]), v_rotation, _M0FP36vectie14moontown_2dweb6bridge4call(v_size.val, "set", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_scale])]))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches.val, "get", [v_key]), "items"), "push", [_M0FP36vectie14moontown_2dweb6bridge4call(v_matrix.val, "clone", [])]);
      v_count.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_count.val, 1);
      v_count.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_add.val = _p$2;
    const _p$3 = (v_shape, v_m, v_x, v_y, v_z, v_r, v_h, arg_7) => {
      const v_axis = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => {
        const _p$4 = "y";
        return _p$4;
      });
      const _tmp = v_orientation.val;
      const _tmp$2 = v_y_axis.val;
      let _tmp$3;
      const _p$4 = "z";
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$4);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [_M0FP36vectie14moontown_2dweb6bridge4list([0, 0, 1])]);
      } else {
        const _p$6 = "x";
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$6);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
          _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [_M0FP36vectie14moontown_2dweb6bridge4list([1, 0, 0])]);
        } else {
          _tmp$3 = v_y_axis.val;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "setFromUnitVectors", [_tmp$2, _tmp$3]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add.val, [v_shape, v_m, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_y, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_r, v_h, v_r]), v_orientation.val]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_cylinder.val = _p$3;
    const _p$4 = (all_args) => {
      const v_m = _M0FP36vectie14moontown_2dweb6bridge3get(all_args, "0");
      const v_r = _M0FP36vectie14moontown_2dweb6bridge3get(all_args, "1");
      const v_points = _M0FP36vectie14moontown_2dweb6bridge4call(all_args, "slice", [2]);
      let v_i = 1;
      let first_1564 = true;
      while (true) {
        if (first_1564) {
          first_1564 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_points, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
          break;
        }
        const v_length = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp = v_vector.val;
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_start = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$6))]);
        const v_end = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))]);
        const v_delta = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_end, "clone", []), "sub", [v_start]);
        v_length.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_delta, "length", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_orientation.val, "setFromUnitVectors", [v_y_axis.val, _M0FP36vectie14moontown_2dweb6bridge4call(v_delta, "normalize", [])]);
        const _tmp$2 = v_add.val;
        const _p$7 = "tube";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$7, v_m, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_start, "lerp", [v_end, 0.5]), "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4list([v_r, v_length.val, v_r]), v_orientation.val]);
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_line.val = _M0FP36vectie14moontown_2dweb6bridge8variadic(_p$4);
    const _p$5 = (v_x, v_y, v_z, v_w, v_h) => {
      const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_w);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_1918 = _bind$3[_];
          const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_h);
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _p$11]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$5) {
              const item_1945 = _bind$6[_$2];
              const _tmp$3 = v_cylinder.val;
              const _p$12 = "hex";
              const _p$13 = "zinc";
              const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_1918);
              const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, item_1945);
              const _p$14 = "z";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$12, _p$13, _tmp$4, _tmp$5, v_z, 0.015, 0.013, _p$14]);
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
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_screws.val = _p$5;
    const _p$6 = (v_x, v_y, v_z, v_w, v_h, arg_5) => {
      const v_material = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => {
        const _p$7 = "body";
        return _p$7;
      });
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_material, v_x, v_y, v_z, v_w, v_h, 0.052]);
      const _tmp = v_screws.val;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.035);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.82);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.76);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_x, v_y, _tmp$2, _p$7, _p$8]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_plate.val = _p$6;
    const _p$7 = (v_x, v_y, v_z, v_r, arg_4) => {
      const v_axis = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => {
        const _p$8 = "z";
        return _p$8;
      });
      const _tmp = v_cylinder.val;
      const _p$8 = "tube";
      const _p$9 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$8, _p$9, v_x, v_y, v_z, v_r, 0.035, v_axis]);
      const _tmp$2 = v_cylinder.val;
      const _p$10 = "tube";
      const _p$11 = "black";
      let _tmp$3;
      const _p$12 = "z";
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$12);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
        _tmp$3 = 0.025;
      } else {
        _tmp$3 = 0;
      }
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _tmp$3);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$10, _p$11, v_x, v_y, _tmp$4, _p$14, 0.021, v_axis]);
      let v_i = 0;
      let first_2320 = true;
      while (true) {
        if (first_2320) {
          first_2320 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
          break;
        }
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
        const v_a = _p$17;
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) * _M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        const v_dx = _p$19;
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        const v_dy = _p$21;
        const _tmp$5 = v_cylinder.val;
        const _p$22 = "hex";
        const _p$23 = "zinc";
        let _tmp$6;
        const _p$24 = "x";
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$24);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
          _tmp$6 = 0;
        } else {
          _tmp$6 = v_dx;
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _tmp$6);
        let _tmp$8;
        const _p$26 = "y";
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$26);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
          _tmp$8 = 0;
        } else {
          const _p$28 = "x";
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$28);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
            _tmp$8 = v_dx;
          } else {
            _tmp$8 = v_dy;
          }
        }
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _tmp$8);
        let _tmp$10;
        const _p$28 = "z";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$28);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
          _tmp$10 = 0.024;
        } else {
          _tmp$10 = v_dy;
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$22, _p$23, _tmp$7, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _tmp$10), 0.012, 0.02, v_axis]);
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_flange.val = _p$7;
    const _p$8 = (v_x, v_y, v_z, v_w, v_rows) => {
      let v_i = 0;
      let first_2589 = true;
      while (true) {
        if (first_2589) {
          first_2589 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_rows, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
          break;
        }
        const _tmp = v_box.val;
        const _p$10 = "black";
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.034);
        const _p$12 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$10, v_x, _p$12, v_z, v_w, 0.012, 0.013]);
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_vents.val = _p$8;
    const _p$9 = (v_x, v_y, v_z, v_columns, v_spacing) => {
      let v_i = 0;
      let first_2705 = true;
      while (true) {
        if (first_2705) {
          first_2705 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_columns, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          break;
        }
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spacing);
        const v_at = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$11);
        const _tmp = v_box.val;
        const _p$12 = "black";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$12, v_at, v_y, v_z, 0.048, 0.053, 0.021]);
        const _tmp$2 = v_box.val;
        const _p$13 = "brass";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$13, v_at, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.014), 0.03, 0.027, 0.01]);
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_connectors.val = _p$9;
    const _p$10 = (v_x, v_y, v_z, v_r, v_count$2) => {
      let v_i = 0;
      let first_2902 = true;
      while (true) {
        if (first_2902) {
          first_2902 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_count$2, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
          break;
        }
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count$2);
        const v_angle = _p$14;
        const _tmp = v_cylinder.val;
        const _p$15 = "hex";
        const _p$16 = "zinc";
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$17);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$15, _p$16, _tmp$2, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$18), 0.013, 0.019]);
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_bolt_circle.val = _p$10;
    const _p$11 = () => {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches.val, "values", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_3082 = _bind$3[_];
          const v_shape = _M0FP36vectie14moontown_2dweb6bridge3get(item_3082, "shape");
          const v_material = _M0FP36vectie14moontown_2dweb6bridge3get(item_3082, "material");
          const v_items = _M0FP36vectie14moontown_2dweb6bridge3get(item_3082, "items");
          const v_mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_geometries.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_shape)), _M0FP36vectie14moontown_2dweb6bridge3get(v_materials.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_material)), _M0FP36vectie14moontown_2dweb6bridge3get(v_items, "length")]);
          const _p$12 = (v_matrix$2, v_index) => _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh, "setMatrixAt", [v_index, v_matrix$2]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_items, "forEach", [_p$12]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh, "computeBoundingSphere", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_group.val, "add", [v_mesh]);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "group", _1: v_group.val }, { _0: "count", _1: v_count.val }], 2));
    };
    v_finish.val = _p$11;
    v_group.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_group.val, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_group.val]);
    v_batches.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    v_matrix.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Matrix4"), []);
    v_size.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    v_orientation.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Quaternion"), []);
    v_count.val = 0;
    const _p$12 = (v_m, v_x, v_y, v_z, v_w, v_h, v_d) => {
      const _tmp = v_add.val;
      const _p$13 = "box";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$13, v_m, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_y, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_w, v_h, v_d])]);
    };
    v_box.val = _p$12;
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: v_box.val }, { _0: "cylinder", _1: v_cylinder.val }, { _0: "line", _1: v_line.val }, { _0: "screws", _1: v_screws.val }, { _0: "plate", _1: v_plate.val }, { _0: "flange", _1: v_flange.val }, { _0: "vents", _1: v_vents.val }, { _0: "connectors", _1: v_connectors.val }, { _0: "boltCircle", _1: v_bolt_circle.val }, { _0: "finish", _1: v_finish.val }], 10));
  };
  v_hardware.val = _p;
  const _p$2 = (v_assemblies, v_id, v_label, v_step, v_aim, v_direction, v_description, v_builder) => {
    const v_groups = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_entry = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "label", _1: v_label }, { _0: "step", _1: v_step }, { _0: "aim", _1: v_aim }, { _0: "direction", _1: v_direction }, { _0: "description", _1: v_description }, { _0: "groups", _1: v_groups }, { _0: "count", _1: 0 }], 8));
    const _p$3 = (v_anchor, v_name, v_draw) => {
      const v_kit = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hardware.val, [v_anchor, v_name]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw, [v_kit]);
      const group_3748 = _M0FP36vectie14moontown_2dweb6bridge4call(v_kit, "finish", []);
      const v_group = _M0FP36vectie14moontown_2dweb6bridge3get(group_3748, "group");
      const v_count = _M0FP36vectie14moontown_2dweb6bridge3get(group_3748, "count");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_group, "visible", false);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "push", [v_group]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_entry, "count", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "count"), v_count));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_on = _p$3;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_builder, [v_on]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_assemblies, "push", [v_entry]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_add_assembly.val = _p$2;
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "frame", _1: 2505028 }, { _0: "body", _1: 8491418 }, { _0: "steel", _1: 12174281 }, { _0: "zinc", _1: 13949403 }, { _0: "black", _1: 2437172 }, { _0: "brass", _1: 11900001 }, { _0: "water", _1: 6003643 }, { _0: "return", _1: 5337982 }, { _0: "data", _1: 3422791 }, { _0: "power", _1: 13149017 }, { _0: "display", _1: 10206121 }], 11))]);
  const _p$3 = (arg_0) => {
    const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
    const v_color = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial");
    const _tmp$4 = { _0: "color", _1: v_color };
    let _tmp$5;
    const _p$4 = "steel";
    const _p$5 = "zinc";
    const _p$6 = "brass";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _p$5, _p$6]), "includes", [v_key]))) {
      _tmp$5 = 0.28;
    } else {
      _tmp$5 = 0.08;
    }
    return _M0FP36vectie14moontown_2dweb6bridge4list([v_key, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "metalness", _1: _tmp$5 }, { _0: "roughness", _1: 0.48 }], 3))])]);
  };
  v_materials.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$3])]);
  v_geometries.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "BoxGeometry"), []) }, { _0: "tube", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CylinderGeometry"), [1, 1, 1, 10]) }, { _0: "hex", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CylinderGeometry"), [1, 1, 1, 6]) }], 3));
  v_y_axis.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1, 0]);
  const _p$4 = (v_values) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_values])]));
  v_vector.val = _p$4;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "addAssembly", _1: v_add_assembly.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb27fab__assembly__hardware__js10initialize({"Rend": townImport0});
export const addAssembly = townModule["addAssembly"];
