// Generated from src/ui/town-web/scene_life_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./street-motion.js"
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
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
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
function _M0FP36vectie14moontown_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(item) ? item : f();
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
function _M0FP36vectie14moontown_2dweb6bridge8variadic(f) {
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Proxy");
  const _p = (_discard_, _discard_$2, args) => _M0FP36vectie14moontown_2dweb6bridge6invoke(f, [args]);
  return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [f, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "apply", _1: _p }], 1))]);
}
function _M0FP36vectie14moontown_2dweb15scene__life__js10initialize(bindings) {
  const v_mobile_study = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_model_roads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_street_life = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_run_street = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fixture_lights = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_study) => {
    const v_parts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v_parts.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_study, "parts");
    const v_keep = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_i = 0;
    let first_261 = true;
    while (true) {
      if (first_261) {
        first_261 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$2 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_parts.val, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
        break;
      }
      const v_p = _M0FP36vectie14moontown_2dweb6bridge3get(v_parts.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
      const v_group = _M0FP36vectie14moontown_2dweb6bridge4call(v_parts.val, "slice", [v_i, _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 7)]);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "kind");
      const _p$3 = "box";
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$3);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$4, () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "layer");
        const _p$5 = "context";
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$5);
        return _p$6;
      }), () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "scale");
        const _p$5 = ",";
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "join", [_p$5]);
        const _p$6 = "4.4,0.85,1.9";
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$6);
        return _p$7;
      }), () => {
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "length"), 7);
        return _p$5;
      }), () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "material");
        const _p$5 = "glass";
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$5);
        return _p$6;
      }), () => {
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, _M0FP36vectie14moontown_2dweb6bridge4text(2)), "material"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "material"));
        return _p$5;
      }), () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "slice", [3]);
        const _p$5 = (v_x) => {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_x, "material");
          const _p$6 = "rubber";
          const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$6);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => {
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_x, "layer");
            const _p$8 = "context";
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$8);
            return _p$9;
          });
        };
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "every", [_p$5]);
      }))) {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 6);
        v_i;
        continue;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_keep, "push", [v_p]);
      continue;
    }
    const object_598 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_598, v_study]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_598, "parts", v_keep);
    return object_598;
  };
  v_mobile_study.val = _p;
  const _p$2 = (v_study) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_study, "parts");
    const _p$3 = (v_p) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "material");
      const _p$4 = "asphalt";
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$4);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "kind");
        const _p$6 = "box";
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$6);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "kind");
          const _p$8 = "profile";
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$8);
          return _p$9;
        });
      });
    };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "filter", [_p$3]);
    const _p$4 = (v_v, v_i) => {
      const v_points = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const group_771 = _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "position");
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_771, "0");
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_771, "1");
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(group_771, "2");
      const group_790 = _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "scale");
      const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(group_790, "0");
      const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(group_790, "1");
      const v_d = _M0FP36vectie14moontown_2dweb6bridge3get(group_790, "2");
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
      const v_signal = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$5, () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_study, "id");
        const _p$6 = "bridge";
        const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "includes", [_p$6]));
        return _p$7;
      });
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "kind");
      const _p$6 = "box";
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$6);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_w, v_d, ">");
        const v_horiz = _p$8;
        let _tmp$4;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_horiz)) {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$10 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, v_z]);
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$11), v_z])]);
        } else {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$10 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _p$10]);
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$11)])]);
        }
        const _tmp$5 = { _0: "p", _1: _tmp$4 };
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$9) }, { _0: "w", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_w, v_d]) }, { _0: "signal", _1: v_signal }, { _0: "poles", _1: false }], 5));
      }
      v_points.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_v, "points");
      const v_n = _M0FP36vectie14moontown_2dweb6bridge3get(v_points.val, "length");
      const v_centres = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      let v_j = 0;
      let first_1144 = true;
      while (true) {
        if (first_1144) {
          first_1144 = false;
        } else {
          v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
          v_j;
        }
        const _tmp$4 = v_j;
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_n) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$4, _p$8, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
          break;
        }
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_points.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_j));
        const _tmp$5 = v_points.val;
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_n) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) - _M0FP36vectie14moontown_2dweb6bridge6number(v_j);
        const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4text(_p$11));
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0)))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$12);
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1)))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_centres, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$13)])]);
        continue;
      }
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_points.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _tmp$6 = v_points.val;
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_n) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$9 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$6, _M0FP36vectie14moontown_2dweb6bridge4text(_p$8)), _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_points.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const _tmp$8 = v_points.val;
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_n) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$11 = _tmp$7 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$8, _M0FP36vectie14moontown_2dweb6bridge4text(_p$10)), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      const v_width = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "hypot", [_p$9, _p$11]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "p", _1: v_centres }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_y, v_h) }, { _0: "w", _1: v_width }, { _0: "signal", _1: v_signal }, { _0: "poles", _1: false }], 5));
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$4]);
  };
  v_model_roads.val = _p$2;
  const _p$3 = (v_roads, arg_1) => {
    const group_1463 = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
    const v_surface = _M0FP36vectie14moontown_2dweb6bridge9defaulted(_M0FP36vectie14moontown_2dweb6bridge3get(group_1463, "surface"), () => false);
    const v_sim = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_matrix = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ribbon = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_signal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cars = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_windows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_wheels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_heads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_tails = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_c = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_draw = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$4 = (v_l, v_left, v_right, v_y, v_to) => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_l, "p");
      const _p$5 = (v_p, v_i) => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_l, "p");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", [0, _p$6])));
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_l, "p");
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, "p"), "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "min", [_p$7, _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)])));
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const v_len = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "hypot", [_p$8, _p$9]), () => 1);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
        const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(_p$10);
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(v_len);
        const v_nx = _p$12;
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) / _M0FP36vectie14moontown_2dweb6bridge6number(v_len);
        const v_nz = _p$14;
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nx) * _M0FP36vectie14moontown_2dweb6bridge6number(v_left);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$15);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nz) * _M0FP36vectie14moontown_2dweb6bridge6number(v_left);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$16)]);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nx) * _M0FP36vectie14moontown_2dweb6bridge6number(v_right);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$17);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nz) * _M0FP36vectie14moontown_2dweb6bridge6number(v_right);
        return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$18)])]);
      };
      const v_verts = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$5]);
      let v_i = 1;
      let first_2615 = true;
      while (true) {
        if (first_2615) {
          first_2615 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_verts, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
          break;
        }
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const group_2653 = _M0FP36vectie14moontown_2dweb6bridge3get(v_verts, _M0FP36vectie14moontown_2dweb6bridge4text(_p$7));
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(group_2653, "0");
        const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(group_2653, "1");
        const group_2670 = _M0FP36vectie14moontown_2dweb6bridge3get(v_verts, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
        const v_c$2 = _M0FP36vectie14moontown_2dweb6bridge3get(group_2670, "0");
        const v_d = _M0FP36vectie14moontown_2dweb6bridge3get(group_2670, "1");
        _M0FP36vectie14moontown_2dweb6bridge4call(v_to, "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_a]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_b]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_c$2]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_c$2]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_b]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_d])]));
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_ribbon.val = _p$4;
    const _p$5 = (v_dt) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_sim.val, "step", [v_dt]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_sim.val, "actors"), "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_5815 = _bind$3[_];
          const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_5815, "0");
          const v_car = _M0FP36vectie14moontown_2dweb6bridge3get(item_5815, "1");
          const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_p = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "sample"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_car, "travel"), _M0FP36vectie14moontown_2dweb6bridge3get(v_car, "d"), _M0FP36vectie14moontown_2dweb6bridge3get(v_car, "side")]);
          const v_yaw = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dz"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dx")]);
          v_y.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_car, "road"), "y"), () => {
            const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
            return _p$6;
          });
          let v_k;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_car, "road"), "closed"))) {
            v_k = 1;
          } else {
            const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_car, "d")) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_car, "travel"), "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_car, "d"));
            const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
            v_k = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "min", [1, _p$6, _p$8]);
          }
          const _p$6 = (v_o, v_id, v_along, v_side, v_h, v_w, v_v, v_d) => {
            const _tmp$2 = v_matrix.val;
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x");
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dx")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_along);
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
            const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dz")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
            const _p$9 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$8);
            const _p$10 = _tmp$4 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$9);
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$10);
            const _tmp$7 = v_y.val;
            const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$11);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z");
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dz")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_along);
            const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dx")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
            const _p$14 = _tmp$10 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$12, _p$13));
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$14);
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_v) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
            const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(v_k);
            return _M0FP36vectie14moontown_2dweb6bridge4call(v_o, "setMatrixAt", [v_id, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$6, _tmp$8, _tmp$11, _p$15, _p$16, _p$17, v_yaw])]);
          };
          const v_at = _p$6;
          const _tmp$2 = v_cars.val;
          const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [_tmp$2, _p$7, 0, 0, 0.7, 4.25, 0.73, 1.77]);
          const _tmp$3 = v_windows.val;
          const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [_tmp$3, v_i, _p$8, 0, 1.19, 2.52, 0.53, 1.58]);
          const _tmp$4 = v_cars.val;
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$9, 1);
          const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [_tmp$4, _tmp$5, _p$10, 0, 1.48, 2.1, 0.11, 1.53]);
          let v_j = 0;
          let first_6284 = true;
          while (true) {
            if (first_6284) {
              first_6284 = false;
            } else {
              v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
              v_j;
            }
            const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, 2, "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
              break;
            }
            let v_side;
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_j)) {
              v_side = 1;
            } else {
              const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
              v_side = _p$12;
            }
            const _tmp$6 = v_wheels.val;
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$12, v_j);
            const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(1.24);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [_tmp$6, _tmp$7, _p$13, 0, 0.36, 0.68, 0.47, 1.84]);
            const _tmp$8 = v_heads.val;
            const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$14, v_j);
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.6);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [_tmp$8, _tmp$9, 2.13, _p$15, 0.78, 0.08, 0.19, 0.38]);
            const _tmp$10 = v_tails.val;
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, v_j);
            const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.13);
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [_tmp$10, _tmp$11, _p$17, _p$18, 0.83, 0.08, 0.16, 0.32]);
            continue;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_cars.val, v_windows.val, v_wheels.val, v_heads.val, v_tails.val]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$5) {
          const item_6467 = _bind$6[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(item_6467, "instanceMatrix"), "needsUpdate", true);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_signal.val, "color"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_sim.val, "red")) ? 15364694 : 8769439]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_draw.val = _p$5;
    const v_root = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Group"), []);
    const _p$6 = "street-life";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_root, "name", _p$6);
    v_sim.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "traffic"), [v_roads]);
    const v_obj = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Object3D"), []);
    const v_items = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_owned = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_materials = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$7 = (v_c$2) => {
      const v_m = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_c$2 }, { _0: "roughness", _1: 0.82 }], 2))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_materials, "push", [v_m]);
      return v_m;
    };
    const v_standard = _p$7;
    const _p$8 = (v_c$2) => {
      const v_m = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_c$2 }], 1))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_materials, "push", [v_m]);
      return v_m;
    };
    const v_basic = _p$8;
    const _p$9 = (v_x, v_y, v_z, v_w, v_h, v_d, arg_6) => {
      const v_angle = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => 0);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_obj, "position"), "set", [v_x, v_y, v_z]);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_obj, "rotation");
      const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_angle);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "set", [0, _p$10, 0]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_obj, "scale"), "set", [v_w, v_h, v_d]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_obj, "updateMatrix", []);
      return _M0FP36vectie14moontown_2dweb6bridge3get(v_obj, "matrix");
    };
    v_matrix.val = _p$9;
    const _p$10 = (all_args) => {
      const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(all_args, "0");
      const v_color = _M0FP36vectie14moontown_2dweb6bridge3get(all_args, "1");
      const v_args = _M0FP36vectie14moontown_2dweb6bridge4call(all_args, "slice", [2]);
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_items, "has", [v_key]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_items, "set", [v_key, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_color }, { _0: "a", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 2))]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_items, "get", [v_key]), "a"), "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_matrix.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_args])])), "clone", [])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_add = _M0FP36vectie14moontown_2dweb6bridge8variadic(_p$10);
    const _p$11 = (v_g, v_m, v_n) => {
      const v_o = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "InstancedMesh"), [v_g, v_m, v_n]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_o, "frustumCulled", false);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "add", [v_o]);
      return v_o;
    };
    const v_batch = _p$11;
    const v_lamps = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_signals = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_positions = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "road", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "walk", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 2));
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_roads);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_2729 = _bind$3[_];
        _L: {
          const v_w = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_l = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "lane"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_2729, "p")]);
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, "p"), "length"), 2, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
            break _L;
          }
          v_w.val = _M0FP36vectie14moontown_2dweb6bridge3get(item_2729, "w");
          v_y.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(item_2729, "y"), () => {
            const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
            return _p$13;
          });
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_surface)) {
            const _tmp$2 = v_ribbon.val;
            const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_w.val);
            const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_l, _p$14, _p$15, v_y.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_positions, "road")]);
            const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 1]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$3 = 0;
            while (true) {
              const _$2 = _tmp$3;
              if (_$2 < _bind$5) {
                const item_2880 = _bind$6[_$2];
                const _tmp$4 = v_ribbon.val;
                const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2880);
                const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                const _p$18 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
                const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2880);
                const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                const _p$20 = _tmp$6 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$19, 1.3));
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_l, _p$18, _p$20, _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 0.08), _M0FP36vectie14moontown_2dweb6bridge3get(v_positions, "walk")]);
                _tmp$3 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(item_2729, "dir"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$17, () => {
              const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_w.val, 5.5, ">=");
              return _p$18;
            }))) {
              let v_t = 5;
              let first_2987 = true;
              while (true) {
                if (first_2987) {
                  first_2987 = false;
                } else {
                  v_t = _M0FP36vectie14moontown_2dweb6bridge3add(v_t, 11);
                  v_t;
                }
                const _tmp$4 = v_t;
                const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(3);
                const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$4, _p$18, "<");
                if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
                  break;
                }
                const v_p = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "sample"), [v_l, v_t]);
                const _p$20 = "stripe";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$20, 14800298, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 0.025), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z"), 3, 0.035, 0.16, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dz"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dx")])]);
                continue;
              }
            }
          }
          const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_2729, "poles"), false);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
            let v_d = 15;
            let first_3136 = true;
            while (true) {
              if (first_3136) {
                first_3136 = false;
              } else {
                v_d = _M0FP36vectie14moontown_2dweb6bridge3add(v_d, 36);
                v_d;
              }
              const _tmp$2 = v_d;
              const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(5);
              const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$2, _p$14, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
                break;
              }
              const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "sample");
              const _tmp$4 = v_d;
              const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const v_p = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_l, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, 0.72)]);
              const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "sample");
              const _tmp$6 = v_d;
              const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) - _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
              const v_q = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_l, _tmp$6, _p$18]);
              const v_a = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dz"), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "dx")]);
              const _p$19 = "pole";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$19, 4676439, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 2.7), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z"), 0.18, 5.4, 0.18]);
              const _p$20 = "pole";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$20, 4676439, _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "x"), _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 5.45), _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "z"), 0.18, 0.15, 1.9, v_a]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_lamps, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_q, "x"), _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 5.34), _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "z"), v_a])]);
              continue;
            }
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(item_2729, "signal"), () => {
            const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, "length"), 24, ">");
            return _p$14;
          }))) {
            const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_l, "length")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.54);
            const v_d = _p$14;
            const v_at = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "sample"), [v_l, v_d]);
            const v_yaw = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb6bridge3get(v_at, "dz"), _M0FP36vectie14moontown_2dweb6bridge3get(v_at, "dx")]);
            const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_w.val);
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            let v_z = _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, 0.55);
            let first_3484 = true;
            while (true) {
              if (first_3484) {
                first_3484 = false;
              } else {
                v_z = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 1);
                v_z;
              }
              const _tmp$2 = v_z;
              const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) - _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
              const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$2, _p$18, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
                break;
              }
              const v_p = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "sample"), [v_l, v_d, v_z]);
              const _p$20 = "cross";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$20, 14605255, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 0.11), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z"), 2.4, 0.025, 0.46, v_yaw]);
              continue;
            }
            const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$17, 1]));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$2 = 0;
            while (true) {
              const _$2 = _tmp$2;
              if (_$2 < _bind$5) {
                const item_3597 = _bind$6[_$2];
                const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "sample");
                const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
                const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3597) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
                const _p$19 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
                const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3597);
                const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                const _p$21 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$20, 0.5));
                const v_p = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_l, _p$19, _p$21]);
                const _p$22 = "pole";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$22, 4676439, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 1.55), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z"), 0.17, 3.1, 0.17]);
                const _p$23 = "signal";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add, [_p$23, 2766904, _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"), _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 3), _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z"), 0.45, 0.83, 0.45]);
                const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "x"));
                const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(0.23) * _M0FP36vectie14moontown_2dweb6bridge6number(item_3597);
                const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_at, "dx"));
                const _p$26 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$25);
                const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, 3.09);
                const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "z"));
                const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.23) * _M0FP36vectie14moontown_2dweb6bridge6number(item_3597);
                const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_at, "dz"));
                const _p$29 = _tmp$8 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_signals, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _tmp$7, _p$29])]);
                _tmp$2 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          }
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_positions]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const item_3825 = _bind$6[_];
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_3825, "0");
        const v_v = _M0FP36vectie14moontown_2dweb6bridge3get(item_3825, "1");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "length"))) {
          const v_g = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "BufferGeometry"), []);
          const _p$12 = "position";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "setAttribute", [_p$12, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Float32BufferAttribute"), [v_v, 3])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "computeVertexNormals", []);
          let _tmp$3;
          const _p$13 = "road";
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$13);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
            _tmp$3 = 6911604;
          } else {
            _tmp$3 = 12171687;
          }
          const v_m = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_standard, [_tmp$3]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_m, "side", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "DoubleSide"));
          const v_o = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Mesh"), [v_g, v_m]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_o, "receiveShadow", true);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "add", [v_o]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_owned, "push", [v_g]);
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_items, "values", []));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$8) {
        const item_4144 = _bind$9[_];
        const v_color = _M0FP36vectie14moontown_2dweb6bridge3get(item_4144, "color");
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(item_4144, "a");
        const v_o = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch, [v_box.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_standard, [v_color]), _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "length")]);
        const _p$12 = (v_m, v_i) => _M0FP36vectie14moontown_2dweb6bridge4call(v_o, "setMatrixAt", [v_i, v_m]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_a, "forEach", [_p$12]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_total = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sim.val, "actors"), "length");
    const v_coat = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_standard, [16777215]);
    const v_glass = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_standard, [4283233]);
    const v_rubber = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_standard, [3227200]);
    const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_basic, [16770218]);
    const v_tail = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_basic, [13329222]);
    const v_bulb = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_basic, [16771504]);
    v_signal.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_basic, [8769439]);
    const _tmp$4 = v_box.val;
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_total) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    v_cars.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch, [_tmp$4, v_coat, _p$12]);
    v_windows.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch, [v_box.val, v_glass, v_total]);
    const _tmp$5 = v_box.val;
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_total) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    v_wheels.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch, [_tmp$5, v_rubber, _p$13]);
    const _tmp$6 = v_box.val;
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_total) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    v_heads.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch, [_tmp$6, v_head, _p$14]);
    const _tmp$7 = v_box.val;
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_total) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    v_tails.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch, [_tmp$7, v_tail, _p$15]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([12873044, 15328202, 5667201, 9350044, 11836002, 11123396]);
    const _p$16 = (v_c$2) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Color"), [v_c$2]);
    const v_colors = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$16]);
    const v_lights = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch, [v_box.val, v_bulb, _M0FP36vectie14moontown_2dweb6bridge3get(v_lamps, "length")]);
    const _p$17 = (arg_0, v_i) => {
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "2");
      const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "3");
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_lights, "setMatrixAt", [v_i, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_matrix.val, [v_x, v_y, v_z, 0.55, 0.13, 0.85, v_a])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_lamps, "forEach", [_p$17]);
    const v_indicators = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch, [v_box.val, v_signal.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_signals, "length")]);
    const _p$18 = (arg_0, v_i) => {
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "2");
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_indicators, "setMatrixAt", [v_i, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_matrix.val, [v_x, v_y, v_z, 0.18, 0.2, 0.18])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_signals, "forEach", [_p$18]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$19 = "canvas";
    v_c.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "createElement", [_p$19]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_c.val, "width", _M0FP36vectie14moontown_2dweb6bridge3put(v_c.val, "height", 48));
    const _tmp$10 = v_c.val;
    const _p$20 = "2d";
    const v_ctx = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "getContext", [_p$20]);
    const v_grad = _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "createRadialGradient", [24, 24, 0, 24, 24, 24]);
    const _p$21 = "rgba(255,221,147,.48)";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_grad, "addColorStop", [0, _p$21]);
    const _p$22 = "rgba(255,217,136,.23)";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_grad, "addColorStop", [0.5, _p$22]);
    const _p$23 = "rgba(255,220,155,0)";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_grad, "addColorStop", [1, _p$23]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", v_grad);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [0, 0, 48, 48]);
    const v_tex = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "CanvasTexture"), [v_c.val]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "MeshBasicMaterial");
    const _tmp$12 = { _0: "map", _1: v_tex };
    const _tmp$13 = { _0: "transparent", _1: true };
    const _tmp$14 = { _0: "depthWrite", _1: false };
    const _tmp$15 = { _0: "polygonOffset", _1: true };
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_pool_mat = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$11, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, _tmp$15, { _0: "polygonOffsetFactor", _1: _p$24 }], 5))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_materials, "push", [v_pool_mat]);
    const v_flat = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "PlaneGeometry"), [1, 1]);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_flat, "rotateX", [_p$26]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_owned, "push", [v_flat]);
    const v_pool = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch, [v_flat, v_pool_mat, _M0FP36vectie14moontown_2dweb6bridge3get(v_lamps, "length")]);
    const _p$27 = (arg_0, v_i) => {
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "2");
      const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "3");
      const _tmp$16 = v_matrix.val;
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(5.13);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_pool, "setMatrixAt", [v_i, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_x, _p$28, v_z, 9, 1, 7, v_a])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_lamps, "forEach", [_p$27]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sim.val, "actors");
    const _p$28 = (v_a, v_i) => {
      const _tmp$17 = v_cars.val;
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "setColorAt", [_p$29, _M0FP36vectie14moontown_2dweb6bridge3get(v_colors, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "color")))]);
      const _tmp$18 = v_cars.val;
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "setColorAt", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$30, 1), _M0FP36vectie14moontown_2dweb6bridge3get(v_colors, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "color")))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "forEach", [_p$28]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw.val, [0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pool, "visible", false);
    const _tmp$17 = { _0: "root", _1: v_root };
    const _tmp$18 = { _0: "count", _1: v_total };
    const _tmp$19 = { _0: "draw", _1: v_draw.val };
    const _p$29 = (v_on) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pool, "visible", v_on);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_head, "color"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_on) ? 16772031 : 14735802]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_bulb, "color"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_on) ? 16770467 : 15197644]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$20 = { _0: "night", _1: _p$29 };
    const _p$30 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "removeFromParent", []);
      const _p$31 = (v_o) => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "isInstancedMesh"))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_o, "dispose", []);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "traverse", [_p$31]);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_materials);
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$21 = 0;
      while (true) {
        const _ = _tmp$21;
        if (_ < _bind$11) {
          const item_6855 = _bind$12[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(item_6855, "dispose", []);
          _tmp$21 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_owned);
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$22 = 0;
      while (true) {
        const _ = _tmp$22;
        if (_ < _bind$14) {
          const item_6892 = _bind$15[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(item_6892, "dispose", []);
          _tmp$22 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_tex, "dispose", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, _tmp$20, { _0: "dispose", _1: _p$30 }], 5));
  };
  v_street_life.val = _p$3;
  const _p$4 = (v_life, v_canvas, v_paint, arg_3) => {
    const v_visible = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => {
      const _p$5 = () => true;
      return _p$5;
    });
    const v_timer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_last = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_active = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_wake = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$5 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("cancelAnimationFrame"), [v_timer.val]);
      v_timer.val = 0;
      v_timer.val;
      v_last.val = 0;
      v_last.val;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active.val, []))) {
        v_timer.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_step.val]);
        v_timer.val;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_wake.val = _p$5;
    const _p$6 = () => {
      v_timer.val = 0;
      v_timer.val;
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_active.val, []));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_t = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("performance"), "now", []);
      let _tmp;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_last.val)) {
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(v_last.val);
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(1000);
        _tmp = _p$9;
      } else {
        _tmp = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_life, "draw", [_tmp]);
      v_last.val = v_t;
      v_last.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint, []);
      v_timer.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_step.val]);
      v_timer.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_step.val = _p$6;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
    const _p$7 = "(prefers-reduced-motion: reduce)";
    const v_media = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$7]);
    const v_in_view = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(true);
    v_timer.val = 0;
    v_last.val = 0;
    const v_paused = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _p$8 = () => {
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_paused.val);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$9, () => {
        const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_media, "matches"));
        return _p$10;
      }), () => {
        const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
        return _p$10;
      }), () => v_in_view.val), () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_visible, [])), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_life, "count"));
    };
    v_active.val = _p$8;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("IntersectionObserver");
    const _p$9 = (v_es) => {
      v_in_view.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_es, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "isIntersecting");
      v_in_view.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wake.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_ob = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$9]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ob, "observe", [v_canvas]);
    const _p$10 = "change";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_media, "addEventListener", [_p$10, v_wake.val]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "visibilitychange";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "addEventListener", [_p$11, v_wake.val]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wake.val, []);
    const _tmp$4 = { _0: "wake", _1: v_wake.val };
    const _p$12 = (v_on) => {
      v_paused.val = v_on;
      v_paused.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wake.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$5 = { _0: "pause", _1: _p$12 };
    const _p$13 = () => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("cancelAnimationFrame"), [v_timer.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ob, "disconnect", []);
      const _p$14 = "change";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_media, "removeEventListener", [_p$14, v_wake.val]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$15 = "visibilitychange";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "removeEventListener", [_p$15, v_wake.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_life, "dispose", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "dispose", _1: _p$13 }], 3));
  };
  v_run_street.val = _p$4;
  const _p$5 = (v_study, v_model) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_study, "parts");
    const _p$6 = (v_p) => {
      const _p$7 = "lamp";
      const _p$8 = "screen";
      const _p$9 = "led";
      const _p$10 = "trimLight";
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8, _p$9, _p$10]), "includes", [_M0FP36vectie14moontown_2dweb6bridge3get(v_p, "material")]), () => {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_p, "kind");
        const _p$11 = "beam";
        const _p$12 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$11);
        return _p$12;
      });
    };
    const v_fixtures = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "filter", [_p$6]);
    const v_group = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_model, "root"), "add", [v_group]);
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_fixtures, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$7, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_study, "id");
      const _p$8 = "board";
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$8);
      return _p$9;
    }))) {
      const v_d = _M0FP36vectie14moontown_2dweb6bridge3get(v_study, "span");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "PointLight");
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) * _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_light = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [16181195, _p$9, _p$10, 2]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_light, "position");
      const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_d);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) * _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "set", [_p$12, _p$13, _p$14]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "add", [v_light]);
    }
    const v_picks = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_fixtures);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_8510 = _bind$3[_];
        const _p$8 = (v_q) => {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_q, "position");
          const _p$9 = (v_n, v_i) => {
            const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_n) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_8510, "position"), _M0FP36vectie14moontown_2dweb6bridge4text(v_i)));
            return _p$10;
          };
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "hypot", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$9])])]));
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_study, "span")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$6, _p$10, ">");
          return _p$11;
        };
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_picks, "every", [_p$8]))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_picks, "push", [item_8510]);
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_picks, "length"), 3);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
            break;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_picks);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const item_8667 = _bind$6[_];
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_study, "span")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const v_d = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "min", [11, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [0.035, _p$8])]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "PointLight");
        let _tmp$7;
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(item_8667, "material");
        const _p$9 = "lamp";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$9);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          _tmp$7 = 16767902;
        } else {
          _tmp$7 = 11328979;
        }
        const _tmp$9 = _tmp$7;
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(v_d);
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const v_light = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_tmp$9, _p$12, v_d, 2]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_light, "position"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(item_8667, "position")]);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_light, "position");
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_light, "position"), "y"));
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(0.025);
        const _p$14 = _tmp$11 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "min", [0.12, _p$13]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "y", _p$14);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "add", [v_light]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_group;
  };
  v_fixture_lights.val = _p$5;
  v_box.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "T"), "BoxGeometry"), [1, 1, 1]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "mobileStudy", _1: v_mobile_study.val }, { _0: "modelRoads", _1: v_model_roads.val }, { _0: "streetLife", _1: v_street_life.val }, { _0: "runStreet", _1: v_run_street.val }, { _0: "fixtureLights", _1: v_fixture_lights.val }], 5));
}

const townModule = _M0FP36vectie14moontown_2dweb15scene__life__js10initialize({"T": townImport0, "lane": townImport1["lane"], "sample": townImport1["sample"], "traffic": townImport1["traffic"]});
export const mobileStudy = townModule["mobileStudy"];
export const modelRoads = townModule["modelRoads"];
export const streetLife = townModule["streetLife"];
export const runStreet = townModule["runStreet"];
export const fixtureLights = townModule["fixtureLights"];
