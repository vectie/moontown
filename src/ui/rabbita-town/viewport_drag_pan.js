// Generated from src/ui/town-web/viewport_drag_pan_js/module.mbt by scripts/build-web.mbtx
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
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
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
function _M0FP36vectie14moontown_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moontown_2dweb23viewport__drag__pan__js10initialize(bindings) {
  const v__v_i_e_w_p_o_r_t__f_r_a_m_e__s_e_l_e_c_t_o_r = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__i_n_i_t_i_a_l__f_o_c_u_s__s_e_l_e_c_t_o_r_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__d_r_a_g__i_g_n_o_r_e__s_e_l_e_c_t_o_r = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__v_i_e_w_p_o_r_t__n_a_v_i_g_a_t_i_o_n__s_e_l_e_c_t_o_r = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__z_o_o_m__i_n__s_e_l_e_c_t_o_r = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__z_o_o_m__o_u_t__s_e_l_e_c_t_o_r = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__z_o_o_m__t_r_a_n_s_i_t_i_o_n__m_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__d_r_a_g__t_h_r_e_s_h_o_l_d__p_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__z_o_o_m__l_i_m_i_t_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_install_viewport_drag_pan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_teardown_viewport_drag_pan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_viewport_path_enabled = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_create_viewport_drag_pan_controller = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_find_initial_focus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_clamp_zoom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_clamp_scroll = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_initial_cover_zoom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (arg_0, arg_1) => {
    const v_document_ref = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moontown_2dweb6bridge6global("document"));
    const v_window_ref = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6global("globalThis"));
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewport_path_enabled.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_window_ref, "location")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_teardown_viewport_drag_pan.val, [v_window_ref]);
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    const v_installed = _M0FP36vectie14moontown_2dweb6bridge3get(v_window_ref, _M0FP36vectie14moontown_2dweb6bridge4text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_installed, "isInstalled", []))) {
      return v_installed;
    }
    _M0FP36vectie14moontown_2dweb6bridge10method__if(v_installed, "destroy", []);
    const v_controller = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_create_viewport_drag_pan_controller.val, [v_document_ref, v_window_ref]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_controller, "install", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_window_ref, _M0FP36vectie14moontown_2dweb6bridge4text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val), v_controller);
    return v_controller;
  };
  v_install_viewport_drag_pan.val = _p$2;
  const _p$3 = (arg_0) => {
    const v_window_ref = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => _M0FP36vectie14moontown_2dweb6bridge6global("globalThis"));
    const v_controller = _M0FP36vectie14moontown_2dweb6bridge3get(v_window_ref, _M0FP36vectie14moontown_2dweb6bridge4text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val));
    _M0FP36vectie14moontown_2dweb6bridge10method__if(v_controller, "destroy", []);
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_window_ref, _M0FP36vectie14moontown_2dweb6bridge4text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val)), v_controller);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      _M0FP36vectie14moontown_2dweb6bridge6remove(v_window_ref, _M0FP36vectie14moontown_2dweb6bridge4text(v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val));
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_teardown_viewport_drag_pan.val = _p$3;
  const _p$4 = (v_location) => {
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_location, "href"), () => {
        const _p$5 = "http://local/";
        return _p$5;
      })]), "searchParams");
      const _p$5 = "surface";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$5]);
      const _p$6 = "operations";
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$6);
      return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$7);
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
      return false;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_viewport_path_enabled.val = _p$4;
  const _p$5 = (v_document_ref, v_window_ref) => {
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_install = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_destroy = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cancel_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_find_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_center_initial_viewport = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_apply_zoom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sync_zoom_dataset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_on_zoom_click = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_on_viewport_navigation_click = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_on_pointer_down = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_on_pointer_move = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_flush_pan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_stop_drag = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_suppress_click_after_drag = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_observe_frame_changes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_should_ignore_drag_start = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$6 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "installed"))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "installed", true);
      const _p$7 = "pointerdown";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "addEventListener", [_p$7, v_on_pointer_down.val]);
      const _p$8 = "pointermove";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "addEventListener", [_p$8, v_on_pointer_move.val, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: false }], 1))]);
      const _p$9 = "pointerup";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "addEventListener", [_p$9, v_stop_drag.val]);
      const _p$10 = "pointercancel";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "addEventListener", [_p$10, v_stop_drag.val]);
      const _p$11 = "click";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "addEventListener", [_p$11, v_on_viewport_navigation_click.val, true]);
      const _p$12 = "click";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "addEventListener", [_p$12, v_on_zoom_click.val, true]);
      const _p$13 = "click";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "addEventListener", [_p$13, v_suppress_click_after_drag.val, true]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_observe_frame_changes.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find_frame.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_install.val = _p$6;
    const _p$7 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "installed"))) {
        const _p$8 = "pointerdown";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "removeEventListener", [_p$8, v_on_pointer_down.val]);
        const _p$9 = "pointermove";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "removeEventListener", [_p$9, v_on_pointer_move.val]);
        const _p$10 = "pointerup";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "removeEventListener", [_p$10, v_stop_drag.val]);
        const _p$11 = "pointercancel";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "removeEventListener", [_p$11, v_stop_drag.val]);
        const _p$12 = "click";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "removeEventListener", [_p$12, v_on_viewport_navigation_click.val, true]);
        const _p$13 = "click";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "removeEventListener", [_p$13, v_on_zoom_click.val, true]);
        const _p$14 = "click";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "removeEventListener", [_p$14, v_suppress_click_after_drag.val, true]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "installed", false);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "observer"), "disconnect", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "observer", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      const _tmp = v_cancel_frame.val;
      const _p$8 = "panFrame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$8]);
      const _tmp$2 = v_cancel_frame.val;
      const _p$9 = "findFrameRaf";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$9]);
      const _tmp$3 = v_cancel_frame.val;
      const _p$10 = "centerFrameRaf";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$10]);
      const _tmp$4 = v_cancel_frame.val;
      const _p$11 = "zoomFrameRaf";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$11]);
      const _tmp$5 = v_cancel_frame.val;
      const _p$12 = "navigationFrameRaf";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$12]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoomResetTimer"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "clearTimeout", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoomResetTimer")]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "zoomResetTimer", 0);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"))) {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), "classList");
        const _p$13 = "is-drag-panning";
        const _p$14 = "is-zooming";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "remove", [_p$13, _p$14]);
        const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "pointerId"), _M0FP36vectie14moontown_2dweb6bridge11null__value);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
          _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), "releasePointerCapture", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "pointerId")]);
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "frame", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "dragging", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "moved", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "pointerId", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_destroy.val = _p$7;
    const _p$8 = (v_key) => {
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "cancelAnimationFrame", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_key))]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_key), 0);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_cancel_frame.val = _p$8;
    const _p$9 = () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "installed"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
        return _M0FP36vectie14moontown_2dweb6bridge11null__value;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "frame", _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "querySelector", [v__v_i_e_w_p_o_r_t__f_r_a_m_e__s_e_l_e_c_t_o_r.val]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"))) {
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "initialPanDone"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "zoom", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_initial_cover_zoom.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame")]));
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_apply_zoom.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoom"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preserveCenter", _1: false }], 1))]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_center_initial_viewport.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame");
    };
    v_find_frame.val = _p$9;
    const _p$10 = () => {
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$11, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "initialPanDone")))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_focus = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find_initial_focus.val, [v_document_ref]);
      const v_active_frame = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame");
      const _tmp = v_cancel_frame.val;
      const _p$12 = "centerFrameRaf";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$12]);
      const _tmp$2 = v_state.val;
      const _p$13 = () => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "centerFrameRaf", 0);
        const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "installed"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$14, () => {
          const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), v_active_frame);
          return _p$15;
        }))) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "scrollWidth")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientWidth"));
        const v_max_left = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", [0, _p$15]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "scrollHeight")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientHeight"));
        const v_max_top = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [0, _p$16]);
        let v_target_left;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focus)) {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_focus, "offsetLeft"));
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientWidth")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
          const _p$18 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
          v_target_left = _p$18;
        } else {
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "scrollWidth")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientWidth")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _p$19 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
          v_target_left = _p$19;
        }
        let v_target_top;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focus)) {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_focus, "offsetTop"));
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientHeight")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
          const _p$18 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
          v_target_top = _p$18;
        } else {
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "scrollHeight")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientHeight")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _p$19 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
          v_target_top = _p$19;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_active_frame, "scrollLeft", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clamp_scroll.val, [v_target_left, v_max_left]));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_active_frame, "scrollTop", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clamp_scroll.val, [v_target_top, v_max_top]));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "initialPanDone", true);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "centerFrameRaf", _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "requestAnimationFrame", [_p$13]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_center_initial_viewport.val = _p$10;
    const _p$11 = (v_next_zoom, arg_1) => {
      const v_options = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const v_active_frame = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find_frame.val, []));
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active_frame);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_previous_zoom = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoom");
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "scrollLeft");
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientWidth")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_center_x = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp, _p$13);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "scrollTop");
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientHeight")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_center_y = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$14);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "zoom", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clamp_zoom.val, [v_next_zoom]));
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoom"), v_previous_zoom);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync_zoom_dataset.val, [v_active_frame]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "classList");
      const _p$16 = "is-zooming";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "add", [_p$16]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "clearTimeout", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoomResetTimer")]);
      const _tmp$4 = v_state.val;
      const _p$17 = () => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "classList");
        const _p$18 = "is-zooming";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "remove", [_p$18]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "zoomResetTimer", _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "setTimeout", [_p$17, v__z_o_o_m__t_r_a_n_s_i_t_i_o_n__m_s.val]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync_zoom_dataset.val, [v_active_frame]);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_options, "preserveCenter"), false);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_previous_zoom, 0);
        return _p$19;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$5 = v_cancel_frame.val;
      const _p$19 = "zoomFrameRaf";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$19]);
      const _tmp$6 = v_state.val;
      const _p$20 = () => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "zoomFrameRaf", 0);
        const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "installed"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => {
          const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), v_active_frame);
          return _p$22;
        }))) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoom")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_previous_zoom);
        const v_ratio = _p$22;
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_center_x) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientWidth")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$25 = _tmp$7 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_active_frame, "scrollLeft", _p$25);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_center_y) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "clientHeight")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$28 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$27);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_active_frame, "scrollTop", _p$28);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "zoomFrameRaf", _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "requestAnimationFrame", [_p$20]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_apply_zoom.val = _p$11;
    const _p$12 = (v_active_frame) => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "dataset"), "zoom"), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoom")]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "style");
      const _p$14 = "--viewport-zoom";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "setProperty", [_p$14, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoom")])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "dataset"), "zoom", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoom")]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_sync_zoom_dataset.val = _p$12;
    const _p$13 = (v_event) => {
      const v_zoom_in = _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target"), "closest", [v__z_o_o_m__i_n__s_e_l_e_c_t_o_r.val]);
      const v_zoom_out = _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target"), "closest", [v__z_o_o_m__o_u_t__s_e_l_e_c_t_o_r.val]);
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_zoom_in);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$14, () => {
        const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_zoom_out);
        return _p$15;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "stopPropagation", []);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_event, "stopImmediatePropagation", []);
      const _tmp = v_apply_zoom.val;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "zoom");
      let _tmp$3;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_zoom_in)) {
        _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v__z_o_o_m__l_i_m_i_t_s.val, "step");
      } else {
        const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v__z_o_o_m__l_i_m_i_t_s.val, "step"));
        _tmp$3 = _p$15;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _tmp$3)]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_on_zoom_click.val = _p$13;
    const _p$14 = (v_event) => {
      const v_link = _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target"), "closest", [v__v_i_e_w_p_o_r_t__n_a_v_i_g_a_t_i_o_n__s_e_l_e_c_t_o_r.val]);
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_link);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$16 = "href";
      const v_href = _M0FP36vectie14moontown_2dweb6bridge4call(v_link, "getAttribute", [_p$16]);
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_href);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "stopPropagation", []);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_event, "stopImmediatePropagation", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_window_ref, "location"), "href", v_href);
      const _tmp = v_cancel_frame.val;
      const _p$18 = "navigationFrameRaf";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$18]);
      const _tmp$2 = v_state.val;
      const _p$19 = () => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "navigationFrameRaf", 0);
        const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "installed"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_window_ref, "location"), "reload", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "navigationFrameRaf", _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "requestAnimationFrame", [_p$19]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_on_viewport_navigation_click.val = _p$14;
    const _p$15 = (v_event) => {
      const v_active_frame = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find_frame.val, []));
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active_frame);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_should_ignore_drag_start.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target")])))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "dragging", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "moved", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "pointerId", _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "startX", _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "startY", _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "startScrollLeft", _M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "scrollLeft"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "startScrollTop", _M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "scrollTop"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "pendingScrollLeft", _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "startScrollLeft"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "pendingScrollTop", _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "startScrollTop"));
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_active_frame, "classList");
      const _p$17 = "is-drag-panning";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "add", [_p$17]);
      _M0FP36vectie14moontown_2dweb6bridge10method__if(v_active_frame, "setPointerCapture", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId")]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_on_pointer_down.val = _p$15;
    const _p$16 = (v_event) => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "dragging"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$17, () => {
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "pointerId"));
        return _p$18;
      }), () => {
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"));
        return _p$18;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "startX"));
      const v_dx = _p$18;
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "startY"));
      const v_dy = _p$19;
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_dx]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_dy])), v__d_r_a_g__t_h_r_e_s_h_o_l_d__p_x.val, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "moved", true);
      }
      const _tmp = v_state.val;
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "startScrollLeft")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dx);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "pendingScrollLeft", _p$21);
      const _tmp$2 = v_state.val;
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "startScrollTop")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dy);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "pendingScrollTop", _p$22);
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "panFrame"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "panFrame", _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "requestAnimationFrame", [v_flush_pan.val]));
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_on_pointer_move.val = _p$16;
    const _p$17 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "panFrame", 0);
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "installed"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
        const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "dragging"));
        return _p$19;
      }), () => {
        const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"));
        return _p$19;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), "scrollLeft", _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "pendingScrollLeft"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), "scrollTop", _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "pendingScrollTop"));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_flush_pan.val = _p$17;
    const _p$18 = (v_event) => {
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "dragging"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$19, () => {
        const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "pointerId"));
        return _p$20;
      }), () => {
        const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"));
        return _p$20;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), "releasePointerCapture", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerId")]);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), "classList");
      const _p$20 = "is-drag-panning";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "remove", [_p$20]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "dragging", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "pointerId", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "panFrame"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "cancelAnimationFrame", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "panFrame")]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "panFrame", 0);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), "scrollLeft", _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "pendingScrollLeft"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "frame"), "scrollTop", _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "pendingScrollTop"));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_stop_drag.val = _p$18;
    const _p$19 = (v_event) => {
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "moved"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "moved", false);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "stopPropagation", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_suppress_click_after_drag.val = _p$19;
    const _p$20 = () => {
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(v_window_ref, "MutationObserver"));
      const _p$22 = "function";
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$21, _p$22);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp = v_state.val;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_window_ref, "MutationObserver");
      const _p$24 = () => {
        const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "installed"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "findFrameRaf"))) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$3 = v_state.val;
        const _p$26 = () => {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "findFrameRaf", 0);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find_frame.val, []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "findFrameRaf", _M0FP36vectie14moontown_2dweb6bridge4call(v_window_ref, "requestAnimationFrame", [_p$26]));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "observer", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$24]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "observer"), "observe", [_M0FP36vectie14moontown_2dweb6bridge3get(v_document_ref, "body"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "childList", _1: true }, { _0: "subtree", _1: true }], 2))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_observe_frame_changes.val = _p$20;
    const _p$21 = (v_target) => _M0FP36vectie14moontown_2dweb6bridge10method__if(v_target, "closest", [v__d_r_a_g__i_g_n_o_r_e__s_e_l_e_c_t_o_r.val]);
    v_should_ignore_drag_start.val = _p$21;
    v_state.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "frame", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }, { _0: "dragging", _1: false }, { _0: "moved", _1: false }, { _0: "pointerId", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }, { _0: "startX", _1: 0 }, { _0: "startY", _1: 0 }, { _0: "startScrollLeft", _1: 0 }, { _0: "startScrollTop", _1: 0 }, { _0: "pendingScrollLeft", _1: 0 }, { _0: "pendingScrollTop", _1: 0 }, { _0: "panFrame", _1: 0 }, { _0: "findFrameRaf", _1: 0 }, { _0: "centerFrameRaf", _1: 0 }, { _0: "zoomFrameRaf", _1: 0 }, { _0: "navigationFrameRaf", _1: 0 }, { _0: "zoomResetTimer", _1: 0 }, { _0: "observer", _1: _M0FP36vectie14moontown_2dweb6bridge11null__value }, { _0: "installed", _1: false }, { _0: "initialPanDone", _1: false }, { _0: "zoom", _1: 1 }], 20));
    const _tmp = { _0: "install", _1: v_install.val };
    const _tmp$2 = { _0: "destroy", _1: v_destroy.val };
    const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "installed");
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, { _0: "isInstalled", _1: _p$22 }], 3));
  };
  v_create_viewport_drag_pan_controller.val = _p$5;
  const _p$6 = (v_document_ref) => {
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v__i_n_i_t_i_a_l__f_o_c_u_s__s_e_l_e_c_t_o_r_s.val);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_11073 = _bind$3[_];
        const v_element = _M0FP36vectie14moontown_2dweb6bridge4call(v_document_ref, "querySelector", [item_11073]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_element)) {
          return v_element;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge11null__value;
  };
  v_find_initial_focus.val = _p$6;
  const _p$7 = (v_value) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_value) * _M0FP36vectie14moontown_2dweb6bridge6number(100);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "round", [_p$8])) / _M0FP36vectie14moontown_2dweb6bridge6number(100);
    const v_rounded = _p$9;
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(v__z_o_o_m__l_i_m_i_t_s.val, "max"), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(v__z_o_o_m__l_i_m_i_t_s.val, "min"), v_rounded])]);
  };
  v_clamp_zoom.val = _p$7;
  const _p$8 = (v_value, v_max_value) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_max_value, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0, v_value])]);
  v_clamp_scroll.val = _p$8;
  const _p$9 = (v_frame) => {
    const _p$10 = ".scene-stage";
    const v_stage = _M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "querySelector", [_p$10]);
    const v_width = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "offsetWidth"), () => 1280);
    const v_height = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "offsetHeight"), () => 720);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "clientWidth")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "clientHeight")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
    const v_cover = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", [_p$11, _p$12]);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clamp_zoom.val, [v_cover]);
  };
  v_initial_cover_zoom.val = _p$9;
  const _p$10 = ".viewport-frame";
  v__v_i_e_w_p_o_r_t__f_r_a_m_e__s_e_l_e_c_t_o_r.val = _p$10;
  const _p$11 = ".node-city-hall";
  const _p$12 = ".node-book-house";
  const _p$13 = ".scene-node";
  v__i_n_i_t_i_a_l__f_o_c_u_s__s_e_l_e_c_t_o_r_s.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _p$12, _p$13]);
  const _p$14 = "button, a, input, textarea, select, [contenteditable=\"true\"]";
  v__d_r_a_g__i_g_n_o_r_e__s_e_l_e_c_t_o_r.val = _p$14;
  const _p$15 = "a.wenyu-module-building[href], a.viewport-back-town[href]";
  v__v_i_e_w_p_o_r_t__n_a_v_i_g_a_t_i_o_n__s_e_l_e_c_t_o_r.val = _p$15;
  const _p$16 = ".viewport-zoom-in";
  v__z_o_o_m__i_n__s_e_l_e_c_t_o_r.val = _p$16;
  const _p$17 = ".viewport-zoom-out";
  v__z_o_o_m__o_u_t__s_e_l_e_c_t_o_r.val = _p$17;
  v__z_o_o_m__t_r_a_n_s_i_t_i_o_n__m_s.val = 140;
  v__d_r_a_g__t_h_r_e_s_h_o_l_d__p_x.val = 4;
  const _p$18 = "__moontownViewportDragPanController";
  v__v_i_e_w_p_o_r_t__c_o_n_t_r_o_l_l_e_r__k_e_y.val = _p$18;
  v__z_o_o_m__l_i_m_i_t_s.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "min", _1: 0.55 }, { _0: "max", _1: 1.9 }, { _0: "step", _1: 0.25 }], 3));
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownInstallViewportDragPan", v_install_viewport_drag_pan.val);
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownTeardownViewportDragPan", v_teardown_viewport_drag_pan.val);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "hot"), "dispose"))) {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "hot");
    const _p$19 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_teardown_viewport_drag_pan.val, []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "dispose", [_p$19]);
  }
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "installViewportDragPan", _1: v_install_viewport_drag_pan.val }, { _0: "teardownViewportDragPan", _1: v_teardown_viewport_drag_pan.val }, { _0: "createViewportDragPanController", _1: v_create_viewport_drag_pan_controller.val }], 3));
}

const townModule = _M0FP36vectie14moontown_2dweb23viewport__drag__pan__js10initialize({meta: import.meta});
export const installViewportDragPan = townModule["installViewportDragPan"];
export const teardownViewportDragPan = townModule["teardownViewportDragPan"];
export const createViewportDragPanController = townModule["createViewportDragPanController"];
