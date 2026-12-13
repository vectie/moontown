// Generated from src/ui/town-web/platform_base_js/module.mbt by scripts/build-web.mbtx
(() => {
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
function _M0FP36vectie14moontown_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(item) ? item : f();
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
function _M0FP36vectie14moontown_2dweb6bridge12bind__method(bind) {
  const _p$2 = (_discard_, context, args) => _M0FP36vectie14moontown_2dweb6bridge6invoke(bind(context), args);
  const invoke_method = _p$2;
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Proxy");
  const _p$3 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
  return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$3, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: invoke_method }], 1))]);
}
function _M0FP36vectie14moontown_2dweb6bridge8subclass(base, adapt) {
  const _p$2 = (target, args) => {
    const parts = _M0FP36vectie14moontown_2dweb6bridge6invoke(adapt, args);
    return _M0FP36vectie14moontown_2dweb6bridge9construct(target, parts);
  };
  const init = _p$2;
  return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Proxy"), [base, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "construct", _1: init }], 1))]);
}
function _M0FP36vectie14moontown_2dweb18platform__base__js10initialize(_bindings) {
  const _p$2 = () => {
    const v_pathname = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_script = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "currentScript");
    let _tmp;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_script)) {
      _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_script, "src"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "pathname");
    } else {
      const _p$3 = "";
      _tmp = _p$3;
    }
    v_pathname.val = _tmp;
    let v_base;
    const _tmp$2 = v_pathname.val;
    const _p$3 = "/platform-base.js";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "endsWith", [_p$3]))) {
      const _tmp$3 = v_pathname.val;
      const _p$4 = "/platform-base.js";
      const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_p$4, "length"));
      v_base = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "slice", [0, _p$5]);
    } else {
      const _p$4 = "";
      v_base = _p$4;
    }
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_base);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_scope = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_ACCOUNT_SCOPE");
    const _p$5 = "/town";
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_base, _p$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = "/moontown";
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_base, _p$7);
      return _p$8;
    }), () => {
      const _p$7 = "/moontown/workspace";
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_base, _p$7);
      return _p$8;
    }))) {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_PUBLIC_PLATFORM"), true);
      const v_public_scope = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => {
        const _p$8 = "public";
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_scope, _p$8);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$10 = "^account-[a-f0-9]{64}$";
          const _p$11 = "";
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$10, _p$11]), "test", [v_scope]);
        });
      });
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_scope);
      const _p$9 = "string";
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$8, _p$9);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_public_scope);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$11, () => {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
          const _p$12 = "^webide-[a-f0-9]{64}$";
          const _p$13 = "";
          const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$12, _p$13]), "test", [v_scope]));
          return _p$14;
        });
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_SCOPE_READY", false);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$11 = `moontown:${_M0FP36vectie14moontown_2dweb6bridge4text(v_scope)}:`;
      const v_prefix = _p$11;
      const _p$12 = (v_storage) => {
        const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_storage);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
          return _M0FP36vectie14moontown_2dweb6bridge11null__value;
        }
        const _p$14 = () => {
          const v_result = _M0FP36vectie14moontown_2dweb6bridge4list([]);
          let v_i = 0;
          let first_1255 = true;
          while (true) {
            if (first_1255) {
              first_1255 = false;
            } else {
              v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
              v_i;
            }
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_storage, "length"), "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
              break;
            }
            const v_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            v_key.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_storage, "key", [v_i]);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_key.val, "startsWith", [v_prefix]))) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_result, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(v_key.val, "slice", [_M0FP36vectie14moontown_2dweb6bridge3get(v_prefix, "length")])]);
            }
            continue;
          }
          return v_result;
        };
        const v_keys = _p$14;
        const object_1465 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
        const _p$15 = "length";
        const _p$16 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_keys, []), "length");
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "defineProperty", [object_1465, _p$15, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "get", _1: _p$16 }, { _0: "configurable", _1: true }, { _0: "enumerable", _1: true }], 3))]);
        const _p$17 = (v_index) => _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_keys, []), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), () => _M0FP36vectie14moontown_2dweb6bridge11null__value);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_1465, "key", _p$17);
        const _p$18 = (v_key) => _M0FP36vectie14moontown_2dweb6bridge4call(v_storage, "getItem", [_M0FP36vectie14moontown_2dweb6bridge3add(v_prefix, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_key]))]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_1465, "getItem", _p$18);
        const _p$19 = (v_key, v_value) => {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_storage, "setItem", [_M0FP36vectie14moontown_2dweb6bridge3add(v_prefix, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_key])), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_value])]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(object_1465, "setItem", _p$19);
        const _p$20 = (v_key) => {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_storage, "removeItem", [_M0FP36vectie14moontown_2dweb6bridge3add(v_prefix, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_key]))]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(object_1465, "removeItem", _p$20);
        const _p$21 = () => {
          const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_keys, []));
          const _bind$2 = _bind.len;
          const _bind$3 = _bind.buf;
          let _tmp$4 = 0;
          while (true) {
            const _ = _tmp$4;
            if (_ < _bind$2) {
              const item_1812 = _bind$3[_];
              _M0FP36vectie14moontown_2dweb6bridge4call(v_storage, "removeItem", [_M0FP36vectie14moontown_2dweb6bridge3add(v_prefix, item_1812)]);
              _tmp$4 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(object_1465, "clear", _p$21);
        return object_1465;
      };
      const v_scoped_storage = _p$12;
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
        const v_local = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_scoped_storage, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "localStorage")]);
        const v_session = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_scoped_storage, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "sessionStorage")]);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
        const _p$13 = "localStorage";
        const _tmp$5 = { _0: "configurable", _1: true };
        const _p$14 = () => v_local;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "defineProperty", [_tmp$4, _p$13, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "get", _1: _p$14 }], 2))]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
        const _p$15 = "sessionStorage";
        const _tmp$8 = { _0: "configurable", _1: true };
        const _p$16 = () => v_session;
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "defineProperty", [_tmp$7, _p$15, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "get", _1: _p$16 }], 2))]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_SCOPE_READY", true);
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
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_SCOPE_READY", false);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
    }
    const _p$7 = "/disp";
    const _p$8 = "/mana";
    const _p$9 = "/user";
    const _p$10 = "/docs";
    const _p$11 = "/moondesk";
    const _p$12 = "/comfyui";
    const _p$13 = "/moonrobo";
    const v_other_products = _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8, _p$9, _p$10, _p$11, _p$12, _p$13]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _p$14 = "/moontown/api/neighborhood/public";
    const _p$15 = "/moontown/api/neighborhood/mine";
    const _p$16 = "/moontown/api/neighborhood/actions";
    const v_shared_neighborhood_paths = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15, _p$16])]);
    const _p$17 = (v_input) => {
      const v_url = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_input, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "host"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "host"));
      const v_same_origin = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$18, () => {
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "protocol"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "protocol"));
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$19, () => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "protocol");
          const _p$20 = "https:";
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$20);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => {
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "protocol");
            const _p$22 = "wss:";
            const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$22);
            return _p$23;
          });
        }), () => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "protocol");
          const _p$20 = "http:";
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$20);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => {
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "protocol");
            const _p$22 = "ws:";
            const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$22);
            return _p$23;
          });
        });
      });
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_same_origin);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$19, () => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname");
        const _p$20 = "/";
        const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "startsWith", [_p$20]));
        return _p$21;
      }))) {
        return v_input;
      }
      const _p$20 = "/moontown/workspace";
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_base, _p$20);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$21, () => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname");
        const _p$22 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base)}/coffee-contest.html`;
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$22);
        return _p$23;
      }))) {
        const _p$22 = "/moontown/coffee-contest.html";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_url, "pathname", _p$22);
        return _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "href");
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_shared_neighborhood_paths, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname")]))) {
        return v_input;
      }
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$22 = "^\\/coffee-week0[1234](?:\\/|$)";
      const _p$23 = "";
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$22, _p$23]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname")]))) {
        return v_input;
      }
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname"), v_base);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$24, () => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname");
        const _p$25 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base)}/`;
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "startsWith", [_p$25]);
      }))) {
        return v_input;
      }
      const _p$25 = (v_prefix) => {
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname"), v_prefix);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname");
          const _p$27 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_prefix)}/`;
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "startsWith", [_p$27]);
        });
      };
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_other_products, "some", [_p$25]))) {
        return v_input;
      }
      const _p$26 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_base)}${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "pathname"))}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_url, "pathname", _p$26);
      return _M0FP36vectie14moontown_2dweb6bridge3get(v_url, "href");
    };
    const v_rewrite = _p$17;
    const v_original_fetch = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "fetch"), "bind", [_M0FP36vectie14moontown_2dweb6bridge6global("globalThis")]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$18 = (v_input, v_init) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Request"), "prototype"), "isPrototypeOf", [v_input]))) {
        const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rewrite, [_M0FP36vectie14moontown_2dweb6bridge3get(v_input, "url")]);
        let _tmp$5;
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_target, _M0FP36vectie14moontown_2dweb6bridge3get(v_input, "url"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
          _tmp$5 = v_input;
        } else {
          _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Request"), [v_target, v_input]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_original_fetch, [_tmp$5, v_init]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_original_fetch, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_rewrite, [v_input]), v_init]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "fetch", _p$18);
    const v__native_web_socket = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "WebSocket");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v__native_web_socket)) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
      const _p$19 = (v_url, v_protocols) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_rewrite, [v_url]), v_protocols]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "WebSocket", _M0FP36vectie14moontown_2dweb6bridge8subclass(v__native_web_socket, _p$19));
    }
    const v__native_event_source = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "EventSource");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v__native_event_source)) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
      const _p$19 = (v_url, v_options) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_rewrite, [v_url]), v_options]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "EventSource", _M0FP36vectie14moontown_2dweb6bridge8subclass(v__native_event_source, _p$19));
    }
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _p$19 = "href";
    const _p$20 = "src";
    const _p$21 = "action";
    const _p$22 = "poster";
    const v_url_attributes = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20, _p$21, _p$22])]);
    const v_original_set_attribute = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Element"), "prototype"), "setAttribute");
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Element"), "prototype"), "setAttribute", _M0FP36vectie14moontown_2dweb6bridge12bind__method((context_4961) => {
      const _p$23 = (v_name, v_value) => _M0FP36vectie14moontown_2dweb6bridge4call(v_original_set_attribute, "call", [context_4961, v_name, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_url_attributes, "has", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_name]), "toLowerCase", [])])) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rewrite, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_value])]) : v_value]);
      return _p$23;
    }));
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "HTMLAnchorElement");
    const _p$23 = "href";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _p$23]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "HTMLImageElement");
    const _p$24 = "src";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _p$24]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "HTMLIFrameElement");
    const _p$25 = "src";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _p$25]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "HTMLFormElement");
    const _p$26 = "action";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _tmp$9, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _p$26])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$2) {
        const item_5146 = _bind$3[_];
        _L: {
          const v_constructor = _M0FP36vectie14moontown_2dweb6bridge3get(item_5146, "0");
          const v_property = _M0FP36vectie14moontown_2dweb6bridge3get(item_5146, "1");
          const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_constructor);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
            break _L;
          }
          const v_descriptor = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "getOwnPropertyDescriptor", [_M0FP36vectie14moontown_2dweb6bridge3get(v_constructor, "prototype"), v_property]);
          const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_descriptor, "set"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            break _L;
          }
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_constructor, "prototype");
          const object_5579 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5579, v_descriptor]);
          _M0FP36vectie14moontown_2dweb6bridge3put(object_5579, "set", _M0FP36vectie14moontown_2dweb6bridge12bind__method((context_5611) => {
            const _p$29 = (v_value) => {
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_descriptor, "set"), "call", [context_5611, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rewrite, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_value])])]);
              return _M0FP36vectie14moontown_2dweb6bridge7missing;
            };
            return _p$29;
          }));
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "defineProperty", [_tmp$15, v_property, object_5579]);
          break _L;
        }
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__MOONTOWN_BASE_PATH", v_base);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_p$2, []);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb18platform__base__js10initialize({});
})();
