// Generated from src/ui/town-web/equipment_manufacturing_vacuum_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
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
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function $oob() {
  throw new Error("Index out of bounds");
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
function _M0MPC16double6Double5clamp(self, min, max) {
  return min <= max ? (self < min ? min : self > max ? max : self) : $panic();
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
    const _p = `${_M0FP36vectie14moontown_2dweb6bridge4text(a)}${_M0FP36vectie14moontown_2dweb6bridge4text(b)}`;
    return _p;
  } else {
    const _p = _M0FP36vectie14moontown_2dweb6bridge6number(a) + _M0FP36vectie14moontown_2dweb6bridge6number(b);
    return _p;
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
function _M0FP36vectie14moontown_2dweb15equipment__plan8optional(step, key, item) {
  if (_M0FP36vectie14moontown_2dweb6bridge7present(item)) {
    _M0FP36vectie14moontown_2dweb6bridge3put(step, key, item);
    return;
  } else {
    return;
  }
}
function _M0FP36vectie14moontown_2dweb15equipment__plan16assembly_2einner(name, detail, chapter, to, installs, focus, tool_target) {
  const _p = "assembly";
  const _tmp = { _0: "kind", _1: _p };
  const _tmp$2 = { _0: "name", _1: name };
  const _tmp$3 = { _0: "detail", _1: detail };
  const _tmp$4 = { _0: "chapter", _1: chapter };
  const _p$2 = "assemble";
  const step = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "mode", _1: _p$2 }, { _0: "to", _1: to }], 6));
  _M0FP36vectie14moontown_2dweb15equipment__plan8optional(step, "focus", focus);
  _M0FP36vectie14moontown_2dweb6bridge3put(step, "installs", installs);
  _M0FP36vectie14moontown_2dweb15equipment__plan8optional(step, "toolTarget", tool_target);
  return step;
}
function _M0FP36vectie14moontown_2dweb15equipment__plan8assembly(name, detail, chapter, to, installs, focus$46$opt, tool_target$46$opt) {
  let focus;
  if (focus$46$opt.$tag === 1) {
    const _Some = focus$46$opt;
    focus = _Some._0;
  } else {
    focus = _M0FP36vectie14moontown_2dweb6bridge7missing;
  }
  let tool_target;
  if (tool_target$46$opt.$tag === 1) {
    const _Some = tool_target$46$opt;
    tool_target = _Some._0;
  } else {
    tool_target = _M0FP36vectie14moontown_2dweb6bridge7missing;
  }
  return _M0FP36vectie14moontown_2dweb15equipment__plan16assembly_2einner(name, detail, chapter, to, installs, focus, tool_target);
}
function _M0FP36vectie14moontown_2dweb15equipment__plan18inspection_2einner(kind, name, detail, chapter, from_time, to, samples, metric, unit, limit, measure, fixture, tool_target, focus, calibration, fault) {
  const _tmp = { _0: "kind", _1: kind };
  const _tmp$2 = { _0: "name", _1: name };
  const _tmp$3 = { _0: "detail", _1: detail };
  const _tmp$4 = { _0: "chapter", _1: chapter };
  const _p = "run";
  const step = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "mode", _1: _p }, { _0: "to", _1: to }, { _0: "metric", _1: metric }, { _0: "unit", _1: unit }, { _0: "limit", _1: limit }, { _0: "measure", _1: measure }, { _0: "fixture", _1: fixture }, { _0: "fault", _1: fault }], 12));
  _M0FP36vectie14moontown_2dweb15equipment__plan8optional(step, "from", from_time);
  _M0FP36vectie14moontown_2dweb15equipment__plan8optional(step, "samples", samples);
  _M0FP36vectie14moontown_2dweb15equipment__plan8optional(step, "toolTarget", tool_target);
  _M0FP36vectie14moontown_2dweb15equipment__plan8optional(step, "focus", focus);
  _M0FP36vectie14moontown_2dweb15equipment__plan8optional(step, "calibration", calibration);
  return step;
}
function _M0FP36vectie14moontown_2dweb15equipment__plan10inspection(kind, name, detail, chapter, from_time$46$opt, to, samples$46$opt, metric, unit, limit, measure, fixture, tool_target$46$opt, focus$46$opt, calibration$46$opt, fault) {
  let from_time;
  if (from_time$46$opt.$tag === 1) {
    const _Some = from_time$46$opt;
    from_time = _Some._0;
  } else {
    from_time = _M0FP36vectie14moontown_2dweb6bridge7missing;
  }
  let samples;
  if (samples$46$opt.$tag === 1) {
    const _Some = samples$46$opt;
    samples = _Some._0;
  } else {
    samples = _M0FP36vectie14moontown_2dweb6bridge7missing;
  }
  let tool_target;
  if (tool_target$46$opt.$tag === 1) {
    const _Some = tool_target$46$opt;
    tool_target = _Some._0;
  } else {
    tool_target = _M0FP36vectie14moontown_2dweb6bridge7missing;
  }
  let focus;
  if (focus$46$opt.$tag === 1) {
    const _Some = focus$46$opt;
    focus = _Some._0;
  } else {
    focus = _M0FP36vectie14moontown_2dweb6bridge7missing;
  }
  let calibration;
  if (calibration$46$opt.$tag === 1) {
    const _Some = calibration$46$opt;
    calibration = _Some._0;
  } else {
    calibration = _M0FP36vectie14moontown_2dweb6bridge7missing;
  }
  return _M0FP36vectie14moontown_2dweb15equipment__plan18inspection_2einner(kind, name, detail, chapter, from_time, to, samples, metric, unit, limit, measure, fixture, tool_target, focus, calibration, fault);
}
function _M0FPC14math4acos(_tmp) {
  return Math.acos(_tmp);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(p, key) {
  return _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(p, key));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes3has(p, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(p, key));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes4norm(a, b) {
  let sum = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "x") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "x") + _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "y") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "y");
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(a, "z")) {
    sum = sum + _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "z") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "z");
  }
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(a, "w")) {
    sum = sum + _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, "w") * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, "w");
  }
  return sum;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes6lookup(node, key, target) {
  const found = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  const _p = (item) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item, key), target)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(found, "push", [item]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(node, "traverse", [_p]);
  return found;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__angle__to(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const b = 0 >>> 0 < args.length ? args[0] : $oob();
  const dot = _M0FP36vectie14moontown_2dweb17equipment__shapes4norm(item, b);
  const length = Math.sqrt(_M0FP36vectie14moontown_2dweb17equipment__shapes4norm(item, item) * _M0FP36vectie14moontown_2dweb17equipment__shapes4norm(b, b));
  const unit = length === 0 ? 0 : _M0MPC16double6Double5clamp(dot / length, -1, 1);
  const _p = _M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, "w") ? 2 * _M0FPC14math4acos(Math.abs(unit)) : _M0FPC14math4acos(unit);
  return _p;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes36dispatch__get__objects__by__property(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  return _M0FP36vectie14moontown_2dweb17equipment__shapes6lookup(item, _M0FP36vectie14moontown_2dweb6bridge4text(0 >>> 0 < args.length ? args[0] : $oob()), 1 >>> 0 < args.length ? args[1] : $oob());
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  let scale;
  if (key === "normalize") {
    const length = Math.sqrt(_M0FP36vectie14moontown_2dweb17equipment__shapes4norm(item, item));
    scale = length > 0 ? 1 / length : 1;
  } else {
    scale = _M0FP36vectie14moontown_2dweb6bridge6number(0 >>> 0 < args.length ? args[0] : $oob());
  }
  const _p = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(item, "x") * scale;
  const _p$2 = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(item, "y") * scale;
  return _M0FP36vectie14moontown_2dweb6bridge4call(item, "set", [_p, _p$2]);
}
function _M0FP36vectie14moontown_2dweb36equipment__manufacturing__vacuum__js10initialize(bindings) {
  const _p = (v_find, arg_1) => {
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "phase");
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$2 = "Load lock pressure status";
    v_state.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$2]), "userData"), "state");
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.3, "<");
    const v_intake = _p$3;
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.36, ">=");
    const v_processing = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$4, () => {
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.56, "<");
      return _p$5;
    });
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.64, ">=");
    const v_transfer = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.88, "<");
      return _p$6;
    });
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.932, ">=");
    const v_vent = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.985, "<");
      return _p$7;
    });
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "pumping"), v_processing);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "vacuumOpen"), v_transfer);
      return _p$8;
    }), () => {
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "venting"), v_vent);
      return _p$8;
    }), () => {
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "intakeOpen"), v_intake);
      return _p$8;
    }))) {
      return 1;
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_intake, () => {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.985, ">");
      return _p$8;
    }))) {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "ratio"));
      return _p$8;
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge5truth(v_transfer) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_state.val, "ratio") : 0;
    }
  };
  const v_load_lock_cycle_error = _p;
  const _p$2 = (v_find) => {
    const _p$3 = "Deposition film profile";
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$3]), "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      return 1;
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 5 }], 1));
    const _p$5 = (_v__, v_i) => {
      const _p$6 = "Deposition profile thickness ";
      return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$6, v_i)]), "scale"), "y");
    };
    const v_thicknesses = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$5]);
    const _p$6 = (v_sum, v_value) => _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, v_value);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_thicknesses, "reduce", [_p$6, 0])) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_thicknesses, "length"));
    const v_mean = _p$7;
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_mean, 0, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$9 = (v_thickness) => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_thickness) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mean);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "abs", [_p$10])) / _M0FP36vectie14moontown_2dweb6bridge6number(v_mean);
        return _p$11;
      };
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_thicknesses, "map", [_p$9])])]))) * _M0FP36vectie14moontown_2dweb6bridge6number(100);
      return _p$10;
    } else {
      return 100;
    }
  };
  const v_deposition_profile_error = _p$2;
  const _p$3 = (v_find) => {
    const _p$4 = "Ceramic contact mesas";
    const v_mesas = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$4]);
    const v_transform = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Matrix4"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_mesas, "getMatrixAt", [0, v_transform]);
    const v_contact = _M0FP36vectie14moontown_2dweb6bridge4call(v_mesas, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3"), [0, 0.5, 0]), "applyMatrix4", [v_transform])]);
    const _p$5 = "Etch transfer wafer";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$5]);
    const _p$6 = "Inner helium surface tracer";
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$6]), "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = "Outer helium surface tracer";
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$8]), "visible"));
      return _p$9;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_wafer, "worldToLocal", [v_contact]), "y"), 0.022)]);
  };
  const v_chuck_seat_error = _p$3;
  const _p$4 = (v_find) => {
    const _p$5 = "Etch plasma below window";
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$5]), "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
      const _p$7 = "Throttle exhaust tracer";
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$7]), "visible"));
      return _p$8;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$7 = "Etch protected film segment";
    const v_protected_film = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$7]), "scale"), "y");
    const _p$8 = "Etch exposed film segment";
    const v_exposed_film = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$8]), "scale"), "y");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_protected_film) - _M0FP36vectie14moontown_2dweb6bridge6number(v_exposed_film);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) - _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$10]);
  };
  const v_etch_depth_error = _p$4;
  const _p$5 = (v_find, arg_1) => {
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "phase");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "MathUtils"), "smoothstep", [v_phase, 0.3, 0.77])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
    const v_target = _p$6;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
    const _p$7 = (_v__, v_i) => {
      const _p$8 = "Etch coupon protected ";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$8, v_i)]), "scale"), "y"));
      const _p$9 = "Etch coupon exposed ";
      const _p$10 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$9, v_i)]), "scale"), "y"));
      return _p$10;
    };
    const v_remaining = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$7]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$8 = (v_removal) => {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_removal) - _M0FP36vectie14moontown_2dweb6bridge6number(v_target);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "abs", [_p$9]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_remaining, "map", [_p$8])])]));
  };
  const v_etched_profile_error = _p$5;
  const _p$6 = (v_find, arg_1) => {
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "phase");
    let v_expected;
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.7, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
      v_expected = 1;
    } else {
      v_expected = 0;
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$8 = "Inner";
    const _p$9 = "Outer";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _p$9]);
    const _p$10 = (v_zone) => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_expected);
      const _p$11 = " helium supply line";
      const _p$12 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(v_zone, _p$11)]), "userData"), "pressure"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "abs", [_p$12]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$10])])]));
  };
  const v_helium_pressure_error = _p$6;
  const _p$7 = (v_find, arg_1) => {
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "phase");
    const v_throughput = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$8 = "Turbomolecular pump section";
    v_throughput.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$8]), "userData"), "throughput");
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.9, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      return v_throughput.val;
    } else {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(0.74) - _M0FP36vectie14moontown_2dweb6bridge6number(v_throughput.val);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", [0, _p$10]);
    }
  };
  const v_exhaust_throughput_error = _p$7;
  const _p$8 = (v_find) => {
    const _p$9 = "Inner TCP winding 0 current witness";
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$9]), "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
      const _p$11 = "Outer TCP winding 0 current witness";
      const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$11]), "visible"));
      return _p$12;
    }))) {
      return 1;
    }
    const _p$11 = "RF directional coupler";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$11]), "userData"), "reflection");
  };
  const v_rf_reflection_error = _p$8;
  const _p$9 = () => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3"), []);
  const v_point = _p$9;
  const _p$10 = (v_part, arg_1, arg_2, arg_3) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => 0);
    const v_y = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    const v_z = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0);
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_part, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3"), [v_x, v_y, v_z])]);
  };
  const v_world = _p$10;
  const _p$11 = (v_find) => {
    const _p$12 = "AlN wafer seat";
    const v_seat = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$12]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_seat, "parent");
    const _p$13 = "Indexed wafer 3";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$13])])]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_seat, "position"), "x"));
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_seat, "position"), "z"));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "hypot", [_p$14, _p$15]);
  };
  const v_deposition_center_error = _p$11;
  const _p$12 = (v_find) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$13 = "Atmosphere-side valve plate";
    const _p$14 = "Vacuum-side valve plate";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14]);
    const _p$15 = (v_name) => {
      const v_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [v_name]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_plate]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_plate, "parent"), "parent")])]);
    };
    const v_closure = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$15])])]));
    const _p$16 = "Pumpdown trace";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]), "visible"))) {
      return v_closure;
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge3add(1, v_closure);
    }
  };
  const v_gate_seal_error = _p$12;
  const _p$13 = (v_find) => {
    const _p$14 = "Shared vacuum chamber";
    const v_chamber = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$14]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([0.27, 0]);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, 0]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.27]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    const v_instrument_samples = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$16])]);
    let v_maximum = 0;
    let v_station = 0;
    let first_1636 = true;
    while (true) {
      if (first_1636) {
        first_1636 = false;
      } else {
        v_station = _M0FP36vectie14moontown_2dweb6bridge3add(v_station, 1);
        v_station;
      }
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_station, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        break;
      }
      let _tmp$5;
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_station, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        const _p$19 = "AlN wafer seat";
        _tmp$5 = _p$19;
      } else {
        const _p$19 = "Deposition pedestal face ";
        _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$19, v_station);
      }
      const v_pedestal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_tmp$5]);
      let _tmp$6;
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_station, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
        const _p$20 = "Perforated showerhead face";
        _tmp$6 = _p$20;
      } else {
        const _p$20 = "Deposition shower face ";
        _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$20, v_station);
      }
      const v_shower = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_tmp$6]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_instrument_samples);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$2) {
          const item_1870 = _bind$3[_];
          const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_1870, "0");
          const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_1870, "1");
          let _tmp$8;
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_station, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
            const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
            _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_pedestal, v_x, _p$21, 0.066]);
          } else {
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pedestal, "scale"), "x"));
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pedestal, "scale"), "z"));
            _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_pedestal, _p$21, 0.5, _p$22]);
          }
          const v_bottom = _M0FP36vectie14moontown_2dweb6bridge4call(v_chamber, "worldToLocal", [_tmp$8]);
          let _tmp$9;
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_station, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
            const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
            _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_shower, v_x, _p$22, 0]);
          } else {
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_shower, "scale"), "x"));
            const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
            const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_shower, "scale"), "z"));
            _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_shower, _p$22, _p$23, _p$24]);
          }
          const v_top = _M0FP36vectie14moontown_2dweb6bridge4call(v_chamber, "worldToLocal", [_tmp$9]);
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$11 = v_maximum;
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_top, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bottom, "y"));
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) - _M0FP36vectie14moontown_2dweb6bridge6number(0.523);
          v_maximum = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "max", [_tmp$11, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "abs", [_p$23])]);
          v_maximum;
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    return v_maximum;
  };
  const v_pedestal_gap_error = _p$13;
  const _p$14 = (v_find) => {
    const _p$15 = "Deposited film on tracked wafer";
    const v_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$15]);
    const _p$16 = "Deposition witness wafer surface";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]);
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_film, "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const v_seat_error = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_film, 0, _p$18, 0]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_wafer, 0, 0.5, 0])]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_film, "scale"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.014);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "abs", [_p$19]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_film, "scale"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", [v_seat_error, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "abs", [_p$20])]);
  };
  const v_deposition_film_error = _p$14;
  const _p$15 = (v_find, arg_1) => {
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "phase");
    const _p$16 = "Etch transfer wafer";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]);
    const _p$17 = "Etch isolation valve blade";
    const v_valve = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$17]);
    const _p$18 = "Etch plasma below window";
    const v_plasma = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$18]);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.28, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.78, "<");
      return _p$20;
    }))) {
      let _tmp;
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_valve, "position"), "y"), 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_plasma, "visible")))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(1.335);
        _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "abs", [_p$21]);
      } else {
        _tmp = 1;
      }
      return _tmp;
    }
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_valve, "position"), "y"), 0.2, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$20, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_plasma, "visible")))) {
      return 1;
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
    const _p$21 = (_v__, v_i) => {
      const _p$22 = "Etch fork contact pad ";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$22, v_i)]);
    };
    const v_pads = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$21]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$22 = (v_pad) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_wafer, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_pad, 0, 0.5, 0])]), "y"), 0.022)]);
    const v_contact = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_pads, "map", [_p$22])])]));
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.28, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      return v_contact;
    }
    const _p$24 = "Etch protected film segment";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$24]), "scale"), "y"));
    const _p$25 = "Etch exposed film segment";
    const _p$26 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$25]), "scale"), "y"));
    const v_profile = _p$26;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_profile) - _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "max", [v_contact, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "abs", [_p$27])]);
  };
  const v_etch_wafer_cycle_error = _p$15;
  const _p$16 = (v_find, arg_1) => {
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "phase");
    const _p$17 = "Implant wafer";
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$17]);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.47, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$18, () => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.53, "<=");
      return _p$19;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_sample]);
      const _p$19 = "Implant handoff datum";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$19])])]);
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$19 = "Implant fork edge pad";
    const _p$20 = "Implant opposite edge pad";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20]);
    const _p$21 = (v_name) => {
      const v_rim = _M0FP36vectie14moontown_2dweb6bridge4call(v_sample, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [v_name]), 0, 0.5, 0])]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moontown_2dweb6bridge3get(v_rim, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_rim, "z")])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.575);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "hypot", [_p$22, _M0FP36vectie14moontown_2dweb6bridge3get(v_rim, "y")]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$21])])]));
  };
  const v_implant_transfer_error = _p$16;
  const _p$17 = (v_line, arg_1) => {
    const v_offset = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => 0);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_line, "geometry");
    const _p$18 = "position";
    const v_positions = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getAttribute", [_p$18]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, []);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_positions, "count")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) - _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_line, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "fromBufferAttribute", [v_positions, _p$20])]);
  };
  const v_end_of = _p$17;
  const _p$18 = (v_find) => {
    const _p$19 = "Resolving aperture frame";
    const v_slit = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$19]);
    const _p$20 = "name";
    const _p$21 = "Resolving slit jaw";
    const _tmp = _M0FP36vectie14moontown_2dweb17equipment__shapes36dispatch__get__objects__by__property(v_slit, "getObjectsByProperty", [_p$20, _p$21]);
    const _p$22 = (v_jaw) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_jaw, "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    const v_faces = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$22]);
    const v_center = _M0FP36vectie14moontown_2dweb6bridge4call(v_slit, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_faces, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(v_faces, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 0.5])]);
    const _p$23 = "Selected ion path";
    const v_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$23]);
    const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const v_ion = _M0FP36vectie14moontown_2dweb6bridge4call(v_slit, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_end_of, [v_path])]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ion, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_center, "y"));
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_ion, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_center, "z"));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "hypot", [_p$25, _p$26]);
  };
  const v_selected_slit_error = _p$18;
  const _p$19 = (v_find) => {
    const _p$20 = "Positive side current sample";
    const v_positive = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$20]);
    let v_reading;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_positive, "visible"))) {
      v_reading = v_positive;
    } else {
      const _p$21 = "Negative side current sample";
      v_reading = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$21]);
    }
    const _p$21 = "Terminal scan beam";
    const v_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$21]);
    const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_reading, "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, "visible"));
      return _p$23;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_reading, "parent");
    const _p$23 = "Faraday collector electrode";
    const v_collector = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getObjectByName", [_p$23]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_end_of, [v_path]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_collector, 0, 0.5, 0])]);
  };
  const v_faraday_center_error = _p$19;
  const _p$20 = (v_find) => {
    const _p$21 = "Wafer scan spot";
    const v_spot = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$21]);
    const _p$22 = "Implant wafer";
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$22]);
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_spot, "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$23, () => {
      const _p$24 = "Neutral path through deceleration gap";
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$24]), "visible"));
      return _p$25;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$24 = "Terminal scan beam";
    const v_relative = _M0FP36vectie14moontown_2dweb6bridge4call(v_sample, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_end_of, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$24])])]);
    const v_wafer_surface = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "children"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer_surface, "position"), "y");
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer_surface, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_surface = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp, _p$25);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moontown_2dweb6bridge3get(v_relative, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_relative, "z")]));
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer_surface, "scale"), "x")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$27 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$26);
    const v_outside = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [0, _p$27]);
    const _p$28 = "Undeflected neutral catcher";
    const v_catcher = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$28]);
    const _p$29 = "Neutral path through deceleration gap";
    const v_neutral = _M0FP36vectie14moontown_2dweb6bridge4call(v_catcher, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_end_of, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$29])])]);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_neutral, "x"), 0.5)])) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_catcher, "scale"), "x"));
    const v_impact = _p$30;
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3get(v_neutral, "y")])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3get(v_neutral, "z")])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const v_missed = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [0, _p$31, _p$32]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_relative, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_surface);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "hypot", [_p$33, v_outside]), v_impact, v_missed]);
  };
  const v_wafer_impact_error = _p$20;
  const _p$21 = (v_find, arg_1) => {
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "phase");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 9 }], 1));
    const _p$22 = (_v__, v_i) => {
      const _p$23 = "Implant dose zone ";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$23, v_i)]);
    };
    const v_zones = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$22]);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(9) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "MathUtils"), "smoothstep", [v_phase, 0.02, 0.91]));
    const v_sweep = _p$23;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_zones, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_probe = _M0FP36vectie14moontown_2dweb6bridge3get(v_zones, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [_p$24, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_sweep])])));
    const _p$25 = "Implant wafer";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$25]);
    const _p$26 = "Terminal scan beam";
    const v_hit = _M0FP36vectie14moontown_2dweb6bridge4call(v_wafer, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_end_of, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$26])])]);
    const _p$27 = "Wafer scan spot";
    const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$27]), "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$28, () => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_hit, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_probe, "position"), "x"));
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_hit, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_probe, "position"), "z"));
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "hypot", [_p$29, _p$30]), 0.012, ">");
      return _p$31;
    }))) {
      return 100;
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$29 = (v_zone, v_i) => {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "MathUtils");
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sweep) - _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const v_dwell = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "clamp", [_p$30, 0, 1]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_zone, "visible");
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_dwell, 0, ">");
      const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$31);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        return 100;
      } else {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_zone, "userData"), "normalizedDose")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dwell);
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "abs", [_p$33])) * _M0FP36vectie14moontown_2dweb6bridge6number(100);
        return _p$34;
      }
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_zones, "map", [_p$29])])]));
  };
  const v_dose_profile_error = _p$21;
  const _p$22 = (v_part, v_x, v_y, v_z) => _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_part, v_x, v_y, v_z]), "sub", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [v_part])]), "normalize", []);
  const v_towards = _p$22;
  const _p$23 = (v_angle) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "MathUtils"), "radToDeg", [v_angle]);
  const v_degrees = _p$23;
  const _p$24 = (v_find) => {
    const _p$25 = "Butterfly shutoff disc";
    const v_disc_normal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_towards, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$25]), 0, 1, 0]);
    const _p$26 = "Sectioned butterfly valve";
    const v_duct_axis = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_towards, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$26]), 1, 0, 0]);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_degrees, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "asin", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(v_disc_normal, "dot", [v_duct_axis])])])])]);
  };
  const v_throttle_end_error = _p$24;
  const _p$25 = (v_find) => {
    const _p$26 = "Magnetic scanner and corrector";
    const v_field = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$26]);
    const v_axis = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_towards, [v_field, 1, 0, 0]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$27 = "name";
    const _p$28 = "Scan limit";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb17equipment__shapes36dispatch__get__objects__by__property(v_field, "getObjectsByProperty", [_p$27, _p$28]);
    const _p$29 = (v_line) => {
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_line, "visible"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
        return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
      }
      const v_beam = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_end_of, [v_line]), "sub", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_end_of, [v_line, 3])]), "normalize", []);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_degrees, [_M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__angle__to(v_axis, "angleTo", [v_beam])]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$29])])]));
  };
  const v_parallel_exit_error = _p$25;
  const _p$26 = (v_find) => {
    const _p$27 = "Implant vertical entry slit";
    const v_entry = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$27])]);
    const _p$28 = "Implant vertical exit slit";
    const v_exit = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_world, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$28])]);
    const _p$29 = "Wafer end station";
    const v_terminal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$29]);
    const _p$30 = "Terminal scan beam";
    const v_beam_world_end = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_end_of, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$30])]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_terminal, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_beam_world_end, "clone", [])]);
    const _p$31 = "Terminal scan beam";
    const v_beam = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "sub", [_M0FP36vectie14moontown_2dweb6bridge4call(v_terminal, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_end_of, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$31]), 2])])]);
    const v_measure = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_terminal, "worldToLocal", [v_exit]), "sub", [_M0FP36vectie14moontown_2dweb6bridge4call(v_terminal, "worldToLocal", [v_entry])]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_beam, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_beam, "x")])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_measure, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_measure, "x")]));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "abs", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_degrees, [_p$32])]);
  };
  const v_implant_vertical_angle_error = _p$26;
  const _p$27 = "Lam Research · VECTOR PECVD 实机系列";
  const _p$28 = "https://www.lamresearch.com/product/vector-product-family/";
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28]);
  const _p$29 = "Lam Research · 相机晶圆找正与测距附图";
  const _p$30 = "https://patents.google.com/patent/US20220282380A1/en";
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _p$30]);
  const _p$31 = "Lam Research · 四工位腔体与转位附图";
  const _p$32 = "https://patents.google.com/patent/US20160179005A1/en";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32]);
  const _p$33 = "Lam Research · 独立分气腔剖面";
  const _p$34 = "https://patents.google.com/patent/US20160340781A1/en";
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34]);
  const _p$35 = "Lam Research · 多工位间隙及膜厚关系";
  const _p$36 = "https://patents.google.com/patent/US12421602B2/en";
  const _tmp$5 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36])]) };
  const _p$37 = "Load lock lid";
  const _p$38 = "Atmosphere-side gate";
  const _p$39 = "Vacuum-side gate";
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$37, _p$38, _p$39]);
  const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.25);
  const _tmp$7 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装载锁合装", "装入两侧隔离阀，再合上装载锁盖和密封面。", 4, 1, _tmp$6, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 1.45, 0.1])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$41 = "Lift-and-rotate indexing spider";
  const _p$42 = "Indexer lift and rotary drive";
  const _tmp$8 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("四工位转位轴", "升降轴穿过腔底密封，四组托叉对准固定工位。", 1, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42]), new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.97, 1.16, 0.08])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$43 = "Fixed heated chuck";
  const _tmp$9 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装加热盘与顶针", "陶瓷盘落到支座，三个顶针穿过盘孔，两区电热引线接到各自端子。", 3, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$43]), new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.97, 1.41, 2.24])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$44 = "Gas showerheads and manifold";
  const _tmp$10 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("合装双区分气盘", "中央腔和外环分别接入供气，再将穿孔面板合到腔体。", 2, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$44]), new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.97, 2.15, 1.12])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$11 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.055);
  const _p$45 = "模型单位";
  const _tmp$12 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.97, 1.45, 1.12]));
  const _p$46 = (v_find) => {
    const _p$47 = "AlN wafer seat";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$47]), "position");
    const _p$48 = "AlN wafer seat";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$48]), "position"), "x"), 0.06));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$13 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "校准片对中", "先起升再转位，承载环落下后比较校准片与加热盘的中心。", 1, _tmp$11, 0.96, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "中心偏差", _p$45, 0.01, v_deposition_center_error, "optical", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _tmp$12, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$46);
  const _tmp$14 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.78);
  const _tmp$15 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.92, 0.96]));
  const _p$47 = "模型单位";
  const _p$48 = "Deposition pedestal face 2";
  const _tmp$16 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$48);
  const _tmp$17 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.97, 1.66, 0.12]));
  const _p$49 = (v_find) => {
    const _p$50 = "Deposition shower face 2";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$50]), "rotation");
    const _p$51 = "Deposition shower face 2";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$51]), "rotation"), "x"), 0.12));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$18 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "四工位面间距与平行度", "合拢后，对每块加热盘与分气面测中心和四个边缘点。", 1, _tmp$14, 0.96, _tmp$15, "20 点最大间隙偏差", _p$47, 0.012, v_pedestal_gap_error, "contact", _tmp$16, _tmp$17, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$49);
  const _tmp$19 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.1);
  const _tmp$20 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.39, 0.46, 0.525]));
  const _p$50 = "模型单位";
  const _p$51 = "Load lock pressure status";
  const _tmp$21 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$51);
  const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.25);
  const _tmp$22 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$52, 1.45, 0.1]));
  const _p$53 = (v_find) => {
    const _p$54 = "Atmosphere-side valve plate";
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$54]), "position");
    const _p$55 = "Atmosphere-side valve plate";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$55]), "position"), "y"), 0.08));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$23 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "双阀抽空联锁", "两枚阀片均在密封位置才允许抽空。动阀移离密封，泵送和真空侧传片同时被锁住。", 4, _tmp$19, 0.525, _tmp$20, "双阀联锁与密封偏差", _p$50, 0.01, v_gate_seal_error, "vacuum", _tmp$21, _tmp$22, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$53);
  const _tmp$24 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.1);
  const _tmp$25 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.2, 0.49, 0.675, 0.955, 0.995]));
  const _p$54 = "比值";
  const _p$55 = "Load lock pressure status";
  const _tmp$26 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$55);
  const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.25);
  const _tmp$27 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$56, 1.45, 0.1]));
  const _p$57 = (v_find) => {
    const _p$58 = "Load lock pressure status";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$58]), "userData"), "pumpCapacity", 0.2);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$28 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "抽空、开门与复压时序", "检查进片、闭阀抽气、压力到位后真空侧开门、闭阀复压的状态。", 4, _tmp$24, 0.995, _tmp$25, "模拟时序与压力偏差", _p$54, 0.04, v_load_lock_cycle_error, "vacuum", _tmp$26, _tmp$27, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$57);
  const _tmp$29 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0);
  const _p$58 = "模型单位";
  const _tmp$30 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.97, 1.55, 1.12]));
  const _p$59 = (v_find) => {
    const _p$60 = "Deposition witness wafer surface";
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$60]), "position");
    const _p$61 = "Deposition witness wafer surface";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$61]), "position"), "y"), 0.04));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$31 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "见证片成膜", "同一晶圆通过装载锁和腔内转位，再检查成膜厚度、覆盖尺寸和落座。", 5, _tmp$29, 0.989, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "最大成膜偏差", _p$58, 0.006, v_deposition_film_error, "optical", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _tmp$30, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$59);
  const _tmp$32 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.78);
  const _tmp$33 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.973, 0.99]));
  const _p$60 = "%";
  const _p$61 = "Deposition film profile";
  const _tmp$34 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$61);
  const _tmp$35 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.97, 1.55, 1.12]));
  const _p$62 = (v_find) => {
    const _p$63 = "Deposition film profile";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$63]), "userData"), "edgeBias", 0.22);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$36 = { _0: "DP-02", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$13, _tmp$18, _tmp$23, _tmp$28, _tmp$31, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "五点膜厚轮廓", "分开读取中心和四个边缘标记，比较各点膜厚与片内均值。", 5, _tmp$32, 0.99, _tmp$33, "片内最大相对偏差", _p$60, 3, v_deposition_profile_error, "optical", _tmp$34, _tmp$35, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$62)]) }], 2)) };
  const _p$63 = "Lam Research · Kiyo45 实机照片";
  const _p$64 = "https://newsroom.lamresearch.com/A-New-Life-for-Older-Equipment";
  const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, _p$64]);
  const _p$65 = "Lam Research · Kiyo 系列与对称腔";
  const _p$66 = "https://www.lamresearch.com/product/kiyo-product-family/";
  const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _p$66]);
  const _p$67 = "Lam Research · 静电吸盘背氦与冷却剖面";
  const _p$68 = "https://patents.google.com/patent/US8520360B2/en";
  const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, _p$68]);
  const _p$69 = "Lam Research · 双区感应线圈及匹配回路";
  const _p$70 = "https://patents.google.com/patent/US9059678B2/en";
  const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$69, _p$70]);
  const _p$71 = "VAT · 蝶阀图纸及操作手册";
  const _p$72 = "https://www.vatgroup.com/series/butterfly-control-vacuum-valve/61344-PAGE-0001";
  const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$71, _p$72]);
  const _p$73 = "Lam Research · Kiyo 片内均匀性控制";
  const _p$74 = "https://newsroom.lamresearch.com/2014-07-07-Lams-New-Etch-and-Deposition-Products-Control-Process-Variability-to-Enable-Advanced-Multiple-Patterning";
  const _tmp$42 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$37, _tmp$38, _tmp$39, _tmp$40, _tmp$41, _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, _p$74])]) };
  const _p$75 = "Electrostatic chuck";
  const _p$76 = "Replaceable edge ring";
  const _tmp$43 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装双极静电吸盘", "叠装冷板、绝缘层、电极和陶瓷接触面，顶针穿过对应孔，最后放置边缘环。", 2, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$75, _p$76]), new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.38, 1.34, 0.16])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$77 = "Inductive source lid";
  const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$77]);
  const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
  const _tmp$45 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装介质窗与射频线圈", "将内外两区线圈降到介质窗上方，接通各自匹配支路。", 1, 1, _tmp$44, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$78, 2.44, 0.04])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$79 = "Sectioned butterfly valve";
  const _p$80 = "Turbomolecular pump section";
  const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$79, _p$80]);
  const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
  const _tmp$47 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("接蝶阀与涡轮泵", "排气蝶阀连接腔体和涡轮泵，固定静叶与旋转轴各自落位。", 3, 1, _tmp$46, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.45, 1, _p$81])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$82 = "Etch wafer transfer slit";
  const _p$83 = "Etch load fork";
  const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, _p$83]);
  const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.26);
  const _tmp$49 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("合装传片狭缝与机械叉", "把狭缝组件装到腔室入口，托叉从通道侧对准三根升降顶针。", 0, 1, _tmp$48, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$84, 1.49, 0.13])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$50 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.1);
  const _p$85 = "°";
  const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
  const _tmp$51 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.02, 1.224, _p$86]));
  const _p$87 = (v_find) => {
    const _p$88 = "Butterfly shutoff disc";
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$88]), "rotation");
    const _p$89 = "Butterfly shutoff disc";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$52, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$89]), "rotation"), "y"), 0.14));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$52 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "校准蝶阀全开止点", "扫过开度行程后，以阀体轴线检查全开时阀片的平行度。", 3, _tmp$50, 0.5, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "开位角偏差", _p$85, 1, v_throttle_end_error, "vacuum", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _tmp$51, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$87);
  const _tmp$53 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.06);
  const _p$88 = "模型单位";
  const _tmp$54 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.38, 1.313, 0.16]));
  const _p$89 = (v_find) => {
    const _p$90 = "Ceramic contact mesas";
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$90]), "position");
    const _p$91 = "Ceramic contact mesas";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$55, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$91]), "position"), "y"), 0.04));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$55 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "校准吸盘零位", "校准片随顶针落下，夹持后比较片底与陶瓷接触面的高度。", 2, _tmp$53, 0.5, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "吸盘接触偏差", _p$88, 0.009, v_chuck_seat_error, "contact", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _tmp$54, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$89);
  const _tmp$56 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.24);
  const _tmp$57 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.84, 0.88, 0.91]));
  const _p$90 = "比值";
  const _p$91 = "RF directional coupler";
  const _tmp$58 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$91);
  const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.76);
  const _tmp$59 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$92, 2.74, 0.09]));
  const _p$93 = (v_find) => {
    const _p$94 = "Inner branch C5 moving electrode bank";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$94]), "userData"), "trimError", 0.026);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$60 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "双区射频匹配", "内外支路调节机械电容，在方向耦合器读取归一化反射量。", 1, _tmp$56, 0.91, _tmp$57, "模拟反射幅度", _p$90, 0.06, v_rf_reflection_error, "electrical", _tmp$58, _tmp$59, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$93);
  const _tmp$61 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.25);
  const _tmp$62 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.44, 0.52, 0.65, 0.74]));
  const _p$94 = "比值";
  const _p$95 = "Inner helium supply line";
  const _tmp$63 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$95);
  const _tmp$64 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.38, 1.313, 0.16]));
  const _p$96 = (v_find) => {
    const _p$97 = "Outer helium supply line";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$97]), "userData"), "conductance", 0.66);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$65 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "双区背氦保压与关断", "分别检查中心和外环供压。在夹持结束前关闭两路背氦。", 2, _tmp$61, 0.74, _tmp$62, "最大背氦模拟压力偏差", _p$94, 0.07, v_helium_pressure_error, "vacuum", _tmp$63, _tmp$64, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$96);
  const _tmp$66 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.2);
  const _tmp$67 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.38, 0.5, 0.62, 0.94]));
  const _p$97 = "比值";
  const _p$98 = "Turbomolecular pump section";
  const _tmp$68 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$98);
  const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
  const _tmp$69 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.45, 1.13, _p$99]));
  const _p$100 = (v_find) => {
    const _p$101 = "Turbomolecular pump section";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$101]), "userData"), "efficiency", 0.62);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$70 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "真空抽排全行程验收", "蝶阀打开后记录泵送能力，并验证在关闭阀门后切断通量。", 3, _tmp$66, 0.94, _tmp$67, "归一化通量超差", _p$97, 0.04, v_exhaust_throughput_error, "vacuum", _tmp$68, _tmp$69, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$100);
  const _tmp$71 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.03);
  const _p$101 = "模型单位";
  const _tmp$72 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.38, 1.39, 0.32]));
  const _p$102 = (v_find) => {
    const _p$103 = "Etch protected film segment";
    const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$103]), "scale");
    const _p$104 = "Etch protected film segment";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$73, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$104]), "scale"), "y"), 0.02));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$73 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "刻蚀见证片", "抽排建立后点燃等离子体，对照保护区和暴露区的深度差。", 5, _tmp$71, 0.775, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "台阶深度偏差", _p$101, 0.006, v_etch_depth_error, "optical", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _tmp$72, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$102);
  const _tmp$74 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.3);
  const _tmp$75 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.45, 0.61, 0.775]));
  const _p$103 = "模型单位";
  const _p$104 = "Etch coupon profile";
  const _tmp$76 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$104);
  const _tmp$77 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.38, 1.39, 0.13]));
  const _p$105 = (v_find) => {
    const _p$106 = "Etch coupon profile";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$106]), "userData"), "edgeBias", 0.3);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$78 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "多点刻蚀台阶取样", "坐标固定的中心和边缘四点，每个位置都有保护区与暴露区。记录三个时刻的台阶深度。", 5, _tmp$74, 0.775, _tmp$75, "四点最大台阶偏差", _p$103, 0.005, v_etched_profile_error, "optical", _tmp$76, _tmp$77, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$105);
  const _tmp$79 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.03);
  const _tmp$80 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.12, 0.49, 0.58, 0.91, 0.94]));
  const _p$106 = "模型单位";
  const _p$107 = "Etch fork contact pad 0";
  const _tmp$81 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$107);
  const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
  const _tmp$82 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$108, 1.49, 0.13]));
  const _p$109 = (v_find) => {
    const _p$110 = "Etch fork contact pad 0";
    const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$110]), "position");
    const _p$111 = "Etch fork contact pad 0";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$83, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$111]), "position"), "y"), 0.04));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$83 = { _0: "ET-04", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$42, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$43, _tmp$45, _tmp$47, _tmp$49, _tmp$52, _tmp$55, _tmp$60, _tmp$65, _tmp$70, _tmp$73, _tmp$78, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "同片上料、刻蚀与退料", "逐段检查托叉支承、闭阀刻蚀及试片退回时保留的台阶。", 6, _tmp$79, 0.965, _tmp$80, "传片与轮廓最大偏差", _p$106, 0.009, v_etch_wafer_cycle_error, "contact", _tmp$81, _tmp$82, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$109)]) }], 2)) };
  const _p$110 = "Applied Materials · VIISta Trident 实机照片";
  const _p$111 = "https://www.appliedmaterials.com/us/en/product-library/viista-trident.html";
  const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$110, _p$111]);
  const _p$112 = "Axcelis · Purion 扫束和双弯校正图";
  const _p$113 = "https://www.axcelis.com/wp-content/uploads/2019/03/IntroducingThePurionH_Vanderberg_FINAL.pdf#page=2";
  const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$112, _p$113]);
  const _p$114 = "Axcelis · 束角监测及法拉第杯剖面";
  const _p$115 = "https://www.axcelis.com/wp-content/uploads/2019/02/Axcelis_AnglePerformanceControl.pdf#page=2";
  const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$114, _p$115]);
  const _p$116 = "Axcelis · Purion H6 剂量监测";
  const _p$117 = "https://www.axcelis.com/wp-content/uploads/2026/11/Tkach_Purion-H6-Next-Generation-High-Current-Ion-Implanter.pdf#page=2";
  const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$116, _p$117]);
  const _p$118 = "Axcelis · 末端晶圆搬送和阀室参考图";
  const _p$119 = "https://www.axcelis.com/wp-content/uploads/2023/05/Father_of_Ion_Implantation.pdf#page=5";
  const _tmp$88 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$84, _tmp$85, _tmp$86, _tmp$87, _M0FP36vectie14moontown_2dweb6bridge4list([_p$118, _p$119])]) };
  const _p$120 = "Source and extraction stack";
  const _tmp$89 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("合装离子源与引出极", "灯丝盒、阴极与反射极装入弧腔，依次合上引出、抑制和接地极。", 0, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$120]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$121 = "Curved analysis dipole";
  const _p$122 = "Resolving aperture frame";
  const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$121, _p$122]);
  const _p$123 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.02);
  const _tmp$91 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装分析极靴和解析缝", "曲面极靴装到下磁轭，解析缝两片石墨挡块对向就位。", 1, 1, _tmp$90, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$123, 1.88, 0.03])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$124 = "Magnetic scanner and corrector";
  const _tmp$92 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装双弯校正磁铁", "扫束磁极及两组反向磁极分别对齐束线，后段将发散束线变为平行。", 2, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$124]), new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([1.3, 1.88, 0.48])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$125 = "Linear wafer stage";
  const _p$126 = "Negative-side Faraday cup";
  const _p$127 = "Positive-side Faraday cup";
  const _tmp$93 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装承片台与收集杯", "承片台装到双连杆扫描机构，两侧法拉第杯沿束线方向就位。", 3, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$125, _p$126, _p$127]), new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.59, 1.65, 0.45])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$128 = "Implant terminal handling module";
  const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$128]);
  const _p$129 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
  const _tmp$95 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装末端狭缝与托叉", "装入末端狭缝阀，对准导向与承片台。叉臂可沿导向送片。", 5, 1, _tmp$94, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.74, 1.42, _p$129])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$96 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.17);
  const _p$130 = "模型单位";
  const _p$131 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.083);
  const _tmp$97 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$131, 1.88, 0.45]));
  const _p$132 = (v_find) => {
    const _p$133 = "Resolving slit jaw";
    const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$133]), "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position");
    const _p$134 = "Resolving slit jaw";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$98, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$134]), "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position"), "z"), 0.09));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$98 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "解析缝束心对准", "以两块石墨挡片的中点为基准，读取选中轨迹的横向与高度偏差。", 1, _tmp$96, 0.42, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "束心偏差", _p$130, 0.014, v_selected_slit_error, "electrical", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _tmp$97, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$132);
  const _tmp$99 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.12);
  const _p$133 = "°";
  const _tmp$100 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.2, 1.88, 0.45]));
  const _p$134 = (v_find) => {
    const _p$135 = "Scan limit";
    const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$135]), "rotation");
    const _p$136 = "Scan limit";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$101, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$136]), "rotation"), "y"), 0.1));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$101 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "校准出射平行度", "分别测量扫描两端离开校正磁铁后的方向，并与下游束管轴向比较。", 2, _tmp$99, 0.6, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "最大出射角偏差", _p$133, 0.7, v_parallel_exit_error, "optical", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _tmp$100, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$134);
  const _tmp$102 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.17);
  const _tmp$103 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.84, 0.91, 0.94]));
  const _p$135 = "°";
  const _p$136 = "Implant vertical exit slit";
  const _tmp$104 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$136);
  const _tmp$105 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.61, 1.65, 0.45]));
  const _p$137 = (v_find) => {
    const _p$138 = "Implant vertical exit slit";
    const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$138]), "position");
    const _p$139 = "Implant vertical exit slit";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$106, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$139]), "position"), "y"), 0.035));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$106 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "纵向束角与双狭缝", "转动两个狭缝至校准位置，以两缝中心线作为纵向束角基准。", 6, _tmp$102, 0.94, _tmp$103, "纵向束角偏差", _p$135, 1, v_implant_vertical_angle_error, "optical", _tmp$104, _tmp$105, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$137);
  const _tmp$107 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.04);
  const _tmp$108 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.28, 0.32, 0.49, 0.51, 0.68, 0.72]));
  const _p$138 = "模型单位";
  const _p$139 = "Implant handoff datum";
  const _tmp$109 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$139);
  const _p$140 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
  const _tmp$110 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.74, 1.42, _p$140]));
  const _p$141 = (v_find) => {
    const _p$142 = "Implant fork edge pad";
    const _tmp$111 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$142]), "position");
    const _p$143 = "Implant fork edge pad";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$111, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$143]), "position"), "y"), 0.05));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$111 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "末端交接与退叉验收", "分别在送片、落座和卸片检查同一晶圆，量取低位叉垫到片边以及晶圆到末端基准的偏差。", 5, _tmp$107, 0.93, _tmp$108, "最大交接偏差", _p$138, 0.012, v_implant_transfer_error, "contact", _tmp$109, _tmp$110, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$141);
  const _tmp$112 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0);
  const _tmp$113 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.125]));
  const _p$142 = "模型单位";
  const _p$143 = "Positive side current sample";
  const _tmp$114 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$143);
  const _tmp$115 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.65, 1.645, 1.16]));
  const _p$144 = (v_find) => {
    const _p$145 = "Positive side current sample";
    const _tmp$116 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$145]), "parent");
    const _p$146 = "Faraday collector electrode";
    const _tmp$117 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$116, "getObjectByName", [_p$146]), "position");
    const _p$147 = "Positive side current sample";
    const _tmp$118 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$147]), "parent");
    const _p$148 = "Faraday collector electrode";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$117, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$118, "getObjectByName", [_p$148]), "position"), "z"), 0.07));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$116 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "双侧法拉第杯收集校验", "横扫两端，分别检查正侧和负侧束线实际落到两个杯的收集电极。", 3, _tmp$112, 0.125, _tmp$113, "两杯最大收集极偏差", _p$142, 0.012, v_faraday_center_error, "electrical", _tmp$114, _tmp$115, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$144);
  const _tmp$117 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0);
  const _tmp$118 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.052, 0.0625, 0.082]));
  const _p$145 = "模型单位";
  const _p$146 = "Undeflected neutral catcher";
  const _tmp$119 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$146);
  const _tmp$120 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.63, 1.66, 0.45]));
  const _p$147 = (v_find) => {
    const _p$148 = "Undeflected neutral catcher";
    const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$148]), "position");
    const _p$149 = "Undeflected neutral catcher";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$121, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$149]), "position"), "x"), 0.06));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$121 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "见证片试扫与中性拦截", "在三处同时检查下弯束流落在移动晶圆上、直行中性束碰到挡块的实际入口面。", 4, _tmp$117, 0.082, _tmp$118, "着靶与截停最大偏差", _p$145, 0.01, v_wafer_impact_error, "electrical", _tmp$119, _tmp$120, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$147);
  const _tmp$122 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.06);
  const _tmp$123 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.4, 0.64, 0.92, 0.98]));
  const _p$148 = "%";
  const _p$149 = "Implant dose profile";
  const _tmp$124 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$149);
  const _tmp$125 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.75, 1.66, 0.45]));
  const _p$150 = (v_find) => {
    const _p$151 = "Implant dose profile";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$151]), "userData"), "lateralSlope", 0.38);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_vacuum_manufacturing = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$36, _tmp$83, { _0: "IM-09", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$88, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$89, _tmp$91, _tmp$92, _tmp$93, _tmp$95, _tmp$98, _tmp$101, _tmp$106, _tmp$111, _tmp$116, _tmp$121, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "九点模拟剂量验收", "三条扫描带依次累积归一化剂量，对照片面实际着点和各点累计目标。", 7, _tmp$122, 0.98, _tmp$123, "九点最大剂量偏差", _p$148, 4, v_dose_profile_error, "electrical", _tmp$124, _tmp$125, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$150)]) }], 2)) }], 3));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "vacuumManufacturing", _1: v_vacuum_manufacturing }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb36equipment__manufacturing__vacuum__js10initialize({"MathUtils": townImport0["MathUtils"], "Matrix4": townImport0["Matrix4"], "Vector3": townImport0["Vector3"]});
export const vacuumManufacturing = townModule["vacuumManufacturing"];
