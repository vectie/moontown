// Generated from src/ui/town-web/street_motion_js/module.mbt by scripts/build-web.mbtx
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
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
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
function _M0FP36vectie14moontown_2dweb18street__motion__js10initialize(_bindings) {
  const v_lane = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sample = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frontage = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_traffic = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_points) => {
    const v_p = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_s = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_length = 0;
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_points);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_206 = _bind$3[_];
        _L: {
          const _p$3 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          const v_a = _M0FP36vectie14moontown_2dweb6bridge4call(v_p, "at", [_p$3]);
          let v_d;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_a)) {
            const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_206, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
            const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_206, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
            v_d = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "hypot", [_p$4, _p$5]);
          } else {
            v_d = 0;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_a, () => {
            const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_d, 0.02, "<");
            return _p$4;
          }))) {
            break _L;
          }
          v_length = _M0FP36vectie14moontown_2dweb6bridge3add(v_length, v_d);
          v_length;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_p, "push", [item_206]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "push", [v_length]);
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "p", _1: v_p }, { _0: "s", _1: v_s }, { _0: "length", _1: v_length }], 3));
  };
  v_lane.val = _p$2;
  const _p$3 = (v_l, v_d, arg_2) => {
    const v_d$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_d);
    const v_side = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    const v_p = _M0FP36vectie14moontown_2dweb6bridge3get(v_l, "p");
    const v_s = _M0FP36vectie14moontown_2dweb6bridge3get(v_l, "s");
    const v_length = _M0FP36vectie14moontown_2dweb6bridge3get(v_l, "length");
    v_d$2.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_length, v_d$2.val])]);
    v_d$2.val;
    const v_i = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(1);
    while (true) {
      const _tmp = v_i.val;
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$4, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, _M0FP36vectie14moontown_2dweb6bridge4text(v_i.val)), v_d$2.val, "<");
        return _p$6;
      }))) {
        v_i.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i.val, 1);
        v_i.val;
        continue;
      } else {
        break;
      }
    }
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(_p$4));
    const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(v_i.val));
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, _M0FP36vectie14moontown_2dweb6bridge4text(v_i.val)));
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$6 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, _M0FP36vectie14moontown_2dweb6bridge4text(_p$5)));
    const _p$7 = _tmp / _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const v_k = _p$7;
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
    const v_dx = _p$9;
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
    const v_dz = _p$11;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d$2.val);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$13 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, _M0FP36vectie14moontown_2dweb6bridge4text(_p$12)));
    const _p$14 = _tmp$4 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$14));
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dz) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const _p$16 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
    const _tmp$7 = { _0: "x", _1: _p$16 };
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dz);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d$2.val);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$18 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, _M0FP36vectie14moontown_2dweb6bridge4text(_p$17)));
    const _p$19 = _tmp$9 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$19);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "z", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$20) }, { _0: "dx", _1: v_dx }, { _0: "dz", _1: v_dz }], 4));
  };
  v_sample.val = _p$3;
  const _p$4 = (v_rings) => {
    const v_cross = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_half = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$5 = (v_ps) => {
      const v_res = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_ps);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_1198 = _bind$3[_];
          while (true) {
            const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_res, "length"), 1, ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
              const _tmp$2 = v_cross.val;
              const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
              const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "at", [_p$7]);
              const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
              const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "at", [_p$8]), item_1198]), 0, "<=");
              return _p$9;
            }))) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "pop", []);
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "push", [item_1198]);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_res, "pop", []);
      return v_res;
    };
    v_half.val = _p$5;
    const _p$6 = (v_p, v_r) => {
      let v_v = false;
      let v_i = 0;
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      let v_j = _p$7;
      let first_723 = true;
      while (true) {
        if (first_723) {
          first_723 = false;
        } else {
          const prior = v_i;
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
          v_j = prior;
          v_j;
        }
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
          break;
        }
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
        const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(v_j));
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1)), ">");
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1)), ">");
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$9, _p$10);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$11, () => {
          const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0));
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
          const _p$14 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
          const _p$16 = _tmp$3 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, _M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0))), "<");
          return _p$17;
        }))) {
          const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_v);
          v_v = _p$12;
          v_v;
        }
        continue;
      }
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_v);
      return _p$8;
    };
    const v_outside = _p$6;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_rings, "flat", []);
    const _p$7 = (v_a, v_b) => {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        return _p$9;
      });
    };
    const v_pts = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "sort", [_p$7]);
    const _p$8 = (v_a, v_b, v_c) => {
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _p$11 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$10);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _p$14 = _tmp$4 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
      const _p$15 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
      return _p$15;
    };
    v_cross.val = _p$8;
    const v_hull = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_half.val, [v_pts])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_half.val, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_pts])])), "reverse", [])])])]));
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_hull, "length"), 3, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      return _M0FP36vectie14moontown_2dweb6bridge4list([]);
    }
    const _p$10 = (v_a, v_b) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _p$13 = _tmp$2 / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "hypot", [_p$11, _p$12]), () => 1));
      const v_k = _p$13;
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$17]);
    };
    const v_normal = _p$10;
    const v_loop = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_i = 0;
    let first_1524 = true;
    while (true) {
      if (first_1524) {
        first_1524 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_hull, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        break;
      }
      const v_p = _M0FP36vectie14moontown_2dweb6bridge3get(v_hull, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_hull, "length"))) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$13 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_p$12), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_hull, "length")));
      const v_u = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_normal, [_M0FP36vectie14moontown_2dweb6bridge3get(v_hull, _M0FP36vectie14moontown_2dweb6bridge4text(_p$13)), v_p]);
      const _p$14 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_hull, "length")));
      const v_v = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_normal, [v_p, _M0FP36vectie14moontown_2dweb6bridge3get(v_hull, _M0FP36vectie14moontown_2dweb6bridge4text(_p$14))]);
      const v_angle = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_u, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_u, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0))])) - _M0FP36vectie14moontown_2dweb6bridge6number(v_angle);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$15, _p$16));
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$18 = _M0IPC16double6DoublePB3Mod3mod(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge6number(_p$17));
      const v_turn = _p$18;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_turn) / _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const v_n = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "ceil", [_p$19])]);
      let v_k = 0;
      let first_1786 = true;
      while (true) {
        if (first_1786) {
          first_1786 = false;
        } else {
          v_k = _M0FP36vectie14moontown_2dweb6bridge3add(v_k, 1);
          v_k;
        }
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_k, v_n, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
          break;
        }
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_turn) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) / _M0FP36vectie14moontown_2dweb6bridge6number(v_n);
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3add(v_angle, _p$22);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(7) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$23);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(7) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_loop, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$24)])]);
        continue;
      }
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_loop, "push", [_M0FP36vectie14moontown_2dweb6bridge3get(v_loop, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    const v_roads = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "p", _1: v_loop }, { _0: "w", _1: 6.4 }, { _0: "closed", _1: true }], 3))]);
    const _p$11 = (v_r) => {
      const _p$12 = (v_a, v_i$2) => {
        const _tmp$2 = v_lane.val;
        const _p$13 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "length")));
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4list([v_a, _M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(_p$13))])]);
      };
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_r, "map", [_p$12]);
      const _p$13 = (v_l) => {
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, "length"), 25, ">");
        return _p$14;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$13]);
    };
    const v_edges = _M0FP36vectie14moontown_2dweb6bridge4call(v_rings, "map", [_p$11]);
    let v_i$2 = 0;
    let first_2041 = true;
    while (true) {
      if (first_2041) {
        first_2041 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, _M0FP36vectie14moontown_2dweb6bridge3get(v_edges, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        break;
      }
      let v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
      let first_2072 = true;
      while (true) {
        if (first_2072) {
          first_2072 = false;
        } else {
          v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
          v_j;
        }
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, _M0FP36vectie14moontown_2dweb6bridge3get(v_edges, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
          break;
        }
        const v_best = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge11null__value);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$2)));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$2) {
            const item_2124 = _bind$3[_];
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(v_j)));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$5) {
                const item_2148 = _bind$6[_$2];
                _L: {
                  const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
                  const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
                  const _tmp$4 = v_sample.val;
                  const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_2124, "length")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                  const v_u = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [item_2124, _p$14]);
                  const _tmp$5 = v_sample.val;
                  const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_2148, "length")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                  const v_v = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [item_2148, _p$15]);
                  const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dx")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "dx"));
                  const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dz")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "dz"));
                  const v_dot = _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, _p$17);
                  const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "x"));
                  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
                  const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dz"));
                  const _p$20 = _tmp$6 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
                  const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "z"));
                  const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dx"));
                  const v_side = _M0FP36vectie14moontown_2dweb6bridge3add(_p$20, _p$22);
                  const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "x"));
                  const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dx"));
                  const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "z"));
                  const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dz"));
                  const v_along = _M0FP36vectie14moontown_2dweb6bridge3add(_p$24, _p$26);
                  const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_dot]), 0.93, "<");
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => {
                    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_side]), 10, "<");
                    return _p$28;
                  }), () => {
                    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_side]), 40, ">");
                    return _p$28;
                  }), () => {
                    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(item_2124, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(item_2148, "length")])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.6);
                    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$28, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_along]), "<");
                    return _p$29;
                  }))) {
                    break _L;
                  }
                  const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "x"))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                  v_x.val = _p$28;
                  const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "z"))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                  v_z.val = _p$29;
                  const v_hits = _M0FP36vectie14moontown_2dweb6bridge4list([]);
                  let v_q = 1;
                  let first_2513 = true;
                  while (true) {
                    if (first_2513) {
                      first_2513 = false;
                    } else {
                      v_q = _M0FP36vectie14moontown_2dweb6bridge3add(v_q, 1);
                      v_q;
                    }
                    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_q, _M0FP36vectie14moontown_2dweb6bridge3get(v_loop, "length"), "<");
                    if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
                      break;
                    }
                    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_q) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
                    const v_l = _M0FP36vectie14moontown_2dweb6bridge3get(v_loop, _M0FP36vectie14moontown_2dweb6bridge4text(_p$31));
                    const v_r = _M0FP36vectie14moontown_2dweb6bridge3get(v_loop, _M0FP36vectie14moontown_2dweb6bridge4text(v_q));
                    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
                    const v_dx = _p$32;
                    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
                    const v_dz = _p$33;
                    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dx")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dz);
                    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34);
                    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dz")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dx);
                    const _p$36 = _tmp$7 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$35);
                    const v_det = _p$36;
                    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_det]), 1e-06, "<");
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
                      continue;
                    }
                    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val);
                    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dz);
                    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39);
                    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val);
                    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dx);
                    const _p$42 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
                    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$42) / _M0FP36vectie14moontown_2dweb6bridge6number(v_det);
                    const v_t = _p$43;
                    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val);
                    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dz"));
                    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$45);
                    const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val);
                    const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dx"));
                    const _p$48 = _tmp$9 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$47);
                    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) / _M0FP36vectie14moontown_2dweb6bridge6number(v_det);
                    const v_h = _p$49;
                    const _p$50 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_h, 0, ">=");
                    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$50, () => {
                      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_h, 1, "<=");
                      return _p$51;
                    }))) {
                      _M0FP36vectie14moontown_2dweb6bridge4call(v_hits, "push", [v_t]);
                    }
                    continue;
                  }
                  const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_hits, "length"), 2);
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
                    break _L;
                  }
                  const _p$31 = (v_a, v_b) => {
                    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a) - _M0FP36vectie14moontown_2dweb6bridge6number(v_b);
                    return _p$32;
                  };
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_hits, "sort", [_p$31]);
                  const _p$32 = (v_t) => {
                    const _tmp$7 = v_x.val;
                    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dx")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
                    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$33);
                    const _tmp$9 = v_z.val;
                    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "dz")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
                    return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$34)]);
                  };
                  const v_p = _M0FP36vectie14moontown_2dweb6bridge4call(v_hits, "map", [_p$32]);
                  const v_link = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lane.val, [v_p]);
                  const v_clear = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(true);
                  let v_d = 0;
                  let first_2891 = true;
                  while (true) {
                    if (first_2891) {
                      first_2891 = false;
                    } else {
                      v_d = _M0FP36vectie14moontown_2dweb6bridge3add(v_d, 2);
                      v_d;
                    }
                    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_d, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_link, "length"), 2), "<=");
                    if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$33, () => v_clear.val))) {
                      break;
                    }
                    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.8);
                    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 0, 4.8]));
                    const _bind$8 = _bind$7.len;
                    const _bind$9 = _bind$7.buf;
                    let _tmp$7 = 0;
                    while (true) {
                      const _$3 = _tmp$7;
                      if (_$3 < _bind$8) {
                        const item_2932 = _bind$9[_$3];
                        const v_c = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sample.val, [v_link, v_d, item_2932]);
                        const _p$35 = (v_r) => {
                          const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_outside, [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]), v_r]));
                          return _p$36;
                        };
                        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_rings, "some", [_p$35]))) {
                          v_clear.val = false;
                          v_clear.val;
                          break;
                        }
                        _tmp$7 = _$3 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    continue;
                  }
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_clear.val, () => {
                    const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_best.val);
                    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$33, () => {
                      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_side]), _M0FP36vectie14moontown_2dweb6bridge3get(v_best.val, "gap"), "<");
                      return _p$34;
                    });
                  }))) {
                    v_best.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "p", _1: v_p }, { _0: "w", _1: 6.4 }, { _0: "gap", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_side]) }], 3));
                    v_best.val;
                  }
                  break _L;
                }
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_best.val)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_roads, "push", [v_best.val]);
        }
        continue;
      }
      continue;
    }
    return v_roads;
  };
  v_frontage.val = _p$4;
  const _p$5 = (v_roads) => {
    const v_actors = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_lanes = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_seconds = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _p$6 = (v_road, v_i) => {
      const v_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lane.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_road, "p")]);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length"), 22, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      let _tmp;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_road, "dir"))) {
        _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_road, "dir")]);
      } else {
        const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([1, _p$8]);
      }
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const item_3329 = _bind$3[_];
          const v_signal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_queue = _M0FP36vectie14moontown_2dweb6bridge4list([]);
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) / _M0FP36vectie14moontown_2dweb6bridge6number(70);
          const v_n = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [6, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "floor", [_p$8])])]);
          let _tmp$6;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_road, "signal"))) {
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.54);
            _tmp$6 = _p$9;
          } else {
            _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge11null__value;
          }
          v_signal.val = _tmp$6;
          let v_travel;
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_3329, 0, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
            v_travel = v_path;
          } else {
            v_travel = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lane.val, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_road, "p")])])), "reverse", [])]);
          }
          let v_stop;
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_signal.val, _M0FP36vectie14moontown_2dweb6bridge11null__value);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
            v_stop = _M0FP36vectie14moontown_2dweb6bridge11null__value;
          } else {
            let _tmp$7;
            const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_3329, 0, ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
              _tmp$7 = v_signal.val;
            } else {
              const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_signal.val);
              _tmp$7 = _p$12;
            }
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$7) - _M0FP36vectie14moontown_2dweb6bridge6number(5);
            v_stop = _p$12;
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_lanes, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "queue", _1: v_queue }, { _0: "length", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length") }, { _0: "stop", _1: v_stop }], 3))]);
          let v_j = 0;
          let first_3670 = true;
          while (true) {
            if (first_3670) {
              first_3670 = false;
            } else {
              v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
              v_j;
            }
            const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, v_n, "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
              break;
            }
            const _tmp$7 = { _0: "road", _1: v_road };
            const _tmp$8 = { _0: "travel", _1: v_travel };
            const _tmp$9 = { _0: "dir", _1: item_3329 };
            let _tmp$10;
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_road, "dir"))) {
              _tmp$10 = 0;
            } else {
              const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_road, "w")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
              _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "min", [5.4, _p$12]);
            }
            const _tmp$11 = { _0: "side", _1: _tmp$10 };
            const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 0.18);
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(7);
            let _tmp$13;
            const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_3329, 0, ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
              _tmp$13 = 3;
            } else {
              _tmp$13 = 5;
            }
            const _p$14 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$12, _tmp$13)), _M0FP36vectie14moontown_2dweb6bridge6number(11));
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) / _M0FP36vectie14moontown_2dweb6bridge6number(20);
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$12, _p$15)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length"));
            const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) / _M0FP36vectie14moontown_2dweb6bridge6number(v_n);
            const _tmp$14 = { _0: "d", _1: _p$17 };
            const _tmp$15 = { _0: "v", _1: 0 };
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$20 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$18, _p$19)), _M0FP36vectie14moontown_2dweb6bridge6number(4));
            const _tmp$16 = { _0: "target", _1: _M0FP36vectie14moontown_2dweb6bridge3add(5, _p$20) };
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$21, v_j);
            let _tmp$18;
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_3329, 0, ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
              _tmp$18 = 1;
            } else {
              _tmp$18 = 3;
            }
            const _p$23 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _tmp$18)), _M0FP36vectie14moontown_2dweb6bridge6number(6));
            const v_car = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, _tmp$11, _tmp$14, _tmp$15, _tmp$16, { _0: "color", _1: _p$23 }], 8));
            _M0FP36vectie14moontown_2dweb6bridge4call(v_queue, "push", [v_car]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_actors, "push", [v_car]);
            continue;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_roads, "forEach", [_p$6]);
    const object_3911 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3911, "actors", v_actors);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _p$7 = "red";
    const _p$8 = () => {
      const _p$9 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_seconds.val), _M0FP36vectie14moontown_2dweb6bridge6number(16));
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$9, 10, ">=");
      return _p$10;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "defineProperty", [object_3911, _p$7, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$8 }, { _0: "configurable", _1: true }, { _0: "enumerable", _1: true }], 3))]);
    const _p$9 = (v_dt) => {
      const v_dt$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_dt);
      v_dt$2.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [0.18, v_dt$2.val])]);
      v_dt$2.val;
      v_seconds.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_seconds.val, v_dt$2.val);
      v_seconds.val;
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_lanes);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const item_4009 = _bind$3[_];
          const v_queue = _M0FP36vectie14moontown_2dweb6bridge3get(item_4009, "queue");
          const v_length = _M0FP36vectie14moontown_2dweb6bridge3get(item_4009, "length");
          const v_stop = _M0FP36vectie14moontown_2dweb6bridge3get(item_4009, "stop");
          const _p$10 = (v_a) => _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "d");
          const v_distances = _M0FP36vectie14moontown_2dweb6bridge4call(v_queue, "map", [_p$10]);
          const _p$11 = (v_a, v_i) => {
            let v_gap;
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_queue, "length"), 1);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
              v_gap = _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
            } else {
              const _p$13 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_queue, "length")));
              const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_distances, _M0FP36vectie14moontown_2dweb6bridge4text(_p$13))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "d"));
              const _p$15 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$14, v_length)), _M0FP36vectie14moontown_2dweb6bridge6number(v_length));
              const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) - _M0FP36vectie14moontown_2dweb6bridge6number(6);
              v_gap = _p$16;
            }
            const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_stop, _M0FP36vectie14moontown_2dweb6bridge11null__value);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$13, () => _M0FP36vectie14moontown_2dweb6bridge3get(object_3911, "red")), () => {
              const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_stop, _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "d"), ">=");
              return _p$14;
            }))) {
              const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _tmp$4 = v_gap;
              const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stop) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "d"));
              v_gap = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [_tmp$4, _p$14]);
              v_gap;
            }
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "target");
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(3.5);
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0, v_gap]));
            const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "sqrt", [_p$15])]);
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "v");
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.5);
            const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dt$2.val);
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(2.8) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dt$2.val);
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_v) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "v"));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "v", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [_p$17, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "min", [_p$18, _p$19])])));
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "d");
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _tmp$12 = v_gap;
            const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "v")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dt$2.val);
            const _p$21 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "min", [_tmp$12, _p$20])]))), _M0FP36vectie14moontown_2dweb6bridge6number(v_length));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "d", _p$21);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(v_queue, "forEach", [_p$11]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3911, "step", _p$9);
    return object_3911;
  };
  v_traffic.val = _p$5;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "lane", _1: v_lane.val }, { _0: "sample", _1: v_sample.val }, { _0: "frontage", _1: v_frontage.val }, { _0: "traffic", _1: v_traffic.val }], 4));
}

const townModule = _M0FP36vectie14moontown_2dweb18street__motion__js10initialize({});
export const lane = townModule["lane"];
export const sample = townModule["sample"];
export const frontage = townModule["frontage"];
export const traffic = townModule["traffic"];
