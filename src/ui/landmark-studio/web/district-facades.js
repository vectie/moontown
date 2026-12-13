// Generated from src/ui/town-web/district_facades_js/module.mbt by scripts/build-web.mbtx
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
function $i64_trunc_f64(a) {
  if (Number.isNaN(a)) return 0n;
  if (a >= 9223372036854775807) return 9223372036854775807n;
  if (a <= -9223372036854775808) return 9223372036854775808n;
  return BigInt.asUintN(64, BigInt(Math.trunc(a)));
}
function $f64_convert_i32_u(a) {
  return a < 0 ? a + 4294967296.0 : a + 0.0;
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
function _M0FP36vectie14moontown_2dweb6bridge4bits(a) {
  return Number(BigInt.asIntN(32, $i64_trunc_f64(_M0FP36vectie14moontown_2dweb6bridge6number(a)))) | 0;
}
function _M0FP36vectie14moontown_2dweb6bridge8bit__xor(a, b) {
  const _p = _M0FP36vectie14moontown_2dweb6bridge4bits(a) ^ _M0FP36vectie14moontown_2dweb6bridge4bits(b);
  return _p;
}
function _M0FP36vectie14moontown_2dweb6bridge15unsigned__shift(a, b) {
  const _p = $f64_convert_i32_u(_M0FP36vectie14moontown_2dweb6bridge4bits(a) >>> (_M0FP36vectie14moontown_2dweb6bridge4bits(b) & 31) | 0);
  return _p;
}
function _M0FP36vectie14moontown_2dweb21district__facades__js10initialize(_bindings) {
  const v_decode_study_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_palettes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_roles = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_residential = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_hash = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_facade_plan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_solar_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_elevation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_yiyuan_west_to_east = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_building_bands = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_text) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Uint8Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("atob"), [v_text]);
    const _p$2 = (v_c) => _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "charCodeAt", [0]);
    const v_raw = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$2]);
    const v_view = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("DataView"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_raw, "buffer")]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_raw, "length")) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: _p$3 }], 1));
    const _p$4 = (_v__, v_i) => {
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_view, "getInt16", [_p$5, true])) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_view, "getInt16", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$7, 2), true])) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$6, _p$8]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_tmp$4, _p$4]);
  };
  v_decode_study_ring.val = _p;
  const _p$2 = (v_s) => {
    let v_n = 2166136261;
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_s);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_1777 = _bind$3[_];
        v_n = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "imul", [_M0FP36vectie14moontown_2dweb6bridge8bit__xor(v_n, _M0FP36vectie14moontown_2dweb6bridge4call(item_1777, "charCodeAt", [0])), 16777619]);
        v_n;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge15unsigned__shift(v_n, 0);
  };
  v_hash.val = _p$2;
  const _p$3 = (v_project, v_form, v_height, v_ring, arg_4) => {
    const v_id = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => {
      const _p$4 = "";
      return _p$4;
    });
    const _tmp = v_hash.val;
    const _p$4 = "/";
    const v_seed = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_project, _p$4), v_id)]);
    let v_family;
    const _p$5 = "xingke";
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_project, _p$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = "robotics";
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_project, _p$7);
      return _p$8;
    }))) {
      v_family = v_project;
    } else {
      const _p$7 = "homes";
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_form, _p$7);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
        const _p$9 = "housing";
        v_family = _p$9;
      } else {
        const _p$9 = "factory";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_form, _p$9);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          const _p$11 = "industry";
          v_family = _p$11;
        } else {
          const _p$11 = "hall";
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_form, _p$11);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
            const _p$13 = "hall";
            v_family = _p$13;
          } else {
            const _p$13 = "campus";
            v_family = _p$13;
          }
        }
      }
    }
    const v_scheme = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_family);
    const _p$7 = "housing";
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$7);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
      v_scheme.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_residential.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_project)), () => {
        const _p$9 = "housing";
        return _p$9;
      });
      v_scheme.val;
    }
    const _p$9 = "xingke";
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$9);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$10, () => {
      const _p$11 = "hall";
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_form, _p$11);
      return _p$12;
    }))) {
      const _p$11 = "silver";
      v_scheme.val = _p$11;
      v_scheme.val;
    }
    const _p$11 = "xingke";
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_project, _p$11);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = "xingke/东组团/东侧1号厂房";
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$13);
      return _p$14;
    }))) {
      const _p$13 = "delivery";
      v_scheme.val = _p$13;
      v_scheme.val;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$3 = v_roles.val;
    const _p$13 = (v_k, v_i) => _M0FP36vectie14moontown_2dweb6bridge4list([v_k, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_palettes.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_scheme.val)), _M0FP36vectie14moontown_2dweb6bridge4text(v_i))]);
    const v_colors = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$13])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_colors, "lamp", _M0FP36vectie14moontown_2dweb6bridge3get(v_colors, "sky"));
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$14 = (v_a, v_p, v_i) => {
      const _p$15 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ring, "length")));
      const v_q = _M0FP36vectie14moontown_2dweb6bridge3get(v_ring, _M0FP36vectie14moontown_2dweb6bridge4text(_p$15));
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0))) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_q, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_a, _p$16));
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_q, _M0FP36vectie14moontown_2dweb6bridge4text(0))) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _p$18 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
      return _p$18;
    };
    const v_winding = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "sign", [_M0FP36vectie14moontown_2dweb6bridge4call(v_ring, "reduce", [_p$14, 0])]), () => 1);
    const _p$15 = (arg_0, v_i) => {
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const _p$16 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ring, "length")));
      const group_2589 = _M0FP36vectie14moontown_2dweb6bridge3get(v_ring, _M0FP36vectie14moontown_2dweb6bridge4text(_p$16));
      const v_x1 = _M0FP36vectie14moontown_2dweb6bridge3get(group_2589, "0");
      const v_z1 = _M0FP36vectie14moontown_2dweb6bridge3get(group_2589, "1");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const v_len = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "hypot", [_p$17, _p$18]);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_len, () => 1));
      const v_tx = _p$20;
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_len, () => 1));
      const v_tz = _p$22;
      const _tmp$6 = { _0: "x", _1: v_x };
      const _tmp$7 = { _0: "z", _1: v_z };
      const _tmp$8 = { _0: "len", _1: v_len };
      const _tmp$9 = { _0: "tx", _1: v_tx };
      const _tmp$10 = { _0: "tz", _1: v_tz };
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tz) * _M0FP36vectie14moontown_2dweb6bridge6number(v_winding);
      const _tmp$11 = { _0: "nx", _1: _p$23 };
      const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_tx);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_winding);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "nz", _1: _p$25 }, { _0: "index", _1: v_i }], 8));
    };
    const v_edges = _M0FP36vectie14moontown_2dweb6bridge4call(v_ring, "map", [_p$15]);
    const _p$16 = (v_e) => {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "len"));
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(0.26) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "nz"));
      const _p$18 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.74, _p$17));
      return _p$18;
    };
    const v_score = _p$16;
    const _p$17 = (v_best, v_e) => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_score, [v_e]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_score, [v_best]), ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        return v_e;
      } else {
        return v_best;
      }
    };
    const v_primary = _M0FP36vectie14moontown_2dweb6bridge4call(v_edges, "reduce", [_p$17]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_edges);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_2969 = _bind$3[_];
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_2969, "nx")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_primary, "nx"));
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_2969, "nz")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_primary, "nz"));
        const v_alignment = _M0FP36vectie14moontown_2dweb6bridge3add(_p$18, _p$19);
        let _tmp$6;
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_alignment, 0.68, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
          const _p$21 = "front";
          _tmp$6 = _p$21;
        } else {
          const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_alignment, _p$21, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
            const _p$23 = "back";
            _tmp$6 = _p$23;
          } else {
            const _p$23 = "end";
            _tmp$6 = _p$23;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(item_2969, "side", _tmp$6);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_level;
    const _tmp$6 = v_scheme.val;
    const _p$18 = "collegiate";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$18);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
      v_level = 2.9;
    } else {
      const _p$20 = "housing";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$20);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        v_level = 3.05;
      } else {
        const _p$22 = "industry";
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$22);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$23, () => {
          const _p$24 = "xingke";
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$24);
          return _p$25;
        }))) {
          v_level = 5.6;
        } else {
          const _p$24 = "hall";
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$24);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
            v_level = 5.1;
          } else {
            v_level = 4.05;
          }
        }
      }
    }
    const _tmp$7 = { _0: "family", _1: v_family };
    const _tmp$8 = { _0: "scheme", _1: v_scheme.val };
    const _tmp$9 = { _0: "form", _1: v_form };
    const _tmp$10 = { _0: "height", _1: v_height };
    const _tmp$11 = { _0: "seed", _1: v_seed };
    const _tmp$12 = { _0: "colors", _1: v_colors };
    const _tmp$13 = { _0: "edges", _1: v_edges };
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) / _M0FP36vectie14moontown_2dweb6bridge6number(v_level);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "floors", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "round", [_p$20])]) }], 8));
  };
  v_facade_plan.val = _p$3;
  const _p$4 = (v_plan, v_ring) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "family");
    const _p$5 = "xingke";
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      return _M0FP36vectie14moontown_2dweb6bridge4list([]);
    }
    const v_nw = _M0FP36vectie14moontown_2dweb6bridge3get(v_ring, "0");
    const v_ne = _M0FP36vectie14moontown_2dweb6bridge3get(v_ring, "1");
    const v_se = _M0FP36vectie14moontown_2dweb6bridge3get(v_ring, "2");
    const v_sw = _M0FP36vectie14moontown_2dweb6bridge3get(v_ring, "3");
    const _p$7 = (v_u, v_v) => {
      const _p$8 = (_v__, v_i) => {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_v);
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_u);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_nw, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)));
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_u) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ne, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)));
        const _p$13 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$11, _p$12));
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_v);
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_u);
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_sw, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)));
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_u) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_se, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)));
        const _p$17 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$15, _p$16));
        return _M0FP36vectie14moontown_2dweb6bridge3add(_p$13, _p$17);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_nw, "map", [_p$8]);
    };
    const v_point = _p$7;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "edges"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "len")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(3.2);
    const v_count = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [2, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "round", [_p$9])]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: v_count }], 1));
    const _p$10 = (_v__, v_i) => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(0.7) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
      const v_v = _M0FP36vectie14moontown_2dweb6bridge3add(0.15, _p$12);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(0.55) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
      const v_end = _M0FP36vectie14moontown_2dweb6bridge3add(v_v, _p$13);
      return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0.15, v_v]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0.83, v_v]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0.83, v_end]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0.15, v_end])]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_tmp$5, _p$10]);
  };
  v_solar_rows.val = _p$4;
  const _p$5 = (v_plan, v_e, v_emit) => {
    const v_h = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_w = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_part = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_color = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_curtain = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_repeats = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$6 = (v_x, v_y, v_width, v_height, v_role, v_depth) => {
      const v_x1 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0.02, v_x]);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      const v_x2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "min", [_p$7, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_width)]);
      const v_y1 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0, v_y]);
      const v_y2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_h.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, v_height)]);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x2, _M0FP36vectie14moontown_2dweb6bridge3add(v_x1, 0.015), ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$8, () => {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y2, _M0FP36vectie14moontown_2dweb6bridge3add(v_y1, 0.015), ">");
        return _p$9;
      }))) {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x2) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x1);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y2) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y1);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_emit, [v_x1, v_y1, _p$9, _p$10, v_role, v_depth]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_part.val = _p$6;
    const _p$7 = (v_x, v_width, v_y, v_high, arg_4) => {
      const v_pitch = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 3.25);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_width, 0.55, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_high, 0.55, "<");
        return _p$9;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp = v_part.val;
      const _p$9 = "reveal";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_x, v_y, v_width, v_high, _p$9, 0.068]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
      const v_cols = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "round", [_p$10])]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_high) / _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
      const v_levels = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "round", [_p$11])]);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(v_cols);
      const v_bay = _p$12;
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_high) / _M0FP36vectie14moontown_2dweb6bridge6number(v_levels);
      const v_fl = _p$13;
      let v_row = 0;
      let first_4979 = true;
      while (true) {
        if (first_4979) {
          first_4979 = false;
        } else {
          v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_row, 1);
          v_row;
        }
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row, v_levels, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
          break;
        }
        let v_col = 0;
        let first_5010 = true;
        while (true) {
          if (first_5010) {
            first_5010 = false;
          } else {
            v_col = _M0FP36vectie14moontown_2dweb6bridge3add(v_col, 1);
            v_col;
          }
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_col, v_cols, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
            break;
          }
          const _tmp$6 = v_part.val;
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_col) * _M0FP36vectie14moontown_2dweb6bridge6number(v_bay);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$16), 0.1);
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fl);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$17), 0.18);
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bay) - _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_fl) - _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$7, _tmp$8, _p$18, _p$19, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_color.val, [v_col, v_row]), 0.1]);
          continue;
        }
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_curtain.val = _p$7;
    const _p$8 = (v_span, v_build) => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) / _M0FP36vectie14moontown_2dweb6bridge6number(v_span);
      const v_count = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "round", [_p$9])]);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
      const v_bay = _p$10;
      let v_i = 0;
      let first_5222 = true;
      while (true) {
        if (first_5222) {
          first_5222 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_count, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
          break;
        }
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_bay);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build, [_p$12, v_bay, v_i, v_count]);
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_repeats.val = _p$8;
    const v_family = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "family");
    const v_scheme = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "scheme");
    v_h.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "height");
    const v_n = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "floors");
    const v_seed = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "seed");
    v_w.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "len");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "side");
    const _p$9 = "front";
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$9);
    const v_front = _p$10;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "side");
    const _p$11 = "end";
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$11);
    const v_end = _p$12;
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_w.val, 1.2, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) / _M0FP36vectie14moontown_2dweb6bridge6number(v_n);
    v_step.val = _p$14;
    const v_idx = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "index");
    const _p$15 = (v_col, v_row) => {
      const _p$16 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_seed), _M0FP36vectie14moontown_2dweb6bridge6number(53));
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_col) * _M0FP36vectie14moontown_2dweb6bridge6number(17);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, _p$17);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(29);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$18);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_idx) * _M0FP36vectie14moontown_2dweb6bridge6number(7);
      const _p$20 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$19)), _M0FP36vectie14moontown_2dweb6bridge6number(13));
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$20, 2, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        const _p$22 = "lamp";
        return _p$22;
      } else {
        const _p$22 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_col, v_idx)), _M0FP36vectie14moontown_2dweb6bridge6number(5));
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$22, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
          const _p$24 = "sky";
          return _p$24;
        } else {
          const _p$24 = "glass";
          return _p$24;
        }
      }
    };
    v_color.val = _p$15;
    const _tmp$3 = v_part.val;
    const _tmp$4 = v_w.val;
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "min", [1, _p$16]);
    const _p$17 = "base";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [0, 0, _tmp$4, _tmp$6, _p$17, 0.065]);
    const _p$18 = "collegiate";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_scheme, _p$18);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
      const _p$20 = (v_i) => {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([2.4, 1.8, 1.5, 1.8]);
        const _p$21 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(4));
        return _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$7, _M0FP36vectie14moontown_2dweb6bridge4text(_p$21));
      };
      const v_collegiate_opening = _p$20;
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
      const v_base_height = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "min", [_p$21, _p$22]);
      const _tmp$8 = v_part.val;
      const _tmp$9 = v_w.val;
      const _p$23 = "base";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [0, 0, _tmp$9, v_base_height, _p$23, 0.09]);
      const _tmp$10 = v_repeats.val;
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge5truth(v_end) ? 6.8 : 4.3;
      const _p$24 = (v_x, v_b, v_i) => {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) * _M0FP36vectie14moontown_2dweb6bridge6number(0.75);
        const v_ww = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "min", [_p$25, _M0FP36vectie14moontown_2dweb6bridge5truth(v_end) ? 1.5 : _M0FP36vectie14moontown_2dweb6bridge6invoke(v_collegiate_opening, [v_i])]);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) - _M0FP36vectie14moontown_2dweb6bridge6number(v_ww);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const v_left = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$27);
        let v_f = 0;
        let first_5691 = true;
        while (true) {
          if (first_5691) {
            first_5691 = false;
          } else {
            v_f = _M0FP36vectie14moontown_2dweb6bridge3add(v_f, 1);
            v_f;
          }
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_f, v_n, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            break;
          }
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_f) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
          const v_sill = _M0FP36vectie14moontown_2dweb6bridge3add(_p$29, _p$30);
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.6);
          let _tmp$14;
          const _p$32 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(3));
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$32, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
            _tmp$14 = 1.7;
          } else {
            _tmp$14 = 1.5;
          }
          const v_wh = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "min", [_p$31, _tmp$14]);
          const _tmp$15 = v_part.val;
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_left) - _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sill) - _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(v_ww, 0.26);
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(v_wh, 0.26);
          const _p$36 = "trim";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$34, _p$35, _tmp$16, _tmp$17, _p$36, 0.17]);
          const _tmp$18 = v_part.val;
          const _p$37 = "reveal";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_left, v_sill, v_ww, v_wh, _p$37, 0.2]);
          const _tmp$19 = v_part.val;
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left, 0.09);
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3add(v_sill, 0.08);
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_ww) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_wh) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _tmp$21, _p$38, _p$39, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_color.val, [v_i, v_f]), 0.23]);
          const _tmp$22 = v_part.val;
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_ww) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
          const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left, _p$40);
          const _p$41 = "metal";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$23, v_sill, 0.09, v_wh, _p$41, 0.26]);
          continue;
        }
        const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_end);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => {
          const _p$29 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$29, 0);
          return _p$30;
        }))) {
          const _tmp$13 = v_part.val;
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.08);
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_base_height);
          const _p$30 = "trim";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, v_base_height, 0.36, _p$29, _p$30, 0.39]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$24]);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_base_height, _p$25]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$2) {
          const item_6097 = _bind$3[_];
          const _tmp$13 = v_part.val;
          const _tmp$14 = v_w.val;
          const _p$26 = "trim";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [0, item_6097, _tmp$14, 0.26, _p$26, 0.58]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _p$20 = "delivery";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_scheme, _p$20);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
        const v_lower = _p$22;
        const _tmp$7 = v_part.val;
        const _tmp$8 = v_w.val;
        const _p$23 = "base";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [0, 0, _tmp$8, v_lower, _p$23, 0.06]);
        const _tmp$9 = v_curtain.val;
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.07);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.86);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lower) - _M0FP36vectie14moontown_2dweb6bridge6number(0.9);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$24, _p$25, 0.45, _p$26, 3.3]);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.64);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_lower, _p$27]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$10 = 0;
        while (true) {
          const _ = _tmp$10;
          if (_ < _bind$2) {
            const item_6297 = _bind$3[_];
            const _tmp$11 = v_curtain.val;
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.93);
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.055);
            const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(item_6297, _p$30);
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$28, _p$29, _tmp$12, _p$31, 3.6]);
            const _tmp$13 = v_part.val;
            const _tmp$14 = v_w.val;
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.052);
            const _p$33 = "trim";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [0, item_6297, _tmp$14, _p$32, _p$33, 0.48]);
            _tmp$10 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_front, () => {
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_w.val, 16, ">");
          return _p$28;
        }))) {
          const _tmp$11 = v_part.val;
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
          const _p$32 = "reveal";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$28, _p$29, _p$30, _p$31, _p$32, 0.14]);
          const _tmp$12 = v_part.val;
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.86);
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
          const _p$37 = "metal";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$33, _p$34, _p$35, _p$36, _p$37, 0.28]);
          const _tmp$13 = v_part.val;
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
          const _p$41 = "metal";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$38, _p$39, 0.52, _p$40, _p$41, 0.27]);
        }
      } else {
        const _p$22 = "housing";
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$22);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
          const _tmp$7 = v_repeats.val;
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge5truth(v_end) ? 7.6 : 5.55;
          const _p$24 = (v_x, v_b, v_i, v_count) => {
            const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_end);
            const v_stair = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$25, () => {
              const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_front);
              return _p$26;
            }), () => {
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_count) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "floor", [_p$26]));
              return _p$27;
            });
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_stair)) {
              const _tmp$9 = v_part.val;
              const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) * _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$26);
              const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) * _M0FP36vectie14moontown_2dweb6bridge6number(0.62);
              const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.75);
              const _p$29 = "base";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, 0.3, _p$27, _p$28, _p$29, 0.09]);
            }
            const v_balcony = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_front, () => {
              const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_end);
              return _p$26;
            }), () => {
              const _p$26 = "housing";
              const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_scheme, _p$26);
              return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => {
                const _p$28 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(3));
                const _p$29 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_seed), _M0FP36vectie14moontown_2dweb6bridge6number(3));
                const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$28, _p$29);
                return _p$30;
              });
            });
            let v_f = 0;
            let first_6942 = true;
            while (true) {
              if (first_6942) {
                first_6942 = false;
              } else {
                v_f = _M0FP36vectie14moontown_2dweb6bridge3add(v_f, 1);
                v_f;
              }
              const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_f, v_n, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
                break;
              }
              const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_f) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
              const v_y = _p$27;
              const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_end) ? 0.28 : _M0FP36vectie14moontown_2dweb6bridge5truth(v_stair) ? 0.39 : _M0FP36vectie14moontown_2dweb6bridge5truth(v_balcony) ? 0.82 : 0.64);
              const v_ww = _p$28;
              const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) - _M0FP36vectie14moontown_2dweb6bridge6number(v_ww);
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const v_xx = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$30);
              const _tmp$9 = v_part.val;
              const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_xx) - _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
              const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
              const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$32)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.1);
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(v_ww, 0.28);
              const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
              const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$34, 0.2);
              const _p$35 = "reveal";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$31, _p$33, _tmp$10, _tmp$11, _p$35, 0.13]);
              const _tmp$12 = v_part.val;
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
              const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$36);
              const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_xx, _tmp$13, v_ww, _p$37, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_color.val, [v_i, v_f]), 0.17]);
              const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_ww, 1.8, ">");
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
                const _tmp$14 = v_part.val;
                const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_ww) * _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
                const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(v_xx, _p$39);
                const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
                const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$40);
                const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
                const _p$42 = "trim";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _tmp$16, 0.105, _p$41, _p$42, 0.21]);
              }
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_balcony)) {
                const _tmp$14 = v_part.val;
                const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_xx) - _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
                const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
                const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$40);
                const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(v_ww, 0.34);
                const _p$41 = "trim";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$39, _tmp$15, _tmp$16, 0.19, _p$41, 0.88]);
                const _tmp$17 = v_part.val;
                const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_xx) - _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
                const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
                const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$43);
                const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3add(v_ww, 0.1);
                const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
                const _p$45 = "metal";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$42, _tmp$18, _tmp$19, _p$44, _p$45, 0.7]);
              }
              continue;
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_front, () => {
              const _p$26 = "housing";
              const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_scheme, _p$26);
              return _p$27;
            }), () => {
              const _p$26 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(3));
              const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$26, 0);
              return _p$27;
            }))) {
              const _tmp$9 = v_part.val;
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.09);
              const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.93);
              const _p$27 = "trim";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, 0.48, 0.32, _p$26, _p$27, 0.38]);
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_tmp$8, _p$24]);
        } else {
          const _p$24 = "xingke";
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$24);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
            const _p$26 = "industry";
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$26);
            return _p$27;
          }))) {
            const v_feature = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_front, () => {
              const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_w.val, 9, ">");
              return _p$26;
            });
            let v_core;
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_feature)) {
              const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
              v_core = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "min", [_p$26, 8]);
            } else {
              v_core = 0;
            }
            let v_curtain_width;
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_feature)) {
              const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val);
              let _tmp$8;
              const _p$26 = "xingke";
              const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$26);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
                _tmp$8 = 0.4;
              } else {
                _tmp$8 = 0.25;
              }
              const _p$28 = _tmp$7 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$8);
              v_curtain_width = _p$28;
            } else {
              v_curtain_width = 0;
            }
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_core);
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) - _M0FP36vectie14moontown_2dweb6bridge6number(v_curtain_width);
            const v_solid = _p$27;
            let v_level = _M0FP36vectie14moontown_2dweb6bridge5truth(v_end) ? 1 : 0;
            let first_7771 = true;
            while (true) {
              if (first_7771) {
                first_7771 = false;
              } else {
                v_level = _M0FP36vectie14moontown_2dweb6bridge3add(v_level, 1);
                v_level;
              }
              const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_level, v_n, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
                break;
              }
              const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_level) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
              const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
              let _tmp$8;
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_level, 0);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
                _tmp$8 = 0.68;
              } else {
                _tmp$8 = 0.53;
              }
              const _p$31 = _tmp$7 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$8);
              const v_y = _M0FP36vectie14moontown_2dweb6bridge3add(_p$29, _p$31);
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_solid) * _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
              const v_margin = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "min", [_p$32, 3]);
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_solid) / _M0FP36vectie14moontown_2dweb6bridge6number(20);
              const v_segments = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "ceil", [_p$33])]);
              const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_solid);
              const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_margin);
              const _p$35 = _tmp$12 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$34);
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) / _M0FP36vectie14moontown_2dweb6bridge6number(v_segments);
              const v_bay = _p$36;
              let v_k = 0;
              let first_7995 = true;
              while (true) {
                if (first_7995) {
                  first_7995 = false;
                } else {
                  v_k = _M0FP36vectie14moontown_2dweb6bridge3add(v_k, 1);
                  v_k;
                }
                const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_k, v_segments, "<");
                if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
                  break;
                }
                const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bay) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_end) ? 0.69 : 0.86);
                const v_span = _p$38;
                const _tmp$13 = v_curtain.val;
                const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_k) * _M0FP36vectie14moontown_2dweb6bridge6number(v_bay);
                const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(v_margin, _p$39);
                const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, v_span, v_y, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "min", [1.37, _p$40]), 3.3]);
                continue;
              }
              continue;
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_feature)) {
              const _tmp$7 = v_curtain.val;
              const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_solid, v_curtain_width, 0.22, _p$28, 2.75]);
              const _tmp$8 = v_part.val;
              const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_core);
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
              const _p$31 = "metal";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$29, 0.15, v_core, _p$30, _p$31, 0.28]);
              const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
              let v_y = _p$32;
              let first_8262 = true;
              while (true) {
                if (first_8262) {
                  first_8262 = false;
                } else {
                  const _tmp$9 = v_y;
                  const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
                  v_y = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$33);
                  v_y;
                }
                const _tmp$9 = v_y;
                const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
                const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$9, _p$33, "<");
                if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
                  break;
                }
                const _tmp$10 = v_part.val;
                const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_core);
                const _tmp$11 = v_y;
                const _p$36 = "reveal";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$35, _tmp$11, v_core, 0.085, _p$36, 0.32]);
                continue;
              }
              const _tmp$9 = v_part.val;
              const _p$33 = "trim";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_solid, 0.09, v_curtain_width, 0.3, _p$33, 0.42]);
            } else {
              const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_end);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => {
                const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_w.val, 10, ">");
                return _p$29;
              }))) {
                const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
                const v_door = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "min", [5, _p$29]);
                const _tmp$8 = v_part.val;
                const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
                const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
                const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "min", [3.1, _p$31]);
                const _p$32 = "base";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$30, 0.1, v_door, _tmp$10, _p$32, 0.15]);
                let v_y = 0.6;
                let first_8518 = true;
                while (true) {
                  if (first_8518) {
                    first_8518 = false;
                  } else {
                    v_y = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.55);
                    v_y;
                  }
                  const _tmp$11 = v_y;
                  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                  const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
                  const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$11, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "min", [3.1, _p$33]), "<");
                  if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
                    break;
                  }
                  const _tmp$13 = v_part.val;
                  const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
                  const _tmp$14 = v_y;
                  const _p$36 = "metal";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$35, _tmp$14, v_door, 0.1, _p$36, 0.2]);
                  continue;
                }
              }
            }
          } else {
            const _p$26 = "robotics";
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$26);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
              const v_gable = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_end, () => {
                const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_w.val, 6, ">");
                return _p$28;
              });
              const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.09);
              const v_margin = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "min", [2.3, _p$28]);
              let v_x;
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_gable)) {
                const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
                v_x = _p$29;
              } else {
                v_x = v_margin;
              }
              let v_width;
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_gable)) {
                const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
                v_width = _p$29;
              } else {
                const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val);
                const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_margin);
                const _p$30 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
                v_width = _p$30;
              }
              const _tmp$8 = v_curtain.val;
              const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1.35);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_x, v_width, 0.6, _p$29, 3.15]);
              const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(9.8);
              const v_groups = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "round", [_p$30])]);
              const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(v_groups);
              const v_pitch = _p$31;
              let v_i = 0;
              let first_8867 = true;
              while (true) {
                if (first_8867) {
                  first_8867 = false;
                } else {
                  v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                  v_i;
                }
                const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_groups, "<");
                if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
                  break;
                }
                const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
                const v_axis = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$33);
                const _tmp$11 = v_part.val;
                const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
                const _p$35 = "trim";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_axis, 0.18, 0.38, _p$34, _p$35, 0.64]);
                const _tmp$12 = v_part.val;
                const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(v_axis, 0.78);
                const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
                const _p$37 = "trim";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, 0.18, 0.27, _p$36, _p$37, 0.56]);
                continue;
              }
              const _tmp$11 = v_part.val;
              const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_width)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
              const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
              const _p$34 = "trim";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$32, 0.18, 0.38, _p$33, _p$34, 0.64]);
              const _tmp$12 = v_part.val;
              const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.92);
              const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(v_width, 0.36);
              const _p$37 = "trim";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$35, _p$36, _tmp$13, 0.65, _p$37, 0.72]);
              const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_h.val, 18, ">");
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
                let v_f = 2;
                let first_9126 = true;
                while (true) {
                  if (first_9126) {
                    first_9126 = false;
                  } else {
                    v_f = _M0FP36vectie14moontown_2dweb6bridge3add(v_f, 3);
                    v_f;
                  }
                  const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_f, v_n, "<");
                  if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
                    break;
                  }
                  const _tmp$14 = v_part.val;
                  const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_f) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
                  const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) - _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
                  const _p$42 = "wall";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_x, _p$41, v_width, 0.48, _p$42, 0.39]);
                  continue;
                }
              }
            } else {
              const _p$28 = "hall";
              const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$28);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_front, () => {
                  const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_w.val, 5, ">");
                  return _p$30;
                }))) {
                  const _tmp$7 = v_curtain.val;
                  const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
                  const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
                  const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$30, _p$31, 0.2, _p$32, 2.6]);
                  const _tmp$8 = v_part.val;
                  const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
                  const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
                  const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.74);
                  const _p$36 = "trim";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$33, _p$34, _p$35, 0.42, _p$36, 1.15]);
                } else {
                  const _tmp$7 = v_curtain.val;
                  const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.1);
                  const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.8);
                  const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.62);
                  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                  const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$30, _p$31, _p$32, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "min", [1.6, _p$33]), 3.1]);
                }
              } else {
                const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.09);
                const v_margin = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "min", [_p$30, 2.1]);
                let v_x;
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_end)) {
                  const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
                  v_x = _p$31;
                } else {
                  v_x = v_margin;
                }
                const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
                const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
                let _tmp$9;
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_end)) {
                  const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
                  _tmp$9 = _p$32;
                } else {
                  _tmp$9 = v_margin;
                }
                const _p$32 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$9);
                const v_width = _p$32;
                const _tmp$10 = v_curtain.val;
                const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.94);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_x, v_width, 0.28, _p$33, 2.95]);
                const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_front) ? 8 : 6.5);
                const v_spans = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "round", [_p$34])]);
                let v_i = 0;
                let first_9602 = true;
                while (true) {
                  if (first_9602) {
                    first_9602 = false;
                  } else {
                    v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                    v_i;
                  }
                  const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_spans, "<=");
                  if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
                    break;
                  }
                  const _tmp$13 = v_part.val;
                  const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
                  const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) / _M0FP36vectie14moontown_2dweb6bridge6number(v_spans);
                  const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$37)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
                  const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.62);
                  const _p$40 = "trim";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$38, 0.25, 0.4, _p$39, _p$40, 0.49]);
                  continue;
                }
                let v_f = 1;
                let first_9683 = true;
                while (true) {
                  if (first_9683) {
                    first_9683 = false;
                  } else {
                    v_f = _M0FP36vectie14moontown_2dweb6bridge3add(v_f, 1);
                    v_f;
                  }
                  const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_f, v_n, "<");
                  if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
                    break;
                  }
                  const _tmp$13 = v_part.val;
                  const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_f) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
                  const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) - _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
                  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge5truth(v_front) ? 0.27 : 0.45;
                  const _p$38 = "wall";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_x, _p$37, v_width, _tmp$14, _p$38, 0.31]);
                  continue;
                }
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_front, () => {
                  const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_width, 7, ">");
                  return _p$35;
                }))) {
                  const _tmp$13 = v_part.val;
                  const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(0.91) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
                  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [7.4, v_width]);
                  const _p$36 = "trim";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_x, _p$35, _tmp$14, 0.35, _p$36, 1.25]);
                }
              }
            }
          }
        }
      }
    }
    const _tmp$7 = v_part.val;
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    const _tmp$8 = v_w.val;
    const _p$21 = "trim";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [0, _p$20, _tmp$8, 0.3, _p$21, 0.3]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_elevation.val = _p$5;
  const _p$6 = (v_id, v_metric, v_height) => {
    const v_floors = _M0FP36vectie14moontown_2dweb6bridge3get(v_yiyuan_west_to_east.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_id));
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_floors);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric, "length"), 4);
      return _p$8;
    }))) {
      const _tmp = { _0: "height", _1: v_height };
      const _p$8 = (v_ring) => v_ring;
      return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "shape", _1: _p$8 }], 2))]);
    }
    const _p$8 = (_v__, v_i) => v_i;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_metric, "map", [_p$8]);
    const _p$9 = (v_a, v_b) => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric, _M0FP36vectie14moontown_2dweb6bridge4text(v_a)), _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric, _M0FP36vectie14moontown_2dweb6bridge4text(v_b)), _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      return _p$10;
    };
    const v_order = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "sort", [_p$9]);
    const _p$10 = (v_a, v_b) => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric, _M0FP36vectie14moontown_2dweb6bridge4text(v_a)), _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_metric, _M0FP36vectie14moontown_2dweb6bridge4text(v_b)), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$11;
    };
    const v_north_first = _p$10;
    const group_10554 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_order, "slice", [0, 2]), "sort", [v_north_first]);
    const v_nw = _M0FP36vectie14moontown_2dweb6bridge3get(group_10554, "0");
    const v_sw = _M0FP36vectie14moontown_2dweb6bridge3get(group_10554, "1");
    const group_10596 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_order, "slice", [2]), "sort", [v_north_first]);
    const v_ne = _M0FP36vectie14moontown_2dweb6bridge3get(group_10596, "0");
    const v_se = _M0FP36vectie14moontown_2dweb6bridge3get(group_10596, "1");
    const _p$11 = (v_a, v_b, v_t) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$13);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1));
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$15)]);
    };
    const v_mix = _p$11;
    const v_result = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    while (true) {
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_floors, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        break;
      }
      const v_j = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1));
      while (true) {
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_floors, "length"), "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$13, () => {
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_floors, _M0FP36vectie14moontown_2dweb6bridge4text(v_j.val)), _M0FP36vectie14moontown_2dweb6bridge3get(v_floors, _M0FP36vectie14moontown_2dweb6bridge4text(v_i.val)));
          return _p$14;
        }))) {
          v_j.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_j.val, 1);
          v_j.val;
          continue;
        } else {
          break;
        }
      }
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_floors, "length"));
      const v_l = _p$13;
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j.val) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_floors, "length"));
      const v_r = _p$14;
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_floors, _M0FP36vectie14moontown_2dweb6bridge4text(v_i.val))) * _M0FP36vectie14moontown_2dweb6bridge6number(2.9);
      const _tmp$2 = { _0: "height", _1: _p$15 };
      const _p$16 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_mix, [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_nw)), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_ne)), v_l]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mix, [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_nw)), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_ne)), v_r]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mix, [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_sw)), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_se)), v_r]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mix, [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_sw)), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_se)), v_l])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_result, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "shape", _1: _p$16 }], 2))]);
      v_i.val = v_j.val;
      v_i.val;
      continue;
    }
    return v_result;
  };
  v_building_bands.val = _p$6;
  const _p$7 = "#d7c6ac";
  const _p$8 = "#b5a38d";
  const _p$9 = "#efe1c7";
  const _p$10 = "#bfb8a9";
  const _p$11 = "#596976";
  const _p$12 = "#6b8490";
  const _p$13 = "#96aeb1";
  const _p$14 = "#59656b";
  const _tmp = { _0: "housing", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8, _p$9, _p$10, _p$11, _p$12, _p$13, _p$14]) };
  const _p$15 = "#e3d8bb";
  const _p$16 = "#ada695";
  const _p$17 = "#f4ead1";
  const _p$18 = "#bab8a9";
  const _p$19 = "#42576c";
  const _p$20 = "#587687";
  const _p$21 = "#89a6ae";
  const _p$22 = "#666f75";
  const _tmp$2 = { _0: "limestone", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18, _p$19, _p$20, _p$21, _p$22]) };
  const _p$23 = "#d8d0c1";
  const _p$24 = "#aa9884";
  const _p$25 = "#ede2ce";
  const _p$26 = "#aaa99f";
  const _p$27 = "#384e61";
  const _p$28 = "#526b7c";
  const _p$29 = "#87a2ab";
  const _p$30 = "#535f6a";
  const _tmp$3 = { _0: "garden", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, _p$25, _p$26, _p$27, _p$28, _p$29, _p$30]) };
  const _p$31 = "#985a4c";
  const _p$32 = "#d8c8aa";
  const _p$33 = "#f0e3c9";
  const _p$34 = "#b8ada0";
  const _p$35 = "#503e39";
  const _p$36 = "#586672";
  const _p$37 = "#78858a";
  const _p$38 = "#766457";
  const _tmp$4 = { _0: "collegiate", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32, _p$33, _p$34, _p$35, _p$36, _p$37, _p$38]) };
  const _p$39 = "#c7c6b9";
  const _p$40 = "#89938f";
  const _p$41 = "#eee8d8";
  const _p$42 = "#b8c0ba";
  const _p$43 = "#405560";
  const _p$44 = "#557984";
  const _p$45 = "#82a4a9";
  const _p$46 = "#64757a";
  const _tmp$5 = { _0: "campus", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40, _p$41, _p$42, _p$43, _p$44, _p$45, _p$46]) };
  const _p$47 = "#a8b1ad";
  const _p$48 = "#6d7878";
  const _p$49 = "#d8ddcf";
  const _p$50 = "#a0a8a6";
  const _p$51 = "#354a50";
  const _p$52 = "#546f73";
  const _p$53 = "#819894";
  const _p$54 = "#515f62";
  const _tmp$6 = { _0: "industry", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, _p$48, _p$49, _p$50, _p$51, _p$52, _p$53, _p$54]) };
  const _p$55 = "#616b70";
  const _p$56 = "#374549";
  const _p$57 = "#d4d8cf";
  const _p$58 = "#a0aaa8";
  const _p$59 = "#374d4e";
  const _p$60 = "#728980";
  const _p$61 = "#99aca1";
  const _p$62 = "#adb8b6";
  const _tmp$7 = { _0: "xingke", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$55, _p$56, _p$57, _p$58, _p$59, _p$60, _p$61, _p$62]) };
  const _p$63 = "#e6e5dc";
  const _p$64 = "#3e484e";
  const _p$65 = "#f6f3e7";
  const _p$66 = "#c2c5c2";
  const _p$67 = "#364854";
  const _p$68 = "#596d78";
  const _p$69 = "#879ba2";
  const _p$70 = "#c96c3d";
  const _tmp$8 = { _0: "delivery", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, _p$64, _p$65, _p$66, _p$67, _p$68, _p$69, _p$70]) };
  const _p$71 = "#aeb9ba";
  const _p$72 = "#717f83";
  const _p$73 = "#d9ded6";
  const _p$74 = "#aab4b1";
  const _p$75 = "#43555a";
  const _p$76 = "#677f82";
  const _p$77 = "#92aaa7";
  const _p$78 = "#566368";
  const _tmp$9 = { _0: "silver", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$71, _p$72, _p$73, _p$74, _p$75, _p$76, _p$77, _p$78]) };
  const _p$79 = "#e1dfd2";
  const _p$80 = "#9ca8a5";
  const _p$81 = "#f2eddb";
  const _p$82 = "#bac5bc";
  const _p$83 = "#2d4755";
  const _p$84 = "#4c6978";
  const _p$85 = "#829ca3";
  const _p$86 = "#888f8a";
  const _tmp$10 = { _0: "robotics", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$79, _p$80, _p$81, _p$82, _p$83, _p$84, _p$85, _p$86]) };
  const _p$87 = "#d3c3a9";
  const _p$88 = "#927f70";
  const _p$89 = "#ebdfc7";
  const _p$90 = "#b3ac99";
  const _p$91 = "#425753";
  const _p$92 = "#647b74";
  const _p$93 = "#91a69b";
  const _p$94 = "#706d65";
  v_palettes.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "hall", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$87, _p$88, _p$89, _p$90, _p$91, _p$92, _p$93, _p$94]) }], 11));
  const _p$95 = "wall";
  const _p$96 = "base";
  const _p$97 = "trim";
  const _p$98 = "roof";
  const _p$99 = "reveal";
  const _p$100 = "glass";
  const _p$101 = "sky";
  const _p$102 = "metal";
  v_roles.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$95, _p$96, _p$97, _p$98, _p$99, _p$100, _p$101, _p$102]);
  const _p$103 = "collegiate";
  const _tmp$11 = { _0: "yiyuan", _1: _p$103 };
  const _p$104 = "limestone";
  const _tmp$12 = { _0: "xingyao", _1: _p$104 };
  const _p$105 = "garden";
  const _tmp$13 = { _0: "guoyu", _1: _p$105 };
  const _p$106 = "garden";
  const _tmp$14 = { _0: "guoxian", _1: _p$106 };
  const _p$107 = "garden";
  const _tmp$15 = { _0: "huanyu", _1: _p$107 };
  const _p$108 = "limestone";
  const _tmp$16 = { _0: "jinmao", _1: _p$108 };
  const _p$109 = "limestone";
  const _tmp$17 = { _0: "peak", _1: _p$109 };
  const _p$110 = "garden";
  v_residential.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "rong", _1: _p$110 }], 8));
  v_yiyuan_west_to_east.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "yiyuan-962102794-3", _1: _M0FP36vectie14moontown_2dweb6bridge4list([7, 5, 5]) }, { _0: "yiyuan-962102794-6", _1: _M0FP36vectie14moontown_2dweb6bridge4list([6, 6, 6, 4]) }, { _0: "yiyuan-962102794-9", _1: _M0FP36vectie14moontown_2dweb6bridge4list([6, 6, 6, 4]) }, { _0: "yiyuan-962102794-12", _1: _M0FP36vectie14moontown_2dweb6bridge4list([7, 7, 7, 4]) }], 4));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "decodeStudyRing", _1: v_decode_study_ring.val }, { _0: "facadePlan", _1: v_facade_plan.val }, { _0: "solarRows", _1: v_solar_rows.val }, { _0: "elevation", _1: v_elevation.val }, { _0: "buildingBands", _1: v_building_bands.val }], 5));
}

const townModule = _M0FP36vectie14moontown_2dweb21district__facades__js10initialize({});
export const decodeStudyRing = townModule["decodeStudyRing"];
export const facadePlan = townModule["facadePlan"];
export const solarRows = townModule["solarRows"];
export const elevation = townModule["elevation"];
export const buildingBands = townModule["buildingBands"];
