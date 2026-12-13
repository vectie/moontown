// Generated from src/ui/town-web/miniapp_run_inbox_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:crypto"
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
function _M0FP36vectie14moontown_2dweb24miniapp__run__inbox__mjs10initialize(bindings) {
  const v_hash = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__m_a_x__b_y_t_e_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_failure = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_visible = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_compare_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pick = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_run_fields = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_building_fields = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_thread_fields = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_integer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_valid_time = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_qualification = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_index_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_selected_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_age_of = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_response = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_run_inbox = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspect_run = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_state, v_keys) => {
    const v_result = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_keys);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_1502 = _bind$3[_];
        const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(item_1502))]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$3, () => {
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(item_1502)), "length"), 20000, ">");
          return _p$4;
        }))) {
          const _tmp$2 = { _0: "status", _1: 413 };
          const _p$4 = "inbox-state-scan-limit";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "reason", _1: _p$4 }], 2)));
        }
        const v_records = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(item_1502)));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_1685 = _bind$6[_$2];
            const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(item_1685);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$4, () => {
              const _p$5 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(item_1685, "id"));
              const _p$6 = "string";
              const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$5, _p$6);
              return _p$7;
            }), () => {
              const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_1685, "id"));
              return _p$5;
            }), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_records, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_1685, "id")])))) {
              const _tmp$3 = { _0: "status", _1: 409 };
              const _p$5 = "ambiguous-state-records";
              return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "reason", _1: _p$5 }], 2)));
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_records, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_1685, "id"), item_1685]);
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_result, _M0FP36vectie14moontown_2dweb6bridge4text(item_1502), v_records);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_result;
  };
  v_index_state.val = _p$2;
  const _p$3 = (v_run, v_building, v_threads) => {
    const v_thread = _M0FP36vectie14moontown_2dweb6bridge4call(v_threads, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "threadId")]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_thread, () => {
      const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_thread, "buildingId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "id"));
      return _p$4;
    }))) {
      const _tmp = { _0: "status", _1: 409 };
      const _p$4 = "inconsistent-conversation-links";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "reason", _1: _p$4 }], 2)));
    }
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "status"));
    const _p$5 = "string";
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$4, _p$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "status"));
      return _p$7;
    }))) {
      const _tmp = { _0: "status", _1: 409 };
      const _p$7 = "invalid-run-status";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "reason", _1: _p$7 }], 2)));
    }
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "building", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pick.val, [v_building, v_building_fields.val]) }, { _0: "run", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pick.val, [v_run, v_run_fields.val]) }, { _0: "thread", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(v_thread) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pick.val, [v_thread, v_thread_fields.val]) : _M0FP36vectie14moontown_2dweb6bridge11null__value }], 3));
  };
  v_selected_source.val = _p$3;
  const _p$4 = (v_run, v_as_of_ms) => {
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_time.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "updatedAtMs")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
      const _tmp = { _0: "ageMs", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value };
      const _p$6 = "unknown";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "timestampState", _1: _p$6 }], 2));
    }
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "updatedAtMs"), v_as_of_ms, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      const _tmp = { _0: "ageMs", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value };
      const _p$7 = "after-as-of";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "timestampState", _1: _p$7 }], 2));
    }
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_as_of_ms) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "updatedAtMs"));
    const _tmp = { _0: "ageMs", _1: _p$7 };
    const _p$8 = "known";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "timestampState", _1: _p$8 }], 2));
  };
  v_age_of.val = _p$4;
  const _p$5 = (v_body) => {
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "byteLength", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_body])]), v__m_a_x__b_y_t_e_s.val, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      const _tmp = v_failure.val;
      const _p$7 = "inbox-output-byte-limit";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [413, _p$7]);
    }
    const _tmp = { _0: "status", _1: 200 };
    const _tmp$2 = { _0: "body", _1: v_body };
    const _p$7 = "no-store";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cache-control", _1: _p$7 }], 1)) }], 3));
  };
  v_response.val = _p$5;
  const _p$6 = (v_state, v_user_id, arg_2, arg_3) => {
    const v_params = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), []));
    const v_now_ms = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []));
    const _p$7 = "status";
    const v_status = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$7]), () => {
      const _p$8 = "attention";
      return _p$8;
    });
    const _p$8 = "owner";
    const v_owner = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$8]), () => {
      const _p$9 = "all";
      return _p$9;
    });
    const _p$9 = "buildingId";
    const v_building_id = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$9]);
    const _tmp = v_integer.val;
    const _p$10 = "asOfMs";
    const v_as_of_ms = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_params, _p$10, v_now_ms]);
    const _tmp$2 = v_integer.val;
    const _p$11 = "minAgeMs";
    const v_min_age_ms = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_params, _p$11, _M0FP36vectie14moontown_2dweb6bridge11null__value]);
    const _tmp$3 = v_integer.val;
    const _p$12 = "offset";
    const v_offset = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_params, _p$12, 0]);
    const _tmp$4 = v_integer.val;
    const _p$13 = "limit";
    const v_limit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_params, _p$13, 50]);
    const _p$14 = "attention";
    const _p$15 = "waiting_review";
    const _p$16 = "failed";
    const _p$17 = "pending";
    const _p$18 = "running";
    const _p$19 = "done";
    const _p$20 = "cancelled";
    const _p$21 = "all";
    const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15, _p$16, _p$17, _p$18, _p$19, _p$20, _p$21]), "includes", [v_status]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
      const _p$23 = "all";
      const _p$24 = "mine";
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24]), "includes", [v_owner]));
      return _p$25;
    }), () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_time.val, [v_as_of_ms]));
      return _p$23;
    }), () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_min_age_ms, _M0FP36vectie14moontown_2dweb6bridge11null__value);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$23, () => {
        const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_time.val, [v_min_age_ms]));
        return _p$24;
      });
    }), () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_time.val, [v_offset]));
      return _p$23;
    }), () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_time.val, [v_limit]));
      return _p$23;
    }), () => {
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_limit, 1, "<");
      return _p$23;
    }), () => {
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_limit, 100, ">");
      return _p$23;
    }))) {
      const _tmp$5 = v_failure.val;
      const _p$23 = "invalid-inbox-options";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [400, _p$23]);
    }
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_offset, 0, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$23, () => {
      const _p$24 = "expectedDigest";
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "has", [_p$24]));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$25, () => {
        const _p$26 = "asOfMs";
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "has", [_p$26]));
        return _p$27;
      });
    }))) {
      const _tmp$5 = v_failure.val;
      const _p$24 = "page-source-digest-and-as-of-required";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [400, _p$24]);
    }
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      const v_buildings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$5 = v_index_state.val;
      const _p$24 = "buildings";
      const _p$25 = "threads";
      const _p$26 = "runs";
      const v_indexes = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_state, _M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25, _p$26])]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
      const _p$27 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_visible.val, [v_item, v_user_id]), () => {
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_building_id, _M0FP36vectie14moontown_2dweb6bridge11null__value);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$28, () => {
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_building_id);
          return _p$29;
        });
      });
      v_buildings.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "filter", [_p$27]);
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_building_id, _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => {
        const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_buildings.val, "length"));
        return _p$29;
      }))) {
        const _tmp$7 = v_failure.val;
        const _p$29 = "building-not-visible";
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [404, _p$29]));
      }
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
      const _tmp$8 = v_buildings.val;
      const _p$29 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_item]);
      const v_building_map = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$29])]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "runs");
      const _p$30 = (v_run) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(v_building_map, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "buildingId")]), () => {
        const _p$31 = "all";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_owner, _p$31);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$32, () => {
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "userId"), v_user_id);
          return _p$33;
        });
      });
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "filter", [_p$30]);
      const _p$31 = (v_run) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_selected_source.val, [v_run, _M0FP36vectie14moontown_2dweb6bridge4call(v_building_map, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "buildingId")]), _M0FP36vectie14moontown_2dweb6bridge3get(v_indexes, "threads")]);
      const v_sources = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$31]);
      const _p$32 = (v_a, v_b) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_compare_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "run"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "run"), "id")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sources, "sort", [_p$32]);
      const v_filters = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: v_status }, { _0: "owner", _1: v_owner }, { _0: "buildingId", _1: v_building_id }, { _0: "asOfMs", _1: v_as_of_ms }, { _0: "minAgeMs", _1: v_min_age_ms }], 5));
      const v_source = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "userId", _1: v_user_id }, { _0: "filters", _1: v_filters }, { _0: "sources", _1: v_sources }], 3));
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "byteLength", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_source])]), v__m_a_x__b_y_t_e_s.val, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        const _tmp$11 = v_failure.val;
        const _p$34 = "inbox-source-byte-limit";
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [413, _p$34]));
      }
      const v_source_digest = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hash.val, [v_source]);
      const _p$34 = "expectedDigest";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "has", [_p$34]), () => {
        const _p$35 = "expectedDigest";
        const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$35]), v_source_digest);
        return _p$36;
      }))) {
        const _tmp$11 = v_failure.val;
        const _p$35 = "inbox-source-changed";
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [409, _p$35]));
      }
      const _p$35 = (v_source$2) => {
        const object_5086 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5086, v_source$2]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5086, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_age_of.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_source$2, "run"), v_as_of_ms])]);
        return object_5086;
      };
      const v_candidates = _M0FP36vectie14moontown_2dweb6bridge4call(v_sources, "map", [_p$35]);
      const _p$36 = (v_item) => {
        const _p$37 = "all";
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_status, _p$37);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$38, () => {
          const _p$39 = "attention";
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_status, _p$39);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
            const _p$41 = "waiting_review";
            const _p$42 = "failed";
            return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "run"), "status")]);
          } else {
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "run"), "status"), v_status);
            return _p$41;
          }
        }), () => {
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_min_age_ms, _M0FP36vectie14moontown_2dweb6bridge11null__value);
          return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$39, () => {
            const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "ageMs"), _M0FP36vectie14moontown_2dweb6bridge11null__value);
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$40, () => {
              const _p$41 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "ageMs"), v_min_age_ms, ">=");
              return _p$41;
            });
          });
        });
      };
      const v_matches = _M0FP36vectie14moontown_2dweb6bridge4call(v_candidates, "filter", [_p$36]);
      const _p$37 = (v_a, v_b) => {
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "ageMs"), _M0FP36vectie14moontown_2dweb6bridge11null__value);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38);
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "ageMs"), _M0FP36vectie14moontown_2dweb6bridge11null__value);
        const _p$40 = _tmp$11 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$39);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$40, () => {
          const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "ageMs"), _M0FP36vectie14moontown_2dweb6bridge11null__value);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$41, () => {
            const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "ageMs"), _M0FP36vectie14moontown_2dweb6bridge11null__value);
            return _p$42;
          }))) {
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "ageMs")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "ageMs"));
            return _p$42;
          } else {
            return 0;
          }
        }), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_compare_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "run"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "run"), "id")]));
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_matches, "sort", [_p$37]);
      const v_counts = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
      const v_groups = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
      const _bind$2 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_candidates);
      const _bind$3 = _bind$2.len;
      const _bind$4 = _bind$2.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$3) {
          const item_5630 = _bind$4[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(v_counts, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_5630, "run"), "status"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_counts, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_5630, "run"), "status")]), () => 0), 1)]);
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_matches);
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$6) {
          const item_5734 = _bind$7[_];
          const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_5734, "building"), "id")]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_5734, "building"), "id"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildingId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_5734, "building"), "id") }, { _0: "buildingTitle", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_5734, "building"), "title") }, { _0: "count", _1: 0 }, { _0: "oldestAgeMs", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }, { _0: "unknownTimestampCount", _1: 0 }, { _0: "afterAsOfCount", _1: 0 }], 6))]);
          }
          const v_group = _M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_5734, "building"), "id")]);
          _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "count");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_group, "count", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "count"), 1));
          const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_5734, "ageMs"), _M0FP36vectie14moontown_2dweb6bridge11null__value);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
            _M0FP36vectie14moontown_2dweb6bridge3put(v_group, "oldestAgeMs", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "oldestAgeMs"), () => 0), _M0FP36vectie14moontown_2dweb6bridge3get(item_5734, "ageMs")]));
          }
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(item_5734, "timestampState");
          const _p$40 = "unknown";
          const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$40);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
            _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "unknownTimestampCount");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_group, "unknownTimestampCount", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "unknownTimestampCount"), 1));
          }
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(item_5734, "timestampState");
          const _p$42 = "after-as-of";
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$42);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
            _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "afterAsOfCount");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_group, "afterAsOfCount", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "afterAsOfCount"), 1));
          }
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(v_matches, "slice", [v_offset, _M0FP36vectie14moontown_2dweb6bridge3add(v_offset, v_limit)]);
      const _p$38 = (arg_0) => {
        const v_building = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "building");
        const v_run = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "run");
        const v_thread = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "thread");
        const v_age_ms = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "ageMs");
        const v_timestamp_state = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "timestampState");
        const v_run_digest = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hash.val, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "building", _1: v_building }, { _0: "run", _1: v_run }, { _0: "thread", _1: v_thread }], 3))]);
        const _tmp$14 = { _0: "run", _1: v_run };
        const _tmp$15 = { _0: "building", _1: v_building };
        const _tmp$16 = { _0: "thread", _1: v_thread };
        const _tmp$17 = { _0: "ageMs", _1: v_age_ms };
        const _tmp$18 = { _0: "timestampState", _1: v_timestamp_state };
        const _tmp$19 = { _0: "runDigest", _1: v_run_digest };
        const _p$39 = `/miniapp/runs/inspect?${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "runId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_run, "id") }, { _0: "expectedRunDigest", _1: v_run_digest }], 2))]))}`;
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, { _0: "inspectPath", _1: _p$39 }], 7));
      };
      const v_results = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "map", [_p$38]);
      let v_next_offset;
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_offset, _M0FP36vectie14moontown_2dweb6bridge3get(v_results, "length")), _M0FP36vectie14moontown_2dweb6bridge3get(v_matches, "length"), "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        v_next_offset = _M0FP36vectie14moontown_2dweb6bridge3add(v_offset, _M0FP36vectie14moontown_2dweb6bridge3get(v_results, "length"));
      } else {
        v_next_offset = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      }
      const v_next = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: v_status }, { _0: "owner", _1: v_owner }, { _0: "asOfMs", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_as_of_ms]) }, { _0: "limit", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_limit]) }, { _0: "expectedDigest", _1: v_source_digest }], 5))]);
      const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_building_id, _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        const _p$41 = "buildingId";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_next, "set", [_p$41, v_building_id]);
      }
      const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_min_age_ms, _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
        const _p$42 = "minAgeMs";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_next, "set", [_p$42, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_min_age_ms])]);
      }
      const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_next_offset, _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
        const _p$43 = "offset";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_next, "set", [_p$43, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_next_offset])]);
      }
      const _tmp$14 = v_response.val;
      const _tmp$15 = { _0: "ok", _1: true };
      const _p$43 = "run-inbox";
      const _tmp$16 = { _0: "kind", _1: _p$43 };
      const _p$44 = "moontown.miniapp-run-inbox.v1";
      const _tmp$17 = { _0: "schema", _1: _p$44 };
      const _tmp$18 = { _0: "filters", _1: v_filters };
      const _tmp$19 = { _0: "sourceDigest", _1: v_source_digest };
      const _tmp$20 = { _0: "offset", _1: v_offset };
      const _tmp$21 = { _0: "limit", _1: v_limit };
      const _tmp$22 = { _0: "totalMatches", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_matches, "length") };
      const _tmp$23 = { _0: "consideredRuns", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_candidates, "length") };
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_counts])]));
      const _p$45 = (v_a, v_b) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_compare_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "sort", [_p$45]);
      const _p$46 = (arg_0) => {
        const v_status$2 = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
        const v_count = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "status", _1: v_status$2 }, { _0: "count", _1: v_count }], 2));
      };
      const _tmp$26 = { _0: "statusCounts", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "map", [_p$46]) };
      const _tmp$27 = { _0: "groups", _1: _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "values", [])])])) };
      const _tmp$28 = { _0: "results", _1: v_results };
      let _tmp$29;
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_next_offset, _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
        _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      } else {
        const _p$48 = `/miniapp/runs/inbox?${_M0FP36vectie14moontown_2dweb6bridge4text(v_next)}`;
        _tmp$29 = _p$48;
      }
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$26, _tmp$27, _tmp$28, { _0: "nextPath", _1: _tmp$29 }, { _0: "qualification", _1: v_qualification.val }], 14))]));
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
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_failure.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), () => 409), _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "reason"), () => {
        const _p$24 = "invalid-inbox-source";
        return _p$24;
      })]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_run_inbox.val = _p$6;
  const _p$7 = (v_state, v_user_id, v_params) => {
    const _p$8 = "runId";
    const v_run_id = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$8]);
    const _p$9 = "expectedRunDigest";
    const v_expected = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$9]);
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_run_id);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$11 = "^[a-f0-9]{64}$";
      const _p$12 = "";
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$11, _p$12]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_expected, () => {
        const _p$14 = "";
        return _p$14;
      })]));
      return _p$13;
    }))) {
      const _tmp = v_failure.val;
      const _p$11 = "run-id-and-inspected-digest-required";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [400, _p$11]);
    }
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      const v_messages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_audit_events = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp = v_index_state.val;
      const _p$11 = "buildings";
      const _p$12 = "threads";
      const _p$13 = "runs";
      const _p$14 = "messages";
      const _p$15 = "auditEvents";
      const v_indexes = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_state, _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _p$12, _p$13, _p$14, _p$15])]);
      const v_run = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_indexes, "runs"), "get", [v_run_id]);
      const v_building = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_run, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_indexes, "buildings"), "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "buildingId")]));
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_building);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
        const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_visible.val, [v_building, v_user_id]));
        return _p$17;
      }))) {
        const _tmp$2 = v_failure.val;
        const _p$17 = "run-not-visible";
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [404, _p$17]));
      }
      const v_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_selected_source.val, [v_run, v_building, _M0FP36vectie14moontown_2dweb6bridge3get(v_indexes, "threads")]);
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_hash.val, [v_source]), v_expected);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        const _tmp$2 = v_failure.val;
        const _p$18 = "run-source-changed";
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [409, _p$18]));
      }
      let _tmp$2;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "thread"))) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "messages");
        const _p$18 = (v_message) => {
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_message, "threadId"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "thread"), "id"));
          return _p$19;
        };
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$18]);
        const _p$19 = (v_item) => {
          const _tmp$5 = v_pick.val;
          const _p$20 = "id";
          const _p$21 = "threadId";
          const _p$22 = "actorId";
          const _p$23 = "actorLabel";
          const _p$24 = "body";
          const _p$25 = "createdAtMs";
          const _p$26 = "version";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_item, _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26])]);
        };
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$19]);
      } else {
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      }
      v_messages.val = _tmp$2;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "auditEvents");
      const _p$18 = (v_item) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "objectKind");
        const _p$19 = "run";
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$19);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "objectId"), v_run_id);
          return _p$21;
        });
      };
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$18]);
      const _p$19 = (v_item) => {
        const _tmp$5 = v_pick.val;
        const _p$20 = "id";
        const _p$21 = "actorUserId";
        const _p$22 = "objectKind";
        const _p$23 = "objectId";
        const _p$24 = "action";
        const _p$25 = "summary";
        const _p$26 = "createdAtMs";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_item, _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26])]);
      };
      v_audit_events.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$19]);
      const object_9083 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_9083, v_source]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_9083, "messages", v_messages.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_9083, "auditEvents", v_audit_events.val);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "byteLength", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [object_9083])]), v__m_a_x__b_y_t_e_s.val, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _tmp$5 = v_failure.val;
        const _p$21 = "inbox-source-byte-limit";
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [413, _p$21]));
      }
      const _tmp$5 = v_response.val;
      const _tmp$6 = { _0: "ok", _1: true };
      const _p$21 = "run-inspection";
      const _tmp$7 = { _0: "kind", _1: _p$21 };
      const _p$22 = "moontown.miniapp-run-inspection.v1";
      const _tmp$8 = { _0: "schema", _1: _p$22 };
      const _tmp$9 = { _0: "runDigest", _1: v_expected };
      const _tmp$10 = { _0: "sourceDigest", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hash.val, [object_9083]) };
      const _tmp$11 = { _0: "source", _1: object_9083 };
      let _tmp$12;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "thread"))) {
        _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      } else {
        const _p$23 = "thread-not-retained";
        _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23]);
      }
      const _tmp$13 = { _0: "gaps", _1: _tmp$12 };
      const _p$23 = "All retained messages in the linked thread, in saved order; not a run-specific transcript. Audit events refer exactly to this run. Context is captured at inspection time.";
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$13, { _0: "contextMeaning", _1: _p$23 }, { _0: "qualification", _1: v_qualification.val }], 9))]));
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
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_failure.val, [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "status"), () => 409), _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_failure, "reason"), () => {
        const _p$11 = "invalid-inbox-source";
        return _p$11;
      })]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_inspect_run.val = _p$7;
  const _p$8 = (v_value) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createHash");
    const _p$9 = "sha256";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$9]), "update", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_value])]);
    const _p$10 = "hex";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "digest", [_p$10]);
  };
  v_hash.val = _p$8;
  const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
  const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
  v__m_a_x__b_y_t_e_s.val = _p$10;
  const _p$11 = (v_status, v_reason) => {
    const _tmp = { _0: "status", _1: v_status };
    const _tmp$2 = { _0: "ok", _1: false };
    const _p$12 = "run-inbox";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "body", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "kind", _1: _p$12 }, { _0: "reason", _1: v_reason }], 3)) }], 2));
  };
  v_failure.val = _p$11;
  const _p$12 = (v_building, v_user) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "visibility");
    const _p$13 = "archived";
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$13);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$14, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "visibility");
      const _p$15 = "published";
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$15);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
        const _p$17 = "org-a";
        const _p$18 = "system";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([v_user, _p$17, _p$18]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_building, "ownerId")]);
      });
    });
  };
  v_visible.val = _p$12;
  const _p$13 = (v_a, v_b) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_a, v_b, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
      const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      return _p$15;
    } else {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_a, v_b, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        return 1;
      } else {
        return 0;
      }
    }
  };
  v_compare_text.val = _p$13;
  const _p$14 = (v_record, v_fields) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _p$15 = (v_key) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "hasOwn", [v_record, v_key]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_fields, "filter", [_p$15]);
    const _p$16 = (v_key) => _M0FP36vectie14moontown_2dweb6bridge4list([v_key, _M0FP36vectie14moontown_2dweb6bridge3get(v_record, _M0FP36vectie14moontown_2dweb6bridge4text(v_key))]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$16])]);
  };
  v_pick.val = _p$14;
  const _p$15 = "id";
  const _p$16 = "userId";
  const _p$17 = "buildingId";
  const _p$18 = "bookId";
  const _p$19 = "agentId";
  const _p$20 = "threadId";
  const _p$21 = "status";
  const _p$22 = "summary";
  const _p$23 = "createdAtMs";
  const _p$24 = "updatedAtMs";
  const _p$25 = "version";
  v_run_fields.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18, _p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25]);
  const _p$26 = "id";
  const _p$27 = "title";
  const _p$28 = "visibility";
  const _p$29 = "version";
  v_building_fields.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27, _p$28, _p$29]);
  const _p$30 = "id";
  const _p$31 = "buildingId";
  const _p$32 = "title";
  const _p$33 = "version";
  v_thread_fields.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31, _p$32, _p$33]);
  const _p$34 = (v_params, v_name, v_fallback) => {
    const v_raw = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [v_name]);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_raw, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
      return v_fallback;
    } else {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$36 = "^(0|[1-9][0-9]*)$";
      const _p$37 = "";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$36, _p$37]), "test", [v_raw]), () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_raw])])))) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_raw]);
      } else {
        return _M0FP36vectie14moontown_2dweb6bridge6global("NaN");
      }
    }
  };
  v_integer.val = _p$34;
  const _p$35 = (v_value) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [v_value]), () => {
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_value, 0, ">=");
    return _p$36;
  });
  v_valid_time.val = _p$35;
  const _p$36 = "Retained local development-service records only. Age is time since the recorded update, not time in status, a live heartbeat or execution proof. Viewing never accepts knowledge, retries or cancels work. Render source strings as plain text.";
  v_qualification.val = _p$36;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "runInbox", _1: v_run_inbox.val }, { _0: "inspectRun", _1: v_inspect_run.val }], 2));
}

const townModule = _M0FP36vectie14moontown_2dweb24miniapp__run__inbox__mjs10initialize({"createHash": townImport0["createHash"]});
export const runInbox = townModule["runInbox"];
export const inspectRun = townModule["inspectRun"];
