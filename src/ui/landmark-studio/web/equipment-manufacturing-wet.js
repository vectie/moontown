// Generated from src/ui/town-web/equipment_manufacturing_wet_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes3has(p, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(p, key));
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
function _M0FP36vectie14moontown_2dweb33equipment__manufacturing__wet__js10initialize(bindings) {
  const _p = (v_find, arg_1) => {
    const group_1643 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_1643, "phase"), () => 0.566);
    const _p$2 = "Cleaner rotating wet film";
    const v_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$2]);
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_film, "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_film, "scale"), "x")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_radius = _p$4;
    let group_1787;
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.3, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
      group_1787 = _M0FP36vectie14moontown_2dweb6bridge4list([0.05, 0.14]);
    } else {
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.5, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
        group_1787 = _M0FP36vectie14moontown_2dweb6bridge4list([0.345, 0.56]);
      } else {
        group_1787 = _M0FP36vectie14moontown_2dweb6bridge4list([0.748, 0.76]);
      }
    }
    const v_min = _M0FP36vectie14moontown_2dweb6bridge3get(group_1787, "0");
    const v_max = _M0FP36vectie14moontown_2dweb6bridge3get(group_1787, "1");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_min) - _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(v_max);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", [0, _p$6, _p$7]);
  };
  const v_wet_envelope_error = _p;
  const _p$2 = (v_find) => {
    const _p$3 = "CMP pad contact surface";
    const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$3]);
    const _p$4 = "CMP face-down wafer";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$4]);
    const _p$5 = "CMP removable polymer ring";
    const v_wear = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$5]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_pad, "geometry"), "computeBoundingBox", []);
    const v_plane_y = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pad, "geometry"), "boundingBox"), "max"), "y");
    const v_samples = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_i = 0;
    let first_4970 = true;
    while (true) {
      if (first_4970) {
        first_4970 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
        break;
      }
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 0.14)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_angle = _p$9;
      const v_x = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]);
      const v_z = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3");
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(0.37) * _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(0.37) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_wafer, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$10, _p$11, _p$12])]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3");
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(0.57) * _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(0.57) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_samples, "push", [_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4call(v_wear, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$13, 0, _p$14])])]);
      continue;
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$6 = (v_point) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_pad, "worldToLocal", [v_point]), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_plane_y);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "abs", [_p$7]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_samples, "map", [_p$6])])]));
  };
  const v_three_azimuth_planarity = _p$2;
  const _p$3 = "模型单位";
  const v_units = _p$3;
  const _p$4 = (v_part) => _M0FP36vectie14moontown_2dweb6bridge4call(v_part, "getWorldPosition", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3"), [])]);
  const v_origin = _p$4;
  const _p$5 = (v_find, v_outlet_name, v_marker_name) => {
    const v_outlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [v_outlet_name]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [v_marker_name]), "parent"), "children");
    const _p$6 = (v_node) => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_node, "name"), v_marker_name);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_node, "visible"));
    };
    const v_stream = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "filter", [_p$6]);
    const _p$7 = (v_node) => _M0FP36vectie14moontown_2dweb6bridge4call(v_outlet, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_node])]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_stream, "map", [_p$7]);
    const _p$8 = (v_point) => {
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "y")]), 0.36, "<");
      return _p$9;
    };
    const v_end = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$8]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_end, "length"))) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$9 = (v_point) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "z")]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_end, "map", [_p$9])])]));
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
  };
  const v_outlet_path_error = _p$5;
  const _p$6 = (v_find) => {
    const _p$7 = "Cleaner spindle runout gauge";
    const v_gauge = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$7]);
    const _p$8 = "Cleaner runout probe tip";
    const v_probe = _M0FP36vectie14moontown_2dweb6bridge4call(v_gauge, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$8])])]);
    const _p$9 = "Cleaner wafer face";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$9]);
    const v_center = _M0FP36vectie14moontown_2dweb6bridge4call(v_gauge, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_wafer])]);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "scale"), "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const v_radius = _p$10;
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3get(v_center, "z")]), v_radius, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_probe, "x"));
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_center, "x"));
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_radius, 2])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [_M0FP36vectie14moontown_2dweb6bridge3get(v_center, "z"), 2]));
    const _p$13 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "sqrt", [_p$12]));
    const _p$14 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$14]);
  };
  const v_spindle_runout_error = _p$6;
  const _p$7 = (v_find, arg_1) => {
    const group_3088 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_3088, "phase"), () => 0.89);
    const _p$8 = "Cleaner exhaust outlet flange";
    const _p$9 = "Cleaner exhaust tracer";
    const v_exhaust = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_outlet_path_error, [v_find, _p$8, _p$9]);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.82, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      const _p$11 = "Cleaner waste outlet tracer";
      const v_pipe = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$11]), "parent");
      let _tmp;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pipe, "children");
      const _p$12 = (v_node) => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_node, "name");
        const _p$13 = "Cleaner waste outlet tracer";
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$13);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$14, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_node, "visible"));
      };
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "some", [_p$12]))) {
        _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
      } else {
        _tmp = v_exhaust;
      }
      return _tmp;
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$11 = "Cleaner liquid outlet flange";
    const _p$12 = "Cleaner waste outlet tracer";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", [v_exhaust, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_outlet_path_error, [v_find, _p$11, _p$12])]);
  };
  const v_separated_exhaust_error = _p$7;
  const _p$8 = (v_find, v_target) => {
    const _p$9 = "Track wafer through all stations";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$9]);
    return _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "visible")) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_wafer]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [v_target])])]) : _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
  };
  const v_transfer_error = _p$8;
  const _p$9 = (v_part, v_y) => _M0FP36vectie14moontown_2dweb6bridge4call(v_part, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3"), [0, v_y, 0])]);
  const v_face = _p$9;
  const _p$10 = (v_find) => {
    const _p$11 = "CMP pad contact surface";
    const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$11]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_pad, "geometry"), "computeBoundingBox", []);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_pad, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_pad, "geometry"), "boundingBox"), "max"), "y")]);
  };
  const v_pad_height = _p$10;
  const _p$11 = (v_a, v_b) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "x"));
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "z"));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "hypot", [_p$12, _p$13]);
  };
  const v_offset = _p$11;
  const _p$12 = (v_find) => {
    const _p$13 = "CMP face-down wafer";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$13]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "parent"), "name");
    const _p$14 = "Post-polish wafer";
    const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$14);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const v_matrix = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Matrix4"), []);
    const _p$16 = "Upper PVA brush";
    const v_top = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]);
    const _p$17 = "Lower PVA brush";
    const v_bottom = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$17]);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_top, "rotation"), "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_bottom, "rotation"), "x"));
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$18, 0, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([v_top, v_bottom]);
    const _p$20 = (v_roller, v_index) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_roller, "name");
      const _p$21 = " water supply witness";
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$21)]), "visible"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
      }
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_roller, "name");
      const _p$23 = " nodules";
      const v_nodules = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$23)]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_nodules, "getMatrixAt", [0, v_matrix]);
      const v_element = _M0FP36vectie14moontown_2dweb6bridge3get(v_matrix, "elements");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moontown_2dweb6bridge3get(v_element, _M0FP36vectie14moontown_2dweb6bridge4text(13)), _M0FP36vectie14moontown_2dweb6bridge3get(v_element, _M0FP36vectie14moontown_2dweb6bridge4text(14))]);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(v_element, _M0FP36vectie14moontown_2dweb6bridge4text(5)), _M0FP36vectie14moontown_2dweb6bridge3get(v_element, _M0FP36vectie14moontown_2dweb6bridge4text(10))])) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_radius = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$24);
      let v_sign;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_sign = _p$25;
      } else {
        v_sign = 1;
      }
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_nodules]), "y"));
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sign) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const _p$26 = _tmp$7 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$25);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sign) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$28 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_wafer, _p$27]), "y"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "abs", [_p$28]);
    };
    const v_errors = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$20]);
    const _p$21 = "Brush bay edge drive assembly";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$21]);
    const _p$22 = "name";
    const _p$23 = "Brush bay edge drive";
    const v_drives = _M0FP36vectie14moontown_2dweb17equipment__shapes36dispatch__get__objects__by__property(_tmp$3, "getObjectsByProperty", [_p$22, _p$23]);
    const v_center = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_wafer]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_drives);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_6932 = _bind$3[_];
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(item_6932, "children");
        const _p$24 = (v_child) => _M0FP36vectie14moontown_2dweb6bridge3get(v_child, "isMesh");
        const v_rim = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "find", [_p$24]);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "scale"), "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rim, "scale"), "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        const v_ideal_radius = _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _p$26);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [v_center, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [item_6932])])) - _M0FP36vectie14moontown_2dweb6bridge6number(v_ideal_radius);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_errors, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "abs", [_p$27])]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_errors])]));
  };
  const v_brush_gap = _p$12;
  const _p$13 = (v_a, v_b) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "y"));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$14]);
  };
  const v_height_error = _p$13;
  const _p$14 = (v_find, arg_1) => {
    const group_502 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_502, "phase"), () => 0.88);
    const _p$15 = "Flexible valve diaphragm";
    const v_membrane = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$15]);
    const _p$16 = "Diaphragm weir seat";
    const v_seat = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_membrane, "geometry");
    const _p$17 = "position";
    const v_vertices = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getAttribute", [_p$17]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3"), []);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_vertices, "count")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_center = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "fromBufferAttribute", [v_vertices, _p$19]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_seat, "geometry"), "computeBoundingBox", []);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.37, ">");
    const v_open = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.67, "<");
      return _p$21;
    });
    const _p$21 = "Valve liquid marker";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$21]), "parent"), "children");
    const _p$22 = (v_node) => {
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_node, "name");
      const _p$23 = "Valve liquid marker";
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$23);
      return _p$24;
    };
    const v_stream = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$22]);
    const _p$23 = (v_node) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_node, "visible"), () => {
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_node, "position"), "x"), 0, ">");
      return _p$24;
    });
    const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_stream, "some", [_p$23]), v_open);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_height_error, [_M0FP36vectie14moontown_2dweb6bridge4call(v_membrane, "localToWorld", [v_center]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_seat, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_seat, "geometry"), "boundingBox"), "max"), "y")])])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_open) ? 0.137 : 0);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "abs", [_p$25]);
  };
  const v_valve_seat_gap = _p$14;
  const _p$15 = (v_find, arg_1) => {
    const group_2346 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_2346, "phase"), () => 0.82);
    const _p$16 = "Cleaner edge-held wafer";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]);
    const _p$17 = "Cleaner wafer delivery fork";
    const v_fork = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$17]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([1, 2]);
    const _p$18 = (v_index) => {
      const _p$19 = `Cleaner transfer fork contact ${_M0FP36vectie14moontown_2dweb6bridge4text(v_index)}`;
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$19]), 0.5]);
    };
    const v_contacts = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$18]);
    const _p$19 = "Cleaner wafer face";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$19]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_tmp$2, _p$20]);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.61, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "parent"), v_fork);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$22, () => {
        const _p$23 = (v_contact) => {
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [v_sample, v_contact]), 0.76, ">");
          return _p$24;
        };
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_contacts, "some", [_p$23]);
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$23 = (v_contact) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_height_error, [v_sample, v_contact]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_contacts, "map", [_p$23])])]));
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "parent");
    const _p$22 = "Cleaner spin chuck";
    const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$22]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$24 = (v_contact) => {
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_contact, "y"), 0.06)) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "y"));
      return _p$25;
    };
    const v_clearance = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_contacts, "map", [_p$24])])]));
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [v_wafer]);
    const _p$25 = "Cleaner chuck handoff datum";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [v_clearance, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$25])])])]);
  };
  const v_cleaner_handoff_error = _p$15;
  const _p$16 = (v_find) => {
    const _p$17 = "Tracked bake wafer";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$17]);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_tmp, _p$18]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([1, 2, 3]);
    const _p$19 = (v_index) => {
      const _p$20 = "Hotplate lift pin seat ";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$20, v_index)]), 0.5]);
    };
    const v_tips = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$19]);
    const v_center = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Vector3"), []);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_tips);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_3717 = _bind$3[_];
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(1) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_center, "addScaledVector", [item_3717, _p$20]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [v_center, v_wafer])]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$20 = (v_tip) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_height_error, [v_tip, v_wafer]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_tips, "map", [_p$20])])]));
  };
  const v_lift_pin_error = _p$16;
  const _p$17 = (v_find, v_name) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 5 }], 1));
    const _p$18 = (_v__, v_index) => {
      const _p$19 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_name)} ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1))}`;
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$19]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$18]);
  };
  const v_named_points = _p$17;
  const _p$18 = (v_find) => {
    const _p$19 = "Hotplate survey wafer";
    const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$19]), "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$21 = "Hotplate survey point";
    const v_sensors = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_named_points, [v_find, _p$21]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$22 = (v_point) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "userData"), "response"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "abs", [_p$23]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sensors, "map", [_p$22])])]));
  };
  const v_thermal_uniformity = _p$18;
  const _p$19 = (v_part) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_part, 0.5]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_part, _p$20])]);
  };
  const v_thickness = _p$19;
  const _p$20 = (v_find) => {
    const _p$21 = "Track resist profile point";
    const v_witnesses = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_named_points, [v_find, _p$21]);
    const _p$22 = (v_point) => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, "visible"));
      return _p$23;
    };
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_witnesses, "some", [_p$22]))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$23 = (v_point) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_thickness, [v_point])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.008);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "abs", [_p$24]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_witnesses, "map", [_p$23])])]));
  };
  const v_resist_uniformity = _p$20;
  const _p$21 = "抛光前五点轮廓标定";
  const v_before_c_m_p = _p$21;
  const _p$22 = (v_find, arg_1, arg_2) => {
    const group_5353 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_prior = _M0FP36vectie14moontown_2dweb6bridge3get(group_5353, "prior");
    const v_polished = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => false);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_polished, () => v_prior), () => {
      const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_prior, "get", [v_before_c_m_p]), "passed"));
      return _p$23;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$23 = "CMP process film zone";
    const v_measured = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_named_points, [v_find, _p$23]), "map", [v_thickness]);
    const _p$24 = "CMP before profile reference";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_named_points, [v_find, _p$24]);
    const _p$25 = (v_part) => {
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_thickness, [v_part])) / _M0FP36vectie14moontown_2dweb6bridge6number(32);
      return _p$26;
    };
    const v_reference = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$25]);
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_polished);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$27 = (v_value, v_index) => {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_value) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_reference, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)));
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "abs", [_p$28]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_measured, "map", [_p$27])])]));
    }
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_measured])]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_measured])])));
    const v_variation = _p$27;
    const v_target = 0.0022;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$28 = (v_value, v_index) => {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_reference, _M0FP36vectie14moontown_2dweb6bridge4text(v_index))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_value);
      const v_removal = _p$29;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_value) - _M0FP36vectie14moontown_2dweb6bridge6number(v_target);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "abs", [_p$30]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(0.003) - _M0FP36vectie14moontown_2dweb6bridge6number(v_removal);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [_tmp$6, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [0, _p$31])]);
    };
    const v_endpoint = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_measured, "map", [_p$28])])]));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_variation, v_endpoint]);
  };
  const v_cmp_profile_error = _p$22;
  const _p$23 = "TEL · CELLESTA 实机与双流体清洗";
  const _p$24 = "https://www.tel.com/product/cellesta.html";
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24]);
  const _p$25 = "TEL · 图 1–2，三点托持与内混喷头";
  const _p$26 = "https://patents.google.com/patent/EP1724820A1/en";
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, _p$26]);
  const _p$27 = "TEL · 喷嘴高度调整与清洗腔剖面";
  const _p$28 = "https://patents.google.com/patent/JP5031542B2/en";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28]);
  const _p$29 = "TEL · 图 1、3–4，集液杯与排雾分路";
  const _p$30 = "https://patents.google.com/patent/US20240085813A1/en";
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _p$30]);
  const _p$31 = "TEL · 从中心到外缘的供液轨迹";
  const _p$32 = "https://patents.google.com/patent/JP2007067080A/en";
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32]);
  const _p$33 = "TEL · 单片室外送片至旋转卡盘";
  const _p$34 = "https://patents.google.com/patent/JP2012018980A/en";
  const _tmp$6 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34])]) };
  const _p$35 = "Spin cup and seal";
  const _p$36 = "Spindle and motor cartridge";
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36]);
  const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
  const _tmp$8 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装旋转卡盘与集液杯", "主轴组件对准腔底定位面。集液杯从上方装入，保持外杯与卡盘同轴。", 0, 1, _tmp$7, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 1.13, 0.14])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$38 = "Swinging spray head";
  const _p$39 = "Backside and bevel nozzle";
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$38, _p$39]);
  const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
  const _tmp$10 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装摆臂与双流体喷嘴", "将摆臂装上旋转座，再装内混喷嘴。液体和气体分别进到混合腔。", 1, 1, _tmp$9, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 1.61, 0.14])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$41 = "Sectioned pneumatic diaphragm valve";
  const _p$42 = "Sectioned actuator bonnet";
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42]);
  const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.44);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装隔膜阀供液支路", "阀体定位后装回气动阀帽。弹簧卸压时把隔膜压回阀座。", 2, 1, _tmp$11, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 1.67, 0.23])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$44 = "Cleaner wafer loader guide";
  const _p$45 = "Cleaner wafer delivery fork";
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, _p$45]);
  const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
  const _tmp$14 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装送料导轨与双指托叉", "托叉沿导轨对入清洗腔，支撑点从下方接触试片。", 4, 1, _tmp$13, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 1.43, 1.81])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$15 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.3);
  const _tmp$16 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.37, 0.49, 0.62, 0.76]));
  const _p$47 = "Cleaner runout probe tip";
  const _tmp$17 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$47);
  const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
  const _tmp$18 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$48, 1.27, 0.17]));
  const _p$49 = (v_find) => {
    const _p$50 = "Cleaner wafer face";
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$50]), "position");
    const _p$51 = "Cleaner wafer face";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$51]), "position"), "x"), 0.065));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$19 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "旋转主轴跳动检查", "用固定探头对比晶圆实际外缘，转动试片并在四个相位取最大读数。", 0, _tmp$15, 0.76, _tmp$16, "四相位外缘最大偏差", v_units, 0.01, v_spindle_runout_error, "contact", _tmp$17, _tmp$18, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$49);
  const _p$50 = (v_find) => {
    const _p$51 = "Atomizer outlet bore";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$51]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.298);
    const v_nozzle = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [_tmp$20, _p$52]);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$53 = "Cleaner edge-held wafer";
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [v_nozzle, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$53])])]);
    const _p$54 = "Cleaner nozzle height gauge";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "max", [_tmp$22, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_height_error, [v_nozzle, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$54])])])]);
  };
  const _p$51 = "Cleaner nozzle height gauge";
  const _tmp$20 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$51);
  const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
  const _tmp$21 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$52, 1.6, 0.14]));
  const _p$53 = (v_find) => {
    const _p$54 = "Cleaner nozzle height gauge";
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$54]), "position");
    const _p$55 = "Cleaner nozzle height gauge";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$55]), "position"), "y"), 0.08));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$22 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "喷口干跑对心与间距", "关闭供液。比较喷口轴线与片心，再用量规检查喷口距片面的高度。", 1, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, 0.129, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "喷口对心或高度最大偏差", v_units, 0.01, _p$50, "optical", _tmp$20, _tmp$21, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$53);
  const _tmp$23 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.08);
  const _tmp$24 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.27, 0.605, 0.82]));
  const _p$54 = "Cleaner transfer fork contact 1";
  const _tmp$25 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$54);
  const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
  const _tmp$26 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$55, 1.52, 0.57]));
  const _p$56 = (v_find) => {
    const _p$57 = "Cleaner transfer fork contact 2";
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$57]), "position");
    const _p$58 = "Cleaner transfer fork contact 2";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$58]), "position"), "y"), 0.05));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$27 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "送料叉与卡盘同片交接", "检查搬运与落片前的两个接触面。接片后确认同一片晶圆位于卡盘中心，托叉已降下。", 4, _tmp$23, 0.82, _tmp$24, "送料与落片最大偏差", v_units, 0.008, v_cleaner_handoff_error, "contact", _tmp$25, _tmp$26, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$56);
  const _tmp$28 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.06);
  const _tmp$29 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.08, 0.48, 0.88]));
  const _p$57 = "Sectioned pneumatic diaphragm valve";
  const _tmp$30 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$57);
  const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.44);
  const _tmp$31 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$58, 1.61, 0.2]));
  const _p$59 = (v_find) => {
    const _p$60 = "Flexible valve diaphragm";
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$60]), "position");
    const _p$61 = "Flexible valve diaphragm";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$61]), "position"), "y"), 0.05));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$32 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "隔膜阀开关三态", "检查静闭、起流与卸压回座三个时刻。开阀才允许液迹越过阀座。", 2, _tmp$28, 0.88, _tmp$29, "三态阀座行程最大偏差", v_units, 0.006, v_valve_seat_gap, "fluid", _tmp$30, _tmp$31, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$59);
  const _tmp$33 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.24);
  const _tmp$34 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.265, 0.41, 0.566]));
  const _p$60 = "Cleaner edge-held wafer";
  const _tmp$35 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$60);
  const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
  const _tmp$36 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$61, 1.46, 0.16]));
  const _p$62 = (v_find) => {
    const _p$63 = "Swinging spray head";
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$63]), "userData");
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "sweepError", _p$64);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$37 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "旋转湿润三段扫掠", "按片心、中圈和外缘三段核对喷雾落点的径向包络。蓝色膜显示模型覆盖半径。", 1, _tmp$33, 0.566, _tmp$34, "湿润包络距目标最大偏差", v_units, 0.013, v_wet_envelope_error, "fluid", _tmp$35, _tmp$36, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$62);
  const _tmp$38 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.23);
  const _tmp$39 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.31, 0.46, 0.66, 0.89]));
  const _p$63 = "Cleaner exhaust outlet flange";
  const _tmp$40 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$63);
  const _tmp$41 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.63, 0.98, 0.7]));
  const _p$64 = (v_find) => {
    const _p$65 = "Cleaner exhaust outlet flange";
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$65]), "position");
    const _p$66 = "Cleaner exhaust outlet flange";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$66]), "position"), "z"), 0.13));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$42 = { _0: "WC-07", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _tmp$10, _tmp$12, _tmp$14, _tmp$19, _tmp$22, _tmp$27, _tmp$32, _tmp$37, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "清水湿试与独立排雾", "在排液和干燥阶段分别核对排放口。清水停止后，液迹应消失，排雾仍持续。", 3, _tmp$38, 0.89, _tmp$39, "排放口径向最大偏差", v_units, 0.028, v_separated_exhaust_error, "fluid", _tmp$40, _tmp$41, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$64)]) }], 2)) };
  const _p$65 = "TEL · CLEAN TRACK LITHIUS 模块与外观";
  const _p$66 = "https://www.tel.com/product/lithius.html";
  const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _p$66]);
  const _p$67 = "TEL · 图 4、8，坐标检测与热板交接";
  const _p$68 = "https://patents.google.com/patent/JP2003218186A/en";
  const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, _p$68]);
  const _p$69 = "TEL · 顶针交接与搬运坐标示教";
  const _p$70 = "https://patents.google.com/patent/US20260084304A1/en";
  const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$69, _p$70]);
  const _p$71 = "TEL · 多点测温片与热板";
  const _p$72 = "https://patents.google.com/patent/US12154798B2/en";
  const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$71, _p$72]);
  const _p$73 = "SCREEN · 显影和反向出液冲洗剖面";
  const _p$74 = "https://patents.google.com/patent/US6752544B2/en";
  const _tmp$47 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$43, _tmp$44, _tmp$45, _tmp$46, _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, _p$74])]) };
  const _p$75 = "Transfer guideway";
  const _p$76 = "Horizontal transfer carriage";
  const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$75, _p$76]);
  const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.92);
  const _tmp$49 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装横轨、升降车和托叉", "先锁轨道，再把载台放上横轨。托叉沿升降轴装入并对准第一个片位。", 0, 1, _tmp$48, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$77, 1.08, 0.75])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$78 = "Spin coater";
  const _p$79 = "Upper coat chamber";
  const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, _p$79]);
  const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
  const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
  const _tmp$51 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装旋涂集液环与排气分路", "旋涂杯模块落座后接回废液与腔体排气，排放走各自的管路。", 1, 1, _tmp$50, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 1.17, _p$81])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$82 = "Lower track hotplate module";
  const _p$83 = "Upper track hotplate module";
  const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, _p$83]);
  const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
  const _tmp$53 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装热板、升降顶针与盖", "三枚顶针分别穿过热板的孔。上盖与托叉留出各自的动作空间。", 2, 1, _tmp$52, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.81, 1.43, _p$84])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$85 = "Developer and rinse bowl";
  const _p$86 = "Upper develop module";
  const _p$87 = "Separate developer drain";
  const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$85, _p$86, _p$87]);
  const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
  const _tmp$55 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装显影杯、双狭缝和回液", "两支狭缝沿各自滑轨定位在显影台上方。装入集液杯并接回显影废液。", 3, 1, _tmp$54, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.49, 1.36, _p$88])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$56 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.06);
  const _p$89 = "Hotplate lift pin seat 2";
  const _tmp$57 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$89);
  const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
  const _tmp$58 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.81, 1.42, _p$90]));
  const _p$91 = (v_find) => {
    const _p$92 = "Hotplate lift pin seat 2";
    const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$92]), "position");
    const _p$93 = "Hotplate lift pin seat 2";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$93]), "position"), "y"), 0.06));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$59 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "热板三点接片示教", "托叉将试片送到热板。顶针上升接片时，同时核对三处接触和片心。", 2, _tmp$56, 0.23, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "接片最大偏差", v_units, 0.008, v_lift_pin_error, "contact", _tmp$57, _tmp$58, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$91);
  const _tmp$60 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.41);
  const _tmp$61 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.55, 0.6, 0.645]));
  const _p$92 = "模型比例";
  const _p$93 = "Hotplate survey point 1";
  const _tmp$62 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$93);
  const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
  const _tmp$63 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.81, 1.31, _p$94]));
  const _p$95 = (v_find) => {
    const _p$96 = "Hotplate survey point 3";
    const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$96]), "userData");
    const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$64, "offset", _p$97);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$64 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "热板五点响应校准", "装有五个测点的参考片保温。比较三个时刻各点相对模型目标的最大偏差。", 2, _tmp$60, 0.645, _tmp$61, "五点归一化响应最大偏差", _p$92, 0.035, v_thermal_uniformity, "thermal", _tmp$62, _tmp$63, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$95);
  const _tmp$65 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.03);
  const _p$96 = (v_find) => {
    const _p$97 = "Coater nozzle outlet datum";
    const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$97])]);
    const _p$98 = "Spin coater";
    const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$98]);
    const _p$99 = "Track process wafer";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_offset, [_tmp$66, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_origin, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$67, "getObjectByName", [_p$99])])]);
  };
  const _p$97 = "Coater nozzle outlet datum";
  const _tmp$66 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$97);
  const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
  const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.52);
  const _tmp$67 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$98, 1.34, _p$99]));
  const _p$100 = (v_find) => {
    const _p$101 = "Metered nozzle assembly";
    const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$101]), "position");
    const _p$102 = "Metered nozzle assembly";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$68, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$102]), "position"), "x"), 0.07));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$68 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "旋涂喷嘴片心对位", "计量喷嘴摆到接片台上方。在供液前核对喷口与卡盘轴线。", 1, _tmp$65, 0.22, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "计量喷口对心偏差", v_units, 0.008, _p$96, "optical", _tmp$66, _tmp$67, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$100);
  const _tmp$69 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.11);
  const _tmp$70 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.138, 0.14, 0.142]));
  const _p$101 = "Track resist profile point 1";
  const _tmp$71 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$101);
  const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
  const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.52);
  const _tmp$72 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$102, 1.29, _p$103]));
  const _p$104 = (v_find) => {
    const _p$105 = "Track resist profile point 4";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$105]), "userData"), "filmBias", 0.025);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$73 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "试片五点旋涂膜厚", "读取量规片中心和四个外侧点。读数来自示意膜层的几何厚度。", 0, _tmp$69, 0.142, _tmp$70, "试片膜厚最大偏差", v_units, 0.0011, v_resist_uniformity, "optical", _tmp$71, _tmp$72, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$104);
  const _tmp$74 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.142);
  const _tmp$75 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.535, 0.55, 0.56]));
  const _p$105 = (v_find, arg_1) => {
    const group_14194 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_14194, "phase"), () => 0.56);
    const _p$106 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, 0.55);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$106)) {
      const _p$107 = "Exposure interface wafer datum";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_transfer_error, [v_find, _p$107]);
    }
    const _p$107 = "Exposure receiver fork";
    const v_receiver = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$107]);
    const _p$108 = "Track wafer through all stations";
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$108]);
    const _p$109 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "parent"), v_receiver);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$109)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$110 = "Exposure moving wafer seat";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$76, "max", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_transfer_error, [v_find, _p$110]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_receiver, "position"), "z"), 0.305)])]);
  };
  const _p$106 = "Exposure interface wafer datum";
  const _tmp$76 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$106);
  const _tmp$77 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.65, 1.57, 0.44]));
  const _p$107 = (v_find) => {
    const _p$108 = "Exposure moving wafer seat";
    const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$108]), "position");
    const _p$109 = "Exposure moving wafer seat";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$78, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$109]), "position"), "y"), 0.08));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$78 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "曝光交接口接片与返回", "保持同一片量规晶圆。两端载台对接后，接片叉带片进站，再把它送回交接位置。", 0, _tmp$74, 0.56, _tmp$75, "交接与行程最大偏差", v_units, 0.012, _p$105, "optical", _tmp$76, _tmp$77, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$107);
  const _tmp$79 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.56);
  const _p$108 = (v_find) => {
    const _p$109 = "Developed test pattern";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$109]), "visible"))) {
      const _p$110 = "Develop chuck wafer datum";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_transfer_error, [v_find, _p$110]);
    } else {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
  };
  const _p$109 = "Develop chuck wafer datum";
  const _tmp$80 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$109);
  const _p$110 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
  const _tmp$81 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.49, 1.36, _p$110]));
  const _p$111 = (v_find) => {
    const _p$112 = "Develop chuck wafer datum";
    const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$112]), "position");
    const _p$113 = "Develop chuck wafer datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$82, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$113]), "position"), "y"), 0.1));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$82 = { _0: "CT-08", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$47, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$49, _tmp$51, _tmp$53, _tmp$55, _tmp$59, _tmp$64, _tmp$68, _tmp$73, _tmp$78, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "回片、显影与冲洗试片", "曝光交接口返回后复验热板、冷却台和显影中心。确认清洗完成后模型露出试片图形。", 0, _tmp$79, 0.99, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "显影台落片偏差", v_units, 0.012, _p$108, "fluid", _tmp$80, _tmp$81, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$111)]) }], 2)) };
  const _p$112 = "Applied Materials · Opta CMP 实机";
  const _p$113 = "https://www.appliedmaterials.com/us/en/product-library/opta-cmp.html";
  const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$112, _p$113]);
  const _p$114 = "Applied Materials · 载头分区与抛后清洗";
  const _p$115 = "https://www.appliedmaterials.com/us/en/semiconductor/products/shape/cmp.html";
  const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$114, _p$115]);
  const _p$116 = "CMP 载头定位 · 图 1–5，装片杯校准";
  const _p$117 = "https://patents.google.com/patent/US6068544A/en";
  const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$116, _p$117]);
  const _p$118 = "Applied Materials · 修整盘扫掠与接触监测";
  const _p$119 = "https://patents.google.com/patent/US8758085B2/en";
  const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$118, _p$119]);
  const _p$120 = "Applied Materials · 抛光前轮廓与分区膜厚监测";
  const _p$121 = "https://patents.google.com/patent/US20100130100A1/en";
  const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$120, _p$121]);
  const _p$122 = "抛后清洗 · 对置刷辊与持片图纸";
  const _p$123 = "https://patents.google.com/patent/US7685667B2/en";
  const _tmp$88 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$83, _tmp$84, _tmp$85, _tmp$86, _tmp$87, _M0FP36vectie14moontown_2dweb6bridge4list([_p$122, _p$123])]) };
  const _p$124 = "Platen bearing cartridge";
  const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$124]);
  const _p$125 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.94);
  const _tmp$90 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装主轴、托盘与沟槽垫", "轴承组件承托转盘，沟槽垫固定在转盘上并随主轴旋转。", 0, 1, _tmp$89, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$125, 1.19, 0.02])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$126 = "Carrier head Z actuator";
  const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$126]);
  const _p$127 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
  const _tmp$92 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装多区膜载头和限位环", "柔性膜、独立压力区和限位环依次就位，晶圆正面朝垫。", 1, 1, _tmp$91, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$127, 1.43, 0.06])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$128 = "Conditioner swing arm";
  const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$128]);
  const _p$129 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.47);
  const _tmp$94 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装球座及金刚石修整盘", "球面支座承受下压力，传扭销进入盘座。金刚石工作面朝下。", 2, 1, _tmp$93, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$129, 1.34, 0.89])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$130 = "Upper PVA brush carriage";
  const _p$131 = "Lower PVA brush carriage";
  const _p$132 = "Brush bay edge drive assembly";
  const _tmp$95 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装双面刷辊和边轮", "上、下刷辊装进各自滑座，晶圆靠边轮持住。刷液管接到中空辊芯。", 3, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$130, _p$131, _p$132]), new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.19, 1.44, 0.2])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$96 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.07);
  const _tmp$97 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.36, 0.44, 0.54, 0.63]));
  const _p$133 = "CMP removable polymer ring";
  const _tmp$98 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$133);
  const _p$134 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
  const _p$135 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
  const _tmp$99 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$134, 1.25, _p$135]));
  const _p$136 = (v_find) => {
    const _p$137 = "CMP pad contact surface";
    const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$137]), "rotation");
    const _p$138 = "CMP pad contact surface";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$100, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$138]), "rotation"), "x"), 0.07));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$100 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "载头和压环三方位找平", "在三个方位同时比对压环和试片距垫面的高度差，检查载头转过后是否仍贴合。", 1, _tmp$96, 0.63, _tmp$97, "三方位平面最大偏差", v_units, 0.008, v_three_azimuth_planarity, "contact", _tmp$98, _tmp$99, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$136);
  const _tmp$101 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.08);
  const _tmp$102 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.36, 0.44, 0.55]));
  const _p$137 = (v_find) => {
    const _p$138 = "Conditioner grit contact face";
    const v_grit = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$138]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_grit, "geometry"), "computeBoundingBox", []);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_height_error, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_face, [v_grit, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_grit, "geometry"), "boundingBox"), "min"), "y")]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pad_height, [v_find])]);
  };
  const _p$138 = "Conditioner grit contact face";
  const _tmp$103 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$138);
  const _p$139 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
  const _tmp$104 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$139, 1.22, 0.84]));
  const _p$140 = (v_find) => {
    const _p$141 = "Conditioner grit contact face";
    const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$141]), "position");
    const _p$142 = "Conditioner grit contact face";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$105, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$142]), "position"), "y"), 0.05));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$105 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "金刚石修整盘贴垫零点", "暂停晶圆载头，让修整盘下降到转盘。用磨粒最低面和垫面校验接触零点。", 2, _tmp$101, 0.55, _tmp$102, "磨粒面贴垫最大高度差", v_units, 0.008, _p$137, "contact", _tmp$103, _tmp$104, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$140);
  const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge4text(v_before_c_m_p);
  const _tmp$107 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.02);
  const _p$141 = "CMP film profile station";
  const _tmp$108 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$141);
  const _p$142 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.89);
  const _tmp$109 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$142, 1.13, 1.64]));
  const _p$143 = (v_find) => {
    const _p$144 = "CMP process film zone 2";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$144]), "userData"), "baselineDrift", 0.004);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$110 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", _tmp$106, "贴垫前读取试片五个膜层的位置，与独立的参考轮廓对照。", 1, _tmp$107, 0.18, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "抛光前轮廓最大偏差", v_units, 0.0009, v_cmp_profile_error, "optical", _tmp$108, _tmp$109, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$143);
  const _tmp$111 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.3);
  const _tmp$112 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.8, 0.84]));
  const _p$144 = (v_find, v_context) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cmp_profile_error, [v_find, v_context, true]);
  const _p$145 = "CMP film profile station";
  const _tmp$113 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$145);
  const _p$146 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.89);
  const _tmp$114 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$146, 1.13, 1.64]));
  const _p$147 = (v_find) => {
    const _p$148 = "CMP process film zone 3";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$148]), "userData"), "polishDrift", 0.004);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$115 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "抛光后五点膜厚与余量", "对比前后五点的示意膜层，确认每点有去除量，检查剩余膜厚与面内均匀性。", 1, _tmp$111, 0.84, _tmp$112, "剩余膜厚与均匀性最大偏差", v_units, 0.0008, _p$144, "optical", _tmp$113, _tmp$114, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$147);
  const _tmp$116 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.45, 0.56, 0.66]));
  const _p$148 = "Upper PVA brush carriage";
  const _tmp$117 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$148);
  const _tmp$118 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.19, 1.39, 0.19]));
  const _p$149 = (v_find) => {
    const _p$150 = "Upper PVA brush nodules";
    const _tmp$119 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$150]), "position");
    const _p$151 = "Upper PVA brush nodules";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$119, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$151]), "position"), "y"), 0.08));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_wet_manufacturing = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$42, _tmp$82, { _0: "CP-10", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$88, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$90, _tmp$92, _tmp$94, _tmp$95, _tmp$100, _tmp$105, _tmp$110, _tmp$115, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "试片交接与双面刷洗", "抛后托叉转移同一片试片。检查三个时刻的上下刷辊、边轮接触与供液。", 3, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, 0.66, _tmp$116, "双刷与边轮接触最大偏差", v_units, 0.008, v_brush_gap, "fluid", _tmp$117, _tmp$118, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$149)]) }], 2)) }], 3));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "wetManufacturing", _1: v_wet_manufacturing }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb33equipment__manufacturing__wet__js10initialize({"Matrix4": townImport0["Matrix4"], "Vector3": townImport0["Vector3"]});
export const wetManufacturing = townModule["wetManufacturing"];
