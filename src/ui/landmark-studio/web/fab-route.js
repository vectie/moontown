// Generated from src/ui/town-web/fab_route_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb6bridge12throw__error(error) {
  const signal = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("AbortSignal"), "abort", [error]);
  return _M0FP36vectie14moontown_2dweb6bridge4call(signal, "throwIfAborted", []);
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
function _M0FP36vectie14moontown_2dweb14fab__route__js10initialize(_bindings) {
  const v_itinerary = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_end = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rail_width = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_circumference = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dwell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_clearance = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_speed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mod = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rail_position = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_make_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_start_lots = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tick_routes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_route_view = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_remaining_transport_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_distance) => {
    const v_d = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mod.val, [v_distance]);
    const _p$2 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_d, 40, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
      const _p$3 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.2);
      const _tmp = { _0: "x", _1: _p$3 };
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "z", _1: _p$4 }, { _0: "heading", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI") }], 3));
    }
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_d, _M0FP36vectie14moontown_2dweb6bridge3add(40, v_rail_width.val), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) - _M0FP36vectie14moontown_2dweb6bridge6number(40);
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$4) - _M0FP36vectie14moontown_2dweb6bridge6number(4.2);
      const _tmp = { _0: "x", _1: _p$5 };
      const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_end.val);
      const _tmp$2 = { _0: "z", _1: _p$6 };
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, { _0: "heading", _1: _p$7 }], 3));
    }
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_d, _M0FP36vectie14moontown_2dweb6bridge3add(80, v_rail_width.val), "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      const _tmp = { _0: "x", _1: 4.2 };
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) - _M0FP36vectie14moontown_2dweb6bridge6number(40);
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$5) - _M0FP36vectie14moontown_2dweb6bridge6number(v_rail_width.val);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6) - _M0FP36vectie14moontown_2dweb6bridge6number(v_end.val);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "z", _1: _p$7 }, { _0: "heading", _1: 0 }], 3));
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(4.2);
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) - _M0FP36vectie14moontown_2dweb6bridge6number(80);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$5) - _M0FP36vectie14moontown_2dweb6bridge6number(v_rail_width.val);
    const _p$7 = _tmp - _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _tmp$2 = { _0: "x", _1: _p$7 };
    const _tmp$3 = { _0: "z", _1: v_end.val };
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, { _0: "heading", _1: _p$9 }], 3));
  };
  v_rail_position.val = _p;
  const _p$2 = (v_stations) => {
    const _tmp = v_itinerary.val;
    const _p$3 = (arg_0) => {
      const v_section = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_steps = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const _p$4 = (arg_0$2) => {
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0$2, "0");
        const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0$2, "1");
        const v_chapter = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0$2, "2");
        const v_operation = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0$2, "3");
        const _p$5 = (v_tool) => {
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_tool, "id"), v_id);
          return _p$6;
        };
        const v_station = _M0FP36vectie14moontown_2dweb6bridge4call(v_stations, "findIndex", [_p$5]);
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_station, 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$7 = "Missing fab station ";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$7, v_id)]));
        }
        const group_1631 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stations, _M0FP36vectie14moontown_2dweb6bridge4text(v_station));
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_1631, "x");
        const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(group_1631, "z");
        let v_stop;
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
          const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          v_stop = _p$8;
        } else {
          v_stop = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(40, v_rail_width.val), v_end.val), v_z);
        }
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "station", _1: v_station }, { _0: "stop", _1: v_stop }, { _0: "label", _1: v_label }, { _0: "chapter", _1: v_chapter }, { _0: "operation", _1: v_operation }, { _0: "section", _1: v_section }], 7));
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_steps, "map", [_p$4]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "flatMap", [_p$3]);
  };
  v_make_route.val = _p$2;
  const _p$3 = (v_visits) => {
    const _p$4 = "ST-01";
    const _p$5 = "LI-03";
    const _p$6 = "TE-06";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _p$5, _p$6]);
    const _p$7 = (v_id) => {
      const _p$8 = (v_visit) => {
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "id"), v_id);
        return _p$9;
      };
      const v_index = _M0FP36vectie14moontown_2dweb6bridge4call(v_visits, "findIndex", [_p$8]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "index", _1: v_index }, { _0: "distance", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visits, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "stop") }, { _0: "local", _1: 0 }, { _0: "remaining", _1: 0 }, { _0: "transfer", _1: false }, { _0: "queued", _1: false }, { _0: "completed", _1: 0 }], 7));
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$7]);
  };
  v_start_lots.val = _p$3;
  const _p$4 = (v_visits, v_lots, v_dt) => {
    const _p$5 = (v_lot) => _M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "distance");
    const v_previous = _M0FP36vectie14moontown_2dweb6bridge4call(v_lots, "map", [_p$5]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_lots, "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_2118 = _bind$3[_];
        _L: {
          const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_2118, "0");
          const v_lot = _M0FP36vectie14moontown_2dweb6bridge3get(item_2118, "1");
          const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "transfer"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
            _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "local", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_dwell.val, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "local"), v_dt)]));
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "local"), v_dwell.val, "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
              break _L;
            }
            const _p$8 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "index"), 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_visits, "length")));
            const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(v_visits, _M0FP36vectie14moontown_2dweb6bridge4text(_p$8));
            const _tmp$2 = v_mod.val;
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_next, "stop")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "distance"));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "remaining", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$9]));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "transfer", true);
          }
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _p$7 = (_v__, v_j) => {
            const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_i, v_j);
            return _p$8;
          };
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(v_previous, "filter", [_p$7]);
          const _p$8 = (v_other) => {
            const _tmp$5 = v_mod.val;
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_other) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)));
            return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$9]);
          };
          const v_gap = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$8])])]));
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "remaining");
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_speed.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_dt);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_gap) - _M0FP36vectie14moontown_2dweb6bridge6number(v_clearance.val);
          const v_moved = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "min", [_tmp$6, _p$9, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [0, _p$10])]);
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_moved, 0.01, "<");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "queued", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$11, () => {
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "remaining"), 0.02, ">");
            return _p$12;
          }));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "distance", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mod.val, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "distance"), v_moved)]));
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "remaining")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_moved);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "remaining", _p$12);
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "remaining"), 1e-07, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
            break _L;
          }
          const _p$14 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "index"), 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_visits, "length")));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "index", _p$14);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "distance", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_visits, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "index"))), "stop"));
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "index"), 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
            _M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "completed");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "completed", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "completed"), 1));
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "local", 0);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "transfer", false);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_lot, "queued", false);
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_tick_routes.val = _p$4;
  const _p$5 = (v_visits, v_lot) => {
    const v_visit = _M0FP36vectie14moontown_2dweb6bridge3get(v_visits, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "index")));
    const _p$6 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "index"), 1)), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_visits, "length")));
    const v_next_index = _p$6;
    const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(v_visits, _M0FP36vectie14moontown_2dweb6bridge4text(v_next_index));
    const v_pose = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail_position.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "distance")]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "id");
    const _p$7 = "PK-11";
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$7);
    const v_packing = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$8, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "transfer"));
    const v_packages = _M0FP36vectie14moontown_2dweb6bridge11alternative(v_packing, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "id");
      const _p$9 = "FT-12";
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$9);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$10, () => {
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "transfer"));
        return _p$11;
      });
    });
    let v_lower;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "transfer"), () => v_packages))) {
      v_lower = 0;
    } else {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "local")) / _M0FP36vectie14moontown_2dweb6bridge6number(1.15);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dwell.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "local"));
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) / _M0FP36vectie14moontown_2dweb6bridge6number(1.15);
      v_lower = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "min", [_p$9, 1, _p$11]);
    }
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(2.4) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lower);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lower);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lower);
    const _p$12 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
    const _p$13 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
    const v_lowering = _M0FP36vectie14moontown_2dweb6bridge3add(0.27, _p$13);
    const _tmp$4 = v_mod.val;
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_next, "stop")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "stop"));
    const v_travel_distance = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$14]);
    let v_progress;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "transfer"))) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "remaining")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_travel_distance);
      const _p$16 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
      v_progress = _p$16;
    } else {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "local")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_dwell.val);
      v_progress = _p$15;
    }
    const object_3485 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3485, v_pose]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "step", _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "station"));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "operation", _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "operation"));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "destination", _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "transfer")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "label") : _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "label"));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "destinationIndex", _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "transfer")) ? v_next_index : _M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "index"));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "local", _M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "local"));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "transfer", _M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "transfer"));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "queued", _M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "queued"));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "lowering", v_lowering);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "packages", v_packages);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "empty", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_packages, () => {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_visit, "id");
      const _p$15 = "FT-12";
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$15);
      return _p$16;
    }));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "packageZ", _M0FP36vectie14moontown_2dweb6bridge5truth(v_packages) ? (_M0FP36vectie14moontown_2dweb6bridge5truth(v_packing) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [20, _M0FP36vectie14moontown_2dweb6bridge3get(v_pose, "z")]) : 20) : 12);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "index");
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress) * _M0FP36vectie14moontown_2dweb6bridge6number(0.92);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$15)) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_visits, "length"));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3485, "phase", _p$16);
    return object_3485;
  };
  v_route_view.val = _p$5;
  const _p$6 = (v_visits, v_lot, v_state) => {
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "transfer"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "remaining"), 1e-07, "<=");
      return _p$8;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge4list([]);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "packages"))) {
      return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([6.91, 1.38, _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "packageZ")]), _M0FP36vectie14moontown_2dweb6bridge4list([6.91, 1.38, 20])]);
    }
    const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(v_visits, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_state, "destinationIndex")));
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([40, _M0FP36vectie14moontown_2dweb6bridge3add(40, v_rail_width.val), _M0FP36vectie14moontown_2dweb6bridge3add(80, v_rail_width.val), v_circumference.val]);
    const _p$8 = (v_corner) => {
      const _tmp$2 = v_mod.val;
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_corner) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "distance"));
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$9]);
    };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$8]);
    const _p$9 = (v_distance) => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_distance, 1e-07, ">");
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$10, () => {
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "remaining")) - _M0FP36vectie14moontown_2dweb6bridge6number(1e-07);
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_distance, _p$11, "<");
        return _p$12;
      });
    };
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$9]);
    const _p$10 = (v_a, v_b) => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a) - _M0FP36vectie14moontown_2dweb6bridge6number(v_b);
      return _p$11;
    };
    const v_corners = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "sort", [_p$10]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([v_state]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$11 = (v_distance) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail_position.val, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_lot, "distance"), v_distance)]);
    const v_points = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_corners, "map", [_p$11])]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_rail_position.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_next, "stop")])])]));
    const _p$12 = (arg_0) => {
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "x");
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "z");
      return _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 4.42, v_z]);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_points, "map", [_p$12]);
  };
  v_remaining_transport_path.val = _p$6;
  const _p$7 = "晶圆准备";
  const _p$8 = "ST-01";
  const _p$9 = "晶圆入库";
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _p$9, 0]);
  const _p$10 = "WC-07";
  const _p$11 = "预清洗";
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _p$11, 1]);
  const _p$12 = "DP-02";
  const _p$13 = "器件薄膜沉积";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13, 1])])]);
  const _p$14 = "器件图形";
  const _p$15 = "CT-08";
  const _p$16 = "器件层涂胶与预烘";
  const _p$17 = "coat";
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, 0, _p$17]);
  const _p$18 = "LI-03";
  const _p$19 = "器件层曝光";
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19, 2]);
  const _p$20 = "CT-08";
  const _p$21 = "器件层烘烤与显影";
  const _p$22 = "develop";
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21, 2, _p$22]);
  const _p$23 = "ET-04";
  const _p$24 = "图形转移";
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, 2]);
  const _p$25 = "WC-07";
  const _p$26 = "去胶后清洗";
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, _p$26, 1]);
  const _p$27 = "IN-05";
  const _p$28 = "刻蚀后量测";
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, 1])])]);
  const _p$29 = "掺杂窗口";
  const _p$30 = "CT-08";
  const _p$31 = "注入掩模涂胶与预烘";
  const _p$32 = "coat";
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31, 0, _p$32]);
  const _p$33 = "LI-03";
  const _p$34 = "注入掩模曝光";
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34, 2]);
  const _p$35 = "CT-08";
  const _p$36 = "注入掩模烘烤与显影";
  const _p$37 = "develop";
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36, 2, _p$37]);
  const _p$38 = "IM-09";
  const _p$39 = "掩模离子注入";
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$38, _p$39, 2]);
  const _p$40 = "WC-07";
  const _p$41 = "注入后去胶与清洗";
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _tmp$11, _tmp$12, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, _p$41, 1])])]);
  const _p$42 = "互连与平坦化";
  const _p$43 = "DP-02";
  const _p$44 = "互连薄膜沉积";
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, _p$44, 1]);
  const _p$45 = "CP-10";
  const _p$46 = "平坦化与抛后清洗";
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, _p$46, 1]);
  const _p$47 = "IN-05";
  const _p$48 = "平坦化量测";
  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, _p$48, 1])])]);
  const _p$49 = "测试与封装";
  const _p$50 = "TE-06";
  const _p$51 = "晶圆探针测试";
  const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _p$51, 2]);
  const _p$52 = "PK-11";
  const _p$53 = "划片贴装与封装";
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53, 1]);
  const _p$54 = "FT-12";
  const _p$55 = "成品测试";
  v_itinerary.val = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$9, _tmp$14, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([_p$49, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55, 1])])])]);
  v_end.val = 20;
  v_rail_width.val = 8.4;
  const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_rail_width.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
  v_circumference.val = _M0FP36vectie14moontown_2dweb6bridge3add(80, _p$56);
  v_dwell.val = 6;
  v_clearance.val = 1.9;
  v_speed.val = 6;
  const _p$57 = (v_value) => {
    const _p$58 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_value), _M0FP36vectie14moontown_2dweb6bridge6number(v_circumference.val));
    const _p$59 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$58, v_circumference.val)), _M0FP36vectie14moontown_2dweb6bridge6number(v_circumference.val));
    return _p$59;
  };
  v_mod.val = _p$57;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "railPosition", _1: v_rail_position.val }, { _0: "makeRoute", _1: v_make_route.val }, { _0: "startLots", _1: v_start_lots.val }, { _0: "tickRoutes", _1: v_tick_routes.val }, { _0: "routeView", _1: v_route_view.val }, { _0: "remainingTransportPath", _1: v_remaining_transport_path.val }], 6));
}

const townModule = _M0FP36vectie14moontown_2dweb14fab__route__js10initialize({});
export const railPosition = townModule["railPosition"];
export const makeRoute = townModule["makeRoute"];
export const startLots = townModule["startLots"];
export const tickRoutes = townModule["tickRoutes"];
export const routeView = townModule["routeView"];
export const remainingTransportPath = townModule["remainingTransportPath"];
