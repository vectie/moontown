// Generated from src/ui/town-web/town_wheel_js/module.mbt by scripts/build-web.mbtx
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
function _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE() {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value4null();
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb6bridge11alternative(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? item : f();
}
function _M0FP36vectie14moontown_2dweb6bridge9and__then(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge5truth(item) ? f() : item;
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
function _M0FP36vectie14moontown_2dweb15town__wheel__js10initialize(bindings) {
  const v_art = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_overview = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fine = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cache = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_base = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tick = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frontier_art = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frontier_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_image = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tiles = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_covered = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_can_use = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stamp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_place = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sheet = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_prepare_plate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mount = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fits = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_name) => {
    const v_img = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Image"), []);
    const _p$3 = "async";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "decoding", _p$3);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    let _tmp$2;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_frontier_art.val)) {
      const _p$4 = "frontier-wheel-";
      _tmp$2 = _p$4;
    } else {
      const _p$4 = "wheel-";
      _tmp$2 = _p$4;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, v_name);
    const _p$4 = ".webp";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "src", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$4), v_art.val]));
    const _tmp$4 = { _0: "img", _1: v_img };
    const _tmp$5 = { _0: "ready", _1: false };
    v_tick.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_tick.val, 1);
    const v_entry = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "age", _1: v_tick.val }], 3));
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(v_img, "decode", []);
    const _p$5 = () => _M0FP36vectie14moontown_2dweb6bridge3put(v_entry, "ready", true);
    const _p$6 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "then", [_p$5, _p$6]);
    return v_entry;
  };
  v_image.val = _p$2;
  const _p$3 = (v_c, v_w, v_h, v_load) => {
    const group_768 = v_fine.val;
    const v_left = _M0FP36vectie14moontown_2dweb6bridge3get(group_768, "0");
    const v_top = _M0FP36vectie14moontown_2dweb6bridge3get(group_768, "1");
    const v_step = _M0FP36vectie14moontown_2dweb6bridge3get(group_768, "2");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"));
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$5 = _tmp$4 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$4);
    const _p$6 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$5);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6) - _M0FP36vectie14moontown_2dweb6bridge6number(v_left);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) / _M0FP36vectie14moontown_2dweb6bridge6number(v_step);
    const v_x0 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "floor", [_p$8])]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$10 = _tmp$8 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$10)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_left);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(v_step);
    const v_x1 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "min", [3, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "floor", [_p$12])]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"));
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$14 = _tmp$12 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
    const _p$15 = _tmp$11 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) - _M0FP36vectie14moontown_2dweb6bridge6number(v_top);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) / _M0FP36vectie14moontown_2dweb6bridge6number(v_step);
    const v_y0 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "floor", [_p$17])]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y");
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$19 = _tmp$16 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$19)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_top);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) / _M0FP36vectie14moontown_2dweb6bridge6number(v_step);
    const v_y1 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "min", [3, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "floor", [_p$21])]);
    const v_found = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), 0.15, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
      return v_found;
    }
    let v_y = v_y0;
    let first_1060 = true;
    while (true) {
      if (first_1060) {
        first_1060 = false;
      } else {
        v_y = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 1);
        v_y;
      }
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y, v_y1, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        break;
      }
      let v_x = v_x0;
      let first_1083 = true;
      while (true) {
        if (first_1083) {
          first_1083 = false;
        } else {
          v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 1);
          v_x;
        }
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_x1, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
          break;
        }
        const _tmp$17 = v_x;
        const _p$25 = "-";
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$25), v_y);
        let v_e = _M0FP36vectie14moontown_2dweb6bridge4call(v_cache.val, "get", [v_key]);
        const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_e);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$26, () => v_load), () => {
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_cache.val, "size"), 10, "<");
          return _p$27;
        }))) {
          v_e = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_image.val, [v_key]);
          v_e;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_cache.val, "set", [v_key, v_e]);
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_e)) {
          const _tmp$18 = v_e;
          v_tick.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_tick.val, 1);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "age", v_tick.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "ready"))) {
            const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "img");
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step);
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left, _p$27);
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_found, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$19, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge3add(v_top, _p$28), v_step, v_step])]);
          }
        }
        continue;
      }
      continue;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_load, () => {
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_cache.val, "size"), 10, ">=");
      return _p$23;
    }))) {
      const _p$23 = (v_k) => {
        const _p$24 = "-";
        const group_1360 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_k, "split", [_p$24]), "map", [_M0FP36vectie14moontown_2dweb6bridge6global("Number")]);
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_1360, "0");
        const v_y$2 = _M0FP36vectie14moontown_2dweb6bridge3get(group_1360, "1");
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_x0, ">=");
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$25, () => {
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_x1, "<=");
          return _p$26;
        }), () => {
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y$2, v_y0, ">=");
          return _p$26;
        }), () => {
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y$2, v_y1, "<=");
          return _p$26;
        });
      };
      const v_in_view = _p$23;
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_cache.val])]));
      const _p$24 = (v_a, v_b) => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "age")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "age"));
        return _p$25;
      };
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "sort", [_p$24]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$18 = 0;
      while (true) {
        const _ = _tmp$18;
        if (_ < _bind$2) {
          const item_1430 = _bind$3[_];
          const v_k = _M0FP36vectie14moontown_2dweb6bridge3get(item_1430, "0");
          const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_in_view, [v_k]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$25, () => {
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_cache.val, "size"), 9, ">=");
            return _p$26;
          }))) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_cache.val, "delete", [v_k]);
          }
          _tmp$18 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return v_found;
  };
  v_tiles.val = _p$3;
  const _p$4 = (v_c, v_w, v_h) => {
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), 0, ">");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(1792);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$6]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
      const _p$8 = _tmp$3 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$8), 16384, "<=");
      return _p$9;
    }), () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(3200);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$6]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
      const _p$8 = _tmp$3 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$8), 12288, "<=");
      return _p$9;
    });
  };
  v_covered.val = _p$4;
  const _p$5 = (v_owner, v_world, v_w, v_h) => {
    let v_large;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "compact"))) {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$6, 2000000, ">=");
      v_large = _p$7;
    } else {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "canvas"), "width")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "canvas"), "height"));
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$6, 4000000, ">=");
      v_large = _p$7;
    }
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_large, () => {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townPublicBaseline"), "world"), v_world);
      return _p$6;
    }), () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarkPainter"), "districtReady", [])), () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "landmarkModels");
      const _p$6 = "ready";
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$6);
      return _p$7;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarkPainter"), "wheelArtBlocked", []));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_frontier_view.val, []));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
        const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "frontierVersion");
        const _p$7 = "exterior-city-v3";
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$7);
        return _p$8;
      });
    }), () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$6 = "[?&](road-trial|shore-review|site-review|edit|seed|building-bearing|bake-tiles)=";
      const _p$7 = "";
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$6, _p$7]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]));
      return _p$8;
    });
  };
  v_can_use.val = _p$5;
  const _p$6 = (v_ctx, v_img, v_r, v_box, v_pw, v_ph) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "0");
    const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "1");
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "2");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "3");
    const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "0");
    const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "1");
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "2");
    const v_d = _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "3");
    const v_x0 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_x, v_a]);
    const v_y0 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_y, v_b]);
    const v_x1 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_w), _M0FP36vectie14moontown_2dweb6bridge3add(v_a, v_c)]);
    const v_y1 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3add(v_y, v_h), _M0FP36vectie14moontown_2dweb6bridge3add(v_b, v_d)]);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x1, v_x0, "<=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y1, v_y0, "<=");
      return _p$8;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x0) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_img, "width"));
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y0) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_img, "height"));
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x0);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) / _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_img, "width"));
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y0);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) / _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_img, "height"));
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x0) - _M0FP36vectie14moontown_2dweb6bridge6number(v_a);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) / _M0FP36vectie14moontown_2dweb6bridge6number(v_c);
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pw);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y0) - _M0FP36vectie14moontown_2dweb6bridge6number(v_b);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) / _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ph);
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x0);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) / _M0FP36vectie14moontown_2dweb6bridge6number(v_c);
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pw);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y0);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ph);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "drawImage", [v_img, _p$10, _p$13, _p$16, _p$19, _p$22, _p$25, _p$28, _p$31]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_stamp.val = _p$6;
  const _p$7 = (v_node, v_c, v_w, v_h, v_box) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "0");
    const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "1");
    const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "2");
    const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "3");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_node, "style");
    const _p$8 = "translate3d(";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"));
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$8, _M0FP36vectie14moontown_2dweb6bridge3add(_p$9, _p$11));
    const _p$12 = "px,";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$12);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"));
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3add(_p$13, _p$15));
    const _p$16 = "px,0) scale(";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$16);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_node, "width"));
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$18);
    const _p$19 = ",";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$19);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_node, "height"));
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$21);
    const _p$22 = ")";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "transform", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$22));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_place.val = _p$7;
  const _p$8 = (v_owner, v_c, v_w, v_h) => {
    const v_el = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_factor = 6.75;
    const object_3240 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3240, v_c]);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_factor);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3240, "z", _p$9);
    const v_imgs = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tiles.val, [object_3240, v_w, v_h, true]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_w, v_h, _M0FP36vectie14moontown_2dweb6bridge3get(v_imgs, "length")]);
    const _p$10 = ",";
    const v_key = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "join", [_p$10]);
    const v_old = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate");
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_old, "key"), v_key);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_old, () => {
      const _p$12 = (arg_0) => {
        const v_img = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_old, "images"), "has", [v_img]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_imgs, "every", [_p$12]);
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_old, "zoom");
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(1e-08);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$2, _p$12, ">=");
      return _p$13;
    }), () => {
      const _tmp$2 = v_fits.val;
      const object_3694 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3694, v_c]);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_3694, "z", _p$12);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [object_3694, v_w, v_h, _M0FP36vectie14moontown_2dweb6bridge3get(v_old, "box")]);
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    v_el.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "el"), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sheet.val, []));
    const v_pw = 1536;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pw) * _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) / _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const v_ph = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "ceil", [_p$13]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"));
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(object_3240, "z"));
    const _p$15 = _tmp$4 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
    const _p$16 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"));
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(object_3240, "z"));
    const _p$18 = _tmp$6 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
    const _p$19 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(object_3240, "z"));
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(object_3240, "z"));
    v_box.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$19, _p$20, _p$21]);
    const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_el.val, "width"), v_pw);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_el.val, "height"), v_ph);
      return _p$23;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_el.val, "width", v_pw);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_el.val, "height", v_ph);
    }
    const _tmp$7 = v_el.val;
    const _p$23 = "2d";
    const v_ctx = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "getContext", [_p$23, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "alpha", _1: false }], 1))]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_stamp.val, [v_ctx, _M0FP36vectie14moontown_2dweb6bridge3get(v_base.val, "img"), v_overview.val, v_box.val, v_pw, v_ph]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_imgs);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$2) {
        const item_4006 = _bind$3[_];
        const v_im = _M0FP36vectie14moontown_2dweb6bridge3get(item_4006, "0");
        const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(item_4006, "slice", [1]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_stamp.val, [v_ctx, v_im, v_r, v_box.val, v_pw, v_ph]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$9 = { _0: "el", _1: v_el.val };
    const _tmp$10 = { _0: "box", _1: v_box.val };
    const _tmp$11 = { _0: "key", _1: v_key };
    const _tmp$12 = { _0: "zoom", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z") };
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _p$24 = (arg_0) => _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
    _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelPlate", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, _tmp$12, { _0: "images", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$13, [_M0FP36vectie14moontown_2dweb6bridge4call(v_imgs, "map", [_p$24])]) }], 5)));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_prepare_plate.val = _p$8;
  const _p$9 = (v_owner, v_c, v_w, v_h) => {
    const v_canvas = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$10 = "div";
    const v_pane = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "createElement", [_p$10]);
    v_canvas.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "canvas");
    const _p$11 = "true";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pane, "ariaHidden", _p$11);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pane, "style");
    const _p$12 = "pointer-events:none;position:absolute;overflow:hidden;contain:strict;inset:0;";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "cssText", _p$12);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(2073600);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "width")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "height"));
    const _p$14 = _tmp$5 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
    const v_scale = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "sqrt", [_p$14])]);
    const v_img = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sheet.val, []);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "width")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "width", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "round", [_p$15]));
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_canvas.val, "height")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "height", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "round", [_p$16]));
    const _p$17 = "2d";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_img, "getContext", [_p$17, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "alpha", _1: false }], 1))]), "drawImage", [v_canvas.val, 0, 0, _M0FP36vectie14moontown_2dweb6bridge3get(v_img, "width"), _M0FP36vectie14moontown_2dweb6bridge3get(v_img, "height")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_pane, "append", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "el"), v_img]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "after", [v_pane]);
    const _tmp$8 = { _0: "pane", _1: v_pane };
    const _tmp$9 = { _0: "img", _1: v_img };
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"));
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$19 = _tmp$11 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
    const _p$20 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"));
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$22 = _tmp$13 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
    const _p$23 = _tmp$12 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$22);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "near", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$23, _p$24, _p$25]) }], 3));
  };
  v_mount.val = _p$9;
  const _p$10 = (v_c, v_w, v_h, v_r) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"));
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$12 = _tmp$2 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
    const _p$13 = _tmp - _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$13, _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(0)), ">=");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$14, () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
      const _p$16 = _tmp$4 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
      const _p$17 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$17, _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(1)), ">=");
      return _p$18;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
      const _p$16 = _tmp$4 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$16), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(2))), "<=");
      return _p$17;
    }), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
      const _p$16 = _tmp$4 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$16), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(3))), "<=");
      return _p$17;
    });
  };
  v_fits.val = _p$10;
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
  const _p$11 = "./town-projections/";
  v_art.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$11, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
  const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(14592);
  const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(9088);
  v_overview.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13, 32768, 24576]);
  const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(6400);
  const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(4992);
  v_fine.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15, 4096]);
  const _p$16 = (v_c) => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x") }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y") }, { _0: "z", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z") }], 3));
  const v_copy = _p$16;
  v_cache.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
  v_base.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_tick.val = 0;
  v_frontier_art.val = false;
  const _p$17 = () => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$18 = "[?&]frontier=1(?:&|$)";
    const _p$19 = "";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$18, _p$19]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
  };
  v_frontier_view.val = _p$17;
  const _p$18 = () => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$19 = "canvas";
    const v_el = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "createElement", [_p$19]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_el, "style");
    const _p$20 = "position:absolute;left:0;top:0;transform-origin:0 0;will-change:transform;max-width:none;max-height:none;pointer-events:none";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "cssText", _p$20);
    return v_el;
  };
  v_sheet.val = _p$18;
  const object_5038 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  const _p$19 = (v_world, v_night) => {
    const v_o = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCanvasLifecycle");
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_o, () => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "wheelMotion"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "panArt"))), () => {
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_frontier_art.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_frontier_view.val, []));
      return _p$20;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "release", [v_o]);
      return false;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "panArt"))) {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "cameraDragging"), () => {
        const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_night);
        return _p$20;
      }), () => {
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_world, _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "wheelWorld"));
        return _p$20;
      }), () => {
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "canvas"), "clientWidth"), _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "wheelWidth"));
        return _p$20;
      }), () => {
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "canvas"), "clientHeight"), _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "wheelHeight"));
        return _p$20;
      }), () => {
        const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarkPainter"), "wheelArtBlocked", []));
        return _p$20;
      }))) {
        return true;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "endPan", [v_o]);
    }
    const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "wheelMotion"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      return false;
    }
    const group_5568 = _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "wheelMotion");
    const v_to = _M0FP36vectie14moontown_2dweb6bridge3get(group_5568, "to");
    const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_night);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "wheelWorld"), v_world);
      return _p$22;
    }), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "canvas"), "isConnected")), () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "canvas"), "clientWidth"), _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "wheelWidth"));
      return _p$22;
    }), () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "canvas"), "clientHeight"), _M0FP36vectie14moontown_2dweb6bridge3get(v_o, "wheelHeight"));
      return _p$22;
    }), () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_to, "z"));
      return _p$22;
    }), () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_to, "x"));
      return _p$22;
    }), () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_to, "y"));
      return _p$22;
    }), () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$22;
    }), () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarkPainter"), "wheelArtBlocked", []));
      return _p$22;
    }))) {
      return true;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "cancel", [v_o]);
    return false;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "defer", _p$19);
  const _p$20 = (v_owner, v_world, v_w, v_h) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "zoomPresented", false);
    const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_frontier_art.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_frontier_view.val, []));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "release", [v_owner]);
      v_frontier_art.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_frontier_view.val, []);
      v_frontier_art.val;
    }
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera");
    _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "presentedZoom", _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
    const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "livingRoom"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_use.val, [v_owner, v_world, v_w, v_h]));
      return _p$23;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "endPan", [v_owner]);
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "cancel", [v_owner]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelWorld", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      return false;
    }
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelWorld"), v_world);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$23, () => {
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelWidth"), v_w);
      return _p$24;
    }), () => {
      const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelHeight"), v_h);
      return _p$24;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "endPan", [v_owner]);
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "cancel", [v_owner]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelWorld", v_world);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelWidth", v_w);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelHeight", v_h);
    }
    const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_base.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
      const _tmp$2 = v_image.val;
      const _p$25 = "overview";
      v_base.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$25]);
      v_base.val;
    }
    const v_s = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelMotion");
    const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_s);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelFrame"));
      return _p$26;
    }))) {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_base.val, "ready"), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_covered.val, [v_c, v_w, v_h])))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_prepare_plate.val, [v_owner, v_c, v_w, v_h]);
      }
      return false;
    }
    return true;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "prepare", _p$20);
  const _p$21 = (v_owner, v_c) => {
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelWidth");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelHeight");
    const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelWorld"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"));
      return _p$23;
    }), () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_covered.val, [v_c, v_w, v_h]));
      return _p$23;
    }), () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_fits.val, [v_c, v_w, v_h, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "box")]));
      return _p$23;
    }))) {
      return false;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "endPan", [v_owner]);
    const object_6884 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_6884, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mount.val, [v_owner, v_c, v_w, v_h])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_6884, "origin", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_copy, [v_c]));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "panArt", object_6884);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$23 = ".street-destinations";
    const v_signs = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$23]);
    const _p$24 = "[data-anchored=\"true\"]";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_signs, "querySelector", [_p$24]))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt"), "signs", v_signs);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "pan", [v_owner, v_c]);
    return true;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "startPan", _p$21);
  const _p$22 = (v_owner, v_c) => {
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      return false;
    }
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelWidth");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelHeight");
    const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_fits.val, [v_c, v_w, v_h, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "box")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$24, () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_covered.val, [v_c, v_w, v_h]));
      return _p$25;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "endPan", [v_owner]);
      return false;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "el"), v_c, v_w, v_h, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "box")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt"), "img"), v_c, v_w, v_h, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt"), "near")]);
    const group_7420 = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt");
    const v_signs = _M0FP36vectie14moontown_2dweb6bridge3get(group_7420, "signs");
    const v_origin = _M0FP36vectie14moontown_2dweb6bridge3get(group_7420, "origin");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_signs)) {
      const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_origin, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"));
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
      v_x.val = _p$26;
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_origin, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"));
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "canvas"), "townProjection"), "shear"), () => 0)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val);
      v_y.val = _M0FP36vectie14moontown_2dweb6bridge3add(_p$28, _p$29);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_signs, "style");
      const _p$30 = "translate(";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, v_x.val);
      const _p$31 = "px,";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$31), v_y.val);
      const _p$32 = "px)";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "transform", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$32));
    }
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarkPainter"), "projectPins", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cx", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x") }, { _0: "cy", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y") }, { _0: "z", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z") }, { _0: "w", _1: v_w }, { _0: "h", _1: v_h }], 5))]);
    return true;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "pan", _p$22);
  const _p$23 = (v_owner) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt"))) {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt"), "signs"))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt"), "signs"), "style");
        const _p$24 = "";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "transform", _p$24);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt"), "pane"), "remove", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "panArt"), "img"), "width", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "panArt", _M0FP36vectie14moontown_2dweb6bridge11null__value);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "endPan", _p$23);
  const _p$24 = (v_owner, v_c, v_to) => {
    const v_now = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelWidth");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelHeight");
    const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelWorld"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_base.val, "ready"));
      return _p$26;
    }), () => {
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_covered.val, [v_c, v_w, v_h]));
      return _p$26;
    }), () => {
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_covered.val, [v_to, v_w, v_h]));
      return _p$26;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "cancel", [v_owner]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_prepare_plate.val, [v_owner, v_c, v_w, v_h]);
    }
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_fits.val, [v_to, v_w, v_h, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "box")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "cancel", [v_owner]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_frontier_art.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarkPainter"), "warmGround", [_M0FP36vectie14moontown_2dweb6bridge3get(v_to, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_to, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_to, "z"), v_w, v_h]);
    }
    v_now.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("performance"), "now", []);
    let v_s = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelMotion");
    const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_s);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
      const object_8525 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_8525, "origin", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_copy, [v_c]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_8525, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mount.val, [v_owner, v_c, v_w, v_h])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_8525, "last", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_copy, [v_c]));
      v_s = _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelMotion", object_8525);
      v_s;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [v_s, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "from", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_copy, [_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "last")]) }, { _0: "to", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_copy, [v_to]) }, { _0: "start", _1: v_now.val }], 3))]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "begin", _p$24);
  const _p$25 = (v_owner, v_c, v_now, v_reason) => {
    const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_s = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelMotion");
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_s);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$27 = "interaction";
    const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_reason, _p$27);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => {
      const _p$29 = "animation";
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_reason, _p$29);
      return _p$30;
    }), () => {
      const _p$29 = "region-ground";
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_reason, _p$29);
      return _p$30;
    }), () => {
      const _p$29 = "road-overlay";
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_reason, _p$29);
      return _p$30;
    }), () => {
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "to"), "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"));
      return _p$29;
    }), () => {
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "to"), "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"));
      return _p$29;
    }), () => {
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "to"), "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"));
      return _p$29;
    }), () => {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "start"));
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$29, 295, ">=");
      return _p$30;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "cancel", [v_owner]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_c, "zoomUntil", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "zoomPreview", false);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_saved = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_copy, [v_c]);
    let v_t;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$29 = "(prefers-reduced-motion: reduce)";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "matchMedia", [_p$29]), "matches"))) {
      v_t = 1;
    } else {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "start"));
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) / _M0FP36vectie14moontown_2dweb6bridge6number(265);
      v_t = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [1, _p$31]);
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(2) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
    const _p$31 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
    const v_b = _p$31;
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_b);
    const v_a = _p$32;
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "from"), "z"));
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "to"), "z"));
    v_z.val = _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, _p$34);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$5 = { _0: "z", _1: v_z.val };
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "from"), "x"));
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "from"), "z"));
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "to"), "x"));
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "to"), "z"));
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$36, _p$38)) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val);
    const _tmp$6 = { _0: "x", _1: _p$39 };
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "from"), "y"));
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "from"), "z"));
    const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "to"), "y"));
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$42) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "to"), "z"));
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$41, _p$43)) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "assign", [v_c, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "y", _1: _p$44 }], 3))]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_s, "last", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_copy, [v_c]));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelFrame", true);
    return v_saved;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "enter", _p$25);
  const _p$26 = (_v_ctx, v_world, v_w, v_h, v_night) => {
    const v_owner = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCanvasLifecycle");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_owner, () => v_night))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "endPan", [v_owner]);
      _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "cancel", [v_owner]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelWorld", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "zoomPresented", false);
      return false;
    }
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_owner);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => {
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "prepare", [v_owner, v_world, v_w, v_h]));
      return _p$28;
    }))) {
      return false;
    }
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera");
    const v_s = _M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelMotion");
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "el"), v_c, v_w, v_h, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "box")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "img"), v_c, v_w, v_h, _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "near")]);
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townLandmarkPainter"), "projectPins", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cx", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x") }, { _0: "cy", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y") }, { _0: "z", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z") }, { _0: "w", _1: v_w }, { _0: "h", _1: v_h }], 5))]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "zoomPresented", true);
    return true;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "paint", _p$26);
  const _p$27 = (v_owner) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelMotion"))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelMotion"), "pane"), "remove", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelMotion"), "img"), "width", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelMotion"), "img"), "height", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelMotion", _M0FP36vectie14moontown_2dweb6bridge11null__value);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelFrame", false);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "cancel", _p$27);
  const _p$28 = (v_owner) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "endPan", [v_owner]);
    _M0FP36vectie14moontown_2dweb6bridge4call(object_5038, "cancel", [v_owner]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelWorld", _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner, "wheelPlate"), "el"), "width", 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_owner, "wheelPlate", _M0FP36vectie14moontown_2dweb6bridge11null__value);
    }
    v_base.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_base.val;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_cache.val, "clear", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(object_5038, "release", _p$28);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townWheel", object_5038);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb15town__wheel__js10initialize({meta: import.meta});
