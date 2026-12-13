// Generated from src/ui/town-web/equipment_manufacturing_optics_js/module.mbt by scripts/build-web.mbtx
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
var _M0MPC16double6Double8mod__ffi = (a, b) => (a % b);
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
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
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
function _M0FP36vectie14moontown_2dweb36equipment__manufacturing__optics__js10initialize(bindings) {
  const _p = (v_object) => _M0FP36vectie14moontown_2dweb6bridge4call(v_object, "getWorldPosition", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3"), [])]);
  const v_origin = _p;
  const _p$2 = (v_object, v_side) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3");
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_object, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [0, _p$3, 0])]);
  };
  const v_face = _p$2;
  const _p$3 = (v_find) => {
    const _p$4 = "Collector rays to intermediate focus";
    const v_rays = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$4]);
    const _p$5 = "EUV intermediate focus port";
    const v_port = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$5])]);
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_rays, "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_rays, "children");
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "slice", [0, _p$7]);
    const _p$8 = (_v__, v_index) => {
      const _p$9 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_index), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$9, 1);
      return _p$10;
    };
    const v_reflected = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$8]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$9 = (v_ray) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_ray, 1]), "distanceTo", [v_port]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_reflected, "map", [_p$9])])]));
  };
  const v_collector_residual = _p$3;
  const _p$4 = (v_find, v_order) => {
    const _p$5 = "Selected beam to camera";
    const v_camera_ray = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$5]);
    const _p$6 = "Zero-order ray to stop";
    const v_zero = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$6]);
    const _p$7 = "Dark-field pupil stop";
    const v_pupil = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$7]);
    let _tmp;
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_order, 0, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
      const _p$9 = "Negative order transmitted";
      _tmp = _p$9;
    } else {
      const _p$9 = "Positive order transmitted";
      _tmp = _p$9;
    }
    const v_selected = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_tmp]);
    let v_opposite;
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_order, 0, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _p$10 = "Positive order transmitted";
      v_opposite = _p$10;
    } else {
      const _p$10 = "Negative order transmitted";
      v_opposite = _p$10;
    }
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_camera_ray, "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$10, () => {
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_selected, "visible"));
      return _p$11;
    }), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [v_opposite]), "visible")))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const v_before_stop = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_zero, 0.93]);
    const v_direction = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_zero, 1]), "sub", [v_before_stop]), "normalize", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_pupil, "updateWorldMatrix", [true, false]);
    const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Raycaster"), [v_before_stop, v_direction, 0, 0.12]), "intersectObject", [v_pupil]), "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_selected, "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_tmp$3, _p$12]);
    const _p$13 = "Dark-field pupil aperture datum";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$13])])]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_camera_ray, 1]);
    const _p$14 = "Dark-field camera entrance";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$14]), 1])])]);
  };
  const v_dark_field_residual = _p$4;
  const _p$5 = (v_a, v_b) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "x"));
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "z"));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "hypot", [_p$6, _p$7]);
  };
  const v_offset = _p$5;
  const _p$6 = (v_find) => {
    const _p$7 = "EUV registration witness wafer";
    const group_1538 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$7]), "userData");
    const v_active_field = _M0FP36vectie14moontown_2dweb6bridge3get(group_1538, "activeField");
    const _p$8 = `EUV exposed witness field ${_M0FP36vectie14moontown_2dweb6bridge4text(v_active_field)}`;
    const v_print = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$8]);
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_print, "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1, 2]);
    const _p$10 = (v_i) => {
      const _p$11 = `EUV witness field ${_M0FP36vectie14moontown_2dweb6bridge4text(v_active_field)} reference ${_M0FP36vectie14moontown_2dweb6bridge4text(v_i)}`;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$11])]);
      const _p$12 = `EUV witness field ${_M0FP36vectie14moontown_2dweb6bridge4text(v_active_field)} image ${_M0FP36vectie14moontown_2dweb6bridge4text(v_i)}`;
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$12])])]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$10])])]));
  };
  const v_witness_registration = _p$6;
  const _p$7 = (v_find) => {
    const _p$8 = "Metrology reference grating detector";
    const group_1938 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$8]), "userData");
    const v_site = _M0FP36vectie14moontown_2dweb6bridge3get(group_1938, "site");
    const v_readings = _M0FP36vectie14moontown_2dweb6bridge3get(group_1938, "readings");
    const v_pitch = _M0FP36vectie14moontown_2dweb6bridge3get(group_1938, "pitch");
    const v_bias = _M0FP36vectie14moontown_2dweb6bridge3get(group_1938, "bias");
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_site, 0, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_readings);
      return _p$10;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$10 = `Metrology reference site ${_M0FP36vectie14moontown_2dweb6bridge4text(v_site)}`;
    const v_reference = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$10]);
    const v_minus = _M0FP36vectie14moontown_2dweb6bridge3get(v_readings, "0");
    const v_plus = _M0FP36vectie14moontown_2dweb6bridge3get(v_readings, "1");
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
    const v_q = _p$12;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_plus, v_minus));
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_q) * _M0FP36vectie14moontown_2dweb6bridge6number(v_bias);
    const _p$14 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "sin", [_p$13]));
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_plus) - _M0FP36vectie14moontown_2dweb6bridge6number(v_minus);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_q) * _M0FP36vectie14moontown_2dweb6bridge6number(v_bias);
    const _p$17 = _tmp$4 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "cos", [_p$16]));
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "atan2", [_p$14, _p$17])) / _M0FP36vectie14moontown_2dweb6bridge6number(v_q);
    const v_fitted = _p$18;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_reference]);
    const _p$19 = "Metrology reference exposure spot";
    const v_target_error = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [_tmp$6, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$19])])]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_reference, "userData"), "certified")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_fitted);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [v_target_error, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "abs", [_p$20])]);
  };
  const v_reference_overlay = _p$7;
  const _p$8 = "ASML · 洁净室整机装配与子系统鉴定";
  const _p$9 = "https://www.asml.com/en/company/stories/2020/inside-high-tech-manufacturing";
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _p$9]);
  const _p$10 = "ASML · NXE 实机与双台量测、曝光";
  const _p$11 = "https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe-3600d";
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _p$11]);
  const _p$12 = "ASML · 中间焦点相机示意";
  const _p$13 = "https://patents.google.com/patent/US8766212B2/en";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13]);
  const _p$14 = "ASML · EUV 像面狭缝与光电探测图";
  const _p$15 = "https://euvlsymposium.lbl.gov/pdf/2006/pres/1ET04%20Groeneveld.pdf#page=5";
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15]);
  const _p$16 = "SEMATECH / ASML · 多标记掩模与曝光场定位";
  const _p$17 = "https://euvlsymposium.lbl.gov/pdf/2009/poster/P072_Ren_SEMATECH.pdf#page=2";
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17]);
  const _p$18 = "ASML · 真空装载锁、抽气与双闸";
  const _p$19 = "https://patents.google.com/patent/US20090148604A1/en";
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19]);
  const _p$20 = "ASML · 掩模转运和装载定位";
  const _p$21 = "https://patents.google.com/patent/US7278817B2/en";
  const _tmp$7 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21])]) };
  const _p$22 = "EUV dual wafer stage assembly";
  const _tmp$8 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("落座长行程底座与双台", "装配固定定子与两张短行程台，台面落位后再接入光学模块。", 2, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$22]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$23 = "EUV source module assembly";
  const _tmp$9 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("接入锡滴光源模块", "将集光镜、锡滴发生器和捕集器作为光源模块推入机架，与照明入口对接。", 0, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$23]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$24 = "EUV projection optics assembly";
  const _tmp$10 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("定位投影镜箱与掩模台", "六面镜和反射掩模台随镜箱合装，保留照明口与晶圆面的标定视线。", 1, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$24]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$25 = "EUV vacuum load-lock assembly";
  const _tmp$11 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("安装双闸装载锁与抽气歧管", "锁舱两侧分别接大气进片口和真空交接口。装上抽气歧管、前级泵和独立压差检测口。", 3, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$25]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$26 = "EUV reticle cassette transfer assembly";
  const _tmp$12 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("固定掩模导轨和三点定位架", "装掩模的上方导轨、输送爪与独立三点定位面，预留镜箱的投影通路。", 5, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$26]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$13 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.3);
  const _p$27 = "场景单位";
  const _p$28 = "EUV intermediate focus port";
  const _tmp$14 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$28);
  const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.87);
  const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
  const _tmp$15 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 2.06, _p$30]));
  const _p$31 = (v_find) => {
    const _p$32 = "EUV intermediate focus port";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$32]), "position");
    const _p$33 = "EUV intermediate focus port";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$33]), "position"), "z"), 0.12));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$16 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "找准光源中间焦点", "相机以出口环为基准，检测集光镜所有示意反射束汇聚的位置。", 0, _tmp$13, 0.62, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "集光焦点偏差", _p$27, 0.025, v_collector_residual, "optical", _tmp$14, _tmp$15, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$31);
  const _tmp$17 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.31);
  const _p$32 = "场景单位";
  const _p$33 = (v_find) => {
    const _p$34 = "Six-mirror exposure path";
    const v_beam = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$34]);
    const _p$35 = "EUV transmission image sensor datum";
    const v_sensor = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$35]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_beam, "visible"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_sensor, "visible")))) {
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(v_beam, "children");
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "at", [_p$36]), 1]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_sensor])]);
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
  };
  const _p$34 = "EUV transmission image sensor datum";
  const _tmp$18 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$34);
  const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
  const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
  const _tmp$19 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 1.39, _p$36]));
  const _p$37 = (v_find) => {
    const _p$38 = "EUV transmission image sensor datum";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$38]), "position");
    const _p$39 = "EUV transmission image sensor datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$39]), "position"), "z"), 0.12));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$20 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "以狭缝标定投影像面", "把晶圆台上的狭缝传感片送入已知掩模像的位置，读取投影光斑到传感面中心的偏差。", 1, _tmp$17, 0.5, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "投影像面偏差", _p$32, 0.02, _p$33, "optical", _tmp$18, _tmp$19, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$37);
  const _tmp$21 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.01);
  const _tmp$22 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.17, 0.38, 0.66]));
  const _p$38 = "模拟比例";
  const _p$39 = (v_find) => {
    const _p$40 = "EUV atmospheric slit valve";
    const v_outer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$40]);
    const _p$41 = "EUV wafer transfer slit valve";
    const v_inner = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$41]);
    const _p$42 = "EUV load-lock pressure transducer";
    const v_delta = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$42]), "userData"), "pressureDelta");
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_outer, "position"), "y");
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$23, _p$43, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$44, () => {
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_delta, 0.012, "<=");
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$45, () => {
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_inner, "position"), "y"), 0.15, "<");
        return _p$46;
      });
    }))) {
      return 1;
    }
    return v_delta;
  };
  const _p$40 = "EUV load-lock pressure transducer";
  const _tmp$23 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$40);
  const _p$41 = (v_find) => {
    const _p$42 = "EUV load-lock pressure transducer";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$42]), "userData"), "leak", 0.09);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$24 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "抽气与双闸联锁", "在开内闸及送片过程中分别读压差，并核对外闸始终封闭。任一时刻超限会阻止送片。", 3, _tmp$21, 0.66, _tmp$22, "送片最大归一化压差", _p$38, 0.012, _p$39, "vacuum", _tmp$23, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$41);
  const _tmp$25 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.08);
  const _p$42 = "场景单位";
  const _p$43 = (v_find) => {
    const _p$44 = "Measurement wafer stage wafer";
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$44]);
    const _p$45 = "Measurement wafer stage ceramic chuck";
    const v_chuck = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$45]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_sample]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge4call(v_chuck, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3"), [0, 0, 0.054])])]);
  };
  const _p$44 = "Measurement wafer stage ceramic chuck";
  const _tmp$26 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$44);
  const _p$45 = (v_find) => {
    const _p$46 = "Measurement wafer stage ceramic chuck";
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$46]), "position");
    const _p$47 = "Measurement wafer stage ceramic chuck";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$47]), "position"), "z"), 0.1));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$27 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "真空转运与吸盘落片", "闸门打开后送参考片，顶针接片并降至陶瓷吸盘，最后收叉并关闭闸门。", 3, _tmp$25, 0.99, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "吸盘落片偏差", _p$42, 0.015, _p$43, "mechanical", _tmp$26, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$45);
  const _tmp$28 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.4);
  const _p$46 = "场景单位";
  const _p$47 = (v_find) => {
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$48 = "Projection wafer stage";
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$48])]);
    const _p$49 = "EUV measurement home datum";
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [_tmp$30, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$49])])]);
    const _p$50 = "Measurement wafer stage";
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$50])]);
    const _p$51 = "EUV exposure home datum";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "max", [_tmp$31, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [_tmp$32, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$51])])])]);
  };
  const _p$48 = "EUV measurement home datum";
  const _tmp$29 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$48);
  const _p$49 = (v_find) => {
    const _p$50 = "EUV measurement home datum";
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$50]), "position");
    const _p$51 = "EUV measurement home datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$51]), "position"), "z"), 0.12));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$30 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "交换双台并复核停位", "两台沿分开的轨迹互换，把两台的中心分别与对侧定子的实体停位标记比较。", 2, _tmp$28, 0.9, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "双台最大停位偏差", _p$46, 0.02, _p$47, "mechanical", _tmp$29, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$49);
  const _tmp$31 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.04);
  const _tmp$32 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.42, 0.96]));
  const _p$50 = "场景单位";
  const _p$51 = (v_find, arg_1) => {
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "phase");
    const _p$52 = "Reflective reticle stage";
    const v_mask = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$52]);
    const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.71, "<");
    const v_moving = _p$53;
    let _tmp$33;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_moving)) {
      const _p$54 = "EUV shuttle reticle pickup datum";
      _tmp$33 = _p$54;
    } else {
      const _p$54 = "EUV mask stage docking datum";
      _tmp$33 = _p$54;
    }
    const v_datum = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_tmp$33]);
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_mask, "parent"), v_datum);
    const _p$55 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_moving, _p$54);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_mask]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_datum])]);
  };
  const _p$52 = "EUV mask stage docking datum";
  const _tmp$33 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$52);
  const _p$53 = (v_find) => {
    const _p$54 = "EUV mask stage docking datum";
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$54]), "position");
    const _p$55 = "EUV mask stage docking datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$55]), "position"), "z"), 0.075));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$34 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "掩模转运与三点落位", "同一反射掩模先由载车送入，再落到三个定位面。分别核对运输和离车后的定位误差。", 5, _tmp$31, 0.96, _tmp$32, "掩模最大落位误差", _p$50, 0.016, _p$51, "mechanical", _tmp$33, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$53);
  const _tmp$35 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.12);
  const _tmp$36 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.18, 0.425, 0.669, 0.913]));
  const _p$54 = "场景单位";
  const _p$55 = "EUV registration witness wafer";
  const _tmp$37 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$55);
  const _p$56 = (v_find) => {
    const _p$57 = "EUV witness registration field 2";
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$57]), "position");
    const _p$58 = "EUV witness registration field 2";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$58]), "position"), "x"), 0.08));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$38 = { _0: "LI-03", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$16, _tmp$20, _tmp$24, _tmp$27, _tmp$30, _tmp$34, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "四视场见证片配准", "对四个独立曝光位置逐场比较三枚见证片刻线与模拟掩模印迹。局部偏差会拦下整机。", 4, _tmp$35, 0.913, _tmp$36, "四视场最大配准偏差", _p$54, 0.016, v_witness_registration, "optical", _tmp$37, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$56)]) }], 2)) };
  const _p$57 = "ASML · YieldStar 1385 实机与后刻蚀套刻量测";
  const _p$58 = "https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385";
  const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$57, _p$58]);
  const _p$59 = "ASML · 晶圆量测的衍射原理";
  const _p$60 = "https://www.asml.com/technology/lithography-principles/measuring-accuracy";
  const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, _p$60]);
  const _p$61 = "ASML · 光阑与标定基板附图";
  const _p$62 = "https://patents.google.com/patent/US7557934B2/en";
  const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$61, _p$62]);
  const _p$63 = "ASML · 焦点漂移标定与衍射光路";
  const _p$64 = "https://patents.google.com/patent/US20190056673A1/en";
  const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, _p$64]);
  const _p$65 = "ASML · 已知偏置光栅与套刻恢复";
  const _p$66 = "https://patents.google.com/patent/WO2018215177A1/en";
  const _tmp$43 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$39, _tmp$40, _tmp$41, _tmp$42, _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _p$66])]) };
  const _p$67 = "Metrology isolated motion assembly";
  const _tmp$44 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装隔振台与交叉滚子双轴", "把气动隔振平台、固定标尺和随滑台走的读头合装。", 0, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$67]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$68 = "Metrology autofocus head assembly";
  const _tmp$45 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装狭缝光源与对焦接收器", "将投光与接收两侧的镜组、狭缝和探测器入座，保持上方量测物镜的通路。", 1, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$68]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$69 = "Metrology dark-field optics assembly";
  const _tmp$46 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装暗场孔径和成像支路", "将选择两侧一级衍射光的光阑装入瞳面，确认旁轴相机与折转镜口对接。", 2, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$69]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$70 = "Metrology wafer prealigner assembly";
  const _tmp$47 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("落座真空预对准器", "固定双轴卡盘与缺口读头，校核从装片口到预对准卡盘的净空。", 4, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$70]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$71 = "Metrology transfer arm assembly";
  const _tmp$48 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装对准片转运摆臂", "把摆臂基座接入机械导轨。预对准完成后由摆臂将参考片送进量测台。", 3, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$71]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$49 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.77);
  const _p$72 = "场景单位";
  const _p$73 = (v_find) => {
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$74 = "X";
    const _p$75 = "Z";
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74, _p$75]);
    const _p$76 = (v_axis) => {
      const _p$77 = "Inspection ";
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$77, v_axis);
      const _p$78 = " encoder readhead";
      const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$53, _p$78)])]);
      const _p$79 = "Inspection ";
      const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$79, v_axis);
      const _p$80 = " encoder index";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [_tmp$54, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$55, _p$80)])])]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "map", [_p$76])])]));
  };
  const _p$74 = "Inspection X encoder readhead";
  const _tmp$50 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$74);
  const _p$75 = (v_find) => {
    const _p$76 = "Inspection X encoder index";
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$76]), "position");
    const _p$77 = "Inspection X encoder index";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$77]), "position"), "x"), 0.1));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$51 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "标尺回零与读头对位", "滑台完成回程后，比较两个读头与各自固定标尺索引的平面偏差。", 0, _tmp$49, 1, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "双轴读头回零偏差", _p$72, 0.015, _p$73, "mechanical", _tmp$50, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$75);
  const _tmp$52 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.23);
  const _p$76 = "场景单位";
  const _p$77 = (v_find) => {
    const _p$78 = "Inspection detector slit image";
    const v_image = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$78]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_image, "visible"))) {
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_image]);
      const _p$79 = "Inspection detector center datum";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$79])])]);
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
  };
  const _p$78 = "Inspection detector center datum";
  const _tmp$53 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$78);
  const _tmp$54 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.91, 2.27, 0.34]));
  const _p$79 = (v_find) => {
    const _p$80 = "Inspection detector center datum";
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$80]), "position");
    const _p$81 = "Inspection detector center datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$55, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$81]), "position"), "x"), 0.08));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$55 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "以参考晶圆修正对焦零点", "参考片先保持离焦，压电台按狭缝反射偏移回调高度，直至像落在接收器刻线中心。", 1, _tmp$52, 0.75, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "接收器像面残差", _p$76, 0.01, _p$77, "optical", _tmp$53, _tmp$54, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$79);
  const _tmp$56 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.04);
  const _p$80 = "场景单位";
  const _p$81 = (v_find) => {
    const _p$82 = "Prealigner wafer with cut notch";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$82]);
    const _p$83 = "Metrology post-alignment seating datum";
    const v_seat = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$83]);
    const _p$84 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "parent"), _M0FP36vectie14moontown_2dweb6bridge3get(v_seat, "parent"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$84)) {
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_wafer]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_seat])]);
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
  };
  const _p$82 = "Metrology post-alignment seating datum";
  const _tmp$57 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$82);
  const _p$83 = (v_find) => {
    const _p$84 = "Metrology post-alignment seating datum";
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$84]), "position");
    const _p$85 = "Metrology post-alignment seating datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$85]), "position"), "z"), 0.085));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$58 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "缺口参考片预对准和交接", "从缺口检测一路追踪同一实体参考片。落到量测台后，对照吸盘上的独立接片基准。", 5, _tmp$56, 0.77, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "已对准参考片落位误差", _p$80, 0.016, _p$81, "mechanical", _tmp$57, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$83);
  const _tmp$59 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.13);
  const _p$84 = "场景单位";
  const _p$85 = (v_find) => {
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dark_field_residual, [v_find, _p$86]);
  };
  const _p$86 = "Dark-field camera entrance";
  const _tmp$60 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$86);
  const _p$87 = (v_find) => {
    const _p$88 = "Negative order transmitted";
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$88]), "position");
    const _p$89 = "Negative order transmitted";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$61, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$89]), "position"), "z"), 0.1));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$61 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "验收负一级衍射", "选择负级通道，检查零级光是否被挡光片截住，并确认光斑进入相机。", 2, _tmp$59, 0.31, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "负级光轴偏差", _p$84, 0.018, _p$85, "optical", _tmp$60, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$87);
  const _tmp$62 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.31);
  const _p$88 = "场景单位";
  const _p$89 = (v_find) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dark_field_residual, [v_find, 1]);
  const _p$90 = "Dark-field camera entrance";
  const _tmp$63 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$90);
  const _p$91 = (v_find) => {
    const _p$92 = "Positive order transmitted";
    const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$92]), "position");
    const _p$93 = "Positive order transmitted";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$64, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$93]), "position"), "z"), 0.1));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$64 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "切换并验收正一级衍射", "旋转偏心孔切换至正级通道，比较选中光束与相机入口，继续屏蔽中心零级。", 2, _tmp$62, 0.81, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "正级光轴偏差", _p$88, 0.018, _p$89, "optical", _tmp$63, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$91);
  const _tmp$65 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.79);
  const _tmp$66 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.807, 0.884, 0.968]));
  const _p$92 = "场景单位";
  const _p$93 = "Metrology reference grating detector";
  const _tmp$67 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$93);
  const _p$94 = (v_find) => {
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$68 = 0;
    while (true) {
      const _ = _tmp$68;
      if (_ < _bind$2) {
        const item_12010 = _bind$3[_];
        const _p$95 = `Metrology grating 1 ${_M0FP36vectie14moontown_2dweb6bridge4text(item_12010)}`;
        const _tmp$69 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$95]), "position");
        const _p$96 = `Metrology grating 1 ${_M0FP36vectie14moontown_2dweb6bridge4text(item_12010)}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$69, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$96]), "position"), "x"), 0.009));
        _tmp$68 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$68 = { _0: "IN-05", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$43, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$44, _tmp$45, _tmp$46, _tmp$47, _tmp$48, _tmp$51, _tmp$55, _tmp$58, _tmp$61, _tmp$64, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "三点套刻量测值复核", "把同一参考片的三个位置送入光斑，以正负偏置光栅的模拟探测值恢复套刻偏差，和各点参考值比较。", 5, _tmp$65, 0.968, _tmp$66, "三点套刻恢复最大残差", _p$92, 0.0035, v_reference_overlay, "optical", _tmp$67, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$94)]) }], 2)) };
  const _p$95 = "TEL · Prexa 实机、温控与探针痕迹检查";
  const _p$96 = "https://www.tel.com/product/prexa.html";
  const _tmp$69 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$95, _p$96]);
  const _p$97 = "TEL · 图 3–8，参考面、测力台和上视对准相机";
  const _p$98 = "https://patents.google.com/patent/JP2019110259A/en";
  const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$97, _p$98]);
  const _p$99 = "Advantest · 测试头与探针台实机装配";
  const _p$100 = "https://www3.advantest.com/documents/11348/146007/pdf-direct-probe-solution-overview.pdf/147c9a9b-d96d-41eb-aae0-90f7aba2519e#page=1";
  const _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$99, _p$100]);
  const _p$101 = "Advantest · 测试头触点与信号路径附图";
  const _p$102 = "https://patents.google.com/patent/US12467970B2/en";
  const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$101, _p$102]);
  const _p$103 = "Keysight · 低阻探针四线接法和端子图";
  const _p$104 = "https://www.keysight.com/us/en/assets/9018-04582/reference-guides/9018-04582.pdf#page=18";
  const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$103, _p$104]);
  const _p$105 = "MPI · 多点 RTD 温度标定片实物与原理";
  const _p$106 = "https://www.mpi-corporation.com/wp-content/uploads/ASTPDF/MPI-Temperature-Calibration-Wafer-Data-Sheet.pdf#page=1";
  const _tmp$74 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$69, _tmp$70, _tmp$71, _tmp$72, _tmp$73, _M0FP36vectie14moontown_2dweb6bridge4list([_p$105, _p$106])]) };
  const _p$107 = "Prober positioning table assembly";
  const _tmp$75 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装 XY 滑台与温控吸盘", "依次落座两条水平轴和 Z 轴吸盘，再接吸盘底板的供回管。", 0, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$107]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$108 = "Prober guided probe card assembly";
  const _tmp$76 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("落座双导板探针卡", "两片导板给每根探针导向。安装后检查针卡仍可卸换。", 1, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$108]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$109 = "Prober ATE docking assembly";
  const _tmp$77 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装测试头导向与凸轮锁扣", "测试头沿导向销下落，固定凸轮与从动件，确认弹簧触点面。", 2, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$109]), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$78 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.06);
  const _tmp$79 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.12, 0.32, 0.52, 0.72]));
  const _p$110 = "场景单位";
  const _p$111 = (v_find) => {
    const _p$112 = "Probe height force sensor";
    const v_surface = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$112]);
    const _p$113 = `Vertical probe tip ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_surface, "userData"), "activeTip"))}`;
    const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$113]);
    const _p$114 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_tip = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_tmp$80, _p$114]);
    const v_datum = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_surface, 1]);
    const _p$115 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [v_tip, v_datum]), 0.008, "<=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$115)) {
      const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tip, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_datum, "y"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$81, "abs", [_p$116]);
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
  };
  const _p$112 = "Probe height force sensor";
  const _tmp$80 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$112);
  const _tmp$81 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.28, 1.51, 0.52]));
  const _p$113 = (v_find) => {
    const _p$114 = "Vertical probe tip 9";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$114]), "userData"), "heightError", 0.035);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$82 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "测力台遍历四角针尖", "共用一块测力基准，移到四角针位逐次升到接触。验收取四个针尖对基准的最大偏差。", 5, _tmp$78, 0.72, _tmp$79, "四角针尖高度最大偏差", _p$110, 0.007, _p$111, "contact", _tmp$80, _tmp$81, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$113);
  const _tmp$83 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.43);
  const _p$114 = "场景单位";
  const _p$115 = (v_find) => {
    const _p$116 = "Vertical probe tip 7";
    const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$116]);
    const _p$117 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_tmp$84, _p$117]);
    const _p$118 = "Probe upward camera focal reference";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$85, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$118])])]);
  };
  const _p$116 = "Probe upward camera focal reference";
  const _tmp$84 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$116);
  const _tmp$85 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.28, 1.52, 0.52]));
  const _p$117 = (v_find) => {
    const _p$118 = "Probe upward camera focal reference";
    const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$118]), "parent"), "position");
    const _p$119 = "Probe upward camera focal reference";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$86, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$119]), "parent"), "position"), "x"), 0.075));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$86 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "切换上视相机校正针尖坐标", "换到上视相机，用已测针高换算工作距离，比较参考针尖与相机焦位。", 4, _tmp$83, 0.84, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "相机针尖对位偏差", _p$114, 0.008, _p$115, "optical", _tmp$84, _tmp$85, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$117);
  const _tmp$87 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.27);
  const _p$118 = "场景单位";
  const _p$119 = (v_find) => {
    const _p$120 = "Tracked FOUP slot wafer";
    const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$120]), "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$121 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_tmp$88, _p$121]);
    const _p$122 = "Prober ceramic chuck";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$122]), 1])]);
  };
  const _p$120 = "Prober ceramic chuck";
  const _tmp$88 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$120);
  const _p$121 = (v_find) => {
    const _p$122 = "Prober ceramic chuck";
    const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$122]), "position");
    const _p$123 = "Prober ceramic chuck";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$89, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$123]), "position"), "z"), 0.1));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$89 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "以参考片验收 FOUP 上料", "开门后夹叉接出同一片晶圆；晶圆交到吸盘后，叉退出不带走晶圆。", 3, _tmp$87, 0.99, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "吸盘落片偏差", _p$118, 0.016, _p$119, "mechanical", _tmp$88, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$121);
  const _tmp$90 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.22);
  const _p$122 = "场景单位";
  const _p$123 = (v_find) => {
    const _p$124 = "Docked probe test signal";
    const v_signal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$124]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_signal, "visible"))) {
      const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_signal]);
      const _p$125 = "Vertical probe tip 7";
      const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$125]);
      const _p$126 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$91, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_tmp$92, _p$126])]);
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
  };
  const _p$124 = "Vertical probe tip 7";
  const _tmp$91 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$124);
  const _tmp$92 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.28, 1.65, 0.48]));
  const _p$125 = (v_find) => {
    const _p$126 = "Aligned probe die";
    const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$126]), "parent");
    const _p$127 = "name";
    const _p$128 = "Aligned wafer contact pad";
    const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb17equipment__shapes36dispatch__get__objects__by__property(_tmp$93, "getObjectsByProperty", [_p$127, _p$128]), _M0FP36vectie14moontown_2dweb6bridge4text(7)), "position");
    const _p$129 = "Aligned probe die";
    const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$129]), "parent");
    const _p$130 = "name";
    const _p$131 = "Aligned wafer contact pad";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$94, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb17equipment__shapes36dispatch__get__objects__by__property(_tmp$95, "getObjectsByProperty", [_p$130, _p$131]), _M0FP36vectie14moontown_2dweb6bridge4text(7)), "position"), "z"), 0.075));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$93 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "参考焊盘压接与回路测试", "凸轮拉紧测试头、探针压到参考焊盘后，再检查信号是否到达实际针尖接触位置。", 2, _tmp$90, 0.628, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "针尖到信号终点偏差", _p$122, 0.008, _p$123, "electrical", _tmp$91, _tmp$92, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$125);
  const _tmp$94 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.2);
  const _tmp$95 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.61, 0.76]));
  const _p$126 = "Ω（模拟）";
  const _p$127 = (v_find) => {
    const _p$128 = "Prober Kelvin witness coupon";
    const group_15787 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$128]), "userData");
    const v_current = _M0FP36vectie14moontown_2dweb6bridge3get(group_15787, "current");
    const v_source_volts = _M0FP36vectie14moontown_2dweb6bridge3get(group_15787, "sourceVolts");
    const v_sense_volts = _M0FP36vectie14moontown_2dweb6bridge3get(group_15787, "senseVolts");
    const v_lead_ohms = _M0FP36vectie14moontown_2dweb6bridge3get(group_15787, "leadOhms");
    const _p$129 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_current, 0, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$129)) {
      const _p$130 = _M0FP36vectie14moontown_2dweb6bridge6number(v_source_volts) - _M0FP36vectie14moontown_2dweb6bridge6number(v_sense_volts);
      const _p$131 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$130) / _M0FP36vectie14moontown_2dweb6bridge6number(v_current);
      const _p$132 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$131) - _M0FP36vectie14moontown_2dweb6bridge6number(v_lead_ohms);
      return _p$132;
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
  };
  const _p$128 = "Prober Kelvin witness coupon";
  const _tmp$96 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$128);
  const _p$129 = (v_find) => {
    const _p$130 = "Prober Kelvin landing pad 9";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$130]), "userData"), "oxideOhms", 0.2);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$97 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "四线独立核验接触电阻", "两根供电针与两根测压针落在见证片上。以两个模型电流档分别计算扣除引线后的双触点损耗。", 6, _tmp$94, 0.76, _tmp$95, "双触点最大残余电阻", _p$126, 0.05, _p$127, "electrical", _tmp$96, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$129);
  const _tmp$98 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.16);
  const _tmp$99 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.87, 0.96]));
  const _p$130 = "°C（模拟）";
  const _p$131 = (v_find) => {
    const _p$132 = "Prober thermal witness logger";
    const group_16346 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$132]), "userData");
    const v_setpoint = _M0FP36vectie14moontown_2dweb6bridge3get(group_16346, "setpoint");
    const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1, 2, 3, 4]);
    const _p$133 = (v_i) => {
      const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$134 = `Prober witness temperature sensor ${_M0FP36vectie14moontown_2dweb6bridge4text(v_i)}`;
      const _p$135 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$134]), "userData"), "temperature")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_setpoint);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$103, "abs", [_p$135]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$100, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$101, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$102, "map", [_p$133])])]));
  };
  const _p$132 = "Prober thermal witness logger";
  const _tmp$100 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$132);
  const _p$133 = (v_find) => {
    const _p$134 = "Prober witness temperature sensor 3";
    const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$134]), "userData");
    const _p$135 = "Prober witness temperature sensor 3";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$101, "sensorBias", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$135]), "userData"), "sensorBias"), 5));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_optics_manufacturing = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$38, _tmp$68, { _0: "TE-06", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$74, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$75, _tmp$76, _tmp$77, _tmp$82, _tmp$86, _tmp$89, _tmp$93, _tmp$97, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "恒温吸盘五点温度核验", "独立测温参考片坐在吸盘上。恒温阶段两次读取中心和四个周边传感器，和模型设定值逐点比较。", 7, _tmp$98, 0.96, _tmp$99, "恒温段五点最大温度偏差", _p$130, 0.75, _p$131, "thermal", _tmp$100, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$133)]) }], 2)) }], 3));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "opticsManufacturing", _1: v_optics_manufacturing }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb36equipment__manufacturing__optics__js10initialize({"Raycaster": townImport0["Raycaster"], "Vector3": townImport0["Vector3"]});
export const opticsManufacturing = townModule["opticsManufacturing"];
