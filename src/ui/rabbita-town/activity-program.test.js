// Generated from src/ui/town-web/activity_program_test_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "node:test"
import * as townImport1 from "node:assert/strict"
import * as townImport2 from "./activity-program.js"
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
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
function _M0FP36vectie14moontown_2dweb27activity__program__test__js10initialize(bindings) {
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p = "activity times use Beijing time independently of host timezone and reject rolled dates";
  const _p$2 = () => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstMillis");
    const _p$3 = "2026-11-07T09:00";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$3]);
    const _p$4 = "1794013200000";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "equal", [_tmp$4, _p$4]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstInput");
    const _p$5 = "1794013200000";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$5]);
    const _p$6 = "2026-11-07T09:00";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "equal", [_tmp$7, _p$6]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$7 = () => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstMillis");
      const _p$8 = "2026-02-30T09:00";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$8]);
    };
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$8 = "日期无效";
    const _p$9 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "throws", [_p$7, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [_p$8, _p$9])]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$10 = () => {
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstMillis");
      const _p$11 = "2026-11-07T09:00Z";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$11]);
    };
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$11 = "北京时间";
    const _p$12 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "throws", [_p$10, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$11, [_p$11, _p$12])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p, _p$2]);
  const _p$3 = " 半醒活动 ";
  const _tmp$2 = { _0: "title", _1: _p$3 };
  const _p$4 = "咖啡";
  const _tmp$3 = { _0: "topic", _1: _p$4 };
  const _p$5 = "原创插画";
  const _tmp$4 = { _0: "scope", _1: _p$5 };
  const _p$6 = "街区居民";
  const _tmp$5 = { _0: "audience", _1: _p$6 };
  const _p$7 = "主办准备素材并审核，投票后发奖。";
  const _tmp$6 = { _0: "proposal", _1: _p$7 };
  const _p$8 = "手办、布包、咖啡";
  const _tmp$7 = { _0: "prize_plan", _1: _p$8 };
  const _p$9 = "联系主办";
  const _tmp$8 = { _0: "contact", _1: _p$9 };
  const _p$10 = "100";
  const _tmp$9 = { _0: "cash_budget_cny", _1: _p$10 };
  const _p$11 = "2";
  const _tmp$10 = { _0: "requested_instances", _1: _p$11 };
  const _p$12 = "30";
  const _tmp$11 = { _0: "requested_total_quota", _1: _p$12 };
  const _p$13 = "3";
  const v_fields = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, { _0: "requested_participant_quota", _1: _p$13 }], 11));
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$14 = "partial drafts can be saved but submitted plans must contain a real proposal and contact";
  const _p$15 = () => {
    const _p$16 = "";
    const _tmp$13 = { _0: "id", _1: _p$16 };
    const _tmp$14 = { _0: "revision", _1: 0 };
    const _p$17 = "same-request";
    const v_editor = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, _tmp$14, { _0: "intent", _1: _p$17 }], 3));
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "applicationPayload");
    const object_1000 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1000, v_fields]);
    const _p$18 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_1000, "proposal", _p$18);
    const _p$19 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_1000, "contact", _p$19);
    const v_draft = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [object_1000, v_editor]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "title");
    const _p$20 = "半醒活动";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "equal", [_tmp$17, _p$20]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "cash_budget_cny"), 100]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "intent");
    const _p$21 = "same-request";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "equal", [_tmp$19, _p$21]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_draft, "expected_revision"), 0]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$22 = () => {
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "applicationPayload");
      const object_1244 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1244, v_fields]);
      const _p$23 = "";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_1244, "contact", _p$23);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [object_1244, v_editor, true]);
    };
    const _p$23 = (v_error) => {
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(v_error, "field");
      const _p$24 = "app-contact";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$21, _p$24);
      return _p$25;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "throws", [_p$22, _p$23]);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$24 = () => {
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "applicationPayload");
      const object_1356 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_1356, v_fields]);
      const _p$25 = "2.5";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_1356, "requested_total_quota", _p$25);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [object_1356, v_editor]);
    };
    const _p$25 = (v_error) => {
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(v_error, "field");
      const _p$26 = "app-total";
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$22, _p$26);
      return _p$27;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "throws", [_p$24, _p$25]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$14, _p$15]);
  const _p$16 = "app-approved";
  const _tmp$13 = { _0: "id", _1: _p$16 };
  const _p$17 = "active";
  const _tmp$14 = { _0: "status", _1: _p$17 };
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstMillis");
  const _p$18 = "2026-11-07T08:00";
  const _tmp$16 = { _0: "starts_ms", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$18]) };
  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstMillis");
  const _p$19 = "2026-11-14T20:00";
  const v_app = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$13, { _0: "grant", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$16, { _0: "ends_ms", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$19]) }, { _0: "remaining_instances", _1: 1 }, { _0: "per_event_quota", _1: 20 }, { _0: "remaining_generation_quota", _1: 12 }, { _0: "participant_quota", _1: 3 }, { _0: "cash_budget_cny", _1: 100 }, { _0: "remaining_cash_budget_cny", _1: 40 }], 9)) }], 2));
  const _p$20 = "第一期";
  const _tmp$18 = { _0: "title", _1: _p$20 };
  const _p$21 = "咖啡";
  const _tmp$19 = { _0: "topic", _1: _p$21 };
  const _p$22 = "原创插画";
  const _tmp$20 = { _0: "scope", _1: _p$22 };
  const _p$23 = "我写提示词并投稿。";
  const _tmp$21 = { _0: "first_person_solution", _1: _p$23 };
  const _p$24 = "三个奖项";
  const _tmp$22 = { _0: "prize_plan", _1: _p$24 };
  const _p$25 = "2026-11-07T09:00";
  const _tmp$23 = { _0: "opens_ms", _1: _p$25 };
  const _p$26 = "2026-11-12T18:00";
  const _tmp$24 = { _0: "deadline_ms", _1: _p$26 };
  const _p$27 = "2026-11-13T09:00";
  const _tmp$25 = { _0: "voting_opens_ms", _1: _p$27 };
  const _p$28 = "2026-11-13T17:00";
  const _tmp$26 = { _0: "voting_closes_ms", _1: _p$28 };
  const _p$29 = "2026-11-13T18:00";
  const _tmp$27 = { _0: "awards_ms", _1: _p$29 };
  const _p$30 = "12";
  const _tmp$28 = { _0: "event_quota", _1: _p$30 };
  const _p$31 = "3";
  const _tmp$29 = { _0: "participant_quota", _1: _p$31 };
  const _p$32 = "40";
  const v_launch = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, { _0: "cash_budget_cny", _1: _p$32 }], 13));
  const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$33 = "workbook validates against remaining aggregate grant rather than original maxima";
  const _p$34 = () => {
    const v_value = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchPayload"), [v_launch, v_app]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "event_quota"), 12]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "application_id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "id")]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$35 = () => {
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchPayload");
      const object_2285 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2285, v_launch]);
      const _p$36 = "13";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_2285, "event_quota", _p$36);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [object_2285, v_app]);
    };
    const _p$36 = (v_error) => {
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_error, "field");
      const _p$37 = "launch-quota";
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$32, _p$37);
      return _p$38;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "throws", [_p$35, _p$36]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$37 = () => {
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchPayload");
      const object_2391 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2391, v_launch]);
      const _p$38 = "41";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_2391, "cash_budget_cny", _p$38);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [object_2391, v_app]);
    };
    const _p$38 = (v_error) => {
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(v_error, "field");
      const _p$39 = "launch-cash";
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$33, _p$39);
      return _p$40;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "throws", [_p$37, _p$38]);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$39 = () => {
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchPayload");
      const object_2500 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2500, v_launch]);
      const _p$40 = "2026-11-15T09:00";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_2500, "awards_ms", _p$40);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [object_2500, v_app]);
    };
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$40 = "授权有效期";
    const _p$41 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "throws", [_p$39, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$34, [_p$40, _p$41])]);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$42 = () => {
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchPayload");
      const object_2590 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2590, v_launch]);
      const _p$43 = "2026-11-11T09:00";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_2590, "voting_opens_ms", _p$43);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [object_2590, v_app]);
    };
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$43 = "赛程应依次";
    const _p$44 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "throws", [_p$42, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$36, [_p$43, _p$44])]);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$45 = () => {
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchPayload");
      const object_2693 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2693, v_app]);
      const object_2707 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_2707, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant")]);
      const _p$46 = "revoked";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_2707, "status", _p$46);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_2693, "grant", object_2707);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_launch, object_2693]);
    };
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$46 = "授权不可用";
    const _p$47 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "throws", [_p$45, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$38, [_p$46, _p$47])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$33, _p$34]);
  const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$35 = "ambiguous activity creation retries one immutable intent and refuses payload drift";
  const _p$36 = () => {
    const v_ids = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createLaunchIntent");
    const _p$37 = () => {
      v_ids.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_ids.val, 1);
      const _p$38 = `create-${_M0FP36vectie14moontown_2dweb6bridge4text(v_ids.val)}`;
      return _p$38;
    };
    const v_intent = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$37]);
    const _p$38 = "a";
    const v_request = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "application_id", _1: _p$38 }, { _0: "event_quota", _1: 10 }], 2));
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4call(v_intent, "prepare", [v_request]);
    const object_3030 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3030, v_request]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "deepEqual", [_tmp$34, _M0FP36vectie14moontown_2dweb6bridge4call(v_intent, "prepare", [object_3030])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert"), "equal", [v_ids.val, 1]);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_intent, "request");
    const object_3100 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3100, v_request]);
    const _p$39 = "create-1";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3100, "intent", _p$39);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "deepEqual", [_tmp$36, object_3100]);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$40 = () => {
      const object_3168 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3168, v_request]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_3168, "event_quota", 20);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_intent, "prepare", [object_3168]);
    };
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$41 = "原请求";
    const _p$42 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "throws", [_p$40, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$38, [_p$41, _p$42])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_intent, "clear", []);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_intent, "prepare", [v_request]), "intent");
    const _p$43 = "create-2";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "equal", [_tmp$40, _p$43]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$35, _p$36]);
  const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$37 = "organizers see unavailable grant state before filling a launch workbook";
  const _p$38 = () => {
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchAvailability");
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstMillis");
    const _p$39 = "2026-11-08T09:00";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "equal", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_app, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$39])]), "allowed"), true]);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchAvailability");
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstMillis");
    const _p$40 = "2026-11-06T09:00";
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_app, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$40])]), "reason");
    const _p$41 = "授权尚未开始";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "equal", [_tmp$39, _p$41]);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchAvailability");
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstMillis");
    const _p$42 = "2026-11-15T09:00";
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_app, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$42])]), "reason");
    const _p$43 = "活动授权已到期";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "equal", [_tmp$43, _p$43]);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchAvailability");
    const object_3661 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3661, v_app]);
    const object_3675 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3675, _M0FP36vectie14moontown_2dweb6bridge3get(v_app, "grant")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3675, "remaining_instances", 0);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3661, "grant", object_3675);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "cstMillis");
    const _p$44 = "2026-11-08T09:00";
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [object_3661, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [_p$44])]), "reason");
    const _p$45 = "授权额度已用完";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "equal", [_tmp$47, _p$45]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$37, _p$38]);
  const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "test");
  const _p$39 = "publishing preview keeps the actual public wording and schedule without private application fields";
  const _p$40 = () => {
    const object_3896 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchPayload");
    const object_3914 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3914, v_launch]);
    const _p$41 = "  private-lesson  ";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3914, "lesson", _p$41);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "assign", [object_3896, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [object_3914, v_app])]);
    const _p$42 = "最新作品要求";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3896, "scope", _p$42);
    const _p$43 = "主办修改后的兑奖方式";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3896, "prize_plan", _p$43);
    const _p$44 = "private-contact";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3896, "contact", _p$44);
    const _p$45 = "private-plan";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3896, "proposal", _p$45);
    const _p$46 = "/private/provider";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3896, "binding", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "provider_path", _1: _p$46 }], 1)));
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(object_3896, "lesson");
    const _p$47 = "private-lesson";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "equal", [_tmp$37, _p$47]);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6global("Reflect");
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchPayload"), [v_launch, v_app]);
    const _p$48 = "lesson";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "equal", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "has", [_tmp$40, _p$48]), false]);
    const v_rows = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "launchPreviewRows"), [object_3896]);
    const v_preview = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_rows]);
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$49 = "最新作品要求";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "ok", [_M0FP36vectie14moontown_2dweb6bridge4call(v_preview, "includes", [_p$49])]);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$50 = "主办修改后的兑奖方式";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "ok", [_M0FP36vectie14moontown_2dweb6bridge4call(v_preview, "includes", [_p$50])]);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _p$51 = (arg_0) => {
      const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const _p$52 = "投票截止";
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_label, _p$52);
      return _p$53;
    };
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4call(v_rows, "find", [_p$51]);
    const _p$52 = "投票截止";
    const _p$53 = "2026-11-13 17:00";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "deepEqual", [_tmp$44, _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53])]);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assert");
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$54 = "private-lesson|private-contact|private-plan|private\\/provider";
    const _p$55 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "doesNotMatch", [v_preview, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$46, [_p$54, _p$55])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$39, _p$40]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb27activity__program__test__js10initialize({"test": townImport0["default"], "assert": townImport1["default"], "cstInput": townImport2["cstInput"], "cstMillis": townImport2["cstMillis"], "applicationPayload": townImport2["applicationPayload"], "launchPayload": townImport2["launchPayload"], "createLaunchIntent": townImport2["createLaunchIntent"], "launchAvailability": townImport2["launchAvailability"], "launchPreviewRows": townImport2["launchPreviewRows"]});
