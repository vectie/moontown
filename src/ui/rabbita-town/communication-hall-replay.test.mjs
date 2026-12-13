// Generated from src/ui/town-web/communication_hall_replay_test_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:assert/strict"
import * as townImport1 from "node:test"
import * as townImport2 from "./communication-hall-replay.js"
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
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
function _M0FP36vectie14moontown_2dweb6bridge7entries(item) {
  const items = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [item]);
  const _p = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        const _p$4 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$3);
        _p$2.buf[_p$3] = _p$4;
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$2;
  }
}
function _M0FP36vectie14moontown_2dweb6bridge7present(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item);
}
function _M0FP36vectie14moontown_2dweb6bridge3get(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP36vectie14moontown_2dweb6bridge7missing;
}
function _M0FP36vectie14moontown_2dweb6bridge6invoke(target, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(target, args);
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
function _M0FP36vectie14moontown_2dweb38communication__hall__replay__test__mjs10initialize(bindings) {
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p = "hall replay groups independent conversations while retaining every table queue";
  const _p$2 = () => {
    const _tmp$2 = { _0: "seq", _1: 1 };
    const _p$3 = "first";
    const _tmp$3 = { _0: "table_id", _1: _p$3 };
    const _p$4 = "visitor";
    const _tmp$4 = { _0: "sender", _1: _p$4 };
    const _p$5 = "host-a";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "recipients", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$5]) }], 4));
    const _tmp$6 = { _0: "seq", _1: 2 };
    const _p$6 = "second";
    const _tmp$7 = { _0: "table_id", _1: _p$6 };
    const _p$7 = "visitor";
    const _tmp$8 = { _0: "sender", _1: _p$7 };
    const _p$8 = "host-b";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, { _0: "recipients", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$8]) }], 4));
    const _tmp$10 = { _0: "seq", _1: 3 };
    const _p$9 = "third";
    const _tmp$11 = { _0: "table_id", _1: _p$9 };
    const _p$10 = "guest";
    const _tmp$12 = { _0: "sender", _1: _p$10 };
    const _p$11 = "host-c";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, { _0: "recipients", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$11]) }], 4));
    const _tmp$14 = { _0: "seq", _1: 4 };
    const _p$12 = "first";
    const _tmp$15 = { _0: "table_id", _1: _p$12 };
    const _p$13 = "host-a";
    const _tmp$16 = { _0: "sender", _1: _p$13 };
    const _p$14 = "visitor";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, { _0: "recipients", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$14]) }], 4));
    const _tmp$18 = { _0: "seq", _1: 5 };
    const _p$15 = "third";
    const _tmp$19 = { _0: "table_id", _1: _p$15 };
    const _p$16 = "host-c";
    const _tmp$20 = { _0: "sender", _1: _p$16 };
    const _p$17 = "guest";
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, _tmp$20, { _0: "recipients", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$17]) }], 4));
    const _tmp$22 = { _0: "seq", _1: 6 };
    const _p$18 = "last";
    const _tmp$23 = { _0: "table_id", _1: _p$18 };
    const _p$19 = "host-d";
    const _tmp$24 = { _0: "sender", _1: _p$19 };
    const _p$20 = "host-e";
    const v_messages = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$9, _tmp$13, _tmp$17, _tmp$21, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, _tmp$23, _tmp$24, { _0: "recipients", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$20]) }], 4))]);
    const v_frames = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "replayFrames"), [v_messages]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$21 = (v_frame) => {
      const _p$22 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "seq");
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "map", [_p$22]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "deepEqual", [_M0FP36vectie14moontown_2dweb6bridge4call(v_frames, "map", [_p$21]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([1, 3, 6]), _M0FP36vectie14moontown_2dweb6bridge4list([2, 5]), _M0FP36vectie14moontown_2dweb6bridge4list([4])])]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_frames);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$26 = 0;
    while (true) {
      const _ = _tmp$26;
      if (_ < _bind$2) {
        const item_887 = _bind$3[_];
        const v_participants_in_frame = _M0FP36vectie14moontown_2dweb6bridge4call(item_887, "flatMap", [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "participants")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [v_participants_in_frame]), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_participants_in_frame, "length")]);
        _tmp$26 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p, _p$2]);
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$3 = "assigned desks keep their current slots across frames";
  const _p$4 = () => {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assignDesks");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$5 = "a";
    const _p$6 = "b";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$5, _p$6]);
    const _p$7 = "a";
    const _p$8 = "b";
    const _p$9 = "c";
    const v_first = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _tmp$5, _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8, _p$9]), 3]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$10 = "a";
    const _p$11 = "b";
    const _p$12 = "c";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "deepEqual", [v_first, _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _p$11, _p$12])]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assignDesks");
    const _p$13 = "b";
    const _p$14 = "d";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14]);
    const _p$15 = "a";
    const _p$16 = "b";
    const _p$17 = "c";
    const _p$18 = "d";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_first, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18]), 3]);
    const _p$19 = "d";
    const _p$20 = "b";
    const _p$21 = "c";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "deepEqual", [_tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20, _p$21])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$3, _p$4]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb38communication__hall__replay__test__mjs10initialize({"assert": townImport0["default"], "test": townImport1["default"], "assignDesks": townImport2["assignDesks"], "participants": townImport2["participants"], "replayFrames": townImport2["replayFrames"]});
