// Generated from src/ui/town-web/miniapp_session_retention_test_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:test"
import * as townImport1 from "node:assert/strict"
import * as townImport2 from "./miniapp-session-retention.mjs"
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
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
function _M0FP36vectie14moontown_2dweb6bridge6number(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [item]);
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
    const _p = `${_M0FP36vectie14moontown_2dweb6bridge4text(a)}${_M0FP36vectie14moontown_2dweb6bridge4text(b)}`;
    return _p;
  } else {
    const _p = _M0FP36vectie14moontown_2dweb6bridge6number(a) + _M0FP36vectie14moontown_2dweb6bridge6number(b);
    return _p;
  }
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
function _M0FP36vectie14moontown_2dweb38miniapp__session__retention__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p = "session retention removes expired and malformed entries";
  const _p$2 = () => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _p$3 = "expired";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$3, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expiresAtMs", _1: 99 }], 1))]);
    const _p$4 = "boundary";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expiresAtMs", _1: 100 }], 1))]);
    const _p$5 = "malformed";
    const _p$6 = "never";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$5, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expiresAtMs", _1: _p$6 }], 1))]);
    const _p$7 = "live";
    const v_sessions = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _tmp$5, _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expiresAtMs", _1: 101 }], 1))])])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "pruneMiniappSessions"), [v_sessions, 100]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "keys", [])])]));
    const _p$8 = "live";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "deepEqual", [_tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$8])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p, _p$2]);
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$3 = "session retention deterministically evicts the oldest expiries";
  const _p$4 = () => {
    const v_sessions = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    let v_index = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "MAX_MINIAPP_SESSIONS"), 12);
    let first_666 = true;
    while (true) {
      if (first_666) {
        first_666 = false;
      } else {
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_index = _p$5;
        v_index;
      }
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 1, ">=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        break;
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_index]);
      const _p$6 = "0";
      const _p$7 = `session-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "padStart", [3, _p$6]))}`;
      const v_id = _p$7;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "set", [v_id, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expiresAtMs", _1: _M0FP36vectie14moontown_2dweb6bridge3add(10000, v_index) }], 1))]);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "pruneMiniappSessions"), [v_sessions, 1000]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_sessions, "size"), _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "MAX_MINIAPP_SESSIONS")]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$5 = "session-012";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "equal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "has", [_p$5]), false]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$6 = "session-013";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "equal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "has", [_p$6]), true]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$7 = `session-${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "MAX_MINIAPP_SESSIONS"), 12))}`;
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "equal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "has", [_p$7]), true]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$3, _p$4]);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$5 = "equal-expiry eviction uses session id as a stable tie-breaker";
  const _p$6 = () => {
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _p$7 = "session-c";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expiresAtMs", _1: 5000 }], 1))]);
    const _p$8 = "session-a";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expiresAtMs", _1: 5000 }], 1))]);
    const _p$9 = "session-b";
    const v_sessions = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_p$9, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "expiresAtMs", _1: 5000 }], 1))])])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "pruneMiniappSessions"), [v_sessions, 1000, 2]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "keys", [])])])), "sort", []);
    const _p$10 = "session-b";
    const _p$11 = "session-c";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "deepEqual", [_tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _p$11])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$5, _p$6]);
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$7 = "an expired explicit token is rejected instead of using the dev fallback";
  const _p$8 = () => {
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _p$9 = "expired-token";
    const _p$10 = "user-b";
    const v_sessions = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$9, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "userId", _1: _p$10 }, { _0: "expiresAtMs", _1: 100 }], 2))])])]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "authorizeMiniappRequest");
    const _tmp$7 = { _0: "sessions", _1: v_sessions };
    const _p$11 = "user-a";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$11 }], 1));
    const _p$12 = "user-b";
    const _tmp$9 = { _0: "users", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$12 }], 1))]) };
    const _p$13 = "expired-token";
    const v_result = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$9, { _0: "sessionId", _1: _p$13 }, { _0: "nowMs", _1: 100 }], 4))]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$11 = { _0: "ok", _1: false };
    const _tmp$12 = { _0: "status", _1: 401 };
    const _p$14 = "session-invalid";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "deepEqual", [v_result, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$11, _tmp$12, { _0: "reason", _1: _p$14 }], 3))]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$15 = "expired-token";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "equal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "has", [_p$15]), false]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$7, _p$8]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb38miniapp__session__retention__test__mjs10initialize({"test": townImport0["default"], "assert": townImport1["default"], "MAX_MINIAPP_SESSIONS": townImport2["MAX_MINIAPP_SESSIONS"], "authorizeMiniappRequest": townImport2["authorizeMiniappRequest"], "pruneMiniappSessions": townImport2["pruneMiniappSessions"]});
