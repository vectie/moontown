// Generated from src/ui/town-web/miniapp_building_profile_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:crypto"
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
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
function _M0FP36vectie14moontown_2dweb31miniapp__building__profile__mjs10initialize(bindings) {
  const v_fields = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_editable = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_response = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_failure = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_object = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_valid_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_profile_edit_action = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_valid_profile = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_building_profile = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_building, v_user_id) => {
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_editable.val, [v_building, v_user_id]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    const _tmp = { _0: "buildingId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "id") };
    const _tmp$2 = { _0: "expectedVersion", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "version") };
    const _tmp$3 = { _0: "fields", _1: _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_fields.val])])) };
    const _p$4 = "/miniapp/buildings/profile/preview";
    const _tmp$4 = { _0: "previewPath", _1: _p$4 };
    const _p$5 = "/miniapp/buildings/profile/apply";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "applyPath", _1: _p$5 }], 5));
  };
  v_profile_edit_action.val = _p$2;
  const _p$3 = (v_profile) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_profile, "title"), 160]), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_profile, "summary"), 4096, false])), () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_profile, "tags")])), () => {
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_profile, "tags"), "length"), 32, "<=");
    return _p$4;
  }), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_profile, "tags");
    const _p$4 = (v_tag) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_text.val, [v_tag, 64]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "every", [_p$4]);
  }), () => {
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_profile, "tags")]), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_profile, "tags"), "length"));
    return _p$4;
  });
  v_valid_profile.val = _p$3;
  const _p$4 = (v_state, v_user_id, v_body, arg_3) => {
    const v_apply = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => false);
    const v_building = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _p$5 = "buildingId";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$5]);
    const _p$6 = "expectedVersion";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$6]);
    const _p$7 = "changes";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$7]);
    const _p$8 = "userId";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$8]);
    const _p$9 = "sessionId";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$9]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    let _tmp$8;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_apply)) {
      const _p$10 = "previewDigest";
      _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10]);
    } else {
      _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    }
    const v_allowed = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "from", [_tmp$8])]))]);
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_object.val, [v_body]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "keys", [v_body]);
      const _p$11 = (v_key) => {
        const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_allowed, "has", [v_key]));
        return _p$12;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "some", [_p$11]);
    }), () => {
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId"), 4096]));
      return _p$11;
    }), () => {
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "expectedVersion")]));
      return _p$11;
    }), () => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "expectedVersion"), 1, "<");
      return _p$11;
    }), () => {
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_object.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "changes")]));
      return _p$11;
    }), () => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "changes")]), "length"), 0);
      return _p$11;
    }), () => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "keys", [_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "changes")]);
      const _p$11 = (v_key) => {
        const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_fields.val, "includes", [v_key]));
        return _p$12;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "some", [_p$11]);
    }))) {
      const _tmp$9 = v_failure.val;
      const _p$11 = "building-id-version-and-profile-changes-required";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [400, _p$11]);
    }
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
    const _p$11 = (v_building$2) => {
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_building$2, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_body, "buildingId"));
      return _p$12;
    };
    const v_matches = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "filter", [_p$11]);
    const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_matches, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$12, () => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_editable.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_matches, _M0FP36vectie14moontown_2dweb6bridge4text(0)), v_user_id]));
      return _p$13;
    }))) {
      const _tmp$10 = v_failure.val;
      const _p$13 = "building-not-editable";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [404, _p$13]);
    }
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_matches, "length"), 1);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
      const _tmp$10 = v_failure.val;
      const _p$14 = "ambiguous-building-identity";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [409, _p$14]);
    }
    v_building.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_matches, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "version")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$14, () => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "version"), 1, "<");
      return _p$15;
    }), () => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "version"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "MAX_SAFE_INTEGER"), ">=");
      return _p$15;
    }))) {
      const _tmp$10 = v_failure.val;
      const _p$15 = "invalid-building-version";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [409, _p$15]);
    }
    const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "expectedVersion"), _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "version"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
      const _tmp$10 = v_failure.val;
      const _p$16 = "building-version-changed";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [409, _p$16]);
    }
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$11 = v_fields.val;
    const _p$16 = (v_field) => _M0FP36vectie14moontown_2dweb6bridge4list([v_field, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_field))])]);
    const v_before = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$16])]);
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_profile.val, [v_before]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
      const _tmp$12 = v_failure.val;
      const _p$18 = "current-profile-invalid";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [409, _p$18]);
    }
    const object_2802 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2802, v_before]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2802, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "changes")])]);
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_valid_profile.val, [object_2802]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      const _tmp$12 = v_failure.val;
      const _p$19 = "invalid-profile-values";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [400, _p$19]);
    }
    const _tmp$12 = v_fields.val;
    const _p$19 = (v_field) => {
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(v_before, _M0FP36vectie14moontown_2dweb6bridge4text(v_field))]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(object_2802, _M0FP36vectie14moontown_2dweb6bridge4text(v_field))]));
      return _p$20;
    };
    const v_changed_fields = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "filter", [_p$19]);
    const v_source = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "userId", _1: v_user_id }, { _0: "buildingId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "id") }, { _0: "expectedVersion", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "version") }, { _0: "ownerId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "ownerId") }, { _0: "visibility", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "visibility") }, { _0: "primaryBookId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "primaryBookId") }, { _0: "kind", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "kind") }, { _0: "capabilities", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "capabilities") }, { _0: "updatedAtMs", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "updatedAtMs") }, { _0: "before", _1: v_before }, { _0: "after", _1: object_2802 }], 11));
    const v_serialized = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_source]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "byteLength", [v_serialized]);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(1024) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$13, _p$20, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
      const _tmp$14 = v_failure.val;
      const _p$22 = "profile-source-limit";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [413, _p$22]);
    }
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createHash");
    const _p$22 = "sha256";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$22]), "update", [v_serialized]);
    const _p$23 = "hex";
    const v_preview_digest = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "digest", [_p$23]);
    const v_preview = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildingId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "id") }, { _0: "expectedVersion", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "version") }, { _0: "before", _1: v_before }, { _0: "after", _1: object_2802 }, { _0: "changedFields", _1: v_changed_fields }, { _0: "previewDigest", _1: v_preview_digest }], 6));
    const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_apply);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
      const _tmp$16 = v_response.val;
      const object_3726 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_3726, "ok", true);
      const _p$25 = "building-profile-preview";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_3726, "kind", _p$25);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3726, v_preview]);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [200, object_3726]);
    }
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "previewDigest"));
    const _p$26 = "string";
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$25, _p$26);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => {
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$28 = "^[a-f0-9]{64}$";
      const _p$29 = "";
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [_p$28, _p$29]), "test", [_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "previewDigest")]));
      return _p$30;
    }))) {
      const _tmp$16 = v_failure.val;
      const _p$28 = "preview-digest-required";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [400, _p$28]);
    }
    const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "previewDigest"), v_preview_digest);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
      const _tmp$16 = v_failure.val;
      const _p$29 = "profile-preview-changed";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [409, _p$29]);
    }
    const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_changed_fields, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
      const _tmp$16 = v_response.val;
      const object_4085 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_4085, "ok", true);
      const _p$30 = "building-profile-applied";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_4085, "kind", _p$30);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_4085, "changed", false);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_4085, v_preview]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_4085, "building", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [v_building.val]));
      _M0FP36vectie14moontown_2dweb6bridge3put(object_4085, "auditEventId", _M0FP36vectie14moontown_2dweb6bridge11null__value);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [200, object_4085]);
    }
    const v_timestamp = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []);
    const _p$30 = `audit-profile-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "randomUUID"), []))}`;
    const _tmp$16 = { _0: "id", _1: _p$30 };
    const _tmp$17 = { _0: "actorUserId", _1: v_user_id };
    const _p$31 = "building";
    const _tmp$18 = { _0: "objectKind", _1: _p$31 };
    const _tmp$19 = { _0: "objectId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "id") };
    const _p$32 = "building.profile.updated";
    const _tmp$20 = { _0: "action", _1: _p$32 };
    const _p$33 = ", ";
    const _p$34 = `Building profile updated: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(v_changed_fields, "join", [_p$33]))}.`;
    const v_event = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, { _0: "summary", _1: _p$34 }, { _0: "createdAtMs", _1: v_timestamp }], 7));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [v_building.val, object_2802, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "version", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_building.val, "version"), 1) }, { _0: "updatedAtMs", _1: v_timestamp }], 2))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "auditEvents"), "push", [v_event]);
    const _tmp$21 = v_response.val;
    const object_4670 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4670, "ok", true);
    const _p$35 = "building-profile-applied";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4670, "kind", _p$35);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4670, "changed", true);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_4670, v_preview]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4670, "building", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [v_building.val]));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4670, "auditEventId", _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "id"));
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [200, object_4670]);
  };
  v_building_profile.val = _p$4;
  const _p$5 = "title";
  const _p$6 = "summary";
  const _p$7 = "tags";
  v_fields.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$5, _p$6, _p$7]);
  const _p$8 = (v_building, v_user_id) => {
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_building, "ownerId"), v_user_id);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "ownerId");
      const _p$10 = "org-a";
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$10);
      return _p$11;
    });
  };
  v_editable.val = _p$8;
  const _p$9 = (v_status, v_body) => {
    const _tmp = { _0: "status", _1: v_status };
    const _p$10 = "no-store";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cache-control", _1: _p$10 }], 1)) }, { _0: "body", _1: v_body }], 3));
  };
  v_response.val = _p$9;
  const _p$10 = (v_status, v_reason) => {
    const _tmp = v_response.val;
    const _tmp$2 = { _0: "ok", _1: false };
    const _p$11 = "building-profile";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_status, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "kind", _1: _p$11 }, { _0: "reason", _1: v_reason }], 3))]);
  };
  v_failure.val = _p$10;
  const _p$11 = (v_value) => {
    const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_value, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_value);
      const _p$14 = "object";
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$13, _p$14);
      return _p$15;
    }), () => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_value]));
      return _p$13;
    });
  };
  v_object.val = _p$11;
  const _p$12 = (v_value, v_max, arg_2) => {
    const v_nonempty = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => true);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_value);
    const _p$14 = "string";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$13, _p$14);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "length"), v_max, "<=");
      return _p$16;
    }), () => {
      const _p$16 = "\u0000";
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_value, "includes", [_p$16]));
      return _p$17;
    }), () => {
      const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_nonempty);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_value, "trim", []), "length"), 0, ">");
        return _p$17;
      });
    });
  };
  v_valid_text.val = _p$12;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "profileEditAction", _1: v_profile_edit_action.val }, { _0: "buildingProfile", _1: v_building_profile.val }], 2));
}

const townModule = _M0FP36vectie14moontown_2dweb31miniapp__building__profile__mjs10initialize({"createHash": townImport0["createHash"], "randomUUID": townImport0["randomUUID"]});
export const profileEditAction = townModule["profileEditAction"];
export const buildingProfile = townModule["buildingProfile"];
