// Generated from src/ui/town-web/pack_observation_changes_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./pack_candidate_sources.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
function _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(param0) {
  this.val = param0;
}
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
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
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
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
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind = res.val;
  if (_bind.$tag === 1) {
    const _Ok = _bind;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGORP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGORP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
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
function _M0FP36vectie14moontown_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(item, "call")) ? "function" : "object";
}
function _M0FP36vectie14moontown_2dweb6bridge7attempt(action) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGORP319moonbit_2dcommunity7rabbita2js5ValueE(() => {
        const _p$2 = action();
        return _p$2;
      }, undefined);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        result = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Error_ = _try_err;
    const _cause = _Error_._0;
    return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE3Err(_cause);
  }
  return new _M0DTPB6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE2Ok(result);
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
function _M0FP36vectie14moontown_2dweb30pack__observation__changes__js10initialize(bindings) {
  const v__b_a_s_e_l_i_n_e__l_i_m_i_t_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_contract = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fields = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_order = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_key_of = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bounded = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pack_copy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_validated = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_check_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_current_pack = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_capture_observation_baseline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_serialize_observation_baseline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_parse_observation_baseline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_compare_observation_baseline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_prepare_observation_changes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_attach_observation_changes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_value) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_value, _M0FP36vectie14moontown_2dweb6bridge11null__value, 2]);
    const _p$3 = "\n";
    const v_body = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp, _p$3);
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []), "encode", [v_body]), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "bytes"), ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$5 = "The complete baseline exceeds 1 MiB. Select fewer packs; no partial baseline was saved.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$5]));
    }
    return v_body;
  };
  v_bounded.val = _p$2;
  const _p$3 = (v_value) => {
    const v_subjects = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$4, () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "pack_id"), 256]));
      return _p$5;
    }), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "product_id"), 256]));
      return _p$5;
    }), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "version"), 100]));
      return _p$5;
    }), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "generated_at"), 100]));
      return _p$5;
    }), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "subjects")]));
      return _p$5;
    }), () => {
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "subjects"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "subjects"), ">");
      return _p$5;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$5 = "Pack metadata or observations are missing or oversized.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$5]));
    }
    const v_seen = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "subjects");
    const _p$5 = (v_subject) => {
      const v_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "captureSubject"), [v_value, v_subject]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_seen, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "subject_ref")]))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$6 = "Pack observation identities are ambiguous.";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$6]));
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_seen, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "subject_ref")]);
      return v_source;
    };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$5]);
    const _p$6 = (v_a, v_b) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_order.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "subject_ref"), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "subject_ref")]);
    v_subjects.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "sort", [_p$6]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pack_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "pack_id") }, { _0: "product_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "product_id") }, { _0: "version", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "version") }, { _0: "generated_at", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "generated_at") }, { _0: "subjects", _1: v_subjects.val }], 5));
  };
  v_pack_copy.val = _p$3;
  const _p$4 = (v_value) => {
    const v_packs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$5, () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "contract_id"), v_contract.val);
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "accepted_knowledge"), false);
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "label"), 140]));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "saved_at"), 100]));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "packs")]));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "packs"), "length"));
      return _p$6;
    }), () => {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "packs"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "packs"), ">");
      return _p$6;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$6 = "Choose a supported observation baseline with one to 128 packs and a label.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$6]));
    }
    const v_seen = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "packs");
    const _p$6 = (v_pack) => {
      const v_copy = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pack_copy.val, [v_pack]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_seen, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_copy, "pack_id")]))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$7 = "The baseline repeats a pack identity.";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$7]));
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_seen, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_copy, "pack_id")]);
      return v_copy;
    };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$6]);
    const _p$7 = (v_a, v_b) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_order.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "pack_id")]);
    v_packs.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "sort", [_p$7]);
    const _tmp$3 = v_packs.val;
    const _p$8 = (v_n, v_pack) => _M0FP36vectie14moontown_2dweb6bridge3add(v_n, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "subjects"), "length"));
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "reduce", [_p$8, 0]), _M0FP36vectie14moontown_2dweb6bridge3get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "subjects"), ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$10 = "A baseline is limited to 1,000 observations; no subset was used.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$10]));
    }
    const v_result = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: v_contract.val }, { _0: "accepted_knowledge", _1: false }, { _0: "label", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "label") }, { _0: "saved_at", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "saved_at") }, { _0: "packs", _1: v_packs.val }], 5));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bounded.val, [v_result]);
    return v_result;
  };
  v_validated.val = _p$4;
  const _p$5 = (v_state) => {
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_state);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "capabilities"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "lifecycles")]);
      const _p$7 = (v_items) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_items]), () => {
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_items, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "packs"), "<=");
        return _p$8;
      });
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "every", [_p$7]));
      return _p$8;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$7 = "Comparison needs a bounded Pack Bridge snapshot of at most 128 packs.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$7]));
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections");
    const _p$7 = (v_n, v_pack) => _M0FP36vectie14moontown_2dweb6bridge3add(v_n, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "subjects")])) ? _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pack, "subjects"), "length") : 0);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "reduce", [_p$7, 0]), _M0FP36vectie14moontown_2dweb6bridge3get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "subjects"), ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$9 = "Comparison is limited to 1,000 current observations; no partial scan was used.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$9]));
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_check_state.val = _p$5;
  const _p$6 = (v_state, v_id) => {
    const v_projections = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_capabilities = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lifecycles = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections");
    const _p$7 = (v_p) => {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "pack_id"), v_id);
      return _p$8;
    };
    v_projections.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "filter", [_p$7]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "capabilities");
    const _p$8 = (v_p) => {
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "pack_id"), v_id);
      return _p$9;
    };
    v_capabilities.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$8]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "lifecycles");
    const _p$9 = (v_p) => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "pack_id"), v_id);
      return _p$10;
    };
    v_lifecycles.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$9]);
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_projections.val, "length"), 1);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_capabilities.val, "length"), 1);
      return _p$11;
    }), () => {
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_lifecycles.val, "length"), 1);
      return _p$11;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_lifecycles.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "stage");
      const _p$11 = "projecting";
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$11);
      return _p$12;
    }))) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$11 = "No single active, projecting snapshot is available. Absence of observations is unknown.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$11]));
    }
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pack_copy.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_projections.val, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
  };
  v_current_pack.val = _p$6;
  const _p$7 = (v_state, v_selected_packs, v_label, arg_3) => {
    const v_saved_at = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), []), "toISOString", []));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_check_state.val, [v_state]);
    const v_ids = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_selected_packs])]));
    const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_ids, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [v_ids]), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_ids, "length"));
      return _p$9;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$9 = "Select at least one distinct pack for the baseline.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$9]));
    }
    const _tmp = v_validated.val;
    const _tmp$2 = { _0: "contract_id", _1: v_contract.val };
    const _tmp$3 = { _0: "accepted_knowledge", _1: false };
    const _tmp$4 = { _0: "label", _1: v_label };
    const _tmp$5 = { _0: "saved_at", _1: v_saved_at };
    const _p$9 = (v_id) => {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_pack.val, [v_state, v_id])));
      if (_bind.$tag === 1) {
        const _Ok = _bind;
        const _x = _Ok._0;
        if (_x.$tag === 1) {
          const _Some = _x;
          const _result = _Some._0;
          return _result;
        }
      } else {
        const _Err = _bind;
        const _failure = _Err._0;
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$10 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_id)}: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"))} Narrow the selected layers or repair the pack before saving.`;
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$10]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "packs", _1: _M0FP36vectie14moontown_2dweb6bridge4call(v_ids, "map", [_p$9]) }], 5))]);
  };
  v_capture_observation_baseline.val = _p$7;
  const _p$8 = (v_baseline) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bounded.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_validated.val, [v_baseline])]);
  v_serialize_observation_baseline.val = _p$8;
  const _p$9 = (v_body) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_body);
    const _p$11 = "string";
    const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$10, _p$11);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []), "encode", [v_body]), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "bytes"), ">");
      return _p$13;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$13 = "Choose a baseline JSON file no larger than 1 MiB.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$13]));
    }
    const v_value = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      v_value.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "parse", [v_body]);
      v_value.val;
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    });
    if (_bind.$tag === 1) {
      const _Ok = _bind;
      const _x = _Ok._0;
      if (_x.$tag === 1) {
        const _Some = _x;
        const _result = _Some._0;
        return _result;
      }
    } else {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$13 = "The baseline file is not valid JSON.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$13]));
    }
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validated.val, [v_value.val]);
  };
  v_parse_observation_baseline.val = _p$9;
  const _p$10 = (v_input, v_state) => {
    const v_baseline = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validated.val, [v_input]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_check_state.val, [v_state]);
    const v_rows = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_gaps = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_current_bytes = 0;
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_baseline, "packs"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_4894 = _bind$3[_];
        _L: {
          const v_current = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
            v_current.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_pack.val, [v_state, _M0FP36vectie14moontown_2dweb6bridge3get(item_4894, "pack_id")]);
            v_current.val;
            const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "product_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_4894, "product_id"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
              const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
              const _p$12 = "The product identity changed. Save a separate baseline after inspecting the replacement.";
              return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$12])));
            }
            return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
          });
          if (_bind$4.$tag === 1) {
            const _Ok = _bind$4;
            const _x = _Ok._0;
            if (_x.$tag === 1) {
              const _Some = _x;
              const _result = _Some._0;
              return _result;
            }
          } else {
            const _Err = _bind$4;
            const _failure = _Err._0;
            _M0FP36vectie14moontown_2dweb6bridge4call(v_gaps, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pack_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_4894, "pack_id") }, { _0: "message", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message") }, { _0: "previous", _1: item_4894 }], 3))]);
            break _L;
          }
          v_current_bytes = _M0FP36vectie14moontown_2dweb6bridge3add(v_current_bytes, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []), "encode", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_current.val])]), "length"));
          v_current_bytes;
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_current_bytes, _M0FP36vectie14moontown_2dweb6bridge3get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "bytes"), ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
            const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
            const _p$12 = "Current comparison scope exceeds 1 MiB of normalized observations; no partial comparison was used.";
            return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$12]));
          }
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(item_4894, "subjects");
          const _p$12 = (v_source) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "subject_ref"), v_source]);
          const v_old = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$12])]);
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_current.val, "subjects");
          const _p$13 = (v_source) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "subject_ref"), v_source]);
          const v_now = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$13])]);
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_old, "keys", [])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_now, "keys", [])])]))])])])), "sort", [v_order.val]));
          const _bind$6 = _bind$5.len;
          const _bind$7 = _bind$5.buf;
          let _tmp$6 = 0;
          while (true) {
            const _$2 = _tmp$6;
            if (_$2 < _bind$6) {
              const item_5710 = _bind$7[_$2];
              const v_before = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_old, "get", [item_5710]), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
              const v_after = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_now, "get", [item_5710]), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
              let v_changed_fields;
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_before, () => v_after))) {
                const _tmp$7 = v_fields.val;
                const _p$14 = (v_field) => {
                  const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_before, _M0FP36vectie14moontown_2dweb6bridge4text(v_field))]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_after, _M0FP36vectie14moontown_2dweb6bridge4text(v_field))]));
                  return _p$15;
                };
                v_changed_fields = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "filter", [_p$14]);
              } else {
                v_changed_fields = _M0FP36vectie14moontown_2dweb6bridge4list([]);
              }
              let v_status;
              const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_before);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
                const _p$15 = "newly-projected";
                v_status = _p$15;
              } else {
                const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_after);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
                  const _p$16 = "no-longer-projected";
                  v_status = _p$16;
                } else {
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_changed_fields, "length"))) {
                    const _p$16 = "changed";
                    v_status = _p$16;
                  } else {
                    const _p$16 = "unchanged";
                    v_status = _p$16;
                  }
                }
              }
              _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "key", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "subjectKey"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_4894, "pack_id"), item_5710]) }, { _0: "status", _1: v_status }, { _0: "changed_fields", _1: v_changed_fields }, { _0: "before", _1: v_before }, { _0: "after", _1: v_after }], 5))]);
              _tmp$6 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$11 = "moontown.pack-observation-comparison.v1";
    const _tmp$2 = { _0: "contract_id", _1: _p$11 };
    const _tmp$3 = { _0: "accepted_knowledge", _1: false };
    const _tmp$4 = { _0: "label", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_baseline, "label") };
    const _tmp$5 = { _0: "saved_at", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_baseline, "saved_at") };
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_baseline, "packs");
    const _p$12 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "pack_id");
    const _tmp$7 = { _0: "scope_pack_ids", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$12]) };
    const _p$13 = "Exact projected-field comparison within saved pack scope. Publisher timestamps alone are ignored. Not semantic importance, verified evidence bytes, removed knowledge or pack endorsement.";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$7, { _0: "interpretation", _1: _p$13 }, { _0: "rows", _1: v_rows }, { _0: "gaps", _1: v_gaps }], 8));
  };
  v_compare_observation_baseline.val = _p$10;
  const _p$11 = (v_baseline, v_state, v_selected_keys) => {
    const v_comparison = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_compare_observation_baseline.val, [v_baseline, v_state]);
    const v_keys = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_selected_keys])]));
    const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_keys, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_keys, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val, "selected"), ">");
      return _p$13;
    }), () => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [v_keys]), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_keys, "length"));
      return _p$13;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$13 = "Select one to twelve distinct new or changed observations.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$13]));
    }
    const _p$13 = (v_key) => {
      const v_row = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_comparison, "rows");
      const _p$14 = (v_row$2) => {
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_row$2, "key"), v_key);
        return _p$15;
      };
      v_row.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "find", [_p$14]);
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_row.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$15, () => {
        const _p$16 = "changed";
        const _p$17 = "newly-projected";
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row.val, "status")]));
        return _p$18;
      }))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$16 = "A selected change is no longer available. Inspect the refreshed comparison and select it again.";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$16]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [v_row.val]);
    };
    const v_changes = _M0FP36vectie14moontown_2dweb6bridge4call(v_keys, "map", [_p$13]);
    const _p$14 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "after")]);
    const v_sources = _M0FP36vectie14moontown_2dweb6bridge4call(v_changes, "map", [_p$14]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assertCurrentSources"), [v_sources, v_state]);
    const _p$15 = "moontown.observation-change-review.v1";
    const _tmp = { _0: "contract_id", _1: _p$15 };
    const _tmp$2 = { _0: "accepted_knowledge", _1: false };
    const _tmp$3 = { _0: "baseline_label", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_comparison, "label") };
    const _tmp$4 = { _0: "baseline_saved_at", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_comparison, "saved_at") };
    const _tmp$5 = { _0: "scope_pack_ids", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_comparison, "scope_pack_ids") };
    const _tmp$6 = { _0: "interpretation", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_comparison, "interpretation") };
    const _tmp$7 = { _0: "selected_changes", _1: v_changes };
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_comparison, "rows");
    const _p$16 = (v_row) => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "status");
      const _p$17 = "unchanged";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$17);
      return _p$18;
    };
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "filter", [_p$16]), "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_changes, "length"));
    const _tmp$9 = { _0: "omitted_change_count", _1: _p$17 };
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_comparison, "gaps");
    const _p$18 = (arg_0) => {
      const v_pack_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "pack_id");
      const v_message = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "message");
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pack_id", _1: v_pack_id }, { _0: "message", _1: v_message }], 2));
    };
    const v_review = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$9, { _0: "gaps", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$18]) }], 9));
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sources", _1: v_sources }, { _0: "review", _1: v_review }], 2));
  };
  v_prepare_observation_changes.val = _p$11;
  const _p$12 = (v_candidate, v_review, v_sources) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_review, "contract_id");
    const _p$13 = "moontown.observation-change-review.v1";
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$13);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$14, () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_review, "accepted_knowledge"), false);
      return _p$15;
    }), () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_review, "selected_changes")]));
      return _p$15;
    }), () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_review, "selected_changes"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_sources, "length"));
      return _p$15;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_review, "selected_changes");
      const _p$15 = (v_row, v_i) => {
        const _p$16 = "changed";
        const _p$17 = "newly-projected";
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "status")]));
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
          const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "after"));
          return _p$19;
        }), () => {
          const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "key"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_key_of.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))]));
          return _p$19;
        }), () => {
          const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "after")]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))]));
          return _p$19;
        });
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "some", [_p$15]);
    }))) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$15 = "The change review does not match the selected candidate observations.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$15]));
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_candidate, "domain_payload"), "moontown_source_context"), "observation_changes", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [v_review]));
    return v_candidate;
  };
  v_attach_observation_changes.val = _p$12;
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _tmp$2 = { _0: "packs", _1: 128 };
  const _tmp$3 = { _0: "subjects", _1: 1000 };
  const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(1024) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
  v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "freeze", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, { _0: "bytes", _1: _p$13 }, { _0: "selected", _1: 12 }], 4))]);
  const _p$14 = "moontown.pack-observation-baseline.v1";
  v_contract.val = _p$14;
  const _p$15 = "pack_version";
  const _p$16 = "schema_id";
  const _p$17 = "title";
  const _p$18 = "summary";
  const _p$19 = "lifecycle_state";
  const _p$20 = "evidence_refs";
  v_fields.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18, _p$19, _p$20]);
  const _p$21 = (v_value, v_max) => {
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_value);
    const _p$23 = "string";
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$22, _p$23);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$24, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_value, "trim", [])), () => {
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "length"), v_max, "<=");
      return _p$25;
    });
  };
  v_text.val = _p$21;
  const _p$22 = (v_a, v_b) => {
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_a, v_b, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      return _p$24;
    } else {
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_a, v_b, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
        return 1;
      } else {
        return 0;
      }
    }
  };
  v_order.val = _p$22;
  const _p$23 = (v_source) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "subjectKey"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "subject_ref")]);
  v_key_of.val = _p$23;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "BASELINE_LIMITS", _1: v__b_a_s_e_l_i_n_e__l_i_m_i_t_s.val }, { _0: "captureObservationBaseline", _1: v_capture_observation_baseline.val }, { _0: "serializeObservationBaseline", _1: v_serialize_observation_baseline.val }, { _0: "parseObservationBaseline", _1: v_parse_observation_baseline.val }, { _0: "compareObservationBaseline", _1: v_compare_observation_baseline.val }, { _0: "prepareObservationChanges", _1: v_prepare_observation_changes.val }, { _0: "attachObservationChanges", _1: v_attach_observation_changes.val }], 7));
}

const townModule = _M0FP36vectie14moontown_2dweb30pack__observation__changes__js10initialize({"captureSubject": townImport0["captureSubject"], "subjectKey": townImport0["subjectKey"], "assertCurrentSources": townImport0["assertCurrentSources"]});
export const BASELINE_LIMITS = townModule["BASELINE_LIMITS"];
export const captureObservationBaseline = townModule["captureObservationBaseline"];
export const serializeObservationBaseline = townModule["serializeObservationBaseline"];
export const parseObservationBaseline = townModule["parseObservationBaseline"];
export const compareObservationBaseline = townModule["compareObservationBaseline"];
export const prepareObservationChanges = townModule["prepareObservationChanges"];
export const attachObservationChanges = townModule["attachObservationChanges"];
