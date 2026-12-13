// Generated from src/ui/town-web/fab_moonmold_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./fab-model.js?v=13"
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
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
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
function _M0FP36vectie14moontown_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moontown_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(item) ? item : f();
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
function _M0FP36vectie14moontown_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moontown_2dweb6bridge4call(signal, "throwIfAborted", []);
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
function _M0FP36vectie14moontown_2dweb6bridge4bits(a) {
  return Number(BigInt.asIntN(32, $i64_trunc_f64(_M0FP36vectie14moontown_2dweb6bridge6number(a)))) | 0;
}
function _M0FP36vectie14moontown_2dweb6bridge8bit__and(a, b) {
  const _p = _M0FP36vectie14moontown_2dweb6bridge4bits(a) & _M0FP36vectie14moontown_2dweb6bridge4bits(b);
  return _p;
}
function _M0FP36vectie14moontown_2dweb6bridge8bit__xor(a, b) {
  const _p = _M0FP36vectie14moontown_2dweb6bridge4bits(a) ^ _M0FP36vectie14moontown_2dweb6bridge4bits(b);
  return _p;
}
function _M0FP36vectie14moontown_2dweb17fab__moonmold__js10initialize(bindings) {
  const v_collect_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_make_glb = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fab_reference_files = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_roots, v_coarse, v_slab) => {
    const v_positions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_indices = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_welded = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_matrix = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ab = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ac = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_a = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_b = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_min = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_max = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_index_of = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_triangles = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$2 = (v_p) => {
      const v_values = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "fround", [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "fround", [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "y")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "fround", [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z")])]);
      const _p$3 = ",";
      const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(v_values, "join", [_p$3]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_welded.val, "has", [v_key]))) {
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_welded.val, "get", [v_key]);
      }
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_positions.val, "length")) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_index = _p$4;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_positions.val, "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_values])]));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_welded.val, "set", [v_key, v_index]);
      const _p$5 = (v_v, v_i) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_min.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(v_min.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), v_v]));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_max.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(v_max.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), v_v]));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_values, "forEach", [_p$5]);
      return v_index;
    };
    v_index_of.val = _p$2;
    const _p$3 = (v_geometry) => {
      const v_count = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$4 = "position";
      const v_attribute = _M0FP36vectie14moontown_2dweb6bridge4call(v_geometry, "getAttribute", [_p$4]);
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_attribute);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_index = _M0FP36vectie14moontown_2dweb6bridge4call(v_geometry, "getIndex", []);
      v_count.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_index, "count"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_attribute, "count"));
      const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      let first_1236 = true;
      while (true) {
        if (first_1236) {
          first_1236 = false;
        } else {
          v_i.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 3);
          v_i.val;
        }
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i.val, v_count.val, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
          break;
        }
        const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([v_a.val, v_b.val, v_c.val]);
        const _p$7 = (v_v, v_j) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "fromBufferAttribute", [v_attribute, _M0FP36vectie14moontown_2dweb6bridge5truth(v_index) ? _M0FP36vectie14moontown_2dweb6bridge4call(v_index, "getX", [_M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, v_j)]) : _M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, v_j)]), "applyMatrix4", [v_matrix.val]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "forEach", [_p$7]);
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_ab.val, "subVectors", [v_b.val, v_a.val]), "cross", [_M0FP36vectie14moontown_2dweb6bridge4call(v_ac.val, "subVectors", [v_c.val, v_a.val])]), "lengthSq", []), 1e-15, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
          continue;
        }
        const v_face = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_index_of.val, [v_a.val]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_index_of.val, [v_b.val]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_index_of.val, [v_c.val])]);
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [v_face]), "size"), 3);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_indices.val, "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_face])]));
        }
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_triangles.val = _p$3;
    v_positions.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    v_indices.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    v_welded.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_instances = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Matrix4"), []);
    v_matrix.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Matrix4"), []);
    const v_point = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    v_ab.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    v_ac.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    v_a.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    v_b.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    v_c.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    v_min.val = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6global("Infinity"), _M0FP36vectie14moontown_2dweb6bridge6global("Infinity"), _M0FP36vectie14moontown_2dweb6bridge6global("Infinity")]);
    const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6global("Infinity"));
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6global("Infinity"));
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6global("Infinity"));
    v_max.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _p$5, _p$6]);
    const v_proxy = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "BoxGeometry"), []);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_coarse)) {
      const v_bounds = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Box3"), []);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_roots);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_1663 = _bind$3[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(v_bounds, "expandByObject", [item_1663]);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_size = _M0FP36vectie14moontown_2dweb6bridge4call(v_bounds, "getSize", [v_point]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_matrix.val, "makeScale", [_M0FP36vectie14moontown_2dweb6bridge3get(v_size, "x"), _M0FP36vectie14moontown_2dweb6bridge5truth(v_slab) ? 0.32 : _M0FP36vectie14moontown_2dweb6bridge3get(v_size, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_size, "z")]);
      const v_center = _M0FP36vectie14moontown_2dweb6bridge4call(v_bounds, "getCenter", [v_point]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_slab)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_center, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "min"), "y"), 0.16));
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_matrix.val, "setPosition", [v_center]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_triangles.val, [v_proxy]);
    }
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge5truth(v_coarse) ? _M0FP36vectie14moontown_2dweb6bridge4list([]) : v_roots);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_1948 = _bind$3[_];
        const _p$7 = (v_mesh) => {
          const v_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_count = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "isMesh"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "material"), "transparent")), () => {
            const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "geometry"), "type");
            const _p$9 = "PlaneGeometry";
            const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$9);
            return _p$10;
          }))) {
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          }
          v_geometry.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "geometry");
          v_count.val = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "isInstancedMesh")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "count") : 1;
          let v_i = 0;
          let first_2207 = true;
          while (true) {
            if (first_2207) {
              first_2207 = false;
            } else {
              v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
              v_i;
            }
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_count.val, "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
              break;
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_matrix.val, "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "matrixWorld")]);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "isInstancedMesh"))) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh, "getMatrixAt", [v_i, v_instances]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_matrix.val, "multiply", [v_instances]);
            }
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_triangles.val, [v_geometry.val]);
            continue;
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(item_1948, "traverseVisible", [_p$7]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_proxy, "dispose", []);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "positions", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Float32Array"), [v_positions.val]) }, { _0: "indices", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Uint32Array"), [v_indices.val]) }, { _0: "min", _1: v_min.val }, { _0: "max", _1: v_max.val }], 4));
  };
  v_collect_geometry.val = _p;
  const _p$2 = (v_groups, v_coarse) => {
    const v_json = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_binary = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_offset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_accessor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$3 = (v_array, v_component_type, v_type, v_target, v_min, v_max) => {
      const v_view$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "bufferViews"), "length");
      const v_bytes = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_array, "buffer"), _M0FP36vectie14moontown_2dweb6bridge3get(v_array, "byteOffset"), _M0FP36vectie14moontown_2dweb6bridge3get(v_array, "byteLength")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "bufferViews"), "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buffer", _1: 0 }, { _0: "byteOffset", _1: v_offset.val }, { _0: "byteLength", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, "byteLength") }, { _0: "target", _1: v_target }], 4))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_binary.val, "push", [v_bytes]);
      v_offset.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_offset.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_bytes, "byteLength"));
      v_offset.val;
      const v_result = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "accessors"), "length");
      const _tmp = { _0: "bufferView", _1: v_view$2 };
      const _tmp$2 = { _0: "componentType", _1: v_component_type };
      const _tmp$3 = { _0: "type", _1: v_type };
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_array, "length"));
      let _tmp$5;
      const _p$4 = "VEC3";
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_type, _p$4);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        _tmp$5 = 3;
      } else {
        _tmp$5 = 1;
      }
      const _p$6 = _tmp$4 / _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$5);
      const v_access = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, { _0: "count", _1: _p$6 }], 4));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_min)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_access, "min", v_min);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_access, "max", v_max);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "accessors"), "push", [v_access]);
      return v_result;
    };
    v_accessor.val = _p$3;
    const _p$4 = "2.0";
    const _tmp = { _0: "version", _1: _p$4 };
    const _p$5 = "MoonTown Fab reference";
    v_json.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "asset", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "generator", _1: _p$5 }], 2)) }, { _0: "scene", _1: 0 }, { _0: "scenes", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "nodes", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 1))]) }, { _0: "nodes", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "meshes", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "bufferViews", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "accessors", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "buffers", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 8));
    v_binary.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    v_offset.val = 0;
    const v_vertices = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_triangles = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_groups);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_3353 = _bind$3[_];
        const v_name = _M0FP36vectie14moontown_2dweb6bridge3get(item_3353, "name");
        const v_roots = _M0FP36vectie14moontown_2dweb6bridge3get(item_3353, "roots");
        const v_slab = _M0FP36vectie14moontown_2dweb6bridge3get(item_3353, "slab");
        const v_m = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_collect_geometry.val, [v_roots, v_coarse, v_slab]);
        const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_m, "indices"), "length"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$7 = "Empty fab reference: ";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$7, v_name)]));
        }
        const _tmp$3 = v_accessor.val;
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_m, "positions");
        const _p$7 = "VEC3";
        const v_position = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, 5126, _p$7, 34962, _M0FP36vectie14moontown_2dweb6bridge3get(v_m, "min"), _M0FP36vectie14moontown_2dweb6bridge3get(v_m, "max")]);
        const _tmp$5 = v_accessor.val;
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_m, "indices");
        const _p$8 = "SCALAR";
        const v_index = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_tmp$6, 5125, _p$8, 34963]);
        const v_mesh = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "meshes"), "length");
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "meshes"), "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name }, { _0: "primitives", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "attributes", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "POSITION", _1: v_position }], 1)) }, { _0: "indices", _1: v_index }, { _0: "mode", _1: 4 }], 3))]) }], 2))]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "scenes"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "nodes"), "push", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "nodes"), "length")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "nodes"), "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name }, { _0: "mesh", _1: v_mesh }], 2))]);
        const _tmp$7 = v_vertices.val;
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_m, "positions"), "length")) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
        v_vertices.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$9);
        v_vertices.val;
        const _tmp$8 = v_triangles.val;
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_m, "indices"), "length")) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
        v_triangles.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$10);
        v_triangles.val;
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "buffers"), "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "byteLength", _1: v_offset.val }], 1))]);
    const v_metadata = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []), "encode", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_json.val])]);
    const v_json_size = _M0FP36vectie14moontown_2dweb6bridge8bit__and(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_metadata, "byteLength"), 3), _M0FP36vectie14moontown_2dweb6bridge8bit__xor(3, -1));
    const v_header_size = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(12, 8), v_json_size), 8);
    const v_glb = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Uint8Array"), [_M0FP36vectie14moontown_2dweb6bridge3add(v_header_size, v_offset.val)]);
    v_view.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("DataView"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_glb, "buffer")]);
    const _p$6 = (v_at, v_value) => _M0FP36vectie14moontown_2dweb6bridge4call(v_view.val, "setUint32", [v_at, v_value, true]);
    const v_u32 = _p$6;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_u32, [0, 1179937895]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_u32, [4, 2]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_u32, [8, _M0FP36vectie14moontown_2dweb6bridge3get(v_glb, "byteLength")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_u32, [12, v_json_size]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_u32, [16, 1313821514]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_glb, "fill", [32, 20, _M0FP36vectie14moontown_2dweb6bridge3add(20, v_json_size)]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_glb, "set", [v_metadata, 20]);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_header_size) - _M0FP36vectie14moontown_2dweb6bridge6number(8);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_u32, [_p$7, v_offset.val]);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_header_size) - _M0FP36vectie14moontown_2dweb6bridge6number(4);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_u32, [_p$8, 5130562]);
    let v_next = v_header_size;
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_binary.val);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const item_4492 = _bind$6[_];
        _M0FP36vectie14moontown_2dweb6bridge4call(v_glb, "set", [item_4492, v_next]);
        v_next = _M0FP36vectie14moontown_2dweb6bridge3add(v_next, _M0FP36vectie14moontown_2dweb6bridge3get(item_4492, "length"));
        v_next;
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_glb, "byteLength"), 400000, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_vertices.val, 40000, ">");
      return _p$10;
    }), () => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_triangles.val, 40000, ">");
      return _p$10;
    }), () => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_groups, "length"), 16, ">");
      return _p$10;
    }))) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$10 = "MoonMold reference limit: ";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_glb, "byteLength"), v_vertices.val, v_triangles.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_groups, "length")]);
      const _p$11 = "/";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$10, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "join", [_p$11]))]));
    }
    const _tmp$4 = { _0: "glb", _1: v_glb };
    const _tmp$5 = { _0: "vertices", _1: v_vertices.val };
    const _tmp$6 = { _0: "triangles", _1: v_triangles.val };
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_json.val, "nodes");
    const _p$10 = (v_node) => _M0FP36vectie14moontown_2dweb6bridge3get(v_node, "name");
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, { _0: "nodes", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$10]) }], 4));
  };
  v_make_glb.val = _p$2;
  const _p$3 = () => {
    const v_levels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_groups = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_model = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildFab"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "facilities"), "root"), "visible", true);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_model, "facilities");
    const _p$4 = "stack";
    const _p$5 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "show", [_p$4, _p$5]);
    const _p$6 = "Cleanroom / ceiling structure";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _p$6 }, { _0: "roots", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "structure"), _M0FP36vectie14moontown_2dweb6bridge3get(v_model, "ceiling")]) }, { _0: "slab", _1: true }], 3));
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "facilities"), "levels")])]));
    const _p$7 = (arg_0) => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_root = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const _p$8 = " deck";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_id, _p$8) }, { _0: "roots", _1: _M0FP36vectie14moontown_2dweb6bridge4list([v_root]) }, { _0: "slab", _1: true }], 3));
    };
    v_levels.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$7]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model, "machines");
    const _p$8 = (v_machine, v_i) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "poseTool"), [v_machine, 1, 0.65, true, true]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblies"));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$2) {
          const item_5263 = _bind$3[_];
          const v_groups$2 = _M0FP36vectie14moontown_2dweb6bridge3get(item_5263, "groups");
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_groups$2);
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$5 = 0;
          while (true) {
            const _$2 = _tmp$5;
            if (_$2 < _bind$5) {
              const item_5304 = _bind$6[_$2];
              _M0FP36vectie14moontown_2dweb6bridge3put(item_5304, "visible", false);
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
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), "id");
      const _p$9 = " ";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$9), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), "name")) }, { _0: "roots", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "root")]) }], 2));
    };
    const v_tools = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$8]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "root"), "updateMatrixWorld", [true]);
    const _p$9 = "factory-overview";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$9, _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_shell]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_levels.val]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_tools])])), true]);
    const _p$10 = "building-and-utilities";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_shell]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_levels.val])])), false]);
    const _p$11 = "euv-scanner";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_tools, _M0FP36vectie14moontown_2dweb6bridge4text(2))]), false]);
    const _p$12 = "receiving-and-patterning";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1, 6, 7]);
    const _p$13 = (v_i) => _M0FP36vectie14moontown_2dweb6bridge3get(v_tools, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$13]), false]);
    const _p$14 = "etch-implant-cmp-and-metrology";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([3, 4, 8, 9]);
    const _p$15 = (v_i) => _M0FP36vectie14moontown_2dweb6bridge3get(v_tools, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "map", [_p$15]), false]);
    const _p$16 = "wafer-sort-and-packaging";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([5, 10, 11]);
    const _p$17 = (v_i) => _M0FP36vectie14moontown_2dweb6bridge3get(v_tools, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
    v_groups.val = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _tmp$5, _tmp$6, _tmp$8, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$17]), false])]);
    const _tmp$12 = v_groups.val;
    const _p$18 = (arg_0) => {
      const v_name = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_items = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const v_coarse = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "2");
      const object_5901 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_5901, "name", v_name);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5901, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_glb.val, [v_items, v_coarse])]);
      return object_5901;
    };
    const v_files = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "map", [_p$18]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "machines"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$2) {
        const item_5938 = _bind$3[_];
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(item_5938, "assemblies");
        const _p$19 = (arg_0) => {
          const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "label");
          const v_groups$2 = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "groups");
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_groups$2);
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$15 = 0;
          while (true) {
            const _$2 = _tmp$15;
            if (_$2 < _bind$5) {
              const item_6041 = _bind$6[_$2];
              _M0FP36vectie14moontown_2dweb6bridge3put(item_6041, "visible", true);
              _tmp$15 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_label }, { _0: "roots", _1: v_groups$2 }], 2));
        };
        const v_items = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "map", [_p$19]);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_5938, "index"))), "id");
        const _p$20 = "LI-03";
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$20);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(item_5938, "assemblies");
          const _p$22 = (arg_0, v_i) => {
            const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "id");
            const object_6323 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
            const _p$23 = "nxe-";
            _M0FP36vectie14moontown_2dweb6bridge3put(object_6323, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$23, v_id));
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_6323, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_glb.val, [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_items, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))]), false])]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_files, "push", [object_6323]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "forEach", [_p$22]);
        } else {
          const object_6409 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_5938, "index"))), "id"), "toLowerCase", []);
          const _p$22 = "-assemblies";
          _M0FP36vectie14moontown_2dweb6bridge3put(object_6409, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$16, _p$22));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_6409, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_glb.val, [v_items, false])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_files, "push", [object_6409]);
        }
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_files;
  };
  v_fab_reference_files.val = _p$3;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fabReferenceFiles", _1: v_fab_reference_files.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb17fab__moonmold__js10initialize({"Rend": townImport0, "buildFab": townImport1["buildFab"], "poseTool": townImport1["poseTool"], "stations": townImport1["stations"]});
export const fabReferenceFiles = townModule["fabReferenceFiles"];
