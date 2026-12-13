// Generated from src/ui/town-web/equipment_manufacturing_package_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb37equipment__manufacturing__package__js10initialize(bindings) {
  const _p = (v_find) => {
    const _p$2 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$2, 1]);
    const _p$3 = (v_side) => {
      const _p$4 = "Dicing cutting rim ";
      const v_rim = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$4, v_side)]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rim, "geometry"), "parameters"), "points");
      const _p$5 = (arg_0) => _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "x");
      const v_nominal = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$5])])]));
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nominal) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rim, "scale"), "x"));
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6) - _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      return _p$7;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$3]);
  };
  const v_blade_offsets = _p;
  const _p$2 = (v_find) => {
    const _p$3 = "FT-12 Kelvin reference load board";
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$3]), "userData"), "contact"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$5 = "FT-12 contact force bridge";
    const v_cell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$5]);
    const _p$6 = "FT-12 press force witness plate";
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$6]);
    const _p$7 = "BGA witness spring";
    const v_spring = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$7]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(0.098);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_spring, "scale"), "y"));
    const _p$9 = _tmp * _M0FP36vectie14moontown_2dweb6bridge6number(_p$8);
    const v_stroke = _p$9;
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(0.018) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_plate, "position"), "y"));
    const v_strain_deflection = _p$10;
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(18);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) * _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke);
    const v_stack_force = _p$12;
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(18);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) * _M0FP36vectie14moontown_2dweb6bridge6number(v_strain_deflection);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) / _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    const v_load_reading = _M0FP36vectie14moontown_2dweb6bridge3add(_p$15, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_cell, "userData"), "offsetN"));
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stack_force) - _M0FP36vectie14moontown_2dweb6bridge6number(2.52);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "abs", [_p$16]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stack_force) - _M0FP36vectie14moontown_2dweb6bridge6number(v_load_reading);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "abs", [_p$17])]);
  };
  const v_force_error = _p$2;
  const _p$3 = (v_find) => {
    const _p$4 = "FT-12 reference resistor 2";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$4]), "userData"), "ohms"));
    const _p$5 = "FT-12 Kelvin sense amplifier";
    const _p$6 = _tmp * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$5]), "userData"), "gain"));
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6) / _M0FP36vectie14moontown_2dweb6bridge6number(47);
    return _p$7;
  };
  const v_reference_gain = _p$3;
  const _p$4 = (arg_0, arg_1, arg_2) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => 0);
    const v_y = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => 0);
    const v_z = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [v_x, v_y, v_z]);
  };
  const v_point = _p$4;
  const _p$5 = (v_find, arg_1) => {
    const group_1601 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_prior = _M0FP36vectie14moontown_2dweb6bridge3get(group_1601, "prior");
    const _p$6 = "双刀非接触测高";
    const v_offsets = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_prior, "get", [_p$6]), "adjustment");
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, 1]);
    const _p$8 = (v_side) => {
      const _p$9 = "Dicing kerf witness ";
      const v_kerf = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$9, v_side)]);
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_kerf, "visible"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
        return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
      }
      const _p$11 = "Dicing cutting rim ";
      const v_applied = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$11, v_side)]), "userData"), "appliedZeroOffset");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_offsets, () => {
        const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [v_applied]));
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$12, () => {
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          let _tmp$3;
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
            _tmp$3 = 0;
          } else {
            _tmp$3 = 1;
          }
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_offsets, _M0FP36vectie14moontown_2dweb6bridge4text(_tmp$3))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_applied);
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "abs", [_p$14]), 1e-07, ">");
          return _p$15;
        });
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
      }
      const _p$12 = "Dicing coupon street ";
      const v_street = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$12, v_side)]);
      const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const v_start = _M0FP36vectie14moontown_2dweb6bridge4call(v_street, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0, _p$13])]);
      const v_end = _M0FP36vectie14moontown_2dweb6bridge4call(v_street, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0, 0.5])]);
      const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const v_cut_start = _M0FP36vectie14moontown_2dweb6bridge4call(v_kerf, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0, _p$14])]);
      const v_cut_end = _M0FP36vectie14moontown_2dweb6bridge4call(v_kerf, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0, 0.5])]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_start, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_cut_start, "x"));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "abs", [_p$15]);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_cut_start, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_start, "z"));
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_end, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_cut_end, "z"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [_tmp$4, _p$16, _p$17]);
    };
    const v_kerfs = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$8]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_kerfs])]));
  };
  const v_kerf_error = _p$5;
  const _p$6 = (v_specimen, v_index) => {
    const v_radius = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$7 = "BGA solder ball array";
    const v_balls = _M0FP36vectie14moontown_2dweb6bridge4call(v_specimen, "getObjectByName", [_p$7]);
    const v_transform = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Matrix4"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_balls, "getMatrixAt", [v_index, v_transform]);
    v_radius.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_balls, "geometry"), "parameters"), "radius");
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_radius.val);
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_balls, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, _p$8, 0]), "applyMatrix4", [v_transform])]);
  };
  const v_ball_surface = _p$6;
  const _p$7 = (v_find) => {
    const v_current = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$8 = "FT-12 Kelvin reference load board";
    const group_4562 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$8]), "userData");
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge3get(group_4562, "sample");
    const v_contact = _M0FP36vectie14moontown_2dweb6bridge3get(group_4562, "contact");
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_contact);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$10 = "Tracked BGA ";
    const v_specimen = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$10, v_sample)]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([0, 3, 12, 15]);
    const _p$11 = (v_index) => {
      let _tmp$2;
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 15);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        const _p$13 = "FT-12 reference pogo tip";
        _tmp$2 = _p$13;
      } else {
        const _p$13 = "FT-12 Kelvin pogo ";
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$13, v_index);
      }
      const v_tip = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_tmp$2]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_tip, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0.5, 0])]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ball_surface, [v_specimen, v_index])]);
    };
    const v_contacts = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$11]);
    const _p$12 = (v_gap) => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_gap, 0.003, ">");
      return _p$13;
    };
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_contacts, "some", [_p$12]))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$13 = "FT-12 Kelvin force source";
    const v_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$13]);
    const _p$14 = "FT-12 Kelvin sense amplifier";
    const v_sense = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$14]);
    const _p$15 = "FT-12 reference resistor ";
    const v_reference = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$15, v_sample)]), "userData"), "ohms");
    v_current.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_source, "userData"), "current");
    const v_lead_resistance = 0.7;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_current.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_reference, v_lead_resistance));
    const v_drive_voltage = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "min", [0.66, _p$16]);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_drive_voltage) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_reference, v_lead_resistance));
    const v_total_current = _p$17;
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sense, "userData"), "gain")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_total_current);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) * _M0FP36vectie14moontown_2dweb6bridge6number(v_reference);
    const v_sensed_voltage = _p$19;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sensed_voltage) / _M0FP36vectie14moontown_2dweb6bridge6number(v_current.val);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([10, 47]);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sample) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$22 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4text(_p$21)));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "abs", [_p$22]);
  };
  const v_reference_resistance_error = _p$7;
  const _p$8 = (v_object) => _M0FP36vectie14moontown_2dweb6bridge4call(v_object, "getWorldPosition", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [])]);
  const v_position = _p$8;
  const _p$9 = (v_find) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, 1]);
    const _p$11 = (v_side) => {
      let v_suffix;
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        const _p$13 = "";
        v_suffix = _p$13;
      } else {
        const _p$13 = " right";
        v_suffix = _p$13;
      }
      const _p$13 = "Blade setup emitter path";
      const v_emitter = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$13, v_suffix)]);
      const _p$14 = "Blade setup receiver path";
      const v_receiver = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$14, v_suffix)]);
      const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_emitter, "visible"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
      }
      const v_sensor_axis = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_emitter]), "lerp", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_receiver]), 0.5]);
      const _p$16 = "Dicing cutting rim ";
      const v_rim = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$16, v_side)]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rim, "geometry"), "parameters"), "points");
      const _p$17 = (arg_0) => _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "x");
      const v_radius = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$17])])]));
      const v_edge = _M0FP36vectie14moontown_2dweb6bridge4call(v_rim, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [v_radius])]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_edge, "distanceTo", [v_sensor_axis]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$11])])]));
  };
  const v_blade_height_error = _p$9;
  const _p$10 = (v_find, arg_1) => {
    const group_3147 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_phase = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_3147, "phase"), () => 0.66);
    const _p$11 = "Tracked picked bare die";
    const v_die = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$11]);
    const _p$12 = "PK-11 reference die aperture";
    const v_mate = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$12])]);
    const _p$13 = "PK-11 film-frame transfer datum";
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$13]);
    const _p$14 = "PK-11 frame gripper";
    const v_grip = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$14]);
    let v_seating;
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.66, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
      v_seating = 0;
    } else {
      const _p$16 = "Dicing film-frame carrier";
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0.306, 0])]);
      const _p$17 = "PK-11 frame receiver socket";
      v_seating = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$17])])]);
    }
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 1]);
    const _p$17 = (v_side) => {
      const _p$18 = "PK-11 grip shoe ";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$18, v_side)]);
      const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, _p$19, 0])]);
      const _p$20 = "PK-11 frame handling lug ";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$20, v_side)]), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0.5, 0])])]);
    };
    const v_grip_contacts = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$17]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_die, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, _p$18, 0])]), "distanceTo", [v_mate])]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_frame]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_grip])])]), _M0FP36vectie14moontown_2dweb6bridge4list([v_seating]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_grip_contacts])]));
  };
  const v_transfer_error = _p$10;
  const _p$11 = (v_find) => {
    const _p$12 = "FT-12 Kelvin reference load board";
    const group_5521 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$12]), "userData");
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge3get(group_5521, "sample");
    const v_contact = _M0FP36vectie14moontown_2dweb6bridge3get(group_5521, "contact");
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_contact);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$14 = "FT-12 RTD sensor";
    const v_sensor = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$14]);
    const _p$15 = "Tracked BGA ";
    const v_specimen = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$15, v_sample)]);
    const v_at = _M0FP36vectie14moontown_2dweb6bridge4call(v_specimen, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_sensor])]);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3get(v_at, "x")]), 0.084, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$16, () => {
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge3get(v_at, "z")]), 0.084, ">");
      return _p$17;
    }), () => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_at, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.028);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$17]), 0.004, ">");
      return _p$18;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sensor, "userData"), "temperatureC"));
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([36, 54]);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sample) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$18 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$3, _M0FP36vectie14moontown_2dweb6bridge4text(_p$17)));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$18]);
  };
  const v_thermal_error = _p$11;
  const _p$12 = (v_find) => {
    const _p$13 = "Tracked BGA 1";
    const v_specimen = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$13]);
    const _p$14 = "FT-12 fiducial -1";
    const v_first = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$14]);
    const _p$15 = "FT-12 fiducial 1";
    const v_last = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$15]);
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_first, "parent"), "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ball_surface, [v_specimen, 0]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_first])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ball_surface, [v_specimen, 15]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_last])])]);
  };
  const v_vision_error = _p$12;
  const _p$13 = (v_find) => {
    const _p$14 = "FT-12 BGA test pulse";
    const v_pulse = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$14]);
    const _p$15 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_pulse, "visible"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$15, () => {
      const _p$16 = "FT-12 instrument coolant tracer";
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]), "visible"));
      return _p$17;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$16 = "Tracked BGA 1";
    const v_ball = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ball_surface, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]), 15]);
    const _p$17 = "FT-12 reference pogo tip";
    const v_pogo = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$17]), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0.5, 0])]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4call(v_ball, "distanceTo", [v_pogo])]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4call(v_ball, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_pulse])])]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$18 = "supply";
    const _p$19 = "return";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19]);
    const _p$20 = (v_side) => {
      const _p$21 = "FT-12 rack ";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$21, v_side)])]);
      const _p$22 = "FT-12 card ";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$22, v_side)])])]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$2, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$20])])]));
  };
  const v_continuity_error = _p$13;
  const _p$14 = (v_a, v_b) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "x"));
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "z"));
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "hypot", [_p$15, _p$16]);
  };
  const v_horizontal_gap = _p$14;
  const _p$15 = (v_find) => {
    const _p$16 = "Vacuum ejector cap with real bores";
    const v_cap = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$16]);
    const _p$17 = "Flexible dicing tape";
    const v_tape = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$17]);
    const v_tape_height = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_tape, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_tape, "geometry"), "attributes"), "position"), "getY", [0]), 0])]), "y");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.041);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, 0.041]);
    const _p$19 = (v_x) => {
      const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.041);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 0.041]);
      const _p$21 = (v_z, v_i) => {
        const _p$22 = "Tape ejector pin ";
        let _tmp$5;
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 0, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
          _tmp$5 = 2;
        } else {
          _tmp$5 = 0;
        }
        const v_pin = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$22, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, v_i))]);
        const v_tip = _M0FP36vectie14moontown_2dweb6bridge4call(v_pin, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0.5, 0])]);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
        const v_bore = _M0FP36vectie14moontown_2dweb6bridge4call(v_cap, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [v_x, _p$24, 0.036])]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_horizontal_gap, [v_tip, v_bore]);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_tip, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tape_height);
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "max", [_tmp$7, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "abs", [_p$25])]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$21]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "flatMap", [_p$19])])]));
  };
  const v_ejector_error = _p$15;
  const _p$16 = (v_find) => {
    const _p$17 = "PK-11 groove profiler head";
    const v_optics = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$17]);
    const group_2461 = _M0FP36vectie14moontown_2dweb6bridge3get(v_optics, "userData");
    const v_active_side = _M0FP36vectie14moontown_2dweb6bridge3get(group_2461, "activeSide");
    const v_active_section = _M0FP36vectie14moontown_2dweb6bridge3get(group_2461, "activeSection");
    const _p$18 = " ";
    const v_key = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_active_side, _p$18), v_active_section);
    const _p$19 = "PK-11 cut section ";
    const v_rim = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$19, v_key)]);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_horizontal_gap, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_optics]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_rim])]), 0.008, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    }
    const _p$21 = "PK-11 groove wall ";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3add(_p$21, v_key);
    const _p$22 = " -1";
    const v_left = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp, _p$22)]);
    const _p$23 = "PK-11 groove wall ";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$23, v_key);
    const _p$24 = " 1";
    const v_right = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$24)]);
    const _p$25 = "PK-11 groove floor ";
    const v_floor = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$25, v_key)]);
    const _p$26 = "PK-11 chip boundary ";
    const v_chip = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$26, v_key)]);
    const v_width = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_left]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_right])]);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_rim]), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_floor]), "y"));
    const v_depth = _p$27;
    const v_edge_loss = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_chip]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_right])]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "abs", [_p$28]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.011);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "abs", [_p$29]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_edge_loss) - _M0FP36vectie14moontown_2dweb6bridge6number(0.004);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", [_tmp$5, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "max", [0, _p$30])]);
  };
  const v_groove_error = _p$16;
  const _p$17 = (v_find) => {
    const _p$18 = "Tracked picked bare die";
    const v_die = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$18]);
    const _p$19 = "Die attach witness pad";
    const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$19]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_die, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, _p$20, 0])]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge4call(v_pad, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0.5, 0])])])]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1]);
    const _p$21 = (v_index) => {
      const _p$22 = "PK-11 die corner ";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$22, v_index)])]);
      const _p$23 = "PK-11 placement fiducial ";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_horizontal_gap, [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$23, v_index)])])]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$21])])]));
  };
  const v_placement_error = _p$17;
  const _p$18 = (v_find, arg_1) => {
    const group_7477 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_prior = _M0FP36vectie14moontown_2dweb6bridge3get(group_7477, "prior");
    const _p$19 = "两颗参考件四线校验";
    const v_gain = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge10method__if(v_prior, "get", [_p$19]), "adjustment");
    const _p$20 = "pass";
    const _p$21 = "合格盘";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21]);
    const _p$22 = "review";
    const _p$23 = "复核盘";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _p$23])]);
    const _p$24 = (arg_0, v_index) => {
      const v_result = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_tray = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const _p$25 = "Tracked BGA ";
      const v_specimen = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1))]);
      const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_specimen, "userData"), "testResult"), v_result);
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
        const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_gain, _M0FP36vectie14moontown_2dweb6bridge7missing);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$27, () => {
          const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), "isFinite", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_specimen, "userData"), "appliedReferenceGain")]));
          return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$28, () => {
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_gain) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_specimen, "userData"), "appliedReferenceGain"));
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "abs", [_p$29]), 1e-07, ">");
            return _p$30;
          });
        });
      }), () => {
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_horizontal_gap, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [v_specimen]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_position, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [v_tray])])]), 0.01, ">");
        return _p$27;
      });
    };
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$24]), "length");
  };
  const v_sorting_errors = _p$18;
  const _p$19 = "DISCO · DFD6363 实机、对向双主轴与切槽检查";
  const _p$20 = "https://www.disco.co.jp/eg/products/dicer/dfd6363.html";
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20]);
  const _p$21 = "DISCO · 6000 系列刀片安装、非接触测高与试切";
  const _p$22 = "https://www-hq.disco.co.jp/eg/training/course/doc/dicing/DFD6560_OP.pdf#page=4";
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _p$22]);
  const _p$23 = "DISCO · 刀刃对射传感器剖图";
  const _p$24 = "https://patents.google.com/patent/US6552811B2/en";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24]);
  const _p$25 = "DISCO · DFD6363 三维轮廓仪";
  const _p$26 = "https://www.disco.co.jp/eg/news/corp/2023_3d_profiler.html";
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, _p$26]);
  const _p$27 = "DISCO · 切槽与崩边抽样检查";
  const _p$28 = "https://www.disco.co.jp/eg/support/manual_dl/shopping/sample/UD0WVEAK00A__.PDF#page=11";
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28]);
  const _p$29 = "ASMPT · AD830Plus 贴片设备实机";
  const _p$30 = "https://semi.asmpt.com/en/products/opto-photonics/die-bonding/da/ad830plus/";
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _p$30]);
  const _p$31 = "ASM · 顶针测高与帽孔示意图";
  const _p$32 = "https://patents.google.com/patent/US20210354355A1/en";
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32]);
  const _p$33 = "ASM · 吸嘴、视觉和落片反馈图";
  const _p$34 = "https://patents.google.com/patent/US8651159B2/en";
  const _tmp$8 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34])]) };
  const _p$35 = "Dicing stationary vacuum shaft";
  const _p$36 = "Dicing rotary bearing cage";
  const _p$37 = "Dicing theta rotor";
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36, _p$37]);
  const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
  const _tmp$10 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("走台与真空盘", "先装旋转接头与气密盖，再就位多孔陶瓷盘和夹框。", 0, 1, _tmp$9, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 1.13, 0.35])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$39 = "Dicing opposed spindle -1";
  const _p$40 = "Dicing opposed spindle 1";
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40]);
  const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
  const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装入相向主轴", "两侧气浮主轴沿轴心进入定子。刀片、法兰和冷却喷口随各自的主轴就位。", 1, 1, _tmp$11, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 1.65, _p$42])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$43 = "Tape underside ejector";
  const _p$44 = "旋转吸嘴臂";
  const _tmp$13 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("装顶针与吸嘴", "贴装工位装入帽孔定位的顶针和真空吸嘴，再放入参考裸晶。", 3, 1, _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, _p$44]), new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([1.74, 1.35, 0.6])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$45 = "PK-11 film-frame transfer bridge";
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45]);
  const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 2.13, 0.5]);
  const _p$47 = "PK-11 bridge carriage";
  const _tmp$16 = _M0FP36vectie14moontown_2dweb15equipment__plan16assembly_2einner("装贴膜框转运桥", "把夹具滑车装上横轨，检查垂直伸缩轴与下游接框座。", 4, 1, _tmp$14, _tmp$15, _p$47);
  const _tmp$17 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.07);
  const _p$48 = "模型单位";
  const _p$49 = "Non-contact blade tip setup -1";
  const _tmp$18 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$49);
  const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
  const _tmp$19 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$50, 1.32, 0]));
  const _tmp$20 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_blade_offsets);
  const _p$51 = (v_find) => {
    const _p$52 = "Non-contact blade tip setup 1";
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$52]), "position");
    const _p$53 = "Non-contact blade tip setup 1";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$53]), "position"), "y"), 0.06));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$21 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "双刀非接触测高", "走台把对射传感器送到两片刀下。以刀刃刚进入光束的位置建立两侧高度基准。", 1, _tmp$17, 0.134, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "双刀最大测高偏差", _p$48, 0.006, v_blade_height_error, "optical", _tmp$18, _tmp$19, _tmp$20, _p$51);
  const _tmp$22 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.015);
  const _p$52 = "模型单位";
  const _p$53 = "Vacuum ejector cap with real bores";
  const _tmp$23 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$53);
  const _tmp$24 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([1.38, 1.11, 0.63]));
  const _p$54 = (v_find) => {
    const _p$55 = "Tape ejector pin 0";
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$55]), "position");
    const _p$56 = "Tape ejector pin 0";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$56]), "position"), "x"), 0.028));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$25 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "顶针帽孔与高度", "顶针穿过帽孔顶起膜面。检查四针与各自孔轴以及膜面基准的偏差。", 3, _tmp$22, 0.16, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "针尖最大偏差", _p$52, 0.004, v_ejector_error, "mechanical", _tmp$23, _tmp$24, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$54);
  const _tmp$26 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.3);
  const _p$55 = "模型单位";
  const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
  const _tmp$27 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$56, 1.18, 0.1]));
  const _p$57 = (v_find) => {
    const _p$58 = "Dicing coupon street -1";
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$58]), "position");
    const _p$59 = "Dicing coupon street -1";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$59]), "position"), "x"), 0.065));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$28 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "见证晶圆湿切", "先应用双刀 Z 基准，再转刀预润湿。两条试切线均与见证切割道重合后才放行。", 1, _tmp$26, 0.94, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "切槽最大偏离或缺口", _p$55, 0.026, v_kerf_error, "fluid", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _tmp$27, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$57);
  const _tmp$29 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.02);
  const _tmp$30 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.1, 0.25, 0.4, 0.6, 0.75, 0.9]));
  const _p$58 = "模型单位";
  const _p$59 = "PK-11 groove profiler head";
  const _tmp$31 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$59);
  const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
  const _tmp$32 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$60, 1.71, 0.46]));
  const _p$61 = (v_find) => {
    const _p$62 = "PK-11 chip boundary -1 1";
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$62]), "position");
    const _p$63 = "PK-11 chip boundary -1 1";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$63]), "position"), "x"), 0.025));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$33 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "切槽宽度、深度与崩边", "轮廓仪依次对准两槽各三个截面。按模型阈值检查开口、槽底和边缘崩口。", 5, _tmp$29, 0.9, _tmp$30, "截面最大偏差", _p$58, 0.006, v_groove_error, "optical", _tmp$31, _tmp$32, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$61);
  const _tmp$34 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0);
  const _tmp$35 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.21, 0.45, 0.66]));
  const _p$62 = "模型单位";
  const _p$63 = "PK-11 frame gripper";
  const _tmp$36 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$63);
  const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
  const _tmp$37 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$64, 1.79, 0.56]));
  const _p$65 = (v_find) => {
    const _p$66 = "PK-11 frame receiver socket";
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$66]), "position");
    const _p$67 = "PK-11 frame receiver socket";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$67]), "position"), "x"), 0.045));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$38 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "同框转运和接框", "同一贴膜框随夹具离开走台。参考裸片留在实际膜框上，直到同一个框落入贴装接框座。", 4, _tmp$34, 0.66, _tmp$35, "夹具、贴膜框与接框座最大偏差", _p$62, 0.006, v_transfer_error, "mechanical", _tmp$36, _tmp$37, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$65);
  const _tmp$39 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.66);
  const _tmp$40 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.955, 0.99]));
  const _p$66 = "模型单位";
  const _p$67 = "Die attach witness pad";
  const _tmp$41 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$67);
  const _tmp$42 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([2.05, 1.29, 0.55]));
  const _p$68 = (v_find) => {
    const _p$69 = "真空吸针";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$69]), "userData"), "angularBias", 0.32);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$43 = { _0: "PK-11", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _tmp$12, _tmp$13, _tmp$16, _tmp$21, _tmp$25, _tmp$28, _tmp$33, _tmp$38, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "同颗裸晶落片与转角", "从同一个膜框取参考裸晶并落到基板。用底面接触和两个角基准核验平移与转角。", 4, _tmp$39, 0.99, _tmp$40, "落片接触与角基准最大偏差", _p$66, 0.006, v_placement_error, "contact", _tmp$41, _tmp$42, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$68)]) }], 2)) };
  const _p$69 = "Advantest · M4871 实机、视觉对准与温控资料";
  const _p$70 = "https://www3.advantest.com/documents/11348/146262/pdf_datasheet_M4871_8.5x11.pdf/de6ee0b4-cc6e-a8ca-4d2c-0442b885877f#page=1";
  const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$69, _p$70]);
  const _p$71 = "Advantest · V93000 平台与仪器卡实机";
  const _p$72 = "https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/";
  const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$71, _p$72]);
  const _p$73 = "Advantest · V93000 维护、诊断与校准课程";
  const _p$74 = "https://www.advantest.com/en/customer-services/customer-training/onsite-training-na/maintenance-training/v93000/";
  const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, _p$74]);
  const _p$75 = "Advantest · 参考靶、相机与插座校准图";
  const _p$76 = "https://patents.google.com/patent/US8294759B2/en";
  const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$75, _p$76]);
  const _p$77 = "Advantest · 焊球和插座中心对位图";
  const _p$78 = "https://patents.google.com/patent/US9316686B2/en";
  const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$77, _p$78]);
  const _p$79 = "Advantest · 触针至负载板的校准示意图";
  const _p$80 = "https://www3.advantest.com/documents/11348/d0bf6389-2381-4930-9281-0069c1ea2b86#page=5";
  const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$79, _p$80]);
  const _p$81 = "Advantest · Kelvin 测量的独立激励与采样";
  const _p$82 = "https://www.advantest.com/en/news/2018/20180502.html";
  const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$81, _p$82]);
  const _p$83 = "Advantest · 参考电阻测量与自校准";
  const _p$84 = "https://www3.advantest.com/documents/11348/87c46e1e-af46-4d55-8c7f-0e2a3968a65e#page=1";
  const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$83, _p$84]);
  const _p$85 = "测试分选机 · 温度传感器、压头和插座附图";
  const _p$86 = "https://patents.google.com/patent/US11307248B2/en";
  const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$85, _p$86]);
  const _p$87 = "NEC · BGA 插座对位与接触载荷检测附图";
  const _p$88 = "https://patents.google.com/patent/US6445201B1/en";
  const _tmp$53 = { _0: "references", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$44, _tmp$45, _tmp$46, _tmp$47, _tmp$48, _tmp$49, _tmp$50, _tmp$51, _tmp$52, _M0FP36vectie14moontown_2dweb6bridge4list([_p$87, _p$88])]) };
  const _p$89 = "Input tray singulator";
  const _p$90 = "Infeed rollers";
  const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$89, _p$90]);
  const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
  const _tmp$55 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("安装料盘升降与挡爪", "料仓和升降台就位，四个挡爪承接上层托盘，下层托盘沿滚轮送出。", 0, 1, _tmp$54, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$91, 1.36, 0.55])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$92 = "温控插座";
  const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$92]);
  const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
  const _tmp$57 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("安装温控压头和插座", "把弹簧触针插座、铜热靴、陶瓷加热片和冷却盖装在同一接触轴线上。", 2, 1, _tmp$56, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([1.16, 1.59, _p$93])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _p$94 = "FT-12 automatic test instrument rack";
  const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$94]);
  const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.33);
  const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
  const _tmp$59 = _M0FP36vectie14moontown_2dweb15equipment__plan8assembly("插入仪器卡并锁紧", "卡盒沿导轨与背板对接。先锁紧卡盒及供回液快接，再允许冷却液进入。", 3, 1, _tmp$58, new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$95, 1.69, _p$96])), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  const _tmp$60 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0);
  const _p$97 = "模型单位";
  const _p$98 = "FT-12 upward alignment camera";
  const _tmp$61 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$98);
  const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
  const _tmp$62 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.56, 1.31, _p$99]));
  const _p$100 = (v_find) => {
    const _p$101 = "FT-12 package alignment reticle";
    const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$101]), "position");
    const _p$102 = "FT-12 package alignment reticle";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$63, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$102]), "position"), "x"), 0.065));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$63 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "仰视焊球对位", "取放头携带校准样件通过仰视镜头。用两个角部焊球与靶标校正平移和旋转。", 4, _tmp$60, 0.93, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "双靶标最大偏差", _p$97, 0.004, v_vision_error, "optical", _tmp$61, _tmp$62, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$100);
  const _tmp$64 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.08);
  const _p$101 = "模型单位";
  const _p$102 = (v_find) => {
    const _p$103 = "Thermal contact shoe";
    const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$103]), "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$65, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, _p$104, 0])]);
    const _p$105 = "Tracked BGA 1";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$66, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$105]), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_point, [0, 0.028, 0])])]);
  };
  const _p$103 = "Thermal contact shoe";
  const _tmp$65 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$103);
  const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
  const _tmp$66 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([1.16, 1.57, _p$104]));
  const _p$105 = (v_find) => {
    const _p$106 = "Thermal contact shoe";
    const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$106]), "position");
    const _p$107 = "Thermal contact shoe";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$67, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$107]), "position"), "z"), 0.06));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$67 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("calibration", "压头与样件接触零点", "热靴接触样件上表面时建立压接零点。检查热靴和样件是否同步压下。", 2, _tmp$64, 0.55, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "热靴接触偏差", _p$101, 0.004, _p$102, "contact", _tmp$65, _tmp$66, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$105);
  const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge4list([0.35, 0.385, 0.85, 0.885]);
  const _p$106 = "Ω（模拟）";
  const _p$107 = "FT-12 Kelvin reference load board";
  const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
  const _tmp$69 = _M0FP36vectie14moontown_2dweb6bridge4list([1.16, 1.46, _p$108]);
  const _p$109 = (v_find) => {
    const _p$110 = "FT-12 Kelvin sense amplifier";
    const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$110]), "userData");
    const _p$111 = "FT-12 Kelvin sense amplifier";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$70, "gain", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$111]), "userData"), "gain"), 0.075));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$70 = _M0FP36vectie14moontown_2dweb15equipment__plan18inspection_2einner("calibration", "两颗参考件四线校验", "四个触头把电流和电压分开接入两颗标准电阻。以模拟读数计算电阻误差。", 5, 0, 0.885, _tmp$68, "参考电阻最大偏差", _p$106, 0.3, v_reference_resistance_error, "electrical", _p$107, _tmp$69, v_reference_gain, _p$109);
  const _tmp$71 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0.27);
  const _p$110 = "模型单位";
  const _p$111 = "FT-12 card supply";
  const _tmp$72 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$111);
  const _p$112 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
  const _p$113 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
  const _tmp$73 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([_p$112, 1.56, _p$113]));
  const _p$114 = (v_find) => {
    const _p$115 = "FT-12 card supply";
    const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$115]), "position");
    const _p$116 = "FT-12 card supply";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$74, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$116]), "position"), "y"), 0.055));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$74 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "冷却互锁与回路联试", "供回液快接到位，弹簧触点压住参考焊球，才允许测试信号经背板抵达被测件。", 3, _tmp$71, 0.663, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "快接与电触点最大偏差", _p$110, 0.004, v_continuity_error, "electrical", _tmp$72, _tmp$73, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$114);
  const _tmp$75 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0);
  const _tmp$76 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.35, 0.385, 0.85, 0.885]));
  const _p$115 = "N（模拟）";
  const _p$116 = "FT-12 press force witness plate";
  const _tmp$77 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$116);
  const _p$117 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
  const _tmp$78 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([1.16, 1.56, _p$117]));
  const _p$118 = (v_find) => {
    const _p$119 = "FT-12 contact force bridge";
    const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$119]), "userData");
    const _p$120 = "FT-12 contact force bridge";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$79, "offsetN", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$120]), "userData"), "offsetN"), 0.55));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$79 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "压接载荷抽检", "参考件压接时，同时读取四只见证弹簧行程和独立载荷桥，核对模型中的总压接力。", 5, _tmp$75, 0.885, _tmp$76, "弹簧行程与独立载荷桥最大偏差", _p$115, 0.24, v_force_error, "contact", _tmp$77, _tmp$78, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$118);
  const _tmp$80 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0);
  const _tmp$81 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([0.365, 0.385, 0.865, 0.885]));
  const _p$119 = "°C（模拟）";
  const _p$120 = "FT-12 RTD sensor";
  const _tmp$82 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_p$120);
  const _p$121 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
  const _tmp$83 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([1.16, 1.6, _p$121]));
  const _p$122 = (v_find) => {
    const _p$123 = "FT-12 RTD sensor";
    const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$123]), "userData");
    const _p$124 = "FT-12 RTD sensor";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$84, "offsetC", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$124]), "userData"), "offsetC"), 1.8));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const _tmp$84 = _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "双温保温回读", "热靴在两个模拟温度台阶分别压紧参考件。保温时分两次读取接触面温度。", 5, _tmp$80, 0.885, _tmp$81, "RTD 最大温差", _p$119, 0.45, v_thermal_error, "thermal", _tmp$82, _tmp$83, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$122);
  const _tmp$85 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(0);
  const _p$123 = "件";
  const _tmp$86 = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge4list([1.05, 1.48, 0.48]));
  const _p$124 = (v_find) => {
    const _p$125 = "Tracked BGA 1";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_find, [_p$125]), "userData"), "simulatedReturn", 0.17);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_package_manufacturing = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$43, { _0: "FT-12", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$53, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$55, _tmp$57, _tmp$59, _tmp$63, _tmp$67, _tmp$70, _tmp$74, _tmp$79, _tmp$84, _M0FP36vectie14moontown_2dweb15equipment__plan10inspection("test", "双参考件分盘验收", "按四线参考增益校正回测，再检查两颗已知样件是否实际落入各自指定料盘。", 1, _tmp$85, 0.99, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, "错盘数", _p$123, 0, v_sorting_errors, "mechanical", _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _tmp$86, _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, _p$124)]) }], 2)) }], 2));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "packageManufacturing", _1: v_package_manufacturing }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb37equipment__manufacturing__package__js10initialize({"Rend": townImport0});
export const packageManufacturing = townModule["packageManufacturing"];
