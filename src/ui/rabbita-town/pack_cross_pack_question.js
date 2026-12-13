// Generated from src/ui/town-web/pack_cross_pack_question_js/module.mbt by scripts/build-web.mbtx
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
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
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
function _M0FP36vectie14moontown_2dweb31pack__cross__pack__question__js10initialize(bindings) {
  const v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__q_u_e_s_t_i_o_n__r_o_l_e_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_contract = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_key_of = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bounded = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_source_copy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_validate_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_new_question_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_append_question_sources = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_serialize_question_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_parse_question_draft = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_question_source_gaps = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_refresh_question_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_prepare_cross_pack_question = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_attach_cross_pack_question = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_value) => {
    const v_body = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_value, _M0FP36vectie14moontown_2dweb6bridge11null__value, 2]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []);
    const _p$3 = "\n";
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "encode", [_M0FP36vectie14moontown_2dweb6bridge3add(v_body, _p$3)]), "length"), v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t.val, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$5 = "The complete question packet exceeds 128 KiB. Use fewer or shorter observations.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$5]));
    }
    return v_body;
  };
  v_bounded.val = _p$2;
  const _p$3 = (v_source) => {
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_source);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$4, () => {
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_source);
      const _p$6 = "object";
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$5, _p$6);
      return _p$7;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$5 = "Every row needs a captured observation.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$5]));
    }
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "captureSubject"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pack_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "pack_id") }, { _0: "product_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "product_id") }, { _0: "version", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "pack_version") }, { _0: "generated_at", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "captured_generated_at") }], 4)), v_source]);
  };
  v_source_copy.val = _p$3;
  const _p$4 = (v_value) => {
    const v_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$5, () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "contract_id"), v_contract.val);
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "accepted_knowledge"), false);
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "question"), 140]));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "scope"), 2000]));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rejection_test"), 2000]));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rows")]));
      return _p$6;
    }), () => {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rows"), "length"), 12, ">");
      return _p$6;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$6 = "This is not a supported, bounded cross-pack question draft.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$6]));
    }
    const v_seen = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rows");
    const _p$6 = (v_row) => {
      const v_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_row);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
        const _p$8 = "";
        const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_p$8]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v__q_u_e_s_t_i_o_n__r_o_l_e_s.val])])), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "role")]));
        return _p$9;
      }), () => {
        const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "connection"), 2000]));
        return _p$8;
      }), () => {
        const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "conditions"), 2000]));
        return _p$8;
      }))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$8 = "A question row has an invalid role or oversized notes.";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$8]));
      }
      v_source.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_source_copy.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "source")]);
      const v_key = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_key_of.val, [v_source.val]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_seen, "has", [v_key]))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$8 = "A question packet repeats the same pack observation.";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$8]));
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_seen, "add", [v_key]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "source", _1: v_source.val }, { _0: "role", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "role") }, { _0: "connection", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "connection") }, { _0: "conditions", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "conditions") }], 4));
    };
    v_rows.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$6]);
    const v_draft = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "contract_id", _1: v_contract.val }, { _0: "accepted_knowledge", _1: false }, { _0: "question", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "question") }, { _0: "scope", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "scope") }, { _0: "rejection_test", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rejection_test") }, { _0: "rows", _1: v_rows.val }], 6));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bounded.val, [v_draft]);
    return v_draft;
  };
  v_validate_draft.val = _p$4;
  const _p$5 = () => {
    const _tmp = { _0: "contract_id", _1: v_contract.val };
    const _tmp$2 = { _0: "accepted_knowledge", _1: false };
    const _p$6 = "";
    const _tmp$3 = { _0: "question", _1: _p$6 };
    const _p$7 = "";
    const _tmp$4 = { _0: "scope", _1: _p$7 };
    const _p$8 = "";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "rejection_test", _1: _p$8 }, { _0: "rows", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 6));
  };
  v_new_question_draft.val = _p$5;
  const _p$6 = (v_draft, v_sources) => {
    const v_next = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_draft.val, [v_draft]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "rows");
    const _p$7 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_key_of.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "source")]);
    const v_keys = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$7])]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_sources);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_2548 = _bind$3[_];
        const v_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_source_copy.val, [item_2548]);
        const v_key = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_key_of.val, [v_source]);
        const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_keys, "has", [v_key]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "rows");
          const _tmp$5 = { _0: "source", _1: v_source };
          const _p$9 = "";
          const _tmp$6 = { _0: "role", _1: _p$9 };
          const _p$10 = "";
          const _tmp$7 = { _0: "connection", _1: _p$10 };
          const _p$11 = "";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, { _0: "conditions", _1: _p$11 }], 4))]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_keys, "add", [v_key]);
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_draft.val, [v_next]);
  };
  v_append_question_sources.val = _p$6;
  const _p$7 = (v_draft) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bounded.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_draft.val, [v_draft])]);
    const _p$8 = "\n";
    return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp, _p$8);
  };
  v_serialize_question_draft.val = _p$7;
  const _p$8 = (v_body) => {
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_body);
    const _p$10 = "string";
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$9, _p$10);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$11, () => {
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []), "encode", [v_body]), "length"), v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t.val, ">");
      return _p$12;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$12 = "Choose a question JSON file no larger than 128 KiB.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$12]));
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
      const _p$12 = "The question packet is not valid JSON.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$12]));
    }
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_draft.val, [v_value.val]);
  };
  v_parse_question_draft.val = _p$8;
  const _p$9 = (v_draft, v_state) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "rows");
    const _p$10 = (v_row, v_index) => {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assertCurrentSources"), [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "source")]), v_state]);
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([]));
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
        const _Err = _bind;
        const _failure = _Err._0;
        return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "index", _1: v_index }, { _0: "key", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_key_of.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "source")]) }, { _0: "message", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "message"), () => {
          const _p$11 = "Current source cannot be verified.";
          return _p$11;
        }) }], 3))]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "flatMap", [_p$10]);
  };
  v_question_source_gaps.val = _p$9;
  const _p$10 = (v_draft, v_index, v_state) => {
    const v_projections = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_next = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_draft.val, [v_draft]);
    const v_old = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_next, "rows"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "source");
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_old);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$12 = "Choose an existing question row.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$12]));
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections");
    const _p$12 = (v_item) => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_old, "pack_id"));
      return _p$13;
    };
    v_projections.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "filter", [_p$12]);
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_projections.val, "length"), 1);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$13, () => {
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_projections.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "subjects")]));
      return _p$14;
    }))) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$14 = "This source pack has no unambiguous current snapshot. Keep the gap or explicitly remove this row.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$14]));
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_projections.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "subjects");
    const _p$14 = (v_item) => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "subject_ref"), _M0FP36vectie14moontown_2dweb6bridge3get(v_old, "subject_ref"));
      return _p$15;
    };
    const v_matches = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$14]);
    const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_matches, "length"), 1);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$16 = "This observation is missing or ambiguous. Keep the gap or explicitly remove this row.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$16]));
    }
    v_source.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "captureSubject"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_projections.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_matches, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assertCurrentSources"), [_M0FP36vectie14moontown_2dweb6bridge4list([v_source.val]), v_state]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "rows");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4text(v_index);
    const _tmp$5 = { _0: "source", _1: v_source.val };
    const _p$16 = "";
    const _tmp$6 = { _0: "role", _1: _p$16 };
    const _p$17 = "";
    const _tmp$7 = { _0: "connection", _1: _p$17 };
    const _p$18 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, { _0: "conditions", _1: _p$18 }], 4)));
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_draft.val, [v_next]);
  };
  v_refresh_question_source.val = _p$10;
  const _p$11 = (v_draft, v_state) => {
    const v_value = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_validate_draft.val, [v_draft]);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rows"), "length"), 2, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$12, () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rows");
      const _p$13 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "source"), "pack_id");
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$13])]), "size"), 2, "<");
      return _p$14;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$13 = "Combine at least two observations from two distinct packs.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$13]));
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "question"), _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "scope"), _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rejection_test")]);
    const _p$13 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_item, "trim", []);
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "every", [_p$13]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$15 = "Describe the question, scope and observable rejection test.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$15]));
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rows");
    const _p$15 = (v_row) => {
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v__q_u_e_s_t_i_o_n__r_o_l_e_s.val, "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "role")]));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
        const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "connection"), "trim", []));
        return _p$17;
      }), () => {
        const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "conditions"), "trim", []));
        return _p$17;
      });
    };
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "some", [_p$15]))) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$16 = "Label every observation and explain its connection and date or conditions. Write unknown when a condition is not known.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$16]));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_question_source_gaps.val, [v_value, v_state]), "length"))) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$16 = "Unresolved snapshot gaps remain. Review current observations or explicitly remove their rows; no candidate was prepared.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$16]));
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rows");
    const _p$16 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "source")]);
    const v_sources = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$16]);
    const _p$17 = "moontown.cross-pack-question.v1";
    const _tmp$4 = { _0: "contract_id", _1: _p$17 };
    const _tmp$5 = { _0: "accepted_knowledge", _1: false };
    const _tmp$6 = { _0: "question", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "question"), "trim", []) };
    const _tmp$7 = { _0: "scope", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "scope"), "trim", []) };
    const _tmp$8 = { _0: "rejection_test", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rejection_test"), "trim", []) };
    const _p$18 = "Operator-labelled relationships; no inferred consensus, contradiction or pack endorsement.";
    const _tmp$9 = { _0: "interpretation", _1: _p$18 };
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_value, "rows");
    const _p$19 = (v_row) => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pack_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "source"), "pack_id") }, { _0: "subject_ref", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "source"), "subject_ref") }, { _0: "role", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_row, "role") }, { _0: "connection", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "connection"), "trim", []) }, { _0: "conditions", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_row, "conditions"), "trim", []) }], 5));
    const v_review = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "observations", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$19]) }], 7));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bounded.val, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sources", _1: v_sources }, { _0: "review", _1: v_review }], 2))]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "sources", _1: v_sources }, { _0: "review", _1: v_review }], 2));
  };
  v_prepare_cross_pack_question.val = _p$11;
  const _p$12 = (v_candidate, v_review, v_sources) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_review, "contract_id");
    const _p$13 = "moontown.cross-pack-question.v1";
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$13);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$14, () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_review, "accepted_knowledge"), false);
      return _p$15;
    }), () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_review, "observations")]));
      return _p$15;
    }), () => {
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_review, "observations"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_sources, "length"));
      return _p$15;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
      const _p$15 = (v_source) => _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "pack_id");
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(v_sources, "map", [_p$15])]), "size"), 2, "<");
      return _p$16;
    }), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_review, "observations");
      const _p$15 = (v_row, v_index) => {
        const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_key_of.val, [v_row]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_key_of.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, _M0FP36vectie14moontown_2dweb6bridge4text(v_index))]));
        return _p$16;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "some", [_p$15]);
    }))) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$15 = "The cross-pack question does not match the selected candidate sources.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$15]));
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_candidate, "domain_payload"), "moontown_source_context"), "cross_pack_question", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [v_review]));
    return v_candidate;
  };
  v_attach_cross_pack_question.val = _p$12;
  const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(128) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
  v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t.val = _p$13;
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _p$14 = "supports";
  const _p$15 = "challenges";
  const _p$16 = "context";
  v__q_u_e_s_t_i_o_n__r_o_l_e_s.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "freeze", [_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15, _p$16])]);
  const _p$17 = "moontown.cross-pack-question-draft.v1";
  v_contract.val = _p$17;
  const _p$18 = (v_value, v_max) => {
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_value);
    const _p$20 = "string";
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$19, _p$20);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "length"), v_max, "<=");
      return _p$22;
    });
  };
  v_text.val = _p$18;
  const _p$19 = (v_source) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "subjectKey"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "subject_ref")]);
  v_key_of.val = _p$19;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "QUESTION_PACKET_LIMIT", _1: v__q_u_e_s_t_i_o_n__p_a_c_k_e_t__l_i_m_i_t.val }, { _0: "QUESTION_ROLES", _1: v__q_u_e_s_t_i_o_n__r_o_l_e_s.val }, { _0: "newQuestionDraft", _1: v_new_question_draft.val }, { _0: "appendQuestionSources", _1: v_append_question_sources.val }, { _0: "serializeQuestionDraft", _1: v_serialize_question_draft.val }, { _0: "parseQuestionDraft", _1: v_parse_question_draft.val }, { _0: "questionSourceGaps", _1: v_question_source_gaps.val }, { _0: "refreshQuestionSource", _1: v_refresh_question_source.val }, { _0: "prepareCrossPackQuestion", _1: v_prepare_cross_pack_question.val }, { _0: "attachCrossPackQuestion", _1: v_attach_cross_pack_question.val }], 10));
}

const townModule = _M0FP36vectie14moontown_2dweb31pack__cross__pack__question__js10initialize({"captureSubject": townImport0["captureSubject"], "subjectKey": townImport0["subjectKey"], "assertCurrentSources": townImport0["assertCurrentSources"]});
export const QUESTION_PACKET_LIMIT = townModule["QUESTION_PACKET_LIMIT"];
export const QUESTION_ROLES = townModule["QUESTION_ROLES"];
export const newQuestionDraft = townModule["newQuestionDraft"];
export const appendQuestionSources = townModule["appendQuestionSources"];
export const serializeQuestionDraft = townModule["serializeQuestionDraft"];
export const parseQuestionDraft = townModule["parseQuestionDraft"];
export const questionSourceGaps = townModule["questionSourceGaps"];
export const refreshQuestionSource = townModule["refreshQuestionSource"];
export const prepareCrossPackQuestion = townModule["prepareCrossPackQuestion"];
export const attachCrossPackQuestion = townModule["attachCrossPackQuestion"];
