// Generated from src/ui/town-web/miniapp_conversation_search_mjs/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb34miniapp__conversation__search__mjs10initialize(bindings) {
  const v_hash = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_failure = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_visible = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_conversation_search = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_state, v_user_id, v_params) => {
    const v_buildings = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_threads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_runs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_messages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$3 = "query";
    const v_query = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$3]), () => {
      const _p$4 = "";
      return _p$4;
    });
    const _p$4 = "buildingId";
    const v_building_id = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$4]);
    const _p$5 = "actorId";
    const v_actor_id = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$5]);
    const _p$6 = "case";
    const v_mode = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$6]), () => {
      const _p$7 = "sensitive";
      return _p$7;
    });
    const _p$7 = (v_name, v_fallback) => {
      const v_raw = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [v_name]);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_raw, _M0FP36vectie14moontown_2dweb6bridge11null__value);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
        return v_fallback;
      } else {
        const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
        const _p$9 = "^(0|[1-9][0-9]*)$";
        const _p$10 = "";
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$9, _p$10]), "test", [v_raw]))) {
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [v_raw]);
        } else {
          return _M0FP36vectie14moontown_2dweb6bridge6global("NaN");
        }
      }
    };
    const v_integer = _p$7;
    const _p$8 = "offset";
    const v_offset = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_integer, [_p$8, 0]);
    const _p$9 = "limit";
    const v_limit = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_integer, [_p$9, 50]);
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_query, "trim", []));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_query, "length"), 256, ">");
      return _p$11;
    }), () => {
      const _p$11 = "\u0000";
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_query, "includes", [_p$11]);
    }))) {
      const _tmp = v_failure.val;
      const _p$11 = "literal-query-required-max-256";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [400, _p$11]);
    }
    const _p$11 = "sensitive";
    const _p$12 = "insensitive";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _p$12]), "includes", [v_mode]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$13, () => {
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [v_offset]));
      return _p$14;
    }), () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_offset, 0, "<");
      return _p$14;
    }), () => {
      const _p$14 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [v_limit]));
      return _p$14;
    }), () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_limit, 1, "<");
      return _p$14;
    }), () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_limit, 100, ">");
      return _p$14;
    }))) {
      const _tmp = v_failure.val;
      const _p$14 = "invalid-search-options";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [400, _p$14]);
    }
    const _p$14 = "buildings";
    const _p$15 = "threads";
    const _p$16 = "messages";
    const _p$17 = "runs";
    const v_scopes = _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15, _p$16, _p$17]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_scopes);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_1353 = _bind$3[_];
        const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(item_1353))]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(item_1353)), "length"), 20000, ">");
          return _p$19;
        }))) {
          const _tmp$2 = v_failure.val;
          const _p$19 = "search-record-limit";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [413, _p$19]);
        }
        const v_ids = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(item_1353)));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_1521 = _bind$6[_$2];
            const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5truth(item_1521);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$19, () => {
              const _p$20 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(item_1521, "id"));
              const _p$21 = "string";
              const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$20, _p$21);
              return _p$22;
            }), () => {
              const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_1521, "id"));
              return _p$20;
            }), () => _M0FP36vectie14moontown_2dweb6bridge4call(v_ids, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_1521, "id")])))) {
              const _tmp$3 = v_failure.val;
              const _p$20 = "ambiguous-state-records";
              return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [409, _p$20]);
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ids, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(item_1521, "id")]);
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "buildings");
    const _p$18 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_visible.val, [v_item, v_user_id]), () => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_building_id, _M0FP36vectie14moontown_2dweb6bridge11null__value);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$19, () => {
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_building_id);
        return _p$20;
      });
    });
    v_buildings.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$18]);
    const _p$19 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_building_id, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_buildings.val, "length"));
      return _p$20;
    }))) {
      const _tmp$3 = v_failure.val;
      const _p$20 = "building-not-visible";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [404, _p$20]);
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _tmp$4 = v_buildings.val;
    const _p$20 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_item]);
    const v_building_map = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$20])]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "threads");
    const _p$21 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_building_map, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "buildingId")]);
    v_threads.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "filter", [_p$21]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _tmp$7 = v_threads.val;
    const _p$22 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "id"), v_item]);
    const v_thread_map = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$22])]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "runs");
    const _p$23 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge4call(v_thread_map, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "threadId")]);
    v_runs.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "filter", [_p$23]);
    const _tmp$9 = v_runs.val;
    const _p$24 = (v_run) => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "buildingId"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_thread_map, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_run, "threadId")]), "buildingId"));
      return _p$25;
    };
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "some", [_p$24]))) {
      const _tmp$10 = v_failure.val;
      const _p$25 = "inconsistent-conversation-links";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [409, _p$25]);
    }
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "messages");
    const _p$25 = (v_item) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(v_thread_map, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "threadId")]), () => {
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_actor_id, _M0FP36vectie14moontown_2dweb6bridge11null__value);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "actorId"), v_actor_id);
        return _p$27;
      });
    });
    v_messages.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "filter", [_p$25]);
    const _tmp$11 = v_messages.val;
    const _p$26 = (v_item) => {
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "body"));
      const _p$28 = "string";
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$27, _p$28);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$29, () => {
        const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isSafeInteger", [_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "createdAtMs")]));
        return _p$30;
      });
    };
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "some", [_p$26]))) {
      const _tmp$12 = v_failure.val;
      const _p$27 = "invalid-message-record";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [409, _p$27]);
    }
    const _tmp$12 = { _0: "userId", _1: v_user_id };
    const _tmp$13 = { _0: "query", _1: v_query };
    const _tmp$14 = { _0: "case", _1: v_mode };
    const _tmp$15 = { _0: "buildingId", _1: v_building_id };
    const _tmp$16 = { _0: "actorId", _1: v_actor_id };
    const _tmp$17 = v_buildings.val;
    const _p$27 = (arg_0) => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "id");
      const v_title = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "title");
      const v_version = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "version");
      const v_visibility = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "visibility");
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "title", _1: v_title }, { _0: "version", _1: v_version }, { _0: "visibility", _1: v_visibility }], 4));
    };
    const _tmp$18 = { _0: "buildings", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "map", [_p$27]) };
    const _tmp$19 = v_threads.val;
    const _p$28 = (arg_0) => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "id");
      const v_building_id$2 = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "buildingId");
      const v_title = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "title");
      const v_version = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "version");
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "buildingId", _1: v_building_id$2 }, { _0: "title", _1: v_title }, { _0: "version", _1: v_version }], 4));
    };
    const _tmp$20 = { _0: "threads", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "map", [_p$28]) };
    const _tmp$21 = v_messages.val;
    const _p$29 = (arg_0) => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "id");
      const v_thread_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "threadId");
      const v_actor_id$2 = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "actorId");
      const v_actor_label = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "actorLabel");
      const v_body$2 = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "body");
      const v_created_at_ms = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "createdAtMs");
      const v_version = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "version");
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "threadId", _1: v_thread_id }, { _0: "actorId", _1: v_actor_id$2 }, { _0: "actorLabel", _1: v_actor_label }, { _0: "body", _1: v_body$2 }, { _0: "createdAtMs", _1: v_created_at_ms }, { _0: "version", _1: v_version }], 7));
    };
    const _tmp$22 = { _0: "messages", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "map", [_p$29]) };
    const _tmp$23 = v_runs.val;
    const _p$30 = (arg_0) => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "id");
      const v_thread_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "threadId");
      const v_status = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "status");
      const v_version = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "version");
      const v_updated_at_ms = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "updatedAtMs");
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "threadId", _1: v_thread_id }, { _0: "status", _1: v_status }, { _0: "version", _1: v_version }, { _0: "updatedAtMs", _1: v_updated_at_ms }], 5));
    };
    const v_source = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$18, _tmp$20, _tmp$22, { _0: "runs", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "map", [_p$30]) }], 9));
    const v_serialized = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_source]);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "byteLength", [v_serialized]);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$24, _p$32, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
      const _tmp$25 = v_failure.val;
      const _p$34 = "search-source-byte-limit";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [413, _p$34]);
    }
    const v_source_digest = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hash.val, [v_serialized]);
    const _p$34 = "expectedDigest";
    const v_expected = _M0FP36vectie14moontown_2dweb6bridge4call(v_params, "get", [_p$34]);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_offset, 0, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$35, () => {
      const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_expected);
      return _p$36;
    }))) {
      const _tmp$25 = v_failure.val;
      const _p$36 = "page-source-digest-required";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [400, _p$36]);
    }
    const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_expected, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$36, () => {
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_expected, v_source_digest);
      return _p$37;
    }))) {
      const _tmp$25 = v_failure.val;
      const _p$37 = "search-source-changed";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [409, _p$37]);
    }
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$37 = "[.*+?^${}()|[\\]\\\\]";
    const _p$38 = "g";
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$26, [_p$37, _p$38]);
    const _p$39 = "\\$&";
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4call(v_query, "replace", [_tmp$27, _p$39]);
    let _tmp$29;
    const _p$40 = "insensitive";
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$40);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
      const _p$42 = "iu";
      _tmp$29 = _p$42;
    } else {
      const _p$42 = "u";
      _tmp$29 = _p$42;
    }
    const v_pattern = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$25, [_tmp$28, _tmp$29]);
    const v_matches = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "messages"));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$30 = 0;
    while (true) {
      const _ = _tmp$30;
      if (_ < _bind$5) {
        const item_3793 = _bind$6[_];
        const v_match = _M0FP36vectie14moontown_2dweb6bridge4call(v_pattern, "exec", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3793, "body")]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_match)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_matches, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "message", _1: item_3793 }, { _0: "index", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_match, "index") }, { _0: "length", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_match, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "length") }], 3))]);
        }
        _tmp$30 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$42 = (v_a, v_b) => {
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "message"), "createdAtMs")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "message"), "createdAtMs"));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$43, () => {
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "message"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "message"), "id"), "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
          const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          return _p$45;
        } else {
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "message"), "id"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "message"), "id"), ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
            return 1;
          } else {
            return 0;
          }
        }
      });
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_matches, "sort", [_p$42]);
    const v_runs_by_thread = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "runs"));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$31 = 0;
    while (true) {
      const _ = _tmp$31;
      if (_ < _bind$8) {
        const item_4160 = _bind$9[_];
        const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_runs_by_thread, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_4160, "threadId")]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_runs_by_thread, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_4160, "threadId"), _M0FP36vectie14moontown_2dweb6bridge4list([])]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_runs_by_thread, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_4160, "threadId")]), "push", [item_4160]);
        _tmp$31 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_results = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_result_bytes = 0;
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_matches, "slice", [v_offset, _M0FP36vectie14moontown_2dweb6bridge3add(v_offset, v_limit)]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$32 = 0;
    while (true) {
      const _ = _tmp$32;
      if (_ < _bind$11) {
        const item_4367 = _bind$12[_];
        const v_message = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        v_message.val = _M0FP36vectie14moontown_2dweb6bridge3get(item_4367, "message");
        const v_thread = _M0FP36vectie14moontown_2dweb6bridge4call(v_thread_map, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "threadId")]);
        const v_building = _M0FP36vectie14moontown_2dweb6bridge4call(v_building_map, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_thread, "buildingId")]);
        const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_4367, "index")) - _M0FP36vectie14moontown_2dweb6bridge6number(80);
        const v_start = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "max", [0, _p$43]);
        const v_end = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "body"), "length"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(item_4367, "index"), _M0FP36vectie14moontown_2dweb6bridge3get(item_4367, "length")), 160)]);
        const _tmp$34 = { _0: "messageId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "id") };
        const _tmp$35 = { _0: "threadId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "threadId") };
        const _tmp$36 = { _0: "threadTitle", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_thread, "title") };
        const _tmp$37 = { _0: "buildingId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "id") };
        const _tmp$38 = { _0: "buildingTitle", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "title") };
        const _tmp$39 = { _0: "actorId", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "actorId") };
        const _tmp$40 = { _0: "actorLabel", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "actorLabel") };
        const _tmp$41 = { _0: "createdAtMs", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "createdAtMs") };
        const _tmp$42 = { _0: "version", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "version") };
        const _tmp$43 = { _0: "textDigest", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hash.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "body")]) };
        const _tmp$44 = { _0: "excerpt", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "body"), "slice", [v_start, v_end]) };
        const _tmp$45 = { _0: "excerptStart", _1: v_start };
        const _tmp$46 = { _0: "matchStart", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_4367, "index") };
        const _tmp$47 = { _0: "matchLength", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_4367, "length") };
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_start, 0, ">");
        const _tmp$48 = { _0: "excerptTruncated", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$44, () => {
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_end, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_message.val, "body"), "length"), "<");
          return _p$45;
        }) };
        const _tmp$49 = { _0: "runs", _1: _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_runs_by_thread, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_thread, "id")]), () => _M0FP36vectie14moontown_2dweb6bridge4list([])) };
        const _p$45 = "/miniapp/town/snapshot";
        const v_row = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, _tmp$40, _tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, _tmp$47, _tmp$48, _tmp$49, { _0: "inspectPath", _1: _p$45 }], 17));
        v_result_bytes = _M0FP36vectie14moontown_2dweb6bridge3add(v_result_bytes, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "byteLength", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_row])]));
        v_result_bytes;
        const _tmp$50 = v_result_bytes;
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$50, _p$47, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
          const _tmp$51 = v_failure.val;
          const _p$49 = "search-output-byte-limit";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [413, _p$49]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_results, "push", [v_row]);
        _tmp$32 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_next_offset;
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_offset, v_limit), _M0FP36vectie14moontown_2dweb6bridge3get(v_matches, "length"), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
      v_next_offset = _M0FP36vectie14moontown_2dweb6bridge3add(v_offset, v_limit);
    } else {
      v_next_offset = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    let v_next_path = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_next_offset, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
      const v_next = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [v_params]);
      const _p$45 = "sessionId";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_next, "delete", [_p$45]);
      const _p$46 = "userId";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_next, "delete", [_p$46]);
      const _p$47 = "offset";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_next, "set", [_p$47, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_next_offset])]);
      const _p$48 = "expectedDigest";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_next, "set", [_p$48, v_source_digest]);
      const _p$49 = `/miniapp/conversations/search?${_M0FP36vectie14moontown_2dweb6bridge4text(v_next)}`;
      v_next_path = _p$49;
      v_next_path;
    }
    const _tmp$33 = { _0: "ok", _1: true };
    const _p$45 = "conversation-search";
    const _tmp$34 = { _0: "kind", _1: _p$45 };
    const _p$46 = "moontown.miniapp-conversation-search.v1";
    const _tmp$35 = { _0: "schema", _1: _p$46 };
    const _tmp$36 = { _0: "query", _1: v_query };
    const _tmp$37 = { _0: "case", _1: v_mode };
    const _tmp$38 = { _0: "buildingId", _1: v_building_id };
    const _tmp$39 = { _0: "actorId", _1: v_actor_id };
    const _tmp$40 = { _0: "sourceDigest", _1: v_source_digest };
    const _tmp$41 = { _0: "offset", _1: v_offset };
    const _tmp$42 = { _0: "limit", _1: v_limit };
    const _tmp$43 = { _0: "nextPath", _1: v_next_path };
    const _tmp$44 = { _0: "totalMatches", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_matches, "length") };
    const _tmp$45 = { _0: "searchedMessages", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_messages.val, "length") };
    const _tmp$46 = { _0: "results", _1: v_results };
    const _p$47 = "Retained local development-service message records; run statuses are recorded, not live execution evidence. Excerpts are plain text; render without HTML interpretation.";
    v_body.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, _tmp$40, _tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, { _0: "qualification", _1: _p$47 }], 15));
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "byteLength", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_body.val])]);
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
    const _p$50 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$47, _p$49, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
      const _tmp$48 = v_failure.val;
      const _p$51 = "search-output-byte-limit";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [413, _p$51]);
    }
    const _tmp$48 = { _0: "status", _1: 200 };
    const _tmp$49 = { _0: "body", _1: v_body.val };
    const _p$51 = "no-store";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$48, _tmp$49, { _0: "headers", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cache-control", _1: _p$51 }], 1)) }], 3));
  };
  v_conversation_search.val = _p$2;
  const _p$3 = (v_value) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createHash");
    const _p$4 = "sha256";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$4]), "update", [v_value]);
    const _p$5 = "hex";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "digest", [_p$5]);
  };
  v_hash.val = _p$3;
  const _p$4 = (v_status, v_reason) => {
    const _tmp = { _0: "status", _1: v_status };
    const _tmp$2 = { _0: "ok", _1: false };
    const _p$5 = "conversation-search";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "body", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "kind", _1: _p$5 }, { _0: "reason", _1: v_reason }], 3)) }], 2));
  };
  v_failure.val = _p$4;
  const _p$5 = (v_building, v_user) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "visibility");
    const _p$6 = "archived";
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$6);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_building, "visibility");
      const _p$8 = "published";
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$8);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
        const _p$10 = "org-a";
        const _p$11 = "system";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([v_user, _p$10, _p$11]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_building, "ownerId")]);
      });
    });
  };
  v_visible.val = _p$5;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "conversationSearch", _1: v_conversation_search.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb34miniapp__conversation__search__mjs10initialize({"createHash": townImport0["createHash"]});
export const conversationSearch = townModule["conversationSearch"];
