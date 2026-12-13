// Generated from src/ui/town-web/equipment_workshop_core_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./equipment-workshop-record.js"
import * as townImport2 from "./equipment-workshop-layout.js"
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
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
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPC13ref3RefGiE(param0) {
  this.val = param0;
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $oob() {
  throw new Error("Index out of bounds");
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
var _M0FP36vectie14moontown_2dweb17equipment__shapes14next__resource = _M0MPC13ref3Ref3RefGiE(0);
var _M0FP36vectie14moontown_2dweb17equipment__shapes9resources = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("WeakMap"), []);
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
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
function _M0MPC16double6Double5clamp(self, min, max) {
  return min <= max ? (self < min ? min : self > max ? max : self) : $panic();
}
function _M0MPC13ref3Ref3RefGiE(x) {
  return new _M0TPC13ref3RefGiE(x);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
}
function _M0FP36vectie14moontown_2dweb6bridge10invoke__if(target, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(target, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(item, "call")) ? "function" : "object";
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
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math4acos(_tmp) {
  return Math.acos(_tmp);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sphere(ctor, args) {
  const result = _M0FP36vectie14moontown_2dweb6bridge9construct(ctor, args);
  _M0FP36vectie14moontown_2dweb6bridge3put(result, "parameters", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "radius", _1: args.length > 0 ? (0 >>> 0 < args.length ? args[0] : $oob()) : 1 }], 1)));
  return result;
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS136(_env, k) {
  const wa = _env._3;
  const b = _env._2;
  const a = _env._1;
  const scale = _env._0;
  const _p = wa * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, k) + scale * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, k);
  return _p;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes5slerp(a, b, t) {
  const dot = _M0FP36vectie14moontown_2dweb17equipment__shapes4norm(a, b);
  const angle = _M0FPC14math4acos(_M0MPC16double6Double5clamp(Math.abs(dot), 0, 1));
  let wa;
  let wb;
  _L: {
    if (angle < 1e-07) {
      wa = 1 - t;
      wb = t;
      break _L;
    } else {
      wa = _M0FPC14math3sin((1 - t) * angle) / _M0FPC14math3sin(angle);
      wb = _M0FPC14math3sin(t * angle) / _M0FPC14math3sin(angle);
      break _L;
    }
  }
  const scale = dot < 0 ? -wb : wb;
  const _env = { _0: scale, _1: a, _2: b, _3: wa };
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(a, "set", [_M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS136(_env, "x"), _M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS136(_env, "y"), _M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS136(_env, "z"), _M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS136(_env, "w")]), "normalize", []);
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes15dispatch__slerp(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  return _M0FP36vectie14moontown_2dweb17equipment__shapes5slerp(item, 0 >>> 0 < args.length ? args[0] : $oob(), _M0FP36vectie14moontown_2dweb6bridge6number(1 >>> 0 < args.length ? args[1] : $oob()));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes8identity(resource) {
  const previous = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb17equipment__shapes9resources, "get", [resource]);
  if (_M0FP36vectie14moontown_2dweb6bridge7present(previous)) {
    return _M0FP36vectie14moontown_2dweb6bridge4text(previous);
  }
  const id = _M0MPC13int3Int18to__string_2einner(_M0FP36vectie14moontown_2dweb17equipment__shapes14next__resource.val, 10);
  _M0FP36vectie14moontown_2dweb17equipment__shapes14next__resource.val = _M0FP36vectie14moontown_2dweb17equipment__shapes14next__resource.val + 1 | 0;
  _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb17equipment__shapes9resources, "set", [resource, id]);
  return id;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes10batch__key(mesh) {
  const _p = `${_M0FP36vectie14moontown_2dweb17equipment__shapes8identity(_M0FP36vectie14moontown_2dweb6bridge3get(mesh, "geometry"))}:${_M0FP36vectie14moontown_2dweb17equipment__shapes8identity(_M0FP36vectie14moontown_2dweb6bridge3get(mesh, "material"))}`;
  return _p;
}
function _M0FP36vectie14moontown_2dweb29equipment__workshop__core__js10initialize(bindings) {
  const _p = (v_parent, v_name, arg_2, arg_3, arg_4) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    const v_y = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0);
    const v_z = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0);
    const v_node = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_node, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_node]);
    return v_node;
  };
  const v_group = _p;
  const _p$2 = (v_source, v_destination) => {
    const v_batches = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_source, "updateMatrixWorld", [true]);
    const _p$3 = (v_mesh) => {
      const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "isMesh"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_key = _M0FP36vectie14moontown_2dweb17equipment__shapes10batch__key(v_mesh);
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "has", [v_key]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "set", [v_key, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "get", [v_key]), "push", [v_mesh]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_source, "traverse", [_p$3]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "values", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_4034 = _bind$3[_];
        const v_first = _M0FP36vectie14moontown_2dweb6bridge3get(item_4034, "0");
        const v_instances = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_first, "geometry"), _M0FP36vectie14moontown_2dweb6bridge3get(v_first, "material"), _M0FP36vectie14moontown_2dweb6bridge3get(item_4034, "length")]);
        const _p$4 = (v_mesh, v_index) => _M0FP36vectie14moontown_2dweb6bridge4call(v_instances, "setMatrixAt", [v_index, _M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "matrixWorld")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(item_4034, "forEach", [_p$4]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_instances, "computeBoundingSphere", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_destination, "add", [v_instances]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_batch_architecture = _p$2;
  const _p$3 = (v_agent, v_t, v_stage, arg_3) => {
    const v_transport = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => false);
    const v_root = _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "root");
    const v_limbs = _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "limbs");
    const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "x");
    const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "z");
    const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "index");
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_stage, v_index);
    const v_active = _p$4;
    const v_walking = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_transport, () => v_active);
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(2.8);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge3add(_p$5, _p$6);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_root, "position");
    let _tmp$2;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_walking)) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
      const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.7);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(18);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(9);
      _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "lerp", [_p$7, 7.2, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "min", [1, _p$9])]);
    } else {
      _tmp$2 = v_x;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _tmp$2);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_root, "position");
    let _tmp$4;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_walking);
      return _p$7;
    }))) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "sin", [_p$7])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      _tmp$4 = _p$8;
    } else {
      _tmp$4 = 0;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "z", _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _tmp$4));
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_root, "position");
    let _tmp$6;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_walking)) {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "sin", [_p$7])])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.055);
      _tmp$6 = _p$8;
    } else {
      _tmp$6 = 0;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "y", _tmp$6);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_root, "rotation");
    let _tmp$8;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_walking)) {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _tmp$8 = _p$7;
    } else {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI");
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "sin", [_p$7])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$8);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "y", _tmp$8);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_limbs, "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$2) {
        const item_13882 = _bind$3[_];
        const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_13882, "0");
        const group_13896 = _M0FP36vectie14moontown_2dweb6bridge3get(item_13882, "1");
        const v_arm = _M0FP36vectie14moontown_2dweb6bridge3get(group_13896, "arm");
        const v_leg = _M0FP36vectie14moontown_2dweb6bridge3get(group_13896, "leg");
        let v_side;
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
          const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          v_side = _p$8;
        } else {
          v_side = 1;
        }
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm, "rotation");
        let _tmp$11;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_walking)) {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$9 = _tmp$12 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "sin", [_p$8]));
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) * _M0FP36vectie14moontown_2dweb6bridge6number(0.45);
          _tmp$11 = _p$10;
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
            const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.95);
            const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
            const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "sin", [_M0FP36vectie14moontown_2dweb6bridge3add(v_phase, _p$9)])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
            _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$8, _p$10);
          } else {
            const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
            _tmp$11 = _p$8;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "x", _tmp$11);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm, "rotation");
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_active) ? 0.19 : 0.12);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "z", _p$8);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_leg, "rotation");
        let _tmp$14;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_walking)) {
          const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_side);
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$11 = _tmp$15 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "sin", [_p$10]));
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) * _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
          _tmp$14 = _p$12;
        } else {
          _tmp$14 = 0;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "x", _tmp$14);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_animate_agent = _p$3;
  const _p$4 = (v_stages, v_settle, v_find, v_root) => {
    const v_readings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_prior = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_invalidate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$5 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_readings.val, "length", 0);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_prior.val, "clear", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_invalidate.val = _p$5;
    v_readings.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    v_prior.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_last_time = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_restore_fault = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$6 = (v_time) => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_time, v_last_time.val, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      }
      v_last_time.val = v_time;
      v_last_time.val;
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_stages, "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_22846 = _bind$3[_];
          _L: {
            const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(item_22846, "0");
            const v_step = _M0FP36vectie14moontown_2dweb6bridge3get(item_22846, "1");
            const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "measure"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
              const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_time, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "checkAt"), "<");
              return _p$9;
            }))) {
              break _L;
            }
            const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_readings.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
              const v_samples = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
              const v_value = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
              const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "samples"), () => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "to"), () => 1)]));
              const _p$10 = (v_phase) => {
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_settle, [_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "checkAt"), v_index, v_phase]);
                return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "phase", _1: v_phase }, { _0: "value", _1: _M0FP36vectie14moontown_2dweb6bridge4call(v_step, "measure", [v_find, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "phase", _1: v_phase }, { _0: "prior", _1: v_prior.val }], 2))]) }], 2));
              };
              v_samples.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$10]);
              const _tmp$3 = v_samples.val;
              const _p$11 = (arg_0) => {
                const v_value$2 = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "value");
                return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_value$2]), () => {
                  const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_value$2, 0, ">=");
                  return _p$12;
                });
              };
              const v_valid = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "every", [_p$11]);
              let _tmp$4;
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_valid)) {
                const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
                const _tmp$7 = v_samples.val;
                const _p$12 = (v_sample) => _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "value");
                _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$12])])]));
              } else {
                _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
              }
              v_value.val = _tmp$4;
              const v_reading = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "label", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "metric") }, { _0: "unit", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "unit") }, { _0: "limit", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "limit") }, { _0: "value", _1: v_value.val }, { _0: "samples", _1: v_samples.val }, { _0: "passed", _1: _M0FP36vectie14moontown_2dweb6bridge9and__then(v_valid, () => {
                const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_value.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "limit"), "<=");
                return _p$12;
              }) }], 6));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_reading, "passed"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "calibration")))) {
                _M0FP36vectie14moontown_2dweb6bridge3put(v_reading, "adjustment", _M0FP36vectie14moontown_2dweb6bridge4call(v_step, "calibration", [v_find]));
              }
              _M0FP36vectie14moontown_2dweb6bridge3put(v_readings.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index), v_reading);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_prior.val, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "name"), v_reading]);
            }
            const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_readings.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "passed"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
              return v_index;
            }
            break _L;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      return _p$8;
    };
    const _tmp = { _0: "evaluate", _1: _p$6 };
    const _p$7 = (v_index) => _M0FP36vectie14moontown_2dweb6bridge3get(v_readings.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
    const _tmp$2 = { _0: "reading", _1: _p$7 };
    const _tmp$3 = { _0: "prior", _1: v_prior.val };
    const _p$8 = (v_index) => {
      const v_fault = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_fault.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stages, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "fault");
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_fault.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        return false;
      }
      _M0FP36vectie14moontown_2dweb6bridge10invoke__if(v_restore_fault.val, []);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "applyFixtureFault");
      const _p$10 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fault.val, [v_find]);
      v_restore_fault.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_root, _p$10]);
      v_restore_fault.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return true;
    };
    const _tmp$4 = { _0: "injectFault", _1: _p$8 };
    const _p$9 = () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_restore_fault.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
        return false;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_fault.val, []);
      v_restore_fault.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
      v_restore_fault.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return true;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "repairFault", _1: _p$9 }], 5));
  };
  const v_checkpoint_results = _p$4;
  const v_geometry = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "BoxGeometry"), []) }, { _0: "cylinder", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CylinderGeometry"), [0.5, 0.5, 1, 18]) }, { _0: "head", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes6sphere(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SphereGeometry"), [0.5, 14, 10]) }, { _0: "shadow", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CircleGeometry"), [0.5, 24]) }], 4));
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "foundation", _1: 10004639 }, { _0: "floor", _1: 14344154 }, { _0: "aisle", _1: 12769482 }, { _0: "wall", _1: 15263964 }, { _0: "column", _1: 12110017 }, { _0: "bench", _1: 6457228 }, { _0: "shell", _1: 15788501 }, { _0: "rail", _1: 5467508 }, { _0: "steel", _1: 8033435 }, { _0: "dark", _1: 3296341 }, { _0: "teal", _1: 5742231 }, { _0: "glass", _1: 10733514 }, { _0: "amber", _1: 14788428 }, { _0: "orange", _1: 13004617 }, { _0: "copper", _1: 11105106 }, { _0: "rubber", _1: 3885130 }, { _0: "crate", _1: 13939328 }, { _0: "stripe", _1: 16048299 }, { _0: "foam", _1: 7701891 }, { _0: "navy", _1: 4219757 }, { _0: "lawn", _1: 11716493 }, { _0: "leaf", _1: 7970668 }, { _0: "bark", _1: 8548956 }, { _0: "green", _1: 7726759 }, { _0: "red", _1: 14386270 }], 25))]);
  const _p$5 = (arg_0) => {
    const v_name = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
    const v_color = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
    return _M0FP36vectie14moontown_2dweb6bridge4list([v_name, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_color }, { _0: "roughness", _1: 0.82 }], 2))])]);
  };
  const v_paint = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$5])]);
  const _p$6 = (v_parent, v_shape, v_material, v_x, v_y, v_z, v_w, v_h, v_d) => {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_geometry, _M0FP36vectie14moontown_2dweb6bridge4text(v_shape));
    let _tmp$5;
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_material);
    const _p$8 = "string";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, _p$8);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_paint, _M0FP36vectie14moontown_2dweb6bridge4text(v_material));
    } else {
      _tmp$5 = v_material;
    }
    const v_mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_tmp$4, _tmp$5]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "scale"), "set", [v_w, v_h, v_d]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_mesh]);
    return v_mesh;
  };
  const v_part = _p$6;
  const _p$7 = (v_parent, v_material, v_x, v_y, v_z, v_w, v_h, v_d) => {
    const _p$8 = "box";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_parent, _p$8, v_material, v_x, v_y, v_z, v_w, v_h, v_d]);
  };
  const v_box = _p$7;
  const _p$8 = (v_parent, v_x, v_z, v_w, v_d) => {
    const _p$9 = "shadow";
    const _p$10 = "shadow";
    const v_mesh = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_parent, _p$9, _p$10, v_x, 0.014, v_z, v_w, v_d, 1]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "rotation");
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "x", _p$12);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_shadow = _p$8;
  const _p$9 = (v_parent, v_x, v_z, arg_3) => {
    const v_w = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 2.6);
    const _p$10 = "bench";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$10, v_x, 0.72, v_z, v_w, 0.14, 1.16]);
    const _p$11 = "glass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$11, v_x, 0.65, v_z, _M0FP36vectie14moontown_2dweb6bridge3add(v_w, 0.03), 0.03, 1.18]);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$12, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_6148 = _bind$3[_];
        const _p$13 = "rail";
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6148) * _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) * _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$13, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$15), 0.34, v_z, 0.13, 0.69, 0.95]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_shadow, [v_parent, v_x, v_z, _M0FP36vectie14moontown_2dweb6bridge3add(v_w, 0.32), 1.5]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_workbench = _p$9;
  const _p$10 = (v_parent, v_x, v_z) => {
    const _p$11 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$11, v_x, 0.66, v_z, 0.72, 1.32, 0.56]);
    const _p$12 = "navy";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$12, v_x, 0.68, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.29), 0.6, 1.08, 0.04]);
    const _p$13 = "glass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$13, v_x, 1.23, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.29), 0.53, 0.26, 0.04]);
    let v_index = 0;
    let first_6442 = true;
    while (true) {
      if (first_6442) {
        first_6442 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 3, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
        break;
      }
      const _p$15 = "amber";
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$15, _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, _p$17), 1, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.323), 0.075, 0.06, 0.035]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_controller = _p$10;
  const _p$11 = (v_parent, v_serial) => {
    const _p$12 = "navy";
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$12, _p$13, 0.117, 0.522, 0.79, 0.14, 0.037]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "document");
    const _p$14 = "canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "createElement", [_p$14]);
    const _p$15 = "2d";
    const v_surface = _M0FP36vectie14moontown_2dweb6bridge10method__if(v_canvas, "getContext", [_p$15]);
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_surface);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "width", 400);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "height", 68);
    const _p$17 = "#31545d";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "fillStyle", _p$17);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_surface, "fillRect", [0, 0, 400, 68]);
    const _p$18 = "#f4ebd8";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "fillStyle", _p$18);
    const _p$19 = "bold 32px monospace";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "font", _p$19);
    const _p$20 = "center";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "textAlign", _p$20);
    const _p$21 = "middle";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "textBaseline", _p$21);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_surface, "fillText", [v_serial, 200, 34]);
    const v_texture = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CanvasTexture"), [v_canvas]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_texture, "colorSpace", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SRGBColorSpace"));
    const v_label = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PlaneGeometry"), [0.77, 0.13]), _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "map", _1: v_texture }], 1))])]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_label, "position");
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", [_p$22, 0.117, 0.544]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_label]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_serial_plate = _p$11;
  const _p$12 = (v_parent, v_index, v_x, v_z, v_color) => {
    const _p$13 = "Agent ";
    const v_root = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_parent, _M0FP36vectie14moontown_2dweb6bridge3add(_p$13, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)), v_x, 0, v_z]);
    const v_uniform = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_color }, { _0: "roughness", _1: 0.86 }], 2))]);
    const _p$14 = "head";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_root, _p$14, v_uniform, 0, 1.01, 0, 0.47, 0.57, 0.34]);
    const _p$15 = "head";
    const _p$16 = "skin";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_root, _p$15, _p$16, 0, 1.45, 0.015, 0.33, 0.38, 0.33]);
    const _p$17 = "head";
    const _p$18 = "shell";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_root, _p$17, _p$18, 0, 1.56, 0, 0.35, 0.25, 0.35]);
    const _p$19 = "navy";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_root, _p$19, 0, 1.454, 0.164, 0.24, 0.069, 0.031]);
    const v_limbs = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_12922 = _bind$3[_];
        const _p$21 = "Arm";
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(item_12922) * _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const v_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_root, _p$21, _p$22, 1.16, 0]);
        const _p$23 = "head";
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_arm, _p$23, v_uniform, 0, _p$24, 0, 0.15, 0.39, 0.158]);
        const _p$25 = "head";
        const _p$26 = "shell";
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
        const v_hand = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_arm, _p$25, _p$26, 0, _p$27, 0, 0.128, 0.15, 0.14]);
        const _p$28 = "Glove";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_hand, "name", _p$28);
        const _p$29 = "Leg";
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(item_12922) * _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
        const v_leg = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_root, _p$29, _p$30, 0.83, 0]);
        const _p$31 = "head";
        const _p$32 = "navy";
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_leg, _p$31, _p$32, 0, _p$33, 0, 0.17, 0.68, 0.16]);
        const _p$34 = "rubber";
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.737);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_leg, _p$34, 0, _p$35, 0.045, 0.16, 0.13, 0.26]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_limbs, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "arm", _1: v_arm }, { _0: "leg", _1: v_leg }, { _0: "hand", _1: v_hand }], 3))]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_limbs, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "arm");
    const _p$21 = "amber";
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$4, _p$21, 0, _p$22, 0.075, 0.08, 0.13, 0.075]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "root", _1: v_root }, { _0: "limbs", _1: v_limbs }, { _0: "x", _1: v_x }, { _0: "z", _1: v_z }, { _0: "index", _1: v_index }], 5));
  };
  const v_make_agent = _p$12;
  const _p$13 = (v_architecture, v_from, v_to) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_to, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_from, "x"));
    const v_dx = _p$14;
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_to, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_from, "z"));
    const v_dz = _p$15;
    const v_length = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dx, v_dz]);
    const v_angle = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [v_dx, v_dz]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.52);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 2.52]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_27499 = _bind$3[_];
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dz) / _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) * _M0FP36vectie14moontown_2dweb6bridge6number(item_27499);
        const v_side_x = _p$18;
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_dx);
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) / _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(item_27499);
        const v_side_z = _p$21;
        const _p$22 = "stripe";
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_from, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_to, "x"))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$23, v_side_x);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_from, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_to, "z"))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_architecture, _p$22, _tmp$4, 0.028, _M0FP36vectie14moontown_2dweb6bridge3add(_p$24, v_side_z), 0.09, 0.014, v_length]), "rotation"), "y", v_angle);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_distance = 2;
    let first_27713 = true;
    while (true) {
      if (first_27713) {
        first_27713 = false;
      } else {
        v_distance = _M0FP36vectie14moontown_2dweb6bridge3add(v_distance, 3);
        v_distance;
      }
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_distance, v_length, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        break;
      }
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_distance) / _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
      const v_fraction = _p$18;
      const _p$19 = "shell";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_from, "x");
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$20);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_from, "z");
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dz) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_architecture, _p$19, _tmp$5, 0.035, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$21), 0.13, 0.018, 0.62]), "rotation"), "y", v_angle);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_draw_transfer_lane = _p$13;
  _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "green"), "emissive"), "setHex", [2717788]);
  _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "red"), "emissive"), "setHex", [6238754]);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_paint, "shadow", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 4023137 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.15 }, { _0: "depthWrite", _1: false }], 4))]));
  _M0FP36vectie14moontown_2dweb6bridge3put(v_paint, "skin", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 14132356 }, { _0: "roughness", _1: 0.95 }], 2))]));
  const v_running_datum = 2.84;
  const _p$14 = (v_time, v_from, v_to) => {
    if (_M0FP36vectie14moontown_2dweb6bridge6number(v_time) <= _M0FP36vectie14moontown_2dweb6bridge6number(v_from)) {
      return 0;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge6number(v_time) >= _M0FP36vectie14moontown_2dweb6bridge6number(v_to)) {
      return 1;
    }
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_time, v_from, v_to]);
  };
  const v_ease = _p$14;
  const _p$15 = (v_parent, v_material, v_x, v_y, v_z, v_diameter, v_height) => {
    const _p$16 = "cylinder";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_parent, _p$16, v_material, v_x, v_y, v_z, v_diameter, v_height, v_diameter]);
  };
  const v_disc = _p$15;
  const _p$16 = (v_parent, arg_1) => {
    const v_rail_aisle = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => true);
    const _p$17 = "foundation";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$17, 0, _p$18, 0, 53, 0.62, 19]);
    const _p$19 = "floor";
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$19, 0, _p$20, 0, 52, 0.16, 18]);
    const _p$21 = "aisle";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$21, 0, 0.012, 5, 51.5, 0.024, 3.7]);
    const _p$22 = "lawn";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$22, 0, _p$23, 8.52, 52, 0.12, 1]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([3.05, 6.95]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_4575 = _bind$3[_];
        const _p$24 = "stripe";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$24, 0, 0.025, item_4575, 51.5, 0.014, 0.09]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$24 = "wall";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.55);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$24, 0, 2.18, _p$25, 51.8, 4.36, 0.24]);
    const _p$26 = "column";
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.55);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$26, 0, 4.38, _p$27, 51.9, 0.26, 0.4]);
    const _p$28 = "column";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.39);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$28, 0, 0.36, _p$29, 51.6, 0.68, 0.12]);
    const _p$30 = "steel";
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$30, 0, 3.3, _p$31, 51.6, 0.11, 0.09]);
    const _p$32 = "column";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.12);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$32, 0, 4.75, _p$33, 52, 0.28, 0.21]);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(25.5);
    let v_x = _p$34;
    let first_4904 = true;
    while (true) {
      if (first_4904) {
        first_4904 = false;
      } else {
        v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 8.5);
        v_x;
      }
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 25.5, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        break;
      }
      const _p$36 = "column";
      const _tmp$4 = v_x;
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.31);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$36, _tmp$4, 2.17, _p$37, 0.29, 4.34, 0.42]);
      const _p$38 = "column";
      const _tmp$5 = v_x;
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.13);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$38, _tmp$5, 2.35, _p$39, 0.23, 4.7, 0.24]);
      const _p$40 = "column";
      const _tmp$6 = v_x;
      const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.19);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$40, _tmp$6, 4.75, _p$41, 0.19, 0.23, 1.96]);
      const _p$42 = "shell";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.65);
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$42, _tmp$7, 4.59, _p$43, 1.35, 0.08, 0.21]);
      const _p$44 = "steel";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.65);
      const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$44, _tmp$8, 4.67, _p$45, 1.45, 0.08, 0.28]);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 25, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
        continue;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.55, 3.45, 5.35, 7.25]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$5) {
          const item_5227 = _bind$6[_];
          const _p$47 = "glass";
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_5227);
          const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.37);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$47, _tmp$10, 2.27, _p$48, 1.6, 1.5, 0.1]);
          const _p$49 = "shell";
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_5227);
          const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.3);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$49, _tmp$11, 2.4, _p$50, 0.05, 1.45, 0.04]);
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    let _tmp$4;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_rail_aisle)) {
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(22);
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(13);
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.5);
      _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36, _p$37, 5.5, 14.5, 24.6]);
    } else {
      _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$4);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$5) {
        const item_5402 = _bind$6[_];
        const _p$35 = "stripe";
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$35, item_5402, 0.026, _p$36, 0.08, 0.017, 6.68]);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0, 0.45]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$8) {
            const item_5519 = _bind$9[_$2];
            const _p$38 = "shell";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$38, _M0FP36vectie14moontown_2dweb6bridge3add(item_5402, item_5519), 0.036, 5.95, 0.17, 0.02, 1.12]);
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(24);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(13);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36, _p$37, 7, 17, 25]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$8) {
        const item_5619 = _bind$9[_];
        const _p$38 = "bark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_parent, _p$38, item_5619, 0.33, 8.6, 0.15, 0.65]);
        const _p$39 = "head";
        const _p$40 = "leaf";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_parent, _p$39, _p$40, item_5619, 0.79, 8.57, 1.1, 0.8, 0.74]);
        const _p$41 = "head";
        const _p$42 = "lawn";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_parent, _p$41, _p$42, _M0FP36vectie14moontown_2dweb6bridge3add(item_5619, 0.36), 0.98, 8.56, 0.6, 0.55, 0.56]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let _tmp$7;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_rail_aisle)) {
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(19.4);
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(10.5);
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.4);
      _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$38, _p$39, _p$40, 7.7, 17, 23.8]);
    } else {
      _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    }
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$7);
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$11) {
        const item_5821 = _bind$12[_];
        const _p$38 = "navy";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$38, item_5821, 0.26, 2.75, 0.76, 0.18, 0.24]);
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 0.3]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$9 = 0;
        while (true) {
          const _$2 = _tmp$9;
          if (_$2 < _bind$14) {
            const item_5937 = _bind$15[_$2];
            const _p$40 = "rail";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$40, _M0FP36vectie14moontown_2dweb6bridge3add(item_5821, item_5937), 0.11, 2.75, 0.075, 0.22, 0.075]);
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
  const v_make_hall = _p$16;
  const _p$17 = (v_parent, v_kind, v_x, v_z) => {
    const _p$18 = " calibration fixture";
    const v_fixture = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_parent, _M0FP36vectie14moontown_2dweb6bridge3add(v_kind, _p$18), v_x, 0, v_z]);
    const _p$19 = "Fixture frame";
    const v_solids = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_fixture, _p$19]);
    const v_bench = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_workbench, [v_bench, 0, 0, 1.72]);
    const _p$20 = "dark";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$20, 0.57, 1.08, _p$21, 0.43, 0.43, 0.33]);
    const _p$22 = "glass";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.038);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$22, 0.57, 1.14, _p$23, 0.31, 0.16, 0.025]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const v_base = _p$24;
    const _p$25 = (v_x$2, v_y, v_height) => {
      const _p$26 = "steel";
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$26, v_x$2, v_y, _p$27, 0.084, v_height, 0.11]);
    };
    const v_pillar = _p$25;
    const _p$26 = "optical";
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$26);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pillar, [v_base, 1.23, 0.78]);
      const _p$28 = "rail";
      const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$28, v_base, 1.6, _p$29, 0.34, 0.26, 0.45]);
      const _p$30 = "glass";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_bench, _p$30, v_base, 1.6, 0.029, 0.17, 0.078]), "rotation");
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "x", _p$31);
      const _p$32 = "amber";
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$32, _p$33, 1.35, 0.29, 0.055, 0.34, 0.29]);
    } else {
      const _p$28 = "vacuum";
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$28);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$29, () => {
        const _p$30 = "fluid";
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$30);
        return _p$31;
      }))) {
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.22]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < _bind$2) {
            const item_24869 = _bind$3[_];
            let _tmp$4;
            const _p$31 = "fluid";
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$31);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
              const _p$33 = "glass";
              _tmp$4 = _p$33;
            } else {
              const _p$33 = "steel";
              _tmp$4 = _p$33;
            }
            const _tmp$5 = _tmp$4;
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_base, item_24869);
            const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_bench, _tmp$5, _tmp$6, 1.1, _p$33, 0.24, 0.55]);
            const _p$34 = "copper";
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_base, item_24869);
            const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_bench, _p$34, _tmp$7, 1.4, _p$35, 0.14, 0.04]);
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$31 = "copper";
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$31, v_base, 1.49, _p$32, 0.47, 0.055, 0.05]);
      } else {
        const _p$30 = "electrical";
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$30);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => {
          const _p$32 = "thermal";
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$32);
          return _p$33;
        }))) {
          const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.9, 1.08, 1.26]));
          const _bind$2 = _bind.len;
          const _bind$3 = _bind.buf;
          let _tmp$3 = 0;
          while (true) {
            const _ = _tmp$3;
            if (_ < _bind$2) {
              const item_25159 = _bind$3[_];
              const _p$32 = "rail";
              const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$32, v_base, item_25159, _p$33, 0.65, 0.14, 0.49]);
              const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
              const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 0, 0.18]));
              const _bind$5 = _bind$4.len;
              const _bind$6 = _bind$4.buf;
              let _tmp$4 = 0;
              while (true) {
                const _$2 = _tmp$4;
                if (_$2 < _bind$5) {
                  const item_25249 = _bind$6[_$2];
                  const _p$35 = "amber";
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$35, _M0FP36vectie14moontown_2dweb6bridge3add(v_base, item_25249), item_25159, 0.164, 0.07, 0.04, 0.025]);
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
          let _tmp$4;
          const _p$32 = "thermal";
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$32);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
            const _p$34 = "copper";
            _tmp$4 = _p$34;
          } else {
            const _p$34 = "teal";
            _tmp$4 = _p$34;
          }
          const _tmp$5 = _tmp$4;
          const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _tmp$5, v_base, 1.43, _p$34, 0.48, 0.084, 0.39]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pillar, [v_base, 1.21, 0.76]);
          const _p$32 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$32, v_base, 1.55, 0.012, 0.69, 0.085, 0.105]);
          const _p$33 = "copper";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_bench, _p$33, _M0FP36vectie14moontown_2dweb6bridge3add(v_base, 0.3), 1.32, 0.012, 0.062, 0.44]);
          const _p$34 = "teal";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$34, _M0FP36vectie14moontown_2dweb6bridge3add(v_base, 0.3), 1, 0.012, 0.37, 0.09, 0.39]);
        }
      }
    }
    const _p$28 = "navy";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_bench, _p$28, 0.57, 1.017, 0.418, 0.236, 0.21, 0.27]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_architecture, [v_bench, v_solids]);
    const _p$29 = "amber";
    const v_control = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_fixture, _p$29, 0.57, 1.082, 0.567, 0.09, 0.048, 0.07]);
    const _p$30 = "Fixture start control";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_control, "name", _p$30);
    const _p$31 = "Fixture head";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const v_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_fixture, _p$31, _p$32, 1.51, 0.1]);
    const _p$33 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_arm, _p$33, 0, 0, 0, 0.093, 0.12, 0.4]);
    let _tmp$3;
    const _p$34 = "optical";
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$34);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
      const _p$36 = "glass";
      _tmp$3 = _p$36;
    } else {
      const _p$36 = "copper";
      _tmp$3 = _p$36;
    }
    const v_terminal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_arm, _tmp$3, 0, 0, 0.22, 0.12, 0.082, 0.072]);
    const _p$36 = "Fixture head tip";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_terminal, "name", _p$36);
    const _p$37 = "teal";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_fixture, _p$37, _p$38, 1.51, 0.479, 0.14, 0.1, 0.065]);
    const _p$39 = "Fixture reference coupon";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "name", _p$39);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fixture", _1: v_fixture }, { _0: "solids", _1: v_solids }, { _0: "control", _1: v_control }, { _0: "arm", _1: v_arm }, { _0: "terminal", _1: v_terminal }, { _0: "sample", _1: v_sample }, { _0: "kind", _1: v_kind }], 7));
  };
  const v_make_instrument = _p$17;
  const _p$18 = (v_parent, v_dock) => {
    const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
    const _p$20 = " service";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$20);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "x");
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.95);
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_parent, _tmp$4, _tmp$5, 0, _p$21]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_workbench, [v_rack, 0, 0, 2.74]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
    const _p$22 = "dualDrain";
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$22);
    const v_twin = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$23, () => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
      const _p$24 = "fluid";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$24);
      return _p$25;
    }), () => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
      const _p$24 = "slurry";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$24);
      return _p$25;
    }), () => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
      const _p$24 = "gas";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$24);
      return _p$25;
    });
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_twin, () => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
      const _p$24 = "roughing";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$24);
      return _p$25;
    }))) {
      let v_color;
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
      const _p$24 = "gas";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$24);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
        const _p$26 = "amber";
        v_color = _p$26;
      } else {
        const _p$26 = "teal";
        v_color = _p$26;
      }
      const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0.66]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$2) {
          const item_26554 = _bind$3[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_rack, v_color, item_26554, 1.24, 0, 0.52, 0.92]);
          const _p$27 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_rack, _p$27, item_26554, 1.73, 0, 0.25, 0.095]);
          const _p$28 = "copper";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rack, _p$28, item_26554, 1.86, 0, 0.078, 0.26, 0.079]);
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$27 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rack, _p$27, 0, 1.96, 0, 1.56, 0.066, 0.08]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
      const _p$28 = "dualDrain";
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$28);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
        const _p$30 = "navy";
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rack, _p$30, 0, 1.32, _p$31, 2.34, 0.16, 0.22]);
      }
    } else {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
      const _p$24 = "isolation";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$24);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
        const _p$26 = "optics";
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$26);
        return _p$27;
      }))) {
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.94);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0.94]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$8 = 0;
        while (true) {
          const _ = _tmp$8;
          if (_ < _bind$2) {
            const item_26914 = _bind$3[_];
            const _p$27 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_rack, _p$27, item_26914, 0.98, 0, 0.3, 0.52]);
            _tmp$8 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$27 = "navy";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rack, _p$27, 0, 1.28, 0, 2.31, 0.16, 0.84]);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.66]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$9 = 0;
        while (true) {
          const _ = _tmp$9;
          if (_ < _bind$5) {
            const item_27024 = _bind$6[_];
            const _p$29 = "glass";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rack, _p$29, item_27024, 1.44, 0, 0.26, 0.28, 0.37]);
            _tmp$9 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.96, 1.26, 1.56]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$8 = 0;
        while (true) {
          const _ = _tmp$8;
          if (_ < _bind$2) {
            const item_27103 = _bind$3[_];
            const _p$26 = "dark";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rack, _p$26, 0, item_27103, 0, 2.34, 0.242, 0.72]);
            const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0, 0.76]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$9 = 0;
            while (true) {
              const _$2 = _tmp$9;
              if (_$2 < _bind$5) {
                const item_27186 = _bind$6[_$2];
                let _tmp$10;
                const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "service");
                const _p$28 = "thermal";
                const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$28);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
                  const _p$30 = "copper";
                  _tmp$10 = _p$30;
                } else {
                  const _p$30 = "navy";
                  _tmp$10 = _p$30;
                }
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rack, _tmp$10, item_27186, item_27103, 0.38, 0.43, 0.14, 0.07]);
                _tmp$9 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$28 = "glass";
            const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rack, _p$28, _p$29, item_27103, 0.42, 0.62, 0.068, 0.026]);
            _tmp$8 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_dress_service = _p$18;
  const _p$19 = "DP-02";
  const _p$20 = "ET-04";
  const _p$21 = "IM-09";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20, _p$21]);
  const _p$22 = () => {
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-manufacturing-vacuum.js"), []);
    const _p$23 = (v_module) => _M0FP36vectie14moontown_2dweb6bridge3get(v_module, "vacuumManufacturing");
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "then", [_p$23]);
  };
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _p$22]);
  const _p$23 = "LI-03";
  const _p$24 = "IN-05";
  const _p$25 = "TE-06";
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, _p$25]);
  const _p$26 = () => {
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-manufacturing-optics.js"), []);
    const _p$27 = (v_module) => _M0FP36vectie14moontown_2dweb6bridge3get(v_module, "opticsManufacturing");
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "then", [_p$27]);
  };
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _p$26]);
  const _p$27 = "WC-07";
  const _p$28 = "CT-08";
  const _p$29 = "CP-10";
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, _p$29]);
  const _p$30 = () => {
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-manufacturing-wet.js"), []);
    const _p$31 = (v_module) => _M0FP36vectie14moontown_2dweb6bridge3get(v_module, "wetManufacturing");
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "then", [_p$31]);
  };
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _p$30]);
  const _p$31 = "PK-11";
  const _p$32 = "FT-12";
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32]);
  const _p$33 = () => {
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "load:./equipment-manufacturing-package.js"), []);
    const _p$34 = (v_module) => _M0FP36vectie14moontown_2dweb6bridge3get(v_module, "packageManufacturing");
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "then", [_p$34]);
  };
  const v_manufacturing_families = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _tmp$6, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _p$33])]);
  const _p$34 = (v_id) => {
    const ready = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "resolve", []);
    const _p$35 = () => {
      const _p$36 = (entry) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(entry, "0"), "includes", [v_id]);
      const family = _M0FP36vectie14moontown_2dweb6bridge4call(v_manufacturing_families, "find", [_p$36]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(family, "1", []);
    };
    const plans = _M0FP36vectie14moontown_2dweb6bridge4call(ready, "then", [_p$35]);
    const _p$36 = (catalog) => _M0FP36vectie14moontown_2dweb6bridge3get(catalog, _M0FP36vectie14moontown_2dweb6bridge4text(v_id));
    return _M0FP36vectie14moontown_2dweb6bridge4call(plans, "then", [_p$36]);
  };
  const v_load_manufacturing_plan = _p$34;
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
  const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
  const v_arm_down = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [0, _p$35, 0]);
  const v_hand_direction = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
  const v_pressing = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Quaternion"), []);
  const _p$36 = (v_actor, v_instrument, v_engagement) => {
    const v_control = _M0FP36vectie14moontown_2dweb6bridge3get(v_instrument, "control");
    const v_fixture = _M0FP36vectie14moontown_2dweb6bridge3get(v_instrument, "fixture");
    const v_arm = _M0FP36vectie14moontown_2dweb6bridge3get(v_instrument, "arm");
    const v_kind = _M0FP36vectie14moontown_2dweb6bridge3get(v_instrument, "kind");
    const v_control_x = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "position"), "x"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_control, "position"), "x"));
    const v_control_z = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixture, "position"), "z"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_control, "position"), "z"));
    const v_aim_y = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_control, "position"), "y");
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [0.36, 2]));
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(1.16) - _M0FP36vectie14moontown_2dweb6bridge6number(v_aim_y);
    const _p$38 = _tmp$12 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "pow", [_p$37, 2]));
    const v_extension = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "sqrt", [_p$38]);
    const v_station_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_control_x, 0.24);
    const v_station_z = _M0FP36vectie14moontown_2dweb6bridge3add(v_control_z, v_extension);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_actor, "root"), "position"), "x", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(v_actor, "x"), v_station_x, v_engagement]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_actor, "root"), "position"), "z", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(v_actor, "z"), v_station_z, v_engagement]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_actor, "root"), "rotation"), "y", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_aim_y) - _M0FP36vectie14moontown_2dweb6bridge6number(1.16);
    _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(v_hand_direction, "set", [0, _p$39, v_extension]), "normalize", []);
    const v_shoulder = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_actor, "limbs"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), "arm");
    _M0FP36vectie14moontown_2dweb6bridge4call(v_pressing, "setFromUnitVectors", [v_arm_down, v_hand_direction]);
    _M0FP36vectie14moontown_2dweb17equipment__shapes15dispatch__slerp(_M0FP36vectie14moontown_2dweb6bridge3get(v_shoulder, "quaternion"), "slerp", [v_pressing, v_engagement]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm, "position");
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_engagement);
    let _tmp$16;
    const _p$40 = "optical";
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$40);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
      _tmp$16 = 0.062;
    } else {
      _tmp$16 = 0.0905;
    }
    const _p$42 = _tmp$15 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$16);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "z", _M0FP36vectie14moontown_2dweb6bridge3add(0.1, _p$42));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_operate_instrument = _p$36;
  const _p$37 = (v_scene, v_room, v_model, v_plan) => {
    const v_root = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_duration = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_instruments = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pallet = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_wheels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_locks = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_witness = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_witness_marker = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_station_kinds = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_agents = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_witnesses = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_find = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pending_parts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_masked_parts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_inspection_at = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_settle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_checks = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_animate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$38 = (v_name) => {
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_witnesses.val, "has", [v_name]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_witnesses.val, "set", [v_name, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "root"), "getObjectByName", [v_name])]);
      }
      const v_part$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_witnesses.val, "get", [v_name]);
      const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_part$2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$41 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_room, "id"))} missing acceptance witness ${_M0FP36vectie14moontown_2dweb6bridge4text(v_name)}`;
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$11, [_p$41]));
      }
      return v_part$2;
    };
    v_find.val = _p$38;
    const _p$39 = (v_time, v_stage) => {
      const v_active = _M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_stage));
      const _tmp$11 = v_stages.val;
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stage) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_previous = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$11, _M0FP36vectie14moontown_2dweb6bridge4text(_p$40));
      const v_step = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_previous, () => {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_active, "kind");
        const _p$41 = "release";
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$41);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$42, () => {
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_time, _M0FP36vectie14moontown_2dweb6bridge3get(v_active, "readyAt"), "<");
          return _p$43;
        });
      })) ? v_previous : v_active;
      const v_phase = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "from"), () => 0), _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "to"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_time, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "readyAt"), _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "checkAt")])]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "index", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "chapter") }, { _0: "mode", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "mode") }, { _0: "phase", _1: v_phase }], 3));
    };
    v_inspection_at.val = _p$39;
    const _p$40 = (v_time, v_index, v_phase) => {
      const v_step = _M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "kind");
      const _p$41 = "release";
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$41);
      const v_releasing = _p$42;
      const v_travel = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_time, _M0FP36vectie14moontown_2dweb6bridge5truth(v_releasing) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "readyAt") : _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "start"), _M0FP36vectie14moontown_2dweb6bridge5truth(v_releasing) ? v_duration.val : _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "readyAt")]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_pallet.val, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "originDock"), "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "x"), v_travel]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_pallet.val, "position"), "z", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "originDock"), "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "z"), v_travel]));
      let v_steering_angle;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "distance"))) {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "originDock"), "z"));
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "originDock"), "x"));
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "atan2", [_p$43, _p$44]));
        v_steering_angle = _p$45;
      } else {
        v_steering_angle = 0;
      }
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_wheels.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$2) {
          const item_34130 = _bind$3[_];
          const v_steering = _M0FP36vectie14moontown_2dweb6bridge3get(item_34130, "steering");
          const v_hub = _M0FP36vectie14moontown_2dweb6bridge3get(item_34130, "hub");
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_steering, "rotation"), "y", v_steering_angle);
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_hub, "rotation");
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "travelOffset");
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "distance")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
          const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$14, _p$43));
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) / _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "z", _p$45);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_active = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inspection_at.val, [v_time, v_index]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_masked_parts.val);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$13 = 0;
      while (true) {
        const _ = _tmp$13;
        if (_ < _bind$5) {
          const item_34329 = _bind$6[_];
          const v_part$2 = _M0FP36vectie14moontown_2dweb6bridge3get(item_34329, "0");
          const v_visible = _M0FP36vectie14moontown_2dweb6bridge3get(item_34329, "1");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_part$2, "visible", v_visible);
          _tmp$13 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_masked_parts.val, "clear", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_model, "animate", [_M0FP36vectie14moontown_2dweb6bridge3get(v_active, "index"), _M0FP36vectie14moontown_2dweb6bridge3get(v_active, "mode"), _M0FP36vectie14moontown_2dweb6bridge8or__else(v_phase, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_active, "phase"))]);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_pending_parts.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$14 = 0;
      while (true) {
        const _ = _tmp$14;
        if (_ < _bind$8) {
          const item_34485 = _bind$9[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(v_masked_parts.val, "set", [item_34485, _M0FP36vectie14moontown_2dweb6bridge3get(item_34485, "visible")]);
          _M0FP36vectie14moontown_2dweb6bridge3put(item_34485, "visible", false);
          _tmp$14 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "shell"), "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_releasing, () => {
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_time, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "readyAt"), ">=");
        return _p$43;
      }));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_settle.val = _p$40;
    const _p$41 = (v_time) => {
      const v_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_reading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_requested = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "clamp", [v_time, 0, v_duration.val]);
      const v_failure = _M0FP36vectie14moontown_2dweb6bridge4call(v_checks.val, "evaluate", [v_requested]);
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_failure, 0, ">=");
      const v_blocked = _p$42;
      const v_t = _M0FP36vectie14moontown_2dweb6bridge5truth(v_blocked) ? _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_failure)), "checkAt") : v_requested;
      let v_stage;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_blocked)) {
        v_stage = v_failure;
      } else {
        const _tmp$11 = v_stages.val;
        const _p$43 = (v_step$2) => {
          const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, _M0FP36vectie14moontown_2dweb6bridge3get(v_step$2, "start"), ">=");
          return _p$44;
        };
        v_stage = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "findLastIndex", [_p$43]);
      }
      v_step.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_stage));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_settle.val, [v_t, v_stage]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "kind");
      const _p$43 = "release";
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$43);
      const v_releasing = _p$44;
      const v_locking = _M0FP36vectie14moontown_2dweb6bridge5truth(v_releasing) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, _M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "start"), _M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "readyAt")]) : 0;
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_locks.val, "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$2) {
          const item_35274 = _bind$3[_];
          const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(item_35274, "0");
          const v_lock = _M0FP36vectie14moontown_2dweb6bridge3get(item_35274, "1");
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_lock, "position");
          let _tmp$14;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
            _tmp$14 = 1;
          } else {
            const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            _tmp$14 = _p$45;
          }
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$14);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6number(3.72);
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18) * _M0FP36vectie14moontown_2dweb6bridge6number(v_locking);
          const _p$46 = _tmp$16 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$45);
          const _p$47 = _tmp$15 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$46);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "x", _p$47);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_lock, "visible", v_releasing);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      v_reading.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_checks.val, "reading", [v_stage]);
      const v_instrument = _M0FP36vectie14moontown_2dweb6bridge4call(v_instruments.val, "get", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "kind"), _M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "fixture"))]);
      const v_engagement = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, _M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "readyAt"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "readyAt"), 1.1)]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_witness.val, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_instrument]), () => {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_engagement, 0, ">");
        return _p$45;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_instrument)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_witness.val, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_instrument, "fixture"), "position"), "x"), 0.57));
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_witness.val, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_reading.val) ? (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_reading.val, "passed")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "green") : _M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "red")) : _M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "amber"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_witness_marker.val, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "toolTarget")]), () => {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_engagement, 0.96, ">");
        return _p$45;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_witness_marker.val, "visible"))) {
        const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "toolTarget")]);
        const v_part$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_target);
        let first_35941 = true;
        while (true) {
          if (first_35941) {
            first_35941 = false;
          } else {
            v_part$2.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_part$2.val, "parent");
            v_part$2.val;
          }
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_part$2.val, () => {
            const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_part$2.val, v_root.val);
            return _p$45;
          }))) {
            break;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_witness_marker.val, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_witness_marker.val, "visible"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_part$2.val, "visible")));
          continue;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_witness_marker.val, "visible"))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "getWorldPosition", [_M0FP36vectie14moontown_2dweb6bridge3get(v_witness_marker.val, "position")]);
        }
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_instruments.val, "values", []));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$13 = 0;
      while (true) {
        const _ = _tmp$13;
        if (_ < _bind$5) {
          const item_36124 = _bind$6[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_36124, "arm"), "position"), "z", 0.1);
          _tmp$13 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_agents.val, "entries", []));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$14 = 0;
      while (true) {
        const _ = _tmp$14;
        if (_ < _bind$8) {
          const item_36192 = _bind$9[_];
          const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(item_36192, "0");
          const v_agent = _M0FP36vectie14moontown_2dweb6bridge3get(item_36192, "1");
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_station_kinds.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), _M0FP36vectie14moontown_2dweb6bridge3get(v_step.val, "kind"));
          const v_active = _p$45;
          let _tmp$15;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
            _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "index");
          } else {
            const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            _tmp$15 = _p$46;
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate_agent, [v_agent, v_t, _tmp$15]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => v_instrument))) {
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_operate_instrument, [v_agent, v_instrument, v_engagement]);
          }
          _tmp$14 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_loaded = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_releasing, () => {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, v_duration.val, ">=");
        return _p$45;
      });
      const _tmp$15 = { _0: "stage", _1: v_stage };
      const _tmp$16 = { _0: "time", _1: v_t };
      const _tmp$17 = { _0: "blocked", _1: v_blocked };
      const _tmp$18 = { _0: "reading", _1: v_reading.val };
      const _tmp$19 = { _0: "completed", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(v_loaded) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, "length") : v_stage };
      const _tmp$20 = { _0: "loaded", _1: v_loaded };
      let _tmp$21;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_blocked)) {
        const _p$45 = "未通过 · 设备留在工位";
        _tmp$21 = _p$45;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_loaded)) {
          const _p$45 = "通过模拟验收 · 已交付";
          _tmp$21 = _p$45;
        } else {
          _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, { _0: "status", _1: _tmp$21 }], 7));
    };
    v_animate.val = _p$41;
    const _p$42 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_room, "id"))} manufacturing workshop`;
    v_root.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_scene, _p$42]);
    const _tmp$11 = v_root.val;
    const _p$43 = "Manufacturing hall fixtures";
    const v_architecture = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [_tmp$11, _p$43]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_hall, [v_architecture, false]);
    const v_docks = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "workshopLayout"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_room, "id")]);
    const _p$44 = `MT-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_room, "id"))}-001`;
    const v_serial = _p$44;
    const _p$45 = "release";
    const _tmp$12 = { _0: "kind", _1: _p$45 };
    const _p$46 = "锁固交付";
    const _tmp$13 = { _0: "name", _1: _p$46 };
    const _p$47 = "所有模拟校准和测试通过，整机可交付。";
    const v_release = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, { _0: "detail", _1: _p$47 }], 3));
    v_duration.val = 0;
    const v_completed_distance = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "steps")]), _M0FP36vectie14moontown_2dweb6bridge4list([v_release])]));
    const _p$48 = (v_step, v_index) => {
      const v_kind = _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "kind");
      const v_focus = _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "focus");
      const v_dock = _M0FP36vectie14moontown_2dweb6bridge3get(v_docks, _M0FP36vectie14moontown_2dweb6bridge4text(v_kind));
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "steps");
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_previous = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$15, _M0FP36vectie14moontown_2dweb6bridge4text(_p$49));
      const v_origin_dock = _M0FP36vectie14moontown_2dweb6bridge5truth(v_previous) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_docks, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "kind"))) : v_dock;
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_origin_dock, "x"));
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_origin_dock, "z"));
      const v_distance = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "hypot", [_p$50, _p$51]);
      const v_offset = v_completed_distance.val;
      v_completed_distance.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_completed_distance.val, v_distance);
      v_completed_distance.val;
      const v_start = v_duration.val;
      let _tmp$17;
      const _p$52 = "release";
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$52);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
        _tmp$17 = 1;
      } else {
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_distance) / _M0FP36vectie14moontown_2dweb6bridge6number(5.7);
        _tmp$17 = _p$54;
      }
      const v_ready_at = _M0FP36vectie14moontown_2dweb6bridge3add(v_start, _tmp$17);
      let _tmp$18;
      const _p$54 = "assembly";
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$54);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
        _tmp$18 = 3.3;
      } else {
        _tmp$18 = 3.8;
      }
      const v_check_at = _M0FP36vectie14moontown_2dweb6bridge3add(v_ready_at, _tmp$18);
      v_duration.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_check_at, 0.6);
      v_duration.val;
      let v_preview_at;
      const _p$56 = "assembly";
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$56);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
        v_preview_at = _M0FP36vectie14moontown_2dweb6bridge3add(v_ready_at, 1.7);
      } else {
        const _p$58 = "release";
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$58);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
          v_preview_at = v_duration.val;
        } else {
          v_preview_at = v_check_at;
        }
      }
      const object_29857 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_29857, v_step]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "dock", v_dock);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "originDock", v_origin_dock);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "distance", v_distance);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "travelOffset", v_offset);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "start", v_start);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "readyAt", v_ready_at);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "checkAt", v_check_at);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "previewAt", v_preview_at);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "x", _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "x"));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "z", _M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "z"));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "position", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "x"), _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_focus, _M0FP36vectie14moontown_2dweb6bridge4text(0)), () => 0)), _M0FP36vectie14moontown_2dweb6bridge5truth(v_focus) ? _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_focus, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 0.51) : 1.55, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_dock, "z"), _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_focus, _M0FP36vectie14moontown_2dweb6bridge4text(2)), () => 0))]));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_29857, "offset", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [3.1, 3.2, 11.8]));
      return object_29857;
    };
    v_stages.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "map", [_p$48]);
    const v_accent = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_room, "color") }, { _0: "roughness", _1: 0.72 }], 2))]);
    let v_previous_dock = _M0FP36vectie14moontown_2dweb6bridge7missing;
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "values", [v_docks]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$2) {
        const item_30231 = _bind$3[_];
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_previous_dock)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw_transfer_lane, [v_architecture, v_previous_dock, item_30231]);
        }
        v_previous_dock = item_30231;
        v_previous_dock;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_architecture, v_accent, _M0FP36vectie14moontown_2dweb6bridge3get(item_30231, "x"), 0.008, _M0FP36vectie14moontown_2dweb6bridge3get(item_30231, "z"), 8, 0.016, 4.89]);
        const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 1]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$16 = 0;
        while (true) {
          const _$2 = _tmp$16;
          if (_$2 < _bind$5) {
            const item_30434 = _bind$6[_$2];
            const _p$50 = "stripe";
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(item_30231, "x");
            const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(item_30434) * _M0FP36vectie14moontown_2dweb6bridge6number(4.02);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_architecture, _p$50, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$51), 0.026, _M0FP36vectie14moontown_2dweb6bridge3get(item_30231, "z"), 0.045, 0.014, 4.9]);
            _tmp$16 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dress_service, [v_architecture, item_30231]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_docks, "assembly"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(3.9);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_workbench, [v_architecture, _p$49, 4.25, 2.02]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_controller, [v_architecture, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_docks, "release"), "x"), 3.66), 4.25]);
    const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_docks, "release"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(4.1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_docks, "release"), "x"), 4.1)]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$5) {
        const item_30687 = _bind$6[_];
        const _p$51 = "column";
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.1);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_architecture, _p$51, item_30687, 1.13, _p$52, 0.23, 2.27, 0.26]);
        const _p$53 = "crate";
        const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.1);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_architecture, _p$53, item_30687, 2.19, _p$54, 0.25, 0.13, 0.31]);
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$51 = "crate";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_docks, "release"), "x");
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.1);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_architecture, _p$51, _tmp$17, 2.28, _p$52, 8.28, 0.18, 0.23]);
    v_instruments.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _p$53 = "calibration";
    const _p$54 = "test";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$53, _p$54]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$18 = 0;
    while (true) {
      const _ = _tmp$18;
      if (_ < _bind$8) {
        const item_30969 = _bind$9[_];
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
        const _tmp$21 = v_stages.val;
        const _p$55 = (v_step) => {
          const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "kind"), item_30969);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$56, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "fixture"));
        };
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "filter", [_p$55]);
        const _p$56 = (v_step) => _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "fixture");
        const v_tools = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "from", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$20, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "map", [_p$56])])])]));
        const _p$57 = (v_fixture, v_index) => {
          const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_docks, _M0FP36vectie14moontown_2dweb6bridge4text(item_30969)), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(3.05);
          const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
          const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tools, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$59) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$61 = _tmp$23 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$60);
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$61) * _M0FP36vectie14moontown_2dweb6bridge6number(1.9);
          v_x.val = _M0FP36vectie14moontown_2dweb6bridge3add(_p$58, _p$62);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_instruments.val, "set", [_M0FP36vectie14moontown_2dweb6bridge3add(item_30969, v_fixture), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_instrument, [v_root.val, v_fixture, v_x.val, 4.25])]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_tools, "forEach", [_p$57]);
        _tmp$18 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_architecture, [v_architecture, v_root.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_architecture, "removeFromParent", []);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_instruments.val, "values", [])])]));
    const _p$55 = (arg_0) => {
      const v_solids = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "solids");
      _M0FP36vectie14moontown_2dweb6bridge4call(v_solids, "updateWorldMatrix", [true, true]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Box3"), []), "setFromObject", [v_solids]);
    };
    const v_walk_obstacles = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "map", [_p$55]);
    const _tmp$20 = v_root.val;
    const _p$56 = "Tracked equipment pallet";
    v_pallet.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [_tmp$20, _p$56, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_docks, "assembly"), "x"), 0, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_docks, "assembly"), "z")]);
    const _tmp$21 = v_pallet.val;
    const _p$57 = "rail";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$21, _p$57, 0, 0.34, 0, 7.6, 0.24, 4.44]);
    const _tmp$22 = v_pallet.val;
    const _p$58 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$22, _p$58, 0, 0.474, 0, 7.6, 0.065, 4.44]);
    v_wheels.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.66);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$59, 2.66]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$11) {
        const item_31754 = _bind$12[_];
        const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.77);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$60, 1.77]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$24 = 0;
        while (true) {
          const _$2 = _tmp$24;
          if (_$2 < _bind$14) {
            const item_31784 = _bind$15[_$2];
            const _tmp$25 = v_pallet.val;
            const _p$61 = "Transport steering bogie";
            const v_steering = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [_tmp$25, _p$61, item_31754, 0.116, item_31784]);
            const _p$62 = "navy";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_steering, _p$62, 0, 0.06, 0, 0.22, 0.127, 0.21]);
            const _p$63 = "Pallet wheel";
            const v_hub = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_steering, _p$63]);
            const _p$64 = "cylinder";
            const _p$65 = "rubber";
            const v_wheel = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [v_hub, _p$64, _p$65, 0, 0, 0, 0.22, 0.083, 0.22]);
            const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_wheel, "rotation");
            const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "x", _p$66);
            const _p$67 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_hub, _p$67, 0.045, 0, 0.045, 0.041, 0.039, 0.013]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_wheels.val, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "steering", _1: v_steering }, { _0: "hub", _1: v_hub }], 2))]);
            _tmp$24 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_system = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_pallet.val, v_serial, 0, 0.51, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_system, "userData"), "serial", v_serial);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_system, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "root")]);
    const _tmp$24 = v_pallet.val;
    const _p$60 = "Equipment serial plate";
    const v_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [_tmp$24, _p$60, 0, 0.31, 1.7]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_serial_plate, [v_label, v_serial]);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$61, 1]);
    const _p$62 = (v_side) => {
      const _tmp$26 = v_pallet.val;
      const _p$63 = "amber";
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(3.72);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$26, _p$63, _p$64, 0.617, 0.14, 0.3, 0.23, 4.1]);
    };
    v_locks.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "map", [_p$62]);
    const _tmp$26 = v_root.val;
    const _p$63 = "amber";
    v_witness.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [_tmp$26, _p$63, 0, 1.61, 4.25, 0.18, 0.12]);
    const _tmp$27 = v_witness.val;
    const _p$64 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_room, "id"))} instrument result`;
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "name", _p$64);
    const _tmp$28 = v_root.val;
    const _p$65 = "head";
    const _p$66 = "amber";
    v_witness_marker.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part, [_tmp$28, _p$65, _p$66, 0, 0, 0, 0.085, 0.085, 0.085]);
    const _tmp$29 = v_witness_marker.val;
    const _p$67 = "Active measurement point";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "name", _p$67);
    v_station_kinds.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "keys", [v_docks]);
    const _tmp$30 = v_station_kinds.val;
    const _p$68 = (v_kind, v_index) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_agent, [v_root.val, v_index, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_docks, _M0FP36vectie14moontown_2dweb6bridge4text(v_kind)), "x"), 2.55), 5.38, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_room, "color"), 6388923, 5016963, 12748624]), _M0FP36vectie14moontown_2dweb6bridge4text(v_index))]);
    v_agents.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "map", [_p$68]);
    v_witnesses.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _tmp$31 = v_stages.val;
    const _p$69 = (_v__, v_index) => {
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4call(v_stages.val, "slice", [_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)]);
      const _p$70 = (v_step) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "installs"), () => _M0FP36vectie14moontown_2dweb6bridge4list([])), "map", [v_find.val]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "flatMap", [_p$70]);
    };
    v_pending_parts.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "map", [_p$69]);
    v_masked_parts.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _tmp$32 = v_stages.val;
    const _p$70 = (v_time, v_index, v_phase) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_settle.val, [v_time, v_index, v_phase]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "root"), "updateWorldMatrix", [true, true]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_checks.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_checkpoint_results, [_tmp$32, _p$70, v_find.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_model, "root")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate.val, [0]);
    const _tmp$33 = { _0: "serial", _1: v_serial };
    const _tmp$34 = { _0: "stages", _1: v_stages.val };
    const _tmp$35 = { _0: "duration", _1: v_duration.val };
    const _tmp$36 = { _0: "animate", _1: v_animate.val };
    const _tmp$37 = { _0: "inspectionAt", _1: v_inspection_at.val };
    const _tmp$38 = { _0: "system", _1: v_system };
    const _tmp$39 = { _0: "pallet", _1: v_pallet.val };
    const _tmp$40 = v_agents.val;
    const _p$71 = (v_agent) => _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "root");
    const _tmp$41 = { _0: "agents", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "map", [_p$71]) };
    const _tmp$42 = { _0: "docks", _1: v_docks };
    const _tmp$43 = { _0: "fixtures", _1: _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_instruments.val, "values", [])])])) };
    const _p$72 = (v_x, v_z) => {
      const _p$73 = (arg_0) => {
        const v_min = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "min");
        const v_max = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "max");
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_min, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
        const _p$75 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _p$74, ">");
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$75, () => {
          const _p$76 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_max, "x"), 0.22), "<");
          return _p$76;
        }), () => {
          const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_min, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
          const _p$77 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, _p$76, ">");
          return _p$77;
        }), () => {
          const _p$76 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_max, "z"), 0.22), "<");
          return _p$76;
        });
      };
      const _p$74 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_walk_obstacles, "some", [_p$73]));
      return _p$74;
    };
    const _tmp$44 = { _0: "canWalk", _1: _p$72 };
    const _tmp$45 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_plan, "references") };
    const _tmp$46 = { _0: "injectFault", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_checks.val, "injectFault") };
    const _tmp$47 = { _0: "repairFault", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_checks.val, "repairFault") };
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(22);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, _tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, _tmp$47, { _0: "walkBounds", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, 22, 2.8, 7.5]) }], 15));
  };
  const v_build_device_workshop = _p$37;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "workshopTools", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "group", _1: v_group }, { _0: "batch_architecture", _1: v_batch_architecture }, { _0: "animate_agent", _1: v_animate_agent }, { _0: "checkpoint_results", _1: v_checkpoint_results }, { _0: "paint", _1: v_paint }, { _0: "box", _1: v_box }, { _0: "workbench", _1: v_workbench }, { _0: "shadow", _1: v_shadow }, { _0: "controller", _1: v_controller }, { _0: "make_agent", _1: v_make_agent }, { _0: "running_datum", _1: v_running_datum }, { _0: "ease", _1: v_ease }, { _0: "disc", _1: v_disc }, { _0: "make_hall", _1: v_make_hall }, { _0: "serial_plate", _1: v_serial_plate }], 15)) }, { _0: "loadManufacturingPlan", _1: v_load_manufacturing_plan }, { _0: "buildDeviceWorkshop", _1: v_build_device_workshop }], 3));
}

const townModule = _M0FP36vectie14moontown_2dweb29equipment__workshop__core__js10initialize({"Rend": townImport0, "applyFixtureFault": townImport1["applyFixtureFault"], "workshopLayout": townImport2["workshopLayout"], "load:./equipment-manufacturing-vacuum.js": () => import("./equipment-manufacturing-vacuum.js"), "load:./equipment-manufacturing-optics.js": () => import("./equipment-manufacturing-optics.js"), "load:./equipment-manufacturing-wet.js": () => import("./equipment-manufacturing-wet.js"), "load:./equipment-manufacturing-package.js": () => import("./equipment-manufacturing-package.js")});
export const workshopTools = townModule["workshopTools"];
export const loadManufacturingPlan = townModule["loadManufacturingPlan"];
export const buildDeviceWorkshop = townModule["buildDeviceWorkshop"];
