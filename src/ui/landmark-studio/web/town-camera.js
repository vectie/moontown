// Generated from src/ui/town-web/town_camera_js/module.mbt by scripts/build-web.mbtx
import "./town-wheel.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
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
function _M0FP36vectie14moontown_2dweb16town__camera__js10initialize(_bindings) {
  const v_viewport = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_for_canvas = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_url = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_valid = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_snapshots = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_new_id = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_entry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_restoring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_current_camera = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_save_camera = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_push_map = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_restore_camera = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pending = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_after_gesture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_is_town_spatial_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_width, v_height) => {
    const _tmp = { _0: "w", _1: v_width };
    const _tmp$2 = { _0: "h", _1: v_height };
    const _tmp$3 = { _0: "height", _1: v_height };
    const _tmp$4 = { _0: "shear", _1: 0 };
    const _tmp$5 = { _0: "offset", _1: 0 };
    const _p$3 = (_v__x, v_y) => v_y;
    const _tmp$6 = { _0: "screenY", _1: _p$3 };
    const _p$4 = (_v__x, v_y) => v_y;
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, { _0: "localY", _1: _p$4 }], 7));
  };
  v_viewport.val = _p$2;
  const _p$3 = (v_canvas) => {
    const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientWidth");
    const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight");
    const v_previous = _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "townProjection");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_previous, () => {
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "w"), v_w);
      return _p$4;
    }), () => {
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, "height"), v_h);
      return _p$4;
    }))) {
      return v_previous;
    }
    return _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "townProjection", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_viewport.val, [v_w, v_h]));
  };
  v_for_canvas.val = _p$3;
  const _p$4 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid.val, [v_c]), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "livingRoom")))) {
      const _tmp = { _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x") };
      const _tmp$2 = { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y") };
      const _tmp$3 = { _0: "z", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z") };
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetFollow"));
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, { _0: "follow", _1: _p$6 }, { _0: "presetWidth", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetFollow"), () => {
        const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetOverview"));
        return _p$7;
      }), () => {
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetInitialZoom"));
        return _p$7;
      })) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetInitialWidth") : _M0FP36vectie14moontown_2dweb6bridge7missing }], 5));
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
  };
  v_current_camera.val = _p$4;
  const _p$5 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_camera.val, []);
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_c);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => v_restoring.val), () => {
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_entry.val, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state"), "townEntry"));
      return _p$7;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_snapshots.val, "set", [v_entry.val, v_c]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("history");
    const object_2576 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2576, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_2576, "townCamera", v_c);
    const _p$7 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "replaceState", [object_2576, _p$7]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_save_camera.val = _p$5;
  const _p$6 = (v_url$2, arg_1) => {
    const v_same_view = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_restoring.val, () => {
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_same_view);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => {
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [v_url$2, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "href"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href"));
        return _p$8;
      });
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_save_camera.val, []);
    v_entry.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_new_id.val, []);
    v_entry.val;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("history");
    const object_2835 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2835, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_2835, "townEntry", v_entry.val);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_2835, "townCamera", _M0FP36vectie14moontown_2dweb6bridge11null__value);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_2835, "townViewerFrom", false);
    const _p$7 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "pushState", [object_2835, _p$7, v_url$2]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_push_map.val = _p$6;
  const _p$7 = () => {
    const v_saved = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_snapshots.val, "get", [v_entry.val]), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state"), "townCamera"));
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCamera");
    const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid.val, [v_saved]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "livingRoom"));
      return _p$9;
    }))) {
      return false;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "presetWidth"), () => {
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "presetWidth"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetInitialWidth"));
      return _p$9;
    }), () => {
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetOverview"));
      return _p$9;
    }))) {
      return false;
    }
    _M0FP36vectie14moontown_2dweb6bridge6remove(v_c, "streetTransition");
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [v_c, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "x") }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "y") }, { _0: "z", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "z") }, { _0: "streetFollow", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_saved, "follow") }], 4))]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("globalThis");
    const _p$9 = "history";
    _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp, "__moontownGoldenValleyRender", [_p$9]);
    return true;
  };
  v_restore_camera.val = _p$7;
  const _p$8 = (v_event) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target"), "id");
    const _p$9 = "energy-valley-canvas";
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$9);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$10, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target");
      const _p$11 = ".street-world-entry, .street-art-preview, .town-landmark-pins button";
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "closest", [_p$11]));
      return _p$12;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_pending.val]);
    v_pending.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setTimeout"), [v_save_camera.val, 120]);
    v_pending.val;
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_after_gesture.val = _p$8;
  const _p$9 = (v_route) => {
    const v_params = _M0FP36vectie14moontown_2dweb6bridge3get(v_route, "searchParams");
    const _p$10 = "community";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$10]);
    const _p$11 = "1";
    const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$11);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = "request";
      const _p$14 = "area";
      const _p$15 = "panel";
      const _p$16 = "edit";
      const _p$17 = "registration-review";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14, _p$15, _p$16, _p$17]);
      const _p$18 = (v_key) => _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "has", [v_key]);
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "some", [_p$18]));
      return _p$19;
    });
  };
  v_is_town_spatial_route.val = _p$9;
  const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("navigator"), "deviceMemory"), 0, ">");
  const v_compact = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$10, () => {
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("navigator"), "deviceMemory"), 4, "<=");
    return _p$11;
  }), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$11 = "RK3588|rockchip";
    const _p$12 = "i";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$11, _p$12]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("navigator"), "userAgent")]);
  }), () => {
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("navigator"), "deviceMemory"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$11, () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$12 = "linux.*(?:aarch64|armv8)";
      const _p$13 = "i";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$12, _p$13]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("navigator"), "userAgent")]);
    }), () => {
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("navigator"), "hardwareConcurrency"), 8, "<=");
      return _p$12;
    });
  });
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "compact", _1: v_compact }, { _0: "forCanvas", _1: v_for_canvas.val }], 2)));
  v_url.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_url.val, "searchParams");
  const _p$11 = "view";
  const v_view = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$11]);
  const _p$12 = "region";
  const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_view, _p$12);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$13, () => {
    const _p$14 = "town";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_view, _p$14);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => {
      const _p$16 = "area";
      const _p$17 = "panel";
      const _p$18 = "layer";
      const _p$19 = "edit";
      const _p$20 = "request";
      const _p$21 = "registration-review";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17, _p$18, _p$19, _p$20, _p$21]);
      const _p$22 = (v_k) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_url.val, "searchParams"), "has", [v_k]);
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "some", [_p$22]));
      return _p$23;
    });
  }))) {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url.val, "searchParams");
    const _p$14 = "view";
    const _p$15 = "overview";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_p$14, _p$15]);
    const _p$16 = "region";
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_view, _p$16);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url.val, "searchParams");
      const _p$18 = "district";
      const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "has", [_p$18]));
      return _p$19;
    }))) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_url.val, "searchParams");
      const _p$18 = "projects";
      const _p$19 = "1";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "set", [_p$18, _p$19]);
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state");
    const _p$18 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "replaceState", [_tmp$4, _p$18, v_url.val]);
  }
  const _p$14 = (v_c) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_c, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]), "every", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite")])), () => {
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), 0, ">");
    return _p$15;
  });
  v_valid.val = _p$14;
  v_snapshots.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
  const _p$15 = () => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge6global("crypto"), "randomUUID", []), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("performance"), "timeOrigin"), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("performance"), "now", []))]));
  v_new_id.val = _p$15;
  v_entry.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state"), "townEntry"), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_new_id.val, []));
  v_restoring.val = false;
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
  const object_1871 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
  _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1871, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state")]);
  _M0FP36vectie14moontown_2dweb6bridge3put(object_1871, "townEntry", v_entry.val);
  const _p$16 = "";
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "replaceState", [object_1871, _p$16]);
  const _p$17 = (v_target) => {
    const _p$18 = "request";
    const _p$19 = "layer";
    const _p$20 = "area";
    const _p$21 = "building";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19, _p$20, _p$21]);
    const _p$22 = (v_k) => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "searchParams"), "get", [v_k]), () => {
      const _p$23 = "";
      return _p$23;
    });
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$22]);
    const _p$23 = "|";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "join", [_p$23]);
  };
  const v_surface_key = _p$17;
  const v_active_route = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_url.val);
  const v_writing_surface = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay");
  const _p$18 = (v_target) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_restoring.val, () => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "href"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href"));
      return _p$19;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_surface_key, [v_target]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_surface_key, [v_active_route.val]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_writing_surface.val);
      return _p$20;
    }), () => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$20 = "#app";
      return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "querySelector", [_p$20]), "firstChild");
    }))) {
      const v_camera = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_camera.val, []), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state"), "townCamera"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_push_map.val, [v_target]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_camera)) {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
        const object_3605 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3605, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state")]);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_3605, "townCamera", v_camera);
        const _p$20 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "replaceState", [object_3605, _p$20, v_target]);
      }
      v_writing_surface.val = true;
      v_writing_surface.val;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("queueMicrotask");
      const _p$20 = () => {
        v_writing_surface.val = false;
        v_writing_surface.val;
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$20]);
    } else {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state");
      const _p$20 = "";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "replaceState", [_tmp$5, _p$20, v_target]);
    }
    v_active_route.val = v_target;
    v_active_route.val;
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "writeRoute", _p$18);
  v_pending.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$19 = "wheel";
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "addEventListener", [_p$19, v_after_gesture.val, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }, { _0: "capture", _1: true }], 2))]);
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$20 = "pointerup";
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "addEventListener", [_p$20, v_after_gesture.val, true]);
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
  const _p$21 = "pagehide";
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$21, v_save_camera.val]);
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$22 = "click";
  const _p$23 = (v_event) => {
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target");
    const _p$24 = ".street-recenter";
    const v_recenter = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$8, "closest", [_p$24]);
    const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_recenter);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$25, () => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target");
      const _p$26 = "#street-overview";
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$9, "closest", [_p$26]));
      return _p$27;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_u = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_u, "searchParams");
    const _p$26 = "view";
    let _tmp$10;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_recenter, () => {
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$27 = "street-overview";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "getElementById", [_p$27]);
      const _p$28 = "aria-pressed";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "getAttribute", [_p$28]);
      const _p$29 = "true";
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$13, _p$29);
      return _p$30;
    }))) {
      const _p$27 = "living-room";
      _tmp$10 = _p$27;
    } else {
      const _p$27 = "overview";
      _tmp$10 = _p$27;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "set", [_p$26, _tmp$10]);
    const _p$27 = "road";
    const _p$28 = "district";
    const _p$29 = "projects";
    const _p$30 = "landmarks";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, _p$29, _p$30]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_5258 = _bind$3[_];
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_u, "searchParams"), "delete", [item_5258]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = v_push_map.val;
    const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_recenter);
    const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_u, _p$32]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "addEventListener", [_p$22, _p$23, true]);
  const v_restore_generation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
  const v_requested_overview = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("addEventListener");
  const _p$24 = "popstate";
  const _p$25 = () => {
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v_restore_generation.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_restore_generation.val, 1);
    const v_generation = v_restore_generation.val;
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$26 = "street-overview";
    const v_button = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "getElementById", [_p$26]);
    const v_target = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_pending.val]);
    const v_leaving = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_current_camera.val, []);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_leaving, () => {
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_restoring.val);
      return _p$27;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_snapshots.val, "set", [v_entry.val, v_leaving]);
    }
    v_state.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("history"), "state");
    v_entry.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "townEntry"), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_new_id.val, []));
    v_entry.val;
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_surface_key, [v_target]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_surface_key, [v_active_route.val]));
    const v_changed_surface = _p$27;
    const v_deliver = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moonTownSpaceDeliver");
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_deliver);
    const _p$29 = "function";
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$28, _p$29);
    const v_restore_spatial = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$30, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_is_town_spatial_route.val, [v_active_route.val])), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_is_town_spatial_route.val, [v_target])), () => {
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_active_route.val, "searchParams");
      const _p$31 = "layer";
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "has", [_p$31]), () => {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "searchParams");
        const _p$32 = "layer";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "has", [_p$32]);
      });
    });
    const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_restore_spatial);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$31, () => _M0FP36vectie14moontown_2dweb6bridge11alternative(v_changed_surface, () => {
      const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_button);
      return _p$32;
    })))) {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "reload", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    v_active_route.val = v_target;
    v_active_route.val;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "searchParams");
    const _p$32 = "view";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "get", [_p$32]);
    const _p$33 = "overview";
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$33);
    const v_overview = _p$34;
    let v_previous;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_restoring.val)) {
      v_previous = v_requested_overview.val;
    } else {
      const _p$35 = "aria-pressed";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge10method__if(v_button, "getAttribute", [_p$35]);
      const _p$36 = "true";
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$36);
      v_previous = _p$37;
    }
    v_requested_overview.val = v_overview;
    v_requested_overview.val;
    v_restoring.val = true;
    v_restoring.val;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_restore_spatial)) {
      const _p$35 = "restore-history";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_deliver, [_p$35]);
    } else {
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_previous, v_overview);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_button, "click", []);
      }
    }
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame");
    const _p$35 = () => {
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame");
      const _p$36 = () => {
        const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_generation, v_restore_generation.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
        const _tmp$15 = v_state.val;
        const _p$38 = "";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "replaceState", [_tmp$15, _p$38, v_target]);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$39 = "energy-valley-canvas";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "getElementById", [_p$39]))) {
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("dispatchEvent");
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Event");
          const _p$40 = "town-map-route";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$18, [_p$40])]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_restore_camera.val, []);
        }
        v_restoring.val = false;
        v_restoring.val;
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$36]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$35]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$24, _p$25]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "viewport", _1: v_viewport.val }, { _0: "compact", _1: v_compact }, { _0: "forCanvas", _1: v_for_canvas.val }, { _0: "saveCamera", _1: v_save_camera.val }, { _0: "pushMap", _1: v_push_map.val }, { _0: "restoreCamera", _1: v_restore_camera.val }], 6));
}

const townModule = _M0FP36vectie14moontown_2dweb16town__camera__js10initialize({});
export const viewport = townModule["viewport"];
export const compact = townModule["compact"];
export const forCanvas = townModule["forCanvas"];
export const saveCamera = townModule["saveCamera"];
export const pushMap = townModule["pushMap"];
export const restoreCamera = townModule["restoreCamera"];
