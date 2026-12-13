// Generated from src/ui/town-web/fab_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./vendor/moonrend-v1.js"
import * as townImport2 from "./scene-resolution.js"
import * as townImport3 from "./viewer-ui.js"
import * as townImport4 from "./fab-model.js?v=13"
import * as townImport5 from "./fab-facilities.js"
import * as townImport6 from "./fab-route.js?v=3"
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
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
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
function _M0FP36vectie14moontown_2dweb7fab__js10initialize(bindings) {
  const v_lot_names = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_runs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_reduced = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__dollar = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_canvas = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stage = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lot_pin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pressed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_touches = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_point = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_target = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_movement = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_view_euler = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ray = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mouse = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_route_segment = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_clamp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lerp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ease = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_chapter_duration = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_chapter_hold = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_chapter_views = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_last_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_elapsed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_last_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mode = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_playing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_following = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_focused = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_itinerary_rows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_active_visit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_detail_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_facility_deck = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_facility_system = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_yaw = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pitch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pointer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_scene = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_renderer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_camera = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_orbit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_model = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_transport_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_station_buttons = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lot_states = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tool_states = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_disposed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_context_lost = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_resize_observer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_set_pressed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_set_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_invalidate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_update_projection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_reset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_select_mode = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_select_facility = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pause = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_orientation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_look_at = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_walk = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_animate_fab = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_update_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_select_station = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_choose_station = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pick = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_set_inspection_controls = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_show_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_select_assembly = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_return_inspected_machine = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_show_inspected_machine = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_open_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_advance_inspection_visit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_close_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_draw_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frame_lot = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_follow = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_draw_lot_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_draw = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bind = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_start = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_element, v_value) => {
    const _p$3 = "aria-pressed";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_element, "setAttribute", [_p$3, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_value])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_set_pressed.val = _p$2;
  const _p$3 = (v_element, v_text) => {
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_element, "textContent"), v_text);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_element, "textContent", v_text);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_set_text.val = _p$3;
  const _p$4 = () => {
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_frame.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_disposed.val);
      return _p$6;
    }), () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_context_lost.val);
      return _p$6;
    }))) {
      v_frame.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_draw.val]);
      v_frame.val;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_invalidate.val = _p$4;
  const _p$5 = () => {
    const _tmp = v_camera.val;
    let _tmp$2;
    const _tmp$3 = v_mode.val;
    const _p$6 = "facility";
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$6);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect")) / _M0FP36vectie14moontown_2dweb6bridge6number(1.18);
      _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "min", [1, _p$8]);
    } else {
      _tmp$2 = 1;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "zoom", _tmp$2);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_camera.val, "updateProjectionMatrix", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_update_projection.val = _p$5;
  const _p$6 = () => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val)) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(1.04) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect"));
      const v_fit = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", [1, _p$7]);
      const group_3120 = v_inspection.val;
      const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(group_3120, "index");
      const v_step = _M0FP36vectie14moontown_2dweb6bridge3get(group_3120, "step");
      const v_machine = _M0FP36vectie14moontown_2dweb6bridge3get(group_3120, "machine");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblies");
      const _p$8 = (v_item) => {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblyFocus"));
        return _p$9;
      };
      const v_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "find", [_p$8]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_assembly)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_assembly, "aim")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_assembly, "direction")]);
      } else {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
          const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([1.66, 1.19, _p$10]);
          const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.05, 1.93, _p$11]);
          const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.52);
          const v_targets = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([0.04, 1.92, _p$12])]);
          const v_offsets = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.52, 1.3, 2.76]), _M0FP36vectie14moontown_2dweb6bridge4list([1.05, 1.25, 7.9]), _M0FP36vectie14moontown_2dweb6bridge4list([0.38, 1.77, 8.1])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_targets, _M0FP36vectie14moontown_2dweb6bridge4text(v_step))]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_offsets, _M0FP36vectie14moontown_2dweb6bridge4text(v_step))]);
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "assemblyOverview"))) {
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target");
            const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
            const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "set", [_p$10, 1.8, _p$11]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "set", [3.2, 2.24, 5.92]);
          } else {
            const group_3730 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_chapter_views.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "id"))), _M0FP36vectie14moontown_2dweb6bridge4text(v_step));
            const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_3730, "0");
            const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_3730, "1");
            const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(group_3730, "2");
            const v_distance = _M0FP36vectie14moontown_2dweb6bridge3get(group_3730, "3");
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target"), "set", [v_x, v_y, v_z]);
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "set", [0.44, 0.45, 0.77]), "setLength", [v_distance]);
          }
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target")]), "add", [_M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "multiplyScalar", [v_fit])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_orbit.val, "update", []);
    } else {
      const _tmp = v_mode.val;
      const _p$7 = "walk";
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$7);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
        v_yaw.val = 0.085;
        v_yaw.val;
        const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
        v_pitch.val = _p$9;
        v_pitch.val;
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "set", [0.15, 1.68, 24.9]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_orientation.val, []);
      } else {
        const _tmp$2 = v_mode.val;
        const _p$9 = "facility";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$9);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "decks");
          const _p$11 = (v_item) => {
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_facility_deck.val);
            return _p$12;
          };
          const v_deck = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "find", [_p$11]);
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target");
          let _tmp$5;
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_deck, "id");
          const _p$12 = "stack";
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$12);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
            const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.1);
            _tmp$5 = _p$14;
          } else {
            _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_deck, "y"), 0.75);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", [0, _tmp$5, 0]);
          const _tmp$7 = v_point.val;
          let _tmp$8;
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_deck, "id");
          const _p$14 = "stack";
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$14);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
            _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([68, 12, 29]);
          } else {
            _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([39, 30, 43]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "fromArray", [_tmp$8]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target")]), "add", [v_point.val]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_orbit.val, "update", []);
        } else {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(1.18) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect"));
          const v_fit = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", [1, _p$11]);
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position");
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(36) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fit);
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(35) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fit);
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(43) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fit);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", [_p$12, _p$13, _p$14]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target"), "set", [0, 0.2, 0]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_orbit.val, "update", []);
        }
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_reset.val = _p$6;
  const _p$7 = (v_next) => {
    v_mode.val = v_next;
    v_mode.val;
    v_following.val = false;
    v_following.val;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_pressed.val, "clear", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_touches.val, "clear", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "mode", v_mode.val);
    const _tmp = v_mode.val;
    const _p$8 = "facility";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$8);
    const v_facilities = _p$9;
    const _tmp$2 = v_orbit.val;
    const _tmp$3 = v_mode.val;
    const _p$10 = "walk";
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$10);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "enabled", _p$11);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "ceiling");
    const _tmp$5 = v_mode.val;
    const _p$12 = "walk";
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$12);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "visible", _p$13);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "yard");
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_facilities);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "visible", _p$14);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "hall");
    const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_facilities);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$15, () => {
      const _tmp$8 = v_facility_deck.val;
      const _p$16 = "stack";
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$16);
      return _p$17;
    }), () => {
      const _tmp$8 = v_facility_deck.val;
      const _p$16 = "clean";
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$16);
      return _p$17;
    }));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "facilities"), "root"), "visible", v_facilities);
    const _tmp$8 = v__dollar.val;
    const _p$16 = "facilities";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$16]);
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_facilities);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "hidden", _p$17);
    const _tmp$10 = v__dollar.val;
    const _p$18 = "stations";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$18]), "hidden", v_facilities);
    const _tmp$11 = v__dollar.val;
    const _p$19 = "lot-panel";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$19]), "hidden", v_facilities);
    const _tmp$12 = v__dollar.val;
    const _p$20 = "selection";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$20]), "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_facilities, () => {
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_focused.val, 0, "<");
      return _p$21;
    }));
    const _tmp$13 = v__dollar.val;
    const _p$21 = "motion";
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$21]);
    const _tmp$15 = v_mode.val;
    const _p$22 = "walk";
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$22);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "hidden", _p$23);
    const _tmp$16 = v__dollar.val;
    const _p$24 = "reticle";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$24]);
    const _tmp$18 = v_mode.val;
    const _p$25 = "walk";
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$18, _p$25);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "hidden", _p$26);
    const _tmp$19 = v__dollar.val;
    const _p$27 = "hint";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$27]);
    let _tmp$21;
    const _tmp$22 = v_mode.val;
    const _p$28 = "walk";
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$22, _p$28);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
      const _p$30 = "WASD 移动 · 拖动环视";
      _tmp$21 = _p$30;
    } else {
      const _p$30 = "拖动旋转 · 滚轮缩放";
      _tmp$21 = _p$30;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "textContent", _tmp$21);
    const _tmp$23 = v_set_pressed.val;
    const _tmp$24 = v__dollar.val;
    const _p$30 = "walk";
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$30]);
    const _tmp$26 = v_mode.val;
    const _p$31 = "walk";
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$26, _p$31);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$25, _p$32]);
    const _tmp$27 = v_set_pressed.val;
    const _tmp$28 = v__dollar.val;
    const _p$33 = "overview";
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$33]);
    const _tmp$30 = v_mode.val;
    const _p$34 = "overview";
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$30, _p$34);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_tmp$29, _p$35]);
    const _tmp$31 = v_set_pressed.val;
    const _tmp$32 = v__dollar.val;
    const _p$36 = "facility";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$36]), v_facilities]);
    const _tmp$33 = v_set_pressed.val;
    const _tmp$34 = v__dollar.val;
    const _p$37 = "follow";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$37]), false]);
    const _tmp$35 = v_camera.val;
    let _tmp$36;
    const _tmp$37 = v_mode.val;
    const _p$38 = "walk";
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$37, _p$38);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
      _tmp$36 = 64;
    } else {
      _tmp$36 = 43;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "fov", _tmp$36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_projection.val, []);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot_states.val, "length"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_text.val, []);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_select_mode.val = _p$7;
  const _p$8 = (v_deck, arg_1) => {
    const v_system = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
      const _p$9 = "";
      return _p$9;
    });
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_facility_deck.val, v_deck);
    const v_changed_deck = _p$9;
    v_facility_deck.val = v_deck;
    v_facility_deck.val;
    v_facility_system.val = v_system;
    v_facility_system.val;
    const _tmp = v__dollar.val;
    const _p$10 = "deck";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$10]), "value", v_deck);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$3 = v__dollar.val;
    const _p$11 = "systems";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$11]), "children")])]));
    const _p$12 = (v_button) => {
      const _tmp$5 = v_set_pressed.val;
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "system"), v_system);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_button, _p$13]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "forEach", [_p$12]);
    const _tmp$5 = v__dollar.val;
    const _p$13 = "system-detail";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$13]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "systems");
    const _p$14 = (v_item) => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_system);
      return _p$15;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "textContent", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "find", [_p$14]), "detail"), () => {
      const _p$15 = "";
      return _p$15;
    }));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "facilities"), "show", [v_deck, v_system]);
    const _tmp$8 = v_mode.val;
    const _p$15 = "facility";
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$15);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_system);
      return _p$17;
    }), () => v_changed_deck))) {
      const _tmp$9 = v_select_mode.val;
      const _p$17 = "facility";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$17]);
    } else {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "hall"), "visible", true);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_select_facility.val = _p$8;
  const _p$9 = (v_next) => {
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_next);
    v_playing.val = _p$10;
    v_playing.val;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_playing.val, () => v_inspection.val))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "still", false);
    }
    const _tmp = v__dollar.val;
    const _p$11 = "pause";
    const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$11]);
    let v_label;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val)) {
      const _p$12 = "暂停模拟";
      v_label = _p$12;
    } else {
      const _p$12 = "播放模拟";
      v_label = _p$12;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "viewerIcon");
    let _tmp$3;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val)) {
      const _p$12 = "pause";
      _tmp$3 = _p$12;
    } else {
      const _p$12 = "play";
      _tmp$3 = _p$12;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "replaceChildren", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3])]);
    const _p$12 = "aria-label";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "setAttribute", [_p$12, v_label]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "title", v_label);
    const _tmp$4 = v_set_pressed.val;
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_button, _p$13]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "playing", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_playing.val]));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_pause.val = _p$9;
  const _p$10 = () => {
    _M0FP36vectie14moontown_2dweb6bridge4call(v_view_euler.val, "set", [v_pitch.val, v_yaw.val, 0]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "quaternion"), "setFromEuler", [v_view_euler.val]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_orientation.val = _p$10;
  const _p$11 = (v_x, v_y, v_z) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "set", [v_x, v_y, v_z]), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position")]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "x"));
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "z"));
    v_yaw.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "atan2", [_p$12, _p$13]);
    v_yaw.val;
    v_pitch.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "y"), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "z")])]);
    v_pitch.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_orientation.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_look_at.val = _p$11;
  const _p$12 = (v_dt) => {
    const _p$13 = (v_key) => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_pressed.val, "has", [v_key]), () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_touches.val, "values", [])])])), "includes", [v_key]));
    const v_active = _p$13;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
    const _p$14 = "KeyW";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active, [_p$14])]));
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
    const _p$15 = "KeyS";
    const _p$16 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active, [_p$15])]));
    const v_forward = _p$16;
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
    const _p$17 = "KeyD";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active, [_p$17])]));
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
    const _p$18 = "KeyA";
    const _p$19 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active, [_p$18])]));
    const v_sideways = _p$19;
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
    const _p$20 = "ArrowLeft";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active, [_p$20])]));
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
    const _p$21 = "ArrowRight";
    const _p$22 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active, [_p$21])]));
    const v_turn = _p$22;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
    const _p$23 = "ArrowUp";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active, [_p$23])]));
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
    const _p$24 = "ArrowDown";
    const _p$25 = _tmp$11 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active, [_p$24])]));
    const v_tilt = _p$25;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_turn, () => v_tilt))) {
      const _tmp$13 = v_yaw.val;
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_turn) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dt);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(1.7);
      v_yaw.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$27);
      v_yaw.val;
      const _tmp$14 = v_clamp.val;
      const _tmp$15 = v_pitch.val;
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tilt) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dt);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) * _M0FP36vectie14moontown_2dweb6bridge6number(1.45);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$29);
      const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.23);
      v_pitch.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$16, _p$30, 1.23]);
      v_pitch.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_orientation.val, []);
    }
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_forward);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$26, () => {
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_sideways);
      return _p$27;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$13 = v_movement.val;
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_forward);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "set", [v_sideways, 0, _p$27]), "normalize", []), "applyAxisAngle", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Object3D"), "DEFAULT_UP"), v_yaw.val]);
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dt) * _M0FP36vectie14moontown_2dweb6bridge6number(3.2);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "multiplyScalar", [_p$28]);
    const _p$29 = (v_x, v_z) => {
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_x]), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "floorLimit"), "x"), "<=");
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$30, () => {
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_z]), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "floorLimit"), "z"), "<=");
        return _p$31;
      }), () => {
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "blocks");
        const _p$31 = (v_b) => {
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "minX")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.27);
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _p$32, ">");
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$33, () => {
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "maxX"), 0.27), "<");
            return _p$34;
          }), () => {
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "minZ")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.27);
            const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, _p$34, ">");
            return _p$35;
          }), () => {
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "maxZ"), 0.27), "<");
            return _p$34;
          });
        };
        const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "some", [_p$31]));
        return _p$32;
      });
    };
    const v_can_stand = _p$29;
    const v_p = _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_stand, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_movement.val, "x")), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z")]))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_p, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_movement.val, "x")));
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_can_stand, [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_movement.val, "z"))]))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_p, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_movement.val, "z")));
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_walk.val = _p$12;
  const _p$13 = () => {
    const _tmp = v_runs.val;
    const _p$14 = (v_run) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "routeView"), [v_route.val, v_run]);
    v_lot_states.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$14]);
    v_lot_states.val;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations");
    const _p$15 = (_v__, v_i) => {
      const _tmp$3 = v_lot_states.val;
      const _p$16 = (v_s) => {
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "step"), v_i);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => {
          const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "transfer"));
          return _p$18;
        });
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "findIndex", [_p$16]);
    };
    v_tool_states.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$15]);
    v_tool_states.val;
    const _tmp$3 = v_lot_states.val;
    const _p$16 = (v_s, v_index) => {
      const v_pod = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "pods"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pod, "trolley"), "position"), "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x"), 4.07, _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "z")]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pod, "trolley"), "rotation"), "y", _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "heading"));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pod, "carrier");
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "empty"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "visible", _p$17);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pod, "carrier"), "position");
      const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "lowering"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "y", _p$18);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "lowering")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.59);
      const v_length = _p$19;
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pod, "hoist");
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "empty"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_length, 0, ">");
        return _p$21;
      }));
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pod, "hoist"), "position");
      const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$23 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$22);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "y", _p$23);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pod, "hoist"), "scale"), "y", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0.01, v_length]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "trays"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "visible", _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "trays"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "position"), "z", _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packageZ"));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$16]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "machines");
    const _p$17 = (v_machine, v_i) => {
      const v_local = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_tool_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), 0, ">=");
      const v_busy = _p$18;
      const v_state = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_tool_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))));
      v_local.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "local"), () => 0);
      const v_handling = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_busy, () => {
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_local.val, 1.15, ">=");
        return _p$19;
      }), () => {
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_local.val, 4.85, "<");
        return _p$19;
      });
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "machine"), v_machine);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
        let v_step;
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_local.val, 2.25, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
          v_step = 0;
        } else {
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_local.val, 3.75, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
            v_step = 1;
          } else {
            v_step = 2;
          }
        }
        let v_t;
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_local.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1.15);
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) / _M0FP36vectie14moontown_2dweb6bridge6number(1.1);
          v_t = _p$23;
        } else {
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
            const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_local.val) - _M0FP36vectie14moontown_2dweb6bridge6number(2.25);
            const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) / _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
            v_t = _p$24;
          } else {
            const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_local.val) - _M0FP36vectie14moontown_2dweb6bridge6number(3.75);
            const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) / _M0FP36vectie14moontown_2dweb6bridge6number(1.1);
            v_t = _p$24;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "poseTool"), [v_machine, v_step, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_clamp.val, [v_t, 0, 1])]), v_handling, false, _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "operation")]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "lamp"), "color"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_busy) ? 6478242 : 5405317]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "lamp"), "emissive"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "lamp"), "color")]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "forEach", [_p$17]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "agents");
    const _p$18 = (v_agent, v_index) => {
      const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(12);
      const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
      const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(12);
      const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
      const v_legs = _M0FP36vectie14moontown_2dweb6bridge4list([20, 12, 4, _p$19, _p$20, _p$21, _p$22, _p$23, 4, 12, 20]);
      const _tmp$6 = v_elapsed.val;
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(29);
      const _p$25 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$24)), _M0FP36vectie14moontown_2dweb6bridge6number(90));
      const v_clock = _p$25;
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_clock) / _M0FP36vectie14moontown_2dweb6bridge6number(9);
      const v_leg = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "floor", [_p$26]);
      const _p$27 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_clock), _M0FP36vectie14moontown_2dweb6bridge6number(9));
      const v_local = _p$27;
      const v_side = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [_M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "x")]);
      const _tmp$8 = v_lerp.val;
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_legs, _M0FP36vectie14moontown_2dweb6bridge4text(v_leg));
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_legs, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_leg, 1)));
      const _tmp$11 = v_ease.val;
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_local) / _M0FP36vectie14moontown_2dweb6bridge6number(6);
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "min", [_p$28, 1])])]);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(1.45);
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$29);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_local, 6, "<");
      const v_moving = _p$30;
      let v_at_console;
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_local, 6, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
        v_at_console = 0;
      } else {
        const _tmp$14 = v_ease.val;
        const _tmp$15 = v_clamp.val;
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_local) - _M0FP36vectie14moontown_2dweb6bridge6number(6);
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(9) - _M0FP36vectie14moontown_2dweb6bridge6number(v_local);
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "min", [_p$32, _p$33])) / _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
        v_at_console = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$34, 0, 1])]);
      }
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "x");
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(v_at_console);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) * _M0FP36vectie14moontown_2dweb6bridge6number(1.45);
      v_x.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$14, _p$33);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "person"), "position"), "set", [v_x.val, 0, v_z]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "shadow"), "position"), "set", [v_x.val, 0.008, v_z]);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "person"), "rotation");
      let _tmp$16;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_moving)) {
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_legs, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_leg, 1))), _M0FP36vectie14moontown_2dweb6bridge3get(v_legs, _M0FP36vectie14moontown_2dweb6bridge4text(v_leg)), "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
          _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI");
        } else {
          _tmp$16 = 0;
        }
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _tmp$16 = _p$34;
        } else {
          const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _tmp$16 = _p$35;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "y", _tmp$16);
      let v_swing;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_moving)) {
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_elapsed.val) * _M0FP36vectie14moontown_2dweb6bridge6number(11);
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "sin", [_p$34])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
        v_swing = _p$35;
      } else {
        v_swing = 0;
      }
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "legs");
      const _p$34 = (v_part, v_i) => {
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_part, "rotation");
        let _tmp$19;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
          _tmp$19 = v_swing;
        } else {
          const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_swing);
          _tmp$19 = _p$35;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "x", _tmp$19);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "forEach", [_p$34]);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_agent, "arms");
      const _p$35 = (v_part, v_i) => {
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_part, "rotation");
        let _tmp$20;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_moving)) {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
            const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_swing);
            _tmp$20 = _p$36;
          } else {
            _tmp$20 = v_swing;
          }
        } else {
          const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_at_console);
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36);
          const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_elapsed.val) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "sin", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$37, v_i)])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
          const _p$39 = _tmp$21 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.75, _p$38));
          _tmp$20 = _p$39;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "x", _tmp$20);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "forEach", [_p$35]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "forEach", [_p$18]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_animate_fab.val = _p$13;
  const _p$14 = () => {
    const v_s = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_lot.val));
    let v_status;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "queued"))) {
      const _p$15 = "等待通行";
      v_status = _p$15;
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "transfer"))) {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages"))) {
          const _p$15 = "料盘转运";
          v_status = _p$15;
        } else {
          const _p$15 = "晶圆盒转运";
          v_status = _p$15;
        }
      } else {
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "local"), 1.15, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
          const _p$16 = "正在装载";
          v_status = _p$16;
        } else {
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "local"), 4.85, ">=");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
            const _p$17 = "正在出站";
            v_status = _p$17;
          } else {
            const _p$17 = "加工中";
            v_status = _p$17;
          }
        }
      }
    }
    const _tmp = v_set_text.val;
    const _tmp$2 = v__dollar.val;
    const _p$15 = "lot-status";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$15]);
    const _p$16 = " · ";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_tmp$3, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_status, _p$16), _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "destination"))]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_text.val, [v_lot_pin.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_lot.val))]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_lot.val));
    const _p$17 = " · ";
    const v_pin_label = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$17), _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "destination"));
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot_pin.val, "title"), v_pin_label);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_lot_pin.val, "title", v_pin_label);
      const _tmp$5 = v_lot_pin.val;
      const _p$19 = "aria-label";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$19, v_pin_label]);
    }
    const _tmp$5 = v__dollar.val;
    const _p$19 = "progress";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$19]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "phase"));
    const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_active_visit.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "destinationIndex"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_itinerary_rows.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_active_visit.val));
      const _p$21 = "aria-current";
      _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$6, "removeAttribute", [_p$21]);
      v_active_visit.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "destinationIndex");
      v_active_visit.val;
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_itinerary_rows.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_active_visit.val));
      const _p$22 = "aria-current";
      const _p$23 = "step";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "setAttribute", [_p$22, _p$23]);
    }
    const _tmp$6 = v_set_text.val;
    const _tmp$7 = v__dollar.val;
    const _p$21 = "completed";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$21]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
    const _tmp$10 = v_runs.val;
    const _p$22 = (v_sum, v_run) => _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge3get(v_run, "completed"));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$8, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "reduce", [_p$22, 0])])]);
    const _tmp$11 = v_set_text.val;
    const _tmp$12 = v__dollar.val;
    const _p$23 = "active";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$23]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_lot_names.val, "length")])]);
    const _tmp$13 = v_station_buttons.val;
    const _p$24 = (v_button, v_i) => {
      const _tmp$14 = v_set_text.val;
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_button, "lastChild");
      let _tmp$16;
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_tool_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), 0, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
        const _p$26 = "运行";
        _tmp$16 = _p$26;
      } else {
        const _p$26 = "待机";
        _tmp$16 = _p$26;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _tmp$16]);
      const _p$26 = "data-lot-destination";
      const _tmp$17 = v_mode.val;
      const _p$27 = "overview";
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$27);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "toggleAttribute", [_p$26, _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => {
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "destinationIndex"))), "station"));
        return _p$29;
      })]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "forEach", [_p$24]);
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_focused.val, 0, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
      const v_busy = _M0FP36vectie14moontown_2dweb6bridge3get(v_tool_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_focused.val));
      const _tmp$14 = v_set_text.val;
      const _tmp$15 = v__dollar.val;
      const _p$26 = "tool-status";
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$26]);
      let _tmp$17;
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_busy, 0, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        const _p$28 = "正在处理 ";
        _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$28, _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_names.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_busy)));
      } else {
        const _p$28 = "等待批次";
        _tmp$17 = _p$28;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$16, _tmp$17]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_update_text.val = _p$14;
  const _p$15 = (v_index) => {
    v_focused.val = v_index;
    v_focused.val;
    const v_station = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
    const _tmp = v__dollar.val;
    const _p$16 = "selection";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$16]);
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_station);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "hidden", _p$17);
    const _tmp$3 = v__dollar.val;
    const _p$18 = "tool-name";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$18]);
    let _tmp$5;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_station)) {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_station, "name");
      const _p$19 = " · ";
      _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$19), _M0FP36vectie14moontown_2dweb6bridge3get(v_station, "id"));
    } else {
      const _p$19 = "";
      _tmp$5 = _p$19;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _tmp$5);
    const _tmp$6 = v_station_buttons.val;
    const _p$19 = (v_button, v_i) => {
      const _tmp$7 = v_set_pressed.val;
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, v_index);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_button, _p$20]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "forEach", [_p$19]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_select_station.val = _p$15;
  const _p$16 = (v_index, v_move) => {
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "index"), v_index);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_inspection.val, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    const v_switching = _p$18;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_switching)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_close_inspection.val, [false]);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_station.val, [v_index]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_switching)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_inspection.val, []);
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_move)) {
        const v_station = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
        const _tmp = v_select_mode.val;
        const _p$19 = "walk";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$19]);
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position");
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [_M0FP36vectie14moontown_2dweb6bridge3get(v_station, "x")])) * _M0FP36vectie14moontown_2dweb6bridge6number(1.15);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_p$20, 1.81, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_station, "z"), 0.74)]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_look_at.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_station, "x"), 1.55, _M0FP36vectie14moontown_2dweb6bridge3get(v_station, "z")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "focus", []);
      }
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_move, () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
      const _p$19 = "(max-width: 700px)";
      return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$19]), "matches");
    }))) {
      const _tmp = v__dollar.val;
      const _p$19 = "selection";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$19]);
      const _p$20 = "nearest";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$20 }], 1))]);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot_states.val, "length"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_text.val, []);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_choose_station.val = _p$16;
  const _p$17 = (v_x, v_y) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_inspection.val, () => {
      const _tmp = v_mode.val;
      const _p$18 = "facility";
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$18);
      return _p$19;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_mouse.val, "set", [v_x, v_y]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ray.val, "setFromCamera", [v_mouse.val, v_camera.val]);
    const _tmp = v_ray.val;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "machines");
    const _p$18 = (v_machine) => _M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "pick");
    const v_hit = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "intersectObjects", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "flatMap", [_p$18]), false]), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_hit)) {
      const _tmp$3 = v_choose_station.val;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "machines");
      const _p$19 = (v_machine) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "pick"), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_hit, "object")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "findIndex", [_p$19]), false]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_pick.val = _p$17;
  const _p$18 = (v_open) => {
    const _p$19 = "walk";
    const _p$20 = "overview";
    const _p$21 = "facility";
    const _p$22 = "reticle";
    const _p$23 = "motion";
    const _p$24 = "lot-panel";
    const _p$25 = "open-tool";
    const _p$26 = "tool-status";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20, _p$21, _p$22, _p$23, _p$24, _p$25, _p$26]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_11920 = _bind$3[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_11920]), "hidden", v_open);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$27 = "close-tool";
    const _p$28 = "process";
    const _p$29 = "play-cycle";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, _p$29]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const item_12055 = _bind$6[_];
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [item_12055]);
        const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_open);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$30);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_open);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
      const _tmp$3 = v__dollar.val;
      const _p$31 = "motion";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$31]);
      const _tmp$5 = v_mode.val;
      const _p$32 = "walk";
      const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$32);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", _p$33);
      const _tmp$6 = v__dollar.val;
      const _p$34 = "reticle";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$34]);
      const _tmp$8 = v_mode.val;
      const _p$35 = "walk";
      const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$35);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "hidden", _p$36);
    }
    let v_hint;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_open)) {
      const _p$31 = "拖动旋转 · 滚轮缩放 · Esc 返回";
      v_hint = _p$31;
    } else {
      const _p$31 = "";
      v_hint = _p$31;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_hint)) {
      const _tmp$3 = v__dollar.val;
      const _p$31 = "hint";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$31]), "textContent", v_hint);
    }
    const _tmp$3 = v_canvas.val;
    const _p$31 = "aria-label";
    let _tmp$4;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_open)) {
      const _p$32 = "设备剖视，拖动旋转，滚轮缩放，Esc 返回洁净室";
      _tmp$4 = _p$32;
    } else {
      const _p$32 = "洁净室，拖动环视，WASD 移动，方向键转向，回车查看设备";
      _tmp$4 = _p$32;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$31, _tmp$4]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_set_inspection_controls.val = _p$18;
  const _p$19 = (v_index, arg_1) => {
    const v_assembly_overview = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
    const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "step", v_index);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "assemblyOverview", v_assembly_overview);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "time", 0);
    const _tmp = v_inspection.val;
    const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "still", _p$21);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "processStep", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_index]));
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$3 = v__dollar.val;
    const _p$22 = "steps";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$22]), "children")])]));
    const _p$23 = (v_button, v_i) => {
      const _tmp$5 = v_set_pressed.val;
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, v_index);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_button, _p$24]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "forEach", [_p$23]);
    const _tmp$5 = v__dollar.val;
    const _p$24 = "step-detail";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$24]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "index"))), "steps"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset.val, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_show_step.val = _p$19;
  const _p$20 = (v_id) => {
    const v_count = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const group_12873 = v_inspection.val;
    const v_machine = _M0FP36vectie14moontown_2dweb6bridge3get(group_12873, "machine");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblies");
    const _p$21 = (v_item) => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_id);
      return _p$22;
    };
    const v_part = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "find", [_p$21]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_machine, "assemblyFocus", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_part, "id"), () => {
      const _p$22 = "";
      return _p$22;
    }));
    const _tmp$2 = v__dollar.val;
    const _p$22 = "assembly";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$22]), "value", _M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblyFocus"));
    v_count.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_part, "count"), () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblies");
      const _p$23 = (v_sum, v_item) => _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "count"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "reduce", [_p$23, 0]);
    });
    const _tmp$3 = v__dollar.val;
    const _p$23 = "assembly-detail";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$23]);
    let _tmp$5;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_part)) {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_part, "description");
      const _p$24 = " ";
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$24), v_count.val);
      const _p$25 = " 个建模部件";
      _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$25);
    } else {
      const _tmp$6 = v_count.val;
      const _p$24 = " 个建模部件";
      _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$24);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "textContent", _tmp$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_part)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "sequence", false);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_step.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_part, "step")]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_select_assembly.val = _p$20;
  const _p$21 = (v_machine) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "cover"), "position"), "set", [0, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "cover"), "rotation"), "set", [0, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "cover"), "visible", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "label"), "visible", true);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "mount"), "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "root")]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_return_inspected_machine.val = _p$21;
  const _p$22 = (v_station_index, v_route_index) => {
    const v_visit = _M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_route_index));
    const v_machine = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "machines"), _M0FP36vectie14moontown_2dweb6bridge4text(v_station_index));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_machine, "loadAssemblies", []);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "machine"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_return_inspected_machine.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "machine")]);
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$2 = v_inspection.val;
    const _tmp$3 = { _0: "machine", _1: v_machine };
    const _tmp$4 = { _0: "index", _1: v_station_index };
    const _tmp$5 = { _0: "routeIndex", _1: v_route_index };
    const _tmp$6 = { _0: "opening", _1: 0 };
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "assign", [_tmp$2, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "sequence", _1: _p$23 }], 5))]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_station.val, [v_station_index]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "label"), "visible", false);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_detail_scene.val, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "root")]);
    const v_station = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(v_station_index));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "machine", _M0FP36vectie14moontown_2dweb6bridge3get(v_station, "id"));
    const _tmp$7 = v__dollar.val;
    const _p$24 = "route-nav";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$24]);
    const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "hidden", _p$25);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit)) {
      const _tmp$9 = v__dollar.val;
      const _p$26 = "tool-name";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$26]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "label");
      const _p$27 = " · ";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "textContent", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$27), _M0FP36vectie14moontown_2dweb6bridge3get(v_station, "id")));
      const _tmp$12 = v_set_text.val;
      const _tmp$13 = v__dollar.val;
      const _p$28 = "route-position";
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$28]);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(v_route_index, 1);
      const _p$29 = " / ";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$14, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$29), _M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, "length"))]);
      const _tmp$16 = v__dollar.val;
      const _p$30 = "route-prev";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$30]);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_route_index, 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "disabled", _p$31);
      const _tmp$18 = v__dollar.val;
      const _p$32 = "route-next";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$32]);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_route_index, _p$33);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "disabled", _p$34);
    }
    const _tmp$9 = v__dollar.val;
    const _p$26 = "stations";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$26]);
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit);
    const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "hidden", _p$28);
    const _tmp$11 = v__dollar.val;
    const _p$29 = "assemblies";
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$29]);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblies"), "length"), 0);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "hidden", _p$30);
    const _tmp$13 = v__dollar.val;
    const _p$31 = "assemblies";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$31]), "open", false);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblies"), "length"))) {
      const _tmp$14 = v__dollar.val;
      const _p$32 = "assembly";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$32]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Option");
      const _p$33 = "整机";
      const _p$34 = "";
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [_p$33, _p$34])]);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblies");
      const _p$35 = (v_part) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_part, "label"), _M0FP36vectie14moontown_2dweb6bridge3get(v_part, "id")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$17, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "map", [_p$35])])]));
      const _tmp$20 = v_select_assembly.val;
      const _p$36 = "";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$36]);
    }
    const _tmp$14 = v__dollar.val;
    const _p$32 = "references";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$32]), "open", false);
    const _p$33 = "tool-reference";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "toolReferences"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_station, "id")))]);
    const _p$34 = "process-reference";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "processReferences"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_station, "id")))])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$2) {
        const item_14599 = _bind$3[_];
        const v_link = _M0FP36vectie14moontown_2dweb6bridge3get(item_14599, "0");
        const group_14615 = _M0FP36vectie14moontown_2dweb6bridge3get(item_14599, "1");
        const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(group_14615, "0");
        const v_url = _M0FP36vectie14moontown_2dweb6bridge3get(group_14615, "1");
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_link]), "textContent", v_label);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v__dollar.val, [v_link]), "href", v_url);
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_station, "steps");
    const _p$35 = (arg_0, v_index) => {
      const v_title = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$36 = "button";
      const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "createElement", [_p$36]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", v_title);
      const _p$37 = () => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "sequence", false);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "assemblyFocus"))) {
          const _tmp$19 = v_select_assembly.val;
          const _p$38 = "";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$38]);
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_step.val, [v_index]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$37);
      return v_button;
    };
    const v_buttons = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "map", [_p$35]);
    const _tmp$18 = v__dollar.val;
    const _p$36 = "steps";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$36]), "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_buttons])]));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_step.val, [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "chapter"), () => 0)]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_show_inspected_machine.val = _p$22;
  const _p$23 = (arg_0, v_opener) => {
    const v_route_index = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => {
      const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      return _p$24;
    });
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_inspection.val, () => {
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_route_index, 0, "<");
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$24, () => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_focused.val, 0, "<");
        return _p$25;
      });
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_visit = _M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_route_index));
    const _tmp = v__dollar.val;
    const _p$24 = "lot-panel";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$24]);
    const _p$25 = "aside";
    const v_panel = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "closest", [_p$25]);
    let v_route_return;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit)) {
      const _tmp$3 = { _0: "control", _1: _M0FP36vectie14moontown_2dweb6bridge8or__else(v_opener, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_itinerary_rows.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_route_index)), "firstElementChild")) };
      const _tmp$4 = { _0: "focused", _1: v_focused.val };
      const _tmp$5 = { _0: "panel", _1: v_panel };
      const _tmp$6 = { _0: "scrollTop", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_panel, "scrollTop") };
      const _tmp$7 = v__dollar.val;
      const _p$26 = "itinerary";
      v_route_return = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "itineraryTop", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$26]), "scrollTop") }], 5));
    } else {
      v_route_return = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    v_inspection.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mode", _1: v_mode.val }, { _0: "routeReturn", _1: v_route_return }, { _0: "position", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "clone", []) }, { _0: "rotation", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "quaternion"), "clone", []) }, { _0: "orbitTarget", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target"), "clone", []) }, { _0: "yaw", _1: v_yaw.val }, { _0: "pitch", _1: v_pitch.val }, { _0: "following", _1: v_following.val }], 8));
    v_inspection.val;
    const _p$26 = "inspect";
    v_mode.val = _p$26;
    v_mode.val;
    v_following.val = false;
    v_following.val;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_pressed.val, "clear", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_touches.val, "clear", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "mode", v_mode.val);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_orbit.val, "enabled", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_orbit.val, "enablePan", false);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_orbit.val, "minDistance", 2.2);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_orbit.val, "maxDistance", 24);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_camera.val, "fov", 43);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_camera.val, "updateProjectionMatrix", []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_inspection_controls.val, [true]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_inspected_machine.val, [_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "station"), () => v_focused.val), v_route_index]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_text.val, []);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
    const _p$27 = "(max-width: 700px)";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$27]), "matches"))) {
      const _tmp$4 = v__dollar.val;
      const _p$28 = "selection";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$28]);
      const _p$29 = "start";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "scrollIntoView", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "block", _1: _p$29 }], 1))]);
    }
    const _tmp$4 = v__dollar.val;
    const _p$28 = "close-tool";
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$28]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_open_inspection.val = _p$23;
  const _p$24 = (v_direction, v_control, v_alternate) => {
    const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "routeReturn"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_index = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "routeIndex"), v_direction);
    const v_visit = _M0FP36vectie14moontown_2dweb6bridge3get(v_route.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_visit);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_inspected_machine.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "station"), v_index]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_control, "disabled"))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_alternate, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_advance_inspection_visit.val = _p$24;
  const _p$25 = (arg_0) => {
    const v_restore_focus = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => true);
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_saved = v_inspection.val;
    v_inspection.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    v_inspection.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_return_inspected_machine.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "machine")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_orbit.val, "enablePan", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_orbit.val, "minDistance", 3);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_orbit.val, "maxDistance", 95);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "routeReturn"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_station.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "routeReturn"), "focused")]);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_select_mode.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "mode")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "position")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "orbitTarget")]);
    v_yaw.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "yaw");
    v_yaw.val;
    v_pitch.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "pitch");
    v_pitch.val;
    const _tmp = v_mode.val;
    const _p$27 = "overview";
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$27);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_orbit.val, "update", []);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "quaternion"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "rotation")]);
    v_following.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "following");
    v_following.val;
    const _tmp$2 = v_set_pressed.val;
    const _tmp$3 = v__dollar.val;
    const _p$29 = "follow";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$29]), v_following.val]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_inspection_controls.val, [false]);
    const _tmp$4 = v__dollar.val;
    const _p$30 = "route-nav";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$30]), "hidden", true);
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "machine");
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "processStep");
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "coverLift");
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "processMotion");
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate_fab.val, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_text.val, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw_lot_route.val, []);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_restore_focus)) {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "routeReturn"))) {
        const group_17362 = _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "routeReturn");
        const v_control = _M0FP36vectie14moontown_2dweb6bridge3get(group_17362, "control");
        const v_panel = _M0FP36vectie14moontown_2dweb6bridge3get(group_17362, "panel");
        const v_scroll_top = _M0FP36vectie14moontown_2dweb6bridge3get(group_17362, "scrollTop");
        const v_itinerary_top = _M0FP36vectie14moontown_2dweb6bridge3get(group_17362, "itineraryTop");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_panel, "scrollTop", v_scroll_top);
        const _tmp$5 = v__dollar.val;
        const _p$31 = "itinerary";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$31]), "scrollTop", v_itinerary_top);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_control, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      } else {
        const _tmp$5 = v__dollar.val;
        const _p$31 = "open-tool";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$31]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_close_inspection.val = _p$25;
  const _p$26 = (v_dt) => {
    const v_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const group_17654 = v_inspection.val;
    const v_machine = _M0FP36vectie14moontown_2dweb6bridge3get(group_17654, "machine");
    const _tmp = v_inspection.val;
    let _tmp$2;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_reduced.val, "matches"))) {
      _tmp$2 = 1;
    } else {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "opening");
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dt) * _M0FP36vectie14moontown_2dweb6bridge6number(2.3);
      _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [1, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$27)]);
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "opening", _tmp$2);
    const v_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "opening")]);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "index"), 2);
    const v_nx = _p$27;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "cover"), "position");
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.28);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_nx) ? 2.4 : 1.03) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.04);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "set", [_p$29, _p$30, _p$32]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "cover"), "rotation");
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(0.11) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "z", _p$33);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "cover");
    const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_nx);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$34, () => {
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_lift, 0.9, "<");
      return _p$35;
    }));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_playing.val, () => {
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "opening"), 1);
      return _p$35;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "time", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "time"), v_dt));
    }
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "time"), _M0FP36vectie14moontown_2dweb6bridge3add(v_chapter_duration.val, v_chapter_hold.val), ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "sequence"))) {
        const _p$36 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "step"), 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "index"))), "steps"), "length")));
        const v_next = _p$36;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_step.val, [v_next]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "time", 0);
      }
    }
    const group_18266 = v_inspection.val;
    v_step.val = _M0FP36vectie14moontown_2dweb6bridge3get(group_18266, "step");
    let v_motion;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "still"))) {
      v_motion = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_nx, () => {
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step.val, 0);
        return _p$36;
      })) ? 0.69 : 1;
    } else {
      const _tmp$6 = v_ease.val;
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "time")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_chapter_duration.val);
      v_motion = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "min", [1, _p$36])]);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "poseTool"), [v_machine, v_step.val, v_motion, true, true]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "coverLift", _M0FP36vectie14moontown_2dweb6bridge4call(v_lift, "toFixed", [3]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "processMotion", _M0FP36vectie14moontown_2dweb6bridge4call(v_motion, "toFixed", [3]));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_draw_inspection.val = _p$26;
  const _p$27 = () => {
    const v_s = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_lot.val));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target"), "set", [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages")) ? 6.91 : _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x"), _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages")) ? 1.4 : 2.5, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packageZ") : _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "z")]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target")]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "set", [9, 9, 11]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(0.9) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "aspect"));
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "add", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "multiplyScalar", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", [1, _p$28])])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_orbit.val, "update", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_frame_lot.val = _p$27;
  const _p$28 = () => {
    const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_following.val);
    const v_next = _p$29;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_next)) {
      const _tmp = v_select_mode.val;
      const _p$30 = "overview";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$30]);
    }
    v_following.val = v_next;
    v_following.val;
    const _tmp = v_set_pressed.val;
    const _tmp$2 = v__dollar.val;
    const _p$30 = "follow";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$30]), v_following.val]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_following.val)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_frame_lot.val, []);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_follow.val = _p$28;
  const _p$29 = () => {
    const v_s = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_lot.val));
    const _tmp = v_mode.val;
    const _p$30 = "overview";
    const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$30);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_transport_path.val, "visible", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_lot_pin.val, "hidden", true);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_points = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "remainingTransportPath"), [v_route.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_runs.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_lot.val)), v_s]);
    let v_count = 0;
    let v_i = 1;
    let first_19187 = true;
    while (true) {
      if (first_19187) {
        first_19187 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_points, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        break;
      }
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const group_19231 = _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$33));
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_19231, "0");
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_19231, "1");
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(group_19231, "2");
      const group_19252 = _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
      const v_next_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_19252, "0");
      const v_next_z = _M0FP36vectie14moontown_2dweb6bridge3get(group_19252, "2");
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_next_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const v_dx = _p$34;
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_next_z) - _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const v_dz = _p$35;
      const v_length = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dx, v_dz]);
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_length, 1e-07, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
        continue;
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_route_segment.val, "position");
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$37);
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dz) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_tmp$3, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$38)]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_route_segment.val, "rotation"), "y", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [v_dx, v_dz]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_route_segment.val, "scale"), "z", v_length);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_route_segment.val, "updateMatrix", []);
      const _tmp$4 = v_transport_path.val;
      const prior = v_count;
      v_count = _M0FP36vectie14moontown_2dweb6bridge3add(v_count, 1);
      v_count;
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "setMatrixAt", [prior, _M0FP36vectie14moontown_2dweb6bridge3get(v_route_segment.val, "matrix")]);
      continue;
    }
    const _tmp$2 = v_transport_path.val;
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_count, 0, ">");
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "visible", _p$32);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_transport_path.val, "count", v_count);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_count)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_transport_path.val, "instanceMatrix"), "needsUpdate", true);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_camera.val, "updateMatrixWorld", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "set", [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages")) ? 6.91 : _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x"), _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages")) ? 1.67 : 4.48, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packageZ") : _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "z")]), "project", [v_camera.val]);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "x"), 1)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "clientWidth"));
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_left = _p$34;
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "y"));
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "clientHeight"));
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_top = _p$37;
    const _tmp$3 = v_lot_pin.val;
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "z");
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$4, _p$38, "<=");
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$39, () => {
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_point.val, "z"), 1, ">=");
      return _p$40;
    }), () => {
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_left, 52, "<");
      return _p$40;
    }), () => {
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "clientWidth")) - _M0FP36vectie14moontown_2dweb6bridge6number(52);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_left, _p$40, ">");
      return _p$41;
    }), () => {
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_top, 52, "<");
      return _p$40;
    }), () => {
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "clientHeight")) - _M0FP36vectie14moontown_2dweb6bridge6number(8);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_top, _p$40, ">");
      return _p$41;
    }));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot_pin.val, "hidden"))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_pin.val, "style");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "round", [v_left]);
    const _p$40 = "px";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "left", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$40));
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_pin.val, "style");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "round", [v_top]);
    const _p$41 = "px";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "top", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$41));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_lot_pin.val, "hidden", false);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_draw_lot_route.val = _p$29;
  const _p$30 = (v_now) => {
    v_frame.val = 0;
    v_frame.val;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_disposed.val, () => v_context_lost.val), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden")), () => {
      const _tmp = v__dollar.val;
      const _p$31 = "visit";
      return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$31]), "open");
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    let v_dt;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_last_frame.val)) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now) - _M0FP36vectie14moontown_2dweb6bridge6number(v_last_frame.val);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
      v_dt = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "min", [0.05, _p$32]);
    } else {
      v_dt = 0;
    }
    v_last_frame.val = v_now;
    v_last_frame.val;
    const _tmp = v_mode.val;
    const _p$31 = "walk";
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$31);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_walk.val, [v_dt]);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw_inspection.val, [v_dt]);
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val)) {
        v_elapsed.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_elapsed.val, v_dt);
        v_elapsed.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "tickRoutes"), [v_route.val, v_runs.val, v_dt]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate_fab.val, []);
    }
    const _tmp$2 = v_mode.val;
    const _p$33 = "facility";
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$33);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "facilities"), "tick", [v_elapsed.val, v_facility_system.val]);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_following.val)) {
      const v_s = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_lot.val));
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(v_target.val, "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target")]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "set", [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages")) ? 6.91 : _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x"), _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages")) ? 1.4 : 2.5, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packages")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "packageZ") : _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "z")]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_dt);
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
      const _p$37 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "exp", [_p$36]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "lerp", [_tmp$4, _p$37]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "add", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_point.val, "copy", [v_target.val]), "sub", [_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target")])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target"), "copy", [v_target.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_orbit.val, "update", []);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw_lot_route.val, []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_renderer.val, "render", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val) ? v_detail_scene.val : v_scene.val, v_camera.val]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera.val, "position"), "toArray", []);
    const _p$35 = (v_value) => _M0FP36vectie14moontown_2dweb6bridge4call(v_value, "toFixed", [3]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$35]);
    const _p$36 = ",";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "camera", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "join", [_p$36]));
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset");
    const _tmp$7 = v_lot_states.val;
    const _p$37 = (v_s) => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x"), "toFixed", [2]);
      const _p$38 = ",";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$38), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "z"), "toFixed", [2]));
      const _p$39 = ",";
      return _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$39), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "lowering"), "toFixed", [2]));
    };
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$37]);
    const _p$38 = ";";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "pods", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "join", [_p$38]));
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset");
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "agents");
    const _p$39 = (v_a) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "person"), "position"), "z"), "toFixed", [2]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$39]);
    const _p$40 = ",";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "agentPositions", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "join", [_p$40]));
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset");
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "machines");
    const _p$41 = (v_machine) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine, "wafer"), "visible");
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "workingWafers", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "filter", [_p$41]), "length")]));
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset");
    let _tmp$16;
    const _tmp$17 = v_mode.val;
    const _p$42 = "facility";
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$17, _p$42);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
      _tmp$16 = v_facility_deck.val;
    } else {
      const _p$44 = "";
      _tmp$16 = _p$44;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "facility", _tmp$16);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset");
    let _tmp$19;
    const _tmp$20 = v_mode.val;
    const _p$44 = "facility";
    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$20, _p$44);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
      _tmp$19 = v_facility_system.val;
    } else {
      const _p$46 = "";
      _tmp$19 = _p$46;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "system", _tmp$19);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "drawCalls", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "info"), "render"), "calls")]));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "triangles", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "info"), "render"), "triangles")]));
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset");
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "domElement"), "width");
    const _p$46 = "x";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "buffer", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$22, _p$46), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_renderer.val, "domElement"), "height")));
    const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now) - _M0FP36vectie14moontown_2dweb6bridge6number(v_last_text.val);
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$47, 220, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$48, () => {
      const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_active_visit.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_lot.val)), "destinationIndex"));
      return _p$49;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_text.val, []);
      v_last_text.val = v_now;
      v_last_text.val;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_playing.val, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_pressed.val, "size")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_touches.val, "size")), () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection.val, () => {
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "opening"), 1, "<");
      return _p$49;
    })))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    }
    const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_frame.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
      v_last_frame.val = 0;
      v_last_frame.val;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_draw.val = _p$30;
  const _p$31 = () => {
    const _tmp = v__dollar.val;
    const _p$32 = "walk";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$32]);
    const _p$33 = () => {
      const _tmp$3 = v_select_mode.val;
      const _p$34 = "walk";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$34]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "focus", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "onclick", _p$33);
    const _tmp$3 = v__dollar.val;
    const _p$34 = "overview";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$34]);
    const _p$35 = () => {
      const _tmp$5 = v_select_mode.val;
      const _p$36 = "overview";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$36]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "onclick", _p$35);
    const _tmp$5 = v__dollar.val;
    const _p$36 = "facility";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$36]);
    const _p$37 = () => {
      const _tmp$7 = v_select_facility.val;
      const _p$38 = "stack";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$38]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "onclick", _p$37);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "decks"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$2) {
        const item_22086 = _bind$3[_];
        const _tmp$8 = v__dollar.val;
        const _p$38 = "deck";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$38]), "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_22086, "name"), _M0FP36vectie14moontown_2dweb6bridge3get(item_22086, "id")])]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$8 = v__dollar.val;
    const _p$38 = "deck";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$38]);
    const _p$39 = () => {
      const _tmp$10 = v_select_facility.val;
      const _tmp$11 = v__dollar.val;
      const _p$40 = "deck";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$40]), "value")]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "onchange", _p$39);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "systems"));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$5) {
        const item_22216 = _bind$6[_];
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$40 = "button";
        const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "createElement", [_p$40]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "system", _M0FP36vectie14moontown_2dweb6bridge3get(item_22216, "id"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(item_22216, "name"));
        const _p$41 = () => {
          const _tmp$12 = v_select_facility.val;
          const _p$42 = "stack";
          let _tmp$13;
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_facility_system.val, _M0FP36vectie14moontown_2dweb6bridge3get(item_22216, "id"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
            const _p$44 = "";
            _tmp$13 = _p$44;
          } else {
            _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(item_22216, "id");
          }
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$42, _tmp$13]);
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$41);
        const _tmp$12 = v__dollar.val;
        const _p$42 = "systems";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$42]), "append", [v_button]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$11 = v__dollar.val;
    const _p$40 = "reset";
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$40]);
    const _p$41 = () => {
      v_following.val = false;
      v_following.val;
      const _tmp$13 = v_set_pressed.val;
      const _tmp$14 = v__dollar.val;
      const _p$42 = "follow";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$42]), false]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "onclick", _p$41);
    const _tmp$13 = v__dollar.val;
    const _p$42 = "pause";
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$42]);
    const _p$43 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pause.val, [v_playing.val]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "onclick", _p$43);
    const _tmp$15 = v__dollar.val;
    const _p$44 = "open-tool";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$44]);
    const _p$45 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_inspection.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "onclick", _p$45);
    const _tmp$17 = v__dollar.val;
    const _p$46 = "visit";
    const v_visit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$46]);
    const _tmp$18 = v__dollar.val;
    const _p$47 = "cutaway";
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$47]);
    const _p$48 = () => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset"), "machine");
      const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$49, () => {
        const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_id);
        return _p$50;
      }), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "open")))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$50 = "iframe";
      const v_child = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "createElement", [_p$50]);
      const _p$51 = " · 机械剖视";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_child, "title", _M0FP36vectie14moontown_2dweb6bridge3add(v_id, _p$51));
      const _p$52 = "./equipment.html?inspect=";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_child, "src", _M0FP36vectie14moontown_2dweb6bridge3add(_p$52, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("encodeURIComponent"), [v_id])));
      const _p$53 = (v_event) => {
        const _p$54 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "origin"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "origin"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$54, () => {
          const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "source"), _M0FP36vectie14moontown_2dweb6bridge3get(v_child, "contentWindow"));
          return _p$55;
        }))) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "data");
        const _p$55 = "moontown:cutaway-ready";
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$55);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
          const _tmp$22 = v__dollar.val;
          const _p$57 = "visit-close";
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$57]), "hidden", true);
        }
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "data");
        const _p$57 = "moontown:close-cutaway";
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$22, _p$57);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_visit, "close", []);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const v_receive = _p$53;
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
      const _p$54 = "message";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$54, v_receive]);
      const _p$55 = "close";
      const _p$56 = () => {
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("removeEventListener");
        const _p$57 = "message";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$57, v_receive]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_child, "remove", []);
        const _tmp$23 = v__dollar.val;
        const _p$58 = "visit-close";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$58]), "hidden", false);
        v_last_frame.val = 0;
        v_last_frame.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
        const _tmp$24 = v__dollar.val;
        const _p$59 = "cutaway";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_p$59]), "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_visit, "addEventListener", [_p$55, _p$56, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "once", _1: true }], 1))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pressed.val, "clear", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_touches.val, "clear", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_visit, "append", [v_child]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_visit, "showModal", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "onclick", _p$48);
    const _tmp$20 = v__dollar.val;
    const _p$49 = "visit-close";
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$49]);
    const _p$50 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_visit, "close", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "onclick", _p$50);
    const _tmp$22 = v_lot_pin.val;
    const _p$51 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_inspection.val, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot_states.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_lot.val)), "destinationIndex"), v_lot_pin.val]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "onclick", _p$51);
    const _tmp$23 = v__dollar.val;
    const _p$52 = "close-tool";
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$52]);
    const _p$53 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_close_inspection.val, []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "onclick", _p$53);
    const _tmp$25 = v__dollar.val;
    const _p$54 = "route-prev";
    const v_previous = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_p$54]);
    const _tmp$26 = v__dollar.val;
    const _p$55 = "route-next";
    const v_next = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$55]);
    const _p$56 = () => {
      const _tmp$27 = v_advance_inspection_visit.val;
      const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$57, v_previous, v_next]);
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(v_previous, "onclick", _p$56);
    const _p$57 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_advance_inspection_visit.val, [1, v_next, v_previous]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_next, "onclick", _p$57);
    const _tmp$27 = v__dollar.val;
    const _p$58 = "play-cycle";
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$58]);
    const _p$59 = () => {
      const _p$60 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_inspection.val, "machine"), "assemblyFocus"))) {
        const _tmp$29 = v_select_assembly.val;
        const _p$61 = "";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$61]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "sequence", true);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_step.val, [0]);
      const _p$61 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pause.val, [false]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "onclick", _p$59);
    const _tmp$29 = v__dollar.val;
    const _p$60 = "assembly";
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$60]);
    const _p$61 = () => {
      const _p$62 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$31 = v_select_assembly.val;
      const _tmp$32 = v__dollar.val;
      const _p$63 = "assembly";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$63]), "value")]);
      const _tmp$33 = v__dollar.val;
      const _p$64 = "assembly";
      const _p$65 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$64]), "value"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$65)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_inspection.val, "sequence", false);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_step.val, [1, true]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "onchange", _p$61);
    const _tmp$31 = v__dollar.val;
    const _p$62 = "follow";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$62]), "onclick", v_follow.val);
    const _tmp$32 = v__dollar.val;
    const _p$63 = "lot";
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$63]);
    const _p$64 = () => {
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _tmp$35 = v__dollar.val;
      const _p$65 = "lot";
      v_lot.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$65]), "value")]);
      v_lot.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_following.val)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_frame_lot.val, []);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_text.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "onchange", _p$64);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$65 = "keydown";
    const _p$66 = (v_event) => {
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
      const _p$67 = "Escape";
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$35, _p$67);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$68, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "open")))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_visit, "close", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
      const _p$69 = "Escape";
      const _p$70 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$36, _p$69);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$70, () => v_inspection.val))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_close_inspection.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "addEventListener", [_p$65, _p$66]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_lot_names.val, "entries", []));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$35 = 0;
    while (true) {
      const _ = _tmp$35;
      if (_ < _bind$8) {
        const item_24816 = _bind$9[_];
        const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(item_24816, "0");
        const v_name = _M0FP36vectie14moontown_2dweb6bridge3get(item_24816, "1");
        const _tmp$36 = v__dollar.val;
        const _p$67 = "lot";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_p$67]), "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Option"), [v_name, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_index])])]);
        _tmp$35 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$67 = "";
    let v_section = _p$67;
    let v_list = _M0FP36vectie14moontown_2dweb6bridge7missing;
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_route.val, "entries", []));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$36 = 0;
    while (true) {
      const _ = _tmp$36;
      if (_ < _bind$11) {
        const item_24932 = _bind$12[_];
        const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(item_24932, "0");
        const v_visit$2 = _M0FP36vectie14moontown_2dweb6bridge3get(item_24932, "1");
        const _p$68 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit$2, "section"), v_section);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$68)) {
          v_section = _M0FP36vectie14moontown_2dweb6bridge3get(v_visit$2, "section");
          v_section;
          const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$69 = "h3";
          const v_title = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "createElement", [_p$69]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_title, "textContent", v_section);
          const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
          const _p$70 = "ol";
          v_list = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "createElement", [_p$70]);
          v_list;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_list, "start", _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1));
          const _tmp$39 = v__dollar.val;
          const _p$71 = "itinerary";
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$71]), "append", [v_title, v_list]);
        }
        const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$69 = "li";
        const v_step = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "createElement", [_p$69]);
        const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$70 = "button";
        const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "createElement", [_p$70]);
        const _p$71 = "button";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "type", _p$71);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_visit$2, "label"));
        const _p$72 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_open_inspection.val, [v_index]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$72);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_step, "append", [v_button]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_list, "append", [v_step]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_itinerary_rows.val, "push", [v_step]);
        _tmp$36 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations");
    const _p$68 = (v_s, v_index) => {
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$69 = "button";
      const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "createElement", [_p$69]);
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$70 = "small";
      const v_status = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "createElement", [_p$70]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "append", [_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "name"), v_status]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_set_pressed.val, [v_button, false]);
      const _p$71 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_choose_station.val, [v_index, true]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "onclick", _p$71);
      const _tmp$40 = v__dollar.val;
      const _p$72 = "stations";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$72]), "append", [v_button]);
      return v_button;
    };
    v_station_buttons.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "map", [_p$68]);
    v_station_buttons.val;
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _p$69 = "KeyW";
    const _p$70 = "KeyA";
    const _p$71 = "KeyS";
    const _p$72 = "KeyD";
    const _p$73 = "ArrowLeft";
    const _p$74 = "ArrowRight";
    const _p$75 = "ArrowUp";
    const _p$76 = "ArrowDown";
    const v_keys = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$38, [_M0FP36vectie14moontown_2dweb6bridge4list([_p$69, _p$70, _p$71, _p$72, _p$73, _p$74, _p$75, _p$76])]);
    const _tmp$39 = v_canvas.val;
    const _p$77 = "keydown";
    const _p$78 = (v_event) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "ctrlKey"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "metaKey")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "altKey")))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "code");
      const _p$79 = "Home";
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$40, _p$79);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$80)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        const _tmp$41 = v__dollar.val;
        const _p$81 = "reset";
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$81]), "click", []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "code");
      const _p$81 = "Enter";
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$41, _p$81);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$82)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pick.val, [0, 0]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$42 = v_mode.val;
      const _p$83 = "walk";
      const _p$84 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$42, _p$83);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$84, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_keys, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "code")])))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_pressed.val, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "code")]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "addEventListener", [_p$77, _p$78]);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
    const _p$79 = "keyup";
    const _p$80 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge4call(v_pressed.val, "delete", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "code")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$79, _p$80]);
    const _tmp$41 = v_canvas.val;
    const _p$81 = "blur";
    const _p$82 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_pressed.val, "clear", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "addEventListener", [_p$81, _p$82]);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
    const _p$83 = "blur";
    const _p$84 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pressed.val, "clear", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_touches.val, "clear", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$83, _p$84]);
    const _tmp$43 = v_canvas.val;
    const _p$85 = "pointerdown";
    const _p$86 = (v_e) => {
      const _p$87 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "button"), 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$87, () => {
        const _p$88 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "isPrimary"));
        return _p$88;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      v_pointer.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId") }, { _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX") }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY") }, { _0: "distance", _1: 0 }], 4));
      v_pointer.val;
      const _tmp$44 = v_mode.val;
      const _p$88 = "walk";
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$44, _p$88);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$89)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "setPointerCapture", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId")]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "addEventListener", [_p$85, _p$86]);
    const _tmp$44 = v_canvas.val;
    const _p$87 = "pointermove";
    const _p$88 = (v_e) => {
      const _p$89 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$89)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "x"));
      const v_dx = _p$90;
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "y"));
      const v_dy = _p$91;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pointer.val, "x", _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pointer.val, "y", _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pointer.val, "distance", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "distance"), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dx, v_dy])));
      const _tmp$45 = v_mode.val;
      const _p$92 = "walk";
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$45, _p$92);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$93)) {
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_yaw.val);
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0042);
        const _p$95 = _tmp$46 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$94);
        v_yaw.val = _p$95;
        v_yaw.val;
        const _tmp$47 = v_clamp.val;
        const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch.val);
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dy) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0042);
        const _p$97 = _tmp$48 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$96);
        const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.23);
        v_pitch.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_p$97, _p$98, 1.23]);
        v_pitch.val;
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_orientation.val, []);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "addEventListener", [_p$87, _p$88]);
    const _tmp$45 = v_canvas.val;
    const _p$89 = "pointerup";
    const _p$90 = (v_e) => {
      const _p$91 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$91)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_pointer.val, "distance"), 6, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$92)) {
        const v_bounds = _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "getBoundingClientRect", []);
        const _tmp$46 = v_pick.val;
        const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "left"));
        const _p$94 = _tmp$47 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$93);
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$94) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "width"));
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$95) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "top"));
        const _p$98 = _tmp$49 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$97);
        const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$98) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bounds, "height"));
        const _p$100 = _tmp$48 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$99);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [_p$96, _p$100]);
      }
      v_pointer.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_pointer.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "addEventListener", [_p$89, _p$90]);
    const _p$91 = "pointercancel";
    const _p$92 = "lostpointercapture";
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$91, _p$92]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$46 = 0;
    while (true) {
      const _ = _tmp$46;
      if (_ < _bind$14) {
        const item_27365 = _bind$15[_];
        const _tmp$47 = v_canvas.val;
        const _p$93 = () => {
          v_pointer.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
          v_pointer.val;
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "addEventListener", [item_27365, _p$93]);
        _tmp$46 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$47 = v__dollar.val;
    const _p$93 = "motion";
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_p$93]);
    const _p$94 = "button";
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "querySelectorAll", [_p$94]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$49 = 0;
    while (true) {
      const _ = _tmp$49;
      if (_ < _bind$17) {
        const item_27475 = _bind$18[_];
        const _p$95 = "pointerdown";
        const _p$96 = (v_e) => {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_e, "preventDefault", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(item_27475, "setPointerCapture", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId")]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_touches.val, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_27475, "dataset"), "move")]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(item_27475, "addEventListener", [_p$95, _p$96]);
        const _p$97 = "pointerup";
        const _p$98 = "pointercancel";
        const _p$99 = "lostpointercapture";
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$97, _p$98, _p$99]));
        const _bind$20 = _bind$19.len;
        const _bind$21 = _bind$19.buf;
        let _tmp$50 = 0;
        while (true) {
          const _$2 = _tmp$50;
          if (_$2 < _bind$20) {
            const item_27724 = _bind$21[_$2];
            const _p$100 = (v_e) => _M0FP36vectie14moontown_2dweb6bridge4call(v_touches.val, "delete", [_M0FP36vectie14moontown_2dweb6bridge3get(v_e, "pointerId")]);
            _M0FP36vectie14moontown_2dweb6bridge4call(item_27475, "addEventListener", [item_27724, _p$100]);
            _tmp$50 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$49 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$95 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6global("parent"), _M0FP36vectie14moontown_2dweb6bridge6global("self"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$95)) {
      const _tmp$50 = v__dollar.val;
      const _p$96 = "gallery";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [_p$96]), "hidden", true);
      const _tmp$51 = v__dollar.val;
      const _p$97 = "return";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$97]), "hidden", false);
      const _p$98 = () => {
        const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6global("parent");
        const _p$99 = "moontown:close-fab";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "postMessage", [_p$99, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "origin")]);
      };
      const v_leave = _p$98;
      const _tmp$52 = v__dollar.val;
      const _p$99 = "return";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_p$99]), "onclick", v_leave);
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$100 = "keydown";
      const _p$101 = (v_event) => {
        const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
        const _p$102 = "Escape";
        const _p$103 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$54, _p$102);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$103, () => {
          const _p$104 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "defaultPrevented"));
          return _p$104;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_leave, []);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "addEventListener", [_p$100, _p$101]);
      const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6global("parent");
      const _p$102 = "moontown:fab-controls-ready";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "postMessage", [_p$102, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "origin")]);
    }
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$96 = "visibilitychange";
    const _p$97 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pressed.val, "clear", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_touches.val, "clear", []);
      v_last_frame.val = 0;
      v_last_frame.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("cancelAnimationFrame"), [v_frame.val]);
        v_frame.val = 0;
        v_frame.val;
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "addEventListener", [_p$96, _p$97]);
    const _tmp$51 = v_reduced.val;
    const _p$98 = "change";
    const _p$99 = (v_event) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "matches"))) {
        v_following.val = false;
        v_following.val;
        const _tmp$52 = v_set_pressed.val;
        const _tmp$53 = v__dollar.val;
        const _p$100 = "follow";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$100]), false]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pause.val, [true]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "addEventListener", [_p$98, _p$99]);
    const _tmp$52 = v_canvas.val;
    const _p$100 = "webglcontextlost";
    const _p$101 = (v_event) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      v_context_lost.val = true;
      v_context_lost.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("cancelAnimationFrame"), [v_frame.val]);
      v_frame.val = 0;
      v_frame.val;
      const _tmp$53 = v__dollar.val;
      const _p$102 = "loading";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_p$102]), "hidden", false);
      const _tmp$54 = v__dollar.val;
      const _p$103 = "loading";
      const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_p$103]);
      const _p$104 = "图形上下文丢失，请重新打开。";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$55, "textContent", _p$104);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "addEventListener", [_p$100, _p$101]);
    const _tmp$53 = v_canvas.val;
    const _p$102 = "webglcontextrestored";
    const _p$103 = () => {
      v_context_lost.val = false;
      v_context_lost.val;
      const _tmp$54 = v__dollar.val;
      const _p$104 = "loading";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_p$104]), "hidden", true);
      v_last_frame.val = 0;
      v_last_frame.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "addEventListener", [_p$102, _p$103]);
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
    const _p$104 = "pagehide";
    const _p$105 = (v_event) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "persisted"))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_disposed.val = true;
      v_disposed.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("cancelAnimationFrame"), [v_frame.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_resize_observer.val, "disconnect", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_orbit.val, "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_renderer.val, "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_transport_path.val, "geometry"), "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_transport_path.val, "material"), "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_transport_path.val, "dispose", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_p$104, _p$105]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_bind.val = _p$31;
  const _p$32 = () => {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "initViewerUI"), []);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "WebGLRenderer");
    const _tmp$2 = { _0: "canvas", _1: v_canvas.val };
    const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "compactGraphics"));
    const _tmp$3 = { _0: "antialias", _1: _p$33 };
    const _p$34 = "high-performance";
    v_renderer.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, { _0: "powerPreference", _1: _p$34 }], 3))]);
    v_renderer.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_renderer.val, "toneMapping", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "ACESFilmicToneMapping"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_renderer.val, "toneMappingExposure", 1.07);
    v_scene.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Scene"), []);
    v_scene.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_scene.val, "background", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Color"), [13099494]));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_scene.val, "fog", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Fog"), [14019051, 60, 130]));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "HemisphereLight"), [14808575, 11910323, 2.25])]);
    const v_key = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DirectionalLight"), [16774628, 2.1]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_key, "position");
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(7);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "set", [_p$35, 16, 7]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [v_key]);
    const v_fill = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DirectionalLight"), [9947871, 0.65]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fill, "position");
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(7);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "set", [9, 6, _p$36]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [v_fill]);
    v_detail_scene.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Scene"), []);
    v_detail_scene.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_detail_scene.val, "background", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Color"), [14740719]));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_detail_scene.val, "fog", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Fog"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_detail_scene.val, "background"), 11, 38]));
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_scene.val, "children"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const item_29940 = _bind$3[_];
        _M0FP36vectie14moontown_2dweb6bridge4call(v_detail_scene.val, "add", [_M0FP36vectie14moontown_2dweb6bridge4call(item_29940, "clone", [])]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_floor = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PlaneGeometry"), [180, 180]), _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 13885666 }, { _0: "roughness", _1: 0.84 }], 2))])]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_floor, "rotation");
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "x", _p$38);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_detail_scene.val, "add", [v_floor]);
    v_model.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildFab"), []);
    v_model.val;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "root")]);
    const v_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "BoxGeometry"), [0.24, 0.032, 1]);
    const v_material = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16758863 }, { _0: "toneMapped", _1: false }], 2))]);
    v_transport_path.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "InstancedMesh"), [v_geometry, v_material, 5]);
    v_transport_path.val;
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_transport_path.val, "instanceMatrix"), "setUsage", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DynamicDrawUsage")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_transport_path.val, "frustumCulled", false);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_scene.val, "add", [v_transport_path.val]);
    v_camera.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PerspectiveCamera"), [64, 1, 0.07, 170]);
    v_camera.val;
    v_orbit.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "OrbitControls"), [v_camera.val, v_canvas.val]);
    v_orbit.val;
    _M0FP36vectie14moontown_2dweb6bridge3put(v_orbit.val, "minDistance", 3);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_orbit.val, "maxDistance", 95);
    const _tmp$8 = v_orbit.val;
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "maxPolarAngle", _p$39);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_orbit.val, "target"), "set", [0, 0.2, 0]);
    const _tmp$9 = v_orbit.val;
    const _p$40 = "change";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "addEventListener", [_p$40, v_invalidate.val]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bind.val, []);
    const _p$41 = () => {
      const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "clientWidth");
      const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "clientHeight");
      const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_w);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$42, () => {
        const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_h);
        return _p$43;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "resizeScene"), [v_renderer.val, v_w, v_h, 1.5]);
      const _tmp$10 = v_camera.val;
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(v_h);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "aspect", _p$43);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_projection.val, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_resize = _p$41;
    v_resize_observer.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("ResizeObserver"), [v_resize]);
    v_resize_observer.val;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_resize_observer.val, "observe", [v_stage.val]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_resize, []);
    const _tmp$10 = v_select_mode.val;
    const _p$42 = "walk";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$42]);
    const _tmp$11 = v_pause.val;
    const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_playing.val);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$43]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate_fab.val, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_text.val, []);
    const _tmp$12 = v__dollar.val;
    const _p$44 = "loading";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$44]), "hidden", true);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage.val, "dataset");
    const _p$45 = "true";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "ready", _p$45);
    const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6global("parent"), _M0FP36vectie14moontown_2dweb6bridge6global("self"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas.val, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_invalidate.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_start.val = _p$32;
  const _p$33 = "WY-0241";
  const _p$34 = "WY-0242";
  const _p$35 = "WY-0243";
  v_lot_names.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34, _p$35]);
  v_route.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "makeRoute"), [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stations")]);
  v_runs.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "startLots"), [v_route.val]);
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
  const _p$36 = "(prefers-reduced-motion: reduce)";
  v_reduced.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$36]);
  const _p$37 = (v_id) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$38 = "fab-";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getElementById", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$38, v_id)]);
  };
  v__dollar.val = _p$37;
  const _tmp$2 = v__dollar.val;
  const _p$38 = "canvas";
  v_canvas.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$38]);
  const _tmp$3 = v__dollar.val;
  const _p$39 = "stage";
  v_stage.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$39]);
  const _tmp$4 = v__dollar.val;
  const _p$40 = "lot-pin";
  v_lot_pin.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$40]);
  v_pressed.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
  v_touches.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
  v_point.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
  v_target.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
  v_movement.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Euler");
  const _p$41 = "YXZ";
  v_view_euler.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [0, 0, 0, _p$41]);
  v_ray.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Raycaster"), []);
  v_mouse.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector2"), []);
  v_route_segment.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Object3D"), []);
  v_clamp.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "clamp");
  v_lerp.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp");
  const _p$42 = (v_t) => {
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$43);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
    const _p$45 = _tmp$7 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$44);
    const _p$46 = _tmp$6 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$45);
    return _p$46;
  };
  v_ease.val = _p$42;
  v_chapter_duration.val = 2.6;
  v_chapter_hold.val = 0.55;
  const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
  const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 1.37, _p$44, 5.9]);
  const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.41);
  const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, 1.99, _p$46, 6.5]);
  const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
  const _tmp$8 = { _0: "ST-01", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([0.24, 2.3, _p$47, 5.9])]) };
  const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
  const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$48, 1.37, _p$49, 5.2]);
  const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.53, 1.6, _p$50, 5.3]);
  const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
  const _tmp$11 = { _0: "DP-02", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([0.02, 1.35, _p$51, 5.1])]) };
  const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([0.18, 1.44, _p$52, 5]);
  const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.64, 1.69, _p$53, 5.2]);
  const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
  const _tmp$14 = { _0: "ET-04", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, 1.53, 0.06, 3.7])]) };
  const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.51, 1.44, _p$55, 5.1]);
  const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([0.66, 1.61, _p$56, 3.8]);
  const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
  const _tmp$17 = { _0: "IN-05", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([0.93, 1.56, _p$57, 4.4])]) };
  const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
  const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([0.62, 1.36, _p$58, 4.8]);
  const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([0.67, 1.51, _p$59, 3.8]);
  const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
  const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
  const _tmp$20 = { _0: "TE-06", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_p$60, 1.66, _p$61, 5.6])]) };
  const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
  const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([0.16, 1.31, _p$62, 5.2]);
  const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([0.66, 1.45, _p$63, 4.3]);
  const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
  const _tmp$23 = { _0: "WC-07", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$21, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge4list([0.71, 1.36, _p$64, 4.2])]) };
  const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
  const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
  const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, 1.39, _p$66, 4.3]);
  const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
  const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0.13, 1.51, _p$67, 5.3]);
  const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
  const _tmp$26 = { _0: "CT-08", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([0.84, 1.38, _p$68, 4.3])]) };
  const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.16);
  const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
  const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$69, 1.83, _p$70, 4.4]);
  const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
  const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.79);
  const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$71, 1.7, _p$72, 5]);
  const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
  const _tmp$29 = { _0: "IM-09", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, _tmp$28, _M0FP36vectie14moontown_2dweb6bridge4list([0.47, 1.41, _p$73, 4.7])]) };
  const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([0.63, 1.43, _p$74, 4.5]);
  const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
  const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([0.58, 1.4, _p$75, 4.6]);
  const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
  const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
  const _tmp$32 = { _0: "CP-10", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$30, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_p$76, 1.33, _p$77, 4.3])]) };
  const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
  const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, 1.36, _p$79, 4.6]);
  const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
  const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 1.48, _p$81, 4.4]);
  const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
  const _tmp$35 = { _0: "PK-11", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$33, _tmp$34, _M0FP36vectie14moontown_2dweb6bridge4list([0.12, 1.47, _p$82, 5.8])]) };
  const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
  const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
  const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$83, 1.43, _p$84, 5]);
  const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
  const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 1.43, _p$85, 4.7]);
  const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
  v_chapter_views.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$11, _tmp$14, _tmp$17, _tmp$20, _tmp$23, _tmp$26, _tmp$29, _tmp$32, _tmp$35, { _0: "FT-12", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$36, _tmp$37, _M0FP36vectie14moontown_2dweb6bridge4list([0.47, 1.43, _p$86, 5.1])]) }], 11));
  v_frame.val = 0;
  v_last_frame.val = 0;
  v_elapsed.val = 0;
  const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
  v_last_text.val = _p$87;
  const _p$88 = "walk";
  v_mode.val = _p$88;
  const _p$89 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_reduced.val, "matches"));
  v_playing.val = _p$89;
  v_following.val = false;
  const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
  v_focused.val = _p$90;
  v_lot.val = 0;
  v_itinerary_rows.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
  v_active_visit.val = _p$91;
  v_inspection.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
  v_detail_scene.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _p$92 = "stack";
  v_facility_deck.val = _p$92;
  const _p$93 = "";
  v_facility_system.val = _p$93;
  v_yaw.val = 0;
  v_pitch.val = 0;
  v_pointer.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
  v_scene.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_renderer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_camera.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_orbit.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_model.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_transport_path.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  v_station_buttons.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  v_lot_states.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  v_tool_states.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  v_disposed.val = false;
  v_context_lost.val = false;
  v_resize_observer.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _bind = _M0FP36vectie14moontown_2dweb6bridge7attempt(() => {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_start.val, []);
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
    const _Err = _bind;
    const _failure = _Err._0;
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("console"), "error", [_failure]);
    const _tmp$38 = v__dollar.val;
    const _p$94 = "loading";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$94]), "hidden", false);
    const _tmp$39 = v__dollar.val;
    const _p$95 = "loading";
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$95]);
    const _p$96 = "无法载入晶圆厂，请检查三维图形支持后重试。";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "textContent", _p$96);
  }
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb7fab__js10initialize({"Rend": townImport0, "OrbitControls": townImport1["OrbitControls"], "compactGraphics": townImport2["compactGraphics"], "resizeScene": townImport2["resizeScene"], "initViewerUI": townImport3["initViewerUI"], "viewerIcon": townImport3["viewerIcon"], "buildFab": townImport4["buildFab"], "floorLimit": townImport4["floorLimit"], "poseTool": townImport4["poseTool"], "stations": townImport4["stations"], "toolReferences": townImport4["toolReferences"], "processReferences": townImport4["processReferences"], "decks": townImport5["decks"], "systems": townImport5["systems"], "makeRoute": townImport6["makeRoute"], "remainingTransportPath": townImport6["remainingTransportPath"], "routeView": townImport6["routeView"], "startLots": townImport6["startLots"], "tickRoutes": townImport6["tickRoutes"]});
