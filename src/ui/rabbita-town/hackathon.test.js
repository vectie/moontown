// Generated from src/ui/town-web/hackathon_test_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:assert/strict"
import * as townImport1 from "node:test"
import * as townImport2 from "./hackathon.js"
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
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
function _M0FP36vectie14moontown_2dweb6bridge7present(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item);
}
function _M0FP36vectie14moontown_2dweb6bridge3get(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP36vectie14moontown_2dweb6bridge7missing;
}
function _M0FP36vectie14moontown_2dweb6bridge4text(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? item : _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [item]);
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
function _M0FP36vectie14moontown_2dweb19hackathon__test__js10initialize(bindings) {
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p = "Champion Wall keeps each team’s best score on the current benchmark";
  const _p$2 = () => {
    const _p$3 = "challenge";
    const _tmp$2 = { _0: "challenges", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$3 }, { _0: "benchmark_version", _1: 2 }], 2))]) };
    const _p$4 = "alpha";
    const _tmp$3 = { _0: "id", _1: _p$4 };
    const _p$5 = "challenge";
    const _tmp$4 = { _0: "challenge_id", _1: _p$5 };
    const _p$6 = "Alpha";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, { _0: "name", _1: _p$6 }], 3));
    const _p$7 = "beta";
    const _tmp$6 = { _0: "id", _1: _p$7 };
    const _p$8 = "challenge";
    const _tmp$7 = { _0: "challenge_id", _1: _p$8 };
    const _p$9 = "Beta";
    const _tmp$8 = { _0: "teams", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, { _0: "name", _1: _p$9 }], 3))]) };
    const _p$10 = "a1";
    const _tmp$9 = { _0: "id", _1: _p$10 };
    const _p$11 = "challenge";
    const _tmp$10 = { _0: "challenge_id", _1: _p$11 };
    const _p$12 = "alpha";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, { _0: "team_id", _1: _p$12 }], 3));
    const _p$13 = "a2";
    const _tmp$12 = { _0: "id", _1: _p$13 };
    const _p$14 = "challenge";
    const _tmp$13 = { _0: "challenge_id", _1: _p$14 };
    const _p$15 = "alpha";
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, { _0: "team_id", _1: _p$15 }], 3));
    const _p$16 = "b1";
    const _tmp$15 = { _0: "id", _1: _p$16 };
    const _p$17 = "challenge";
    const _tmp$16 = { _0: "challenge_id", _1: _p$17 };
    const _p$18 = "beta";
    const _tmp$17 = { _0: "submissions", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$11, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, _tmp$16, { _0: "team_id", _1: _p$18 }], 3))]) };
    const _p$19 = "a1";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "submission_id", _1: _p$19 }, { _0: "benchmark_version", _1: 1 }, { _0: "total", _1: 100 }, { _0: "evaluated_ms", _1: 1 }], 4));
    const _p$20 = "a1";
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "submission_id", _1: _p$20 }, { _0: "benchmark_version", _1: 2 }, { _0: "total", _1: 80 }, { _0: "evaluated_ms", _1: 8 }], 4));
    const _p$21 = "a2";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "submission_id", _1: _p$21 }, { _0: "benchmark_version", _1: 2 }, { _0: "total", _1: 70 }, { _0: "evaluated_ms", _1: 6 }], 4));
    const _p$22 = "b1";
    const v_state = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$8, _tmp$17, { _0: "evaluations", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$18, _tmp$19, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "submission_id", _1: _p$22 }, { _0: "benchmark_version", _1: 2 }, { _0: "total", _1: 80 }, { _0: "evaluated_ms", _1: 4 }], 4))]) }], 4));
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "deriveLeaderboard");
    const _p$23 = "challenge";
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_state, _p$23]);
    const _p$24 = (v_entry) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "rank"), _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "team_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "submission_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "total")]);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "map", [_p$24]);
    const _p$25 = "beta";
    const _p$26 = "b1";
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([1, _p$25, _p$26, 80]);
    const _p$27 = "alpha";
    const _p$28 = "a1";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "deepEqual", [_tmp$24, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([2, _p$27, _p$28, 80])])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p, _p$2]);
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$3 = "rubric authoring accepts full criteria and rejects duplicate IDs";
  const _p$4 = () => {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "parseRubric");
    const _p$5 = "impact | Community impact | 40\nproof | Evidence | 30";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$5]);
    const _p$6 = "impact";
    const _tmp$6 = { _0: "id", _1: _p$6 };
    const _p$7 = "Community impact";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "label", _1: _p$7 }, { _0: "max_points", _1: 40 }], 3));
    const _p$8 = "proof";
    const _tmp$8 = { _0: "id", _1: _p$8 };
    const _p$9 = "Evidence";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "deepEqual", [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "label", _1: _p$9 }, { _0: "max_points", _1: 30 }], 3))])]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$10 = () => {
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "parseRubric");
      const _p$11 = "impact | A | 10\nimpact | B | 10";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$11]);
    };
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$11 = "unique ID";
    const _p$12 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "throws", [_p$10, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_p$11, _p$12])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$3, _p$4]);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$5 = "a corrected review replaces the earlier score for its submission";
  const _p$6 = () => {
    const _p$7 = "challenge";
    const _tmp$4 = { _0: "challenges", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _p$7 }, { _0: "benchmark_version", _1: 2 }], 2))]) };
    const _p$8 = "alpha";
    const _tmp$5 = { _0: "id", _1: _p$8 };
    const _p$9 = "challenge";
    const _tmp$6 = { _0: "challenge_id", _1: _p$9 };
    const _p$10 = "Alpha";
    const _tmp$7 = { _0: "teams", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, { _0: "name", _1: _p$10 }], 3))]) };
    const _p$11 = "a1";
    const _tmp$8 = { _0: "id", _1: _p$11 };
    const _p$12 = "challenge";
    const _tmp$9 = { _0: "challenge_id", _1: _p$12 };
    const _p$13 = "alpha";
    const _tmp$10 = { _0: "submissions", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "team_id", _1: _p$13 }], 3))]) };
    const _p$14 = "a1";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "submission_id", _1: _p$14 }, { _0: "benchmark_version", _1: 2 }, { _0: "total", _1: 90 }, { _0: "evaluated_ms", _1: 100 }], 4));
    const _p$15 = "a1";
    const v_state = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$7, _tmp$10, { _0: "evaluations", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$11, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "submission_id", _1: _p$15 }, { _0: "benchmark_version", _1: 2 }, { _0: "total", _1: 65 }, { _0: "evaluated_ms", _1: 200 }], 4))]) }], 4));
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "deriveLeaderboard");
    const _p$16 = "challenge";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_state, _p$16]), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "total"), 65]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$5, _p$6]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb19hackathon__test__js10initialize({"assert": townImport0["default"], "test": townImport1["default"], "deriveLeaderboard": townImport2["deriveLeaderboard"], "parseRubric": townImport2["parseRubric"]});
