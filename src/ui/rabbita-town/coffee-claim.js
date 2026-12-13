// Generated from src/ui/town-web/coffee_claim_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb17coffee__claim__js10initialize(_bindings) {
  const v_event_ids = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_claim_group = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_coffee_claim = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_event, arg_1) => {
    const v_now = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []));
    const _p$3 = "banxing-coffee-20261207";
    const _p$4 = "banxing-coffee-week05-qa-20261207";
    const _p$5 = "banxing-coffee-20261130";
    const _p$6 = "banxing-coffee-week04-qa-20261127";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$3, _p$4, _p$5, _p$6]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "id")]))) {
      const _p$7 = "coffee/community-qr.png";
      const _tmp = { _0: "src", _1: _p$7 };
      const _p$8 = "community";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "kind", _1: _p$8 }, { _0: "expired", _1: false }], 3));
    }
    const _p$7 = "banxing-coffee-20261123";
    const _p$8 = "banxing-coffee-week03-qa-20261123";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "id")]))) {
      const _p$9 = "coffee/claim-group-20261123.jpg";
      const _tmp = { _0: "src", _1: _p$9 };
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Date");
      const _p$10 = "2026-11-30T00:00:00+08:00";
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "parse", [_p$10]), ">=");
      const _tmp$3 = { _0: "expired", _1: _p$11 };
      const _p$12 = "11月30日";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$3, { _0: "validUntil", _1: _p$12 }], 3));
    }
    const _p$9 = "banxing-coffee-20261116";
    const _p$10 = "banxing-coffee-week02-qa-20261116";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$9, _p$10]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "id")]))) {
      const _p$11 = "coffee/claim-group-20261116.jpg";
      const _tmp = { _0: "src", _1: _p$11 };
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Date");
      const _p$12 = "2026-11-23T00:00:00+08:00";
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "parse", [_p$12]), ">=");
      const _tmp$3 = { _0: "expired", _1: _p$13 };
      const _p$14 = "11月23日";
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$3, { _0: "validUntil", _1: _p$14 }], 3));
    }
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_event_ids.val, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "id")]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    const _p$12 = "coffee/claim-group-20261109.jpg";
    const _tmp = { _0: "src", _1: _p$12 };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Date");
    const _p$13 = "2026-11-16T00:00:00+08:00";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_now, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "parse", [_p$13]), ">=");
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "expired", _1: _p$14 }], 2));
  };
  v_claim_group.val = _p$2;
  const _p$3 = (arg_0) => {
    const v_fit_dialog = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "fitDialog");
    const v_now = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "now"), () => {
      const _p$4 = () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []);
      return _p$4;
    });
    const v_on_done = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "onDone"), () => {
      const _p$4 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
      return _p$4;
    });
    const v__dollar = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_return_to = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_open = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$4 = (v_event, arg_1) => {
      const v_submitted = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
      const v_group = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_claim_group.val, [v_event, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_now, [])]);
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_group);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_return_to.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "activeElement");
      v_return_to.val;
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "kind");
      const _p$6 = "community";
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$6);
      const v_community = _p$7;
      const _tmp$2 = v__dollar.val;
      const _p$8 = "claim-code";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$8]), "dataset");
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_community)) {
        const _p$9 = "community";
        _tmp$4 = _p$9;
      } else {
        const _p$9 = "group";
        _tmp$4 = _p$9;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "kind", _tmp$4);
      const _tmp$5 = v__dollar.val;
      const _p$9 = "claim-title";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$9]);
      let _tmp$7;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_submitted)) {
        const _p$10 = "投稿成功";
        _tmp$7 = _p$10;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_community)) {
          const _p$10 = "开奖与领奖通知";
          _tmp$7 = _p$10;
        } else {
          const _p$10 = "开奖与领奖群";
          _tmp$7 = _p$10;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "textContent", _tmp$7);
      const _tmp$8 = v__dollar.val;
      const _p$10 = "claim-description";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$10]);
      let _tmp$10;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "expired"))) {
        const _p$11 = "群二维码已到期，请等待主办更新。你的投稿和审核不受影响。";
        _tmp$10 = _p$11;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_community)) {
          const _p$11 = "关注社区公众号，查看开奖和领奖通知。";
          _tmp$10 = _p$11;
        } else {
          const _p$11 = "扫码加入领奖群，留意开奖和领奖安排。";
          _tmp$10 = _p$11;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "textContent", _tmp$10);
      const _tmp$11 = v__dollar.val;
      const _p$11 = "claim-code";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$11]), "hidden", _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "expired"));
      const _tmp$12 = v__dollar.val;
      const _p$12 = "save-claim-code";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$12]), "hidden", _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "expired"));
      const _tmp$13 = v__dollar.val;
      const _p$13 = "claim-instructions";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$13]), "hidden", _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "expired"));
      const _tmp$14 = v__dollar.val;
      const _p$14 = "claim-instructions";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$14]);
      let _tmp$16;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_community)) {
        const _p$15 = "微信中长按识别；其他浏览器可保存到相册，再用微信扫一扫。";
        _tmp$16 = _p$15;
      } else {
        const _p$15 = `微信中长按识别；其他浏览器可保存到相册，再用微信扫一扫。二维码有效至${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "validUntil"), () => {
          const _p$16 = "11月16日";
          return _p$16;
        }))}前。`;
        _tmp$16 = _p$15;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "textContent", _tmp$16);
      const _tmp$17 = v__dollar.val;
      const _p$15 = "save-claim-code";
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_p$15]);
      let _tmp$19;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_community)) {
        const _p$16 = "保存公众号二维码";
        _tmp$19 = _p$16;
      } else {
        const _p$16 = "下载群二维码";
        _tmp$19 = _p$16;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "textContent", _tmp$19);
      const _tmp$20 = v__dollar.val;
      const _p$16 = "claim-code-image";
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$16]);
      let _tmp$22;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_community)) {
        const _p$17 = "能源谷创未来生态街区社区公众号二维码";
        _tmp$22 = _p$17;
      } else {
        const _p$17 = "能源谷“创未来”生态街区欢迎群二维码";
        _tmp$22 = _p$17;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "alt", _tmp$22);
      const _tmp$23 = v__dollar.val;
      const _p$17 = "save-claim-code";
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$17]);
      let _tmp$25;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_community)) {
        const _p$18 = "未来社区-开奖通知二维码.png";
        _tmp$25 = _p$18;
      } else {
        const _p$18 = "未来社区-领奖群二维码.jpg";
        _tmp$25 = _p$18;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "download", _tmp$25);
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "expired"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        const _tmp$26 = v__dollar.val;
        const _p$19 = "claim-code-image";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$19]), "src", _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "src"));
        const _tmp$27 = v__dollar.val;
        const _p$20 = "save-claim-code";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$20]), "href", _M0FP36vectie14moontown_2dweb6bridge3get(v_group, "src"));
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "showModal", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fit_dialog, []);
      const _tmp$26 = v__dollar.val;
      const _p$19 = "close-claim";
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$19]), "focus", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_open.val = _p$4;
    const _p$5 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
    v__dollar.val = _p$5;
    const _tmp = v__dollar.val;
    const _p$6 = "claim-dialog";
    v_dialog.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$6]);
    v_return_to.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    const _tmp$2 = v__dollar.val;
    const _p$7 = "close-claim";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$7]);
    const _p$8 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "close", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "onclick", _p$8);
    const _tmp$4 = v__dollar.val;
    const _p$9 = "claim-done";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$9]);
    const _p$10 = () => {
      v_return_to.val = _M0FP36vectie14moontown_2dweb6bridge11null__value;
      v_return_to.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "close", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_on_done, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "onclick", _p$10);
    const _tmp$6 = v_dialog.val;
    const _p$11 = "close";
    const _p$12 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_return_to.val, "isConnected"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_return_to.val, "getClientRects", []), "length")))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_return_to.val, "focus", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "preventScroll", _1: true }], 1))]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "addEventListener", [_p$11, _p$12]);
    const _tmp$7 = { _0: "open", _1: v_open.val };
    const _p$13 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "close", []);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "close", _1: _p$13 }], 2));
  };
  v_coffee_claim.val = _p$3;
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
  const _p$4 = "banxing-coffee-20261106";
  const _p$5 = "coffee-mobile-qa-20261107";
  const _p$6 = "creative-http-fixture";
  v_event_ids.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _p$5, _p$6])]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "claimGroup", _1: v_claim_group.val }, { _0: "coffeeClaim", _1: v_coffee_claim.val }], 2));
}

const townModule = _M0FP36vectie14moontown_2dweb17coffee__claim__js10initialize({});
export const claimGroup = townModule["claimGroup"];
export const coffeeClaim = townModule["coffeeClaim"];
