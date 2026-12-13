// Generated from src/ui/town-web/fab_facilities_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb6bridge7entries(item) {
  const items = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [item]);
  const _p$2 = _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGiE(items, "length");
  if (_p$2 <= 0) {
    return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  } else {
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$4);
        _p$3.buf[_p$4] = _p$5;
        _tmp = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$3;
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
    const _p$2 = `${_M0FP36vectie14moontown_2dweb6bridge4text(a)}${_M0FP36vectie14moontown_2dweb6bridge4text(b)}`;
    return _p$2;
  } else {
    const _p$2 = _M0FP36vectie14moontown_2dweb6bridge6number(a) + _M0FP36vectie14moontown_2dweb6bridge6number(b);
    return _p$2;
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
function _M0FP36vectie14moontown_2dweb19fab__facilities__js10initialize(bindings) {
  const v_systems = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_panel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_plate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_charcoal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_teal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_blue = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rust = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_amber = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tracer_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_facilities = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (arg_0) => {
    const v_box = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "box");
    const v_drum = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "drum");
    const v_group_at = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "groupAt");
    const v_link = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "link");
    const v_sign = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "sign");
    const v_batch_boxes = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "batchBoxes");
    const v_root = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_levels = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_level = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_overlay = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_active = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_tick = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$3 = (v_id, v_y, v_label) => {
      const v_name = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_level$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at, [v_root.val, 0, v_y, 0]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_level$2, "name", v_label);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_levels.val, "set", [v_id, v_level$2]);
      const _tmp = v_plate.val;
      const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_level$2, _tmp, 0, _p$4, 0, 22.35, 0.36, 54.3]);
      const _tmp$2 = v_panel.val;
      const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(26.93);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_level$2, _tmp$2, 0, 1.45, _p$5, 22, 0.26, 0.24]);
      const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(10.6);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, 10.6]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$2) {
          const item_1263 = _bind$3[_];
          const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(26);
          const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(13);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, _p$8, 0, 13, 26]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$4 = 0;
          while (true) {
            const _$2 = _tmp$4;
            if (_$2 < _bind$5) {
              const item_1299 = _bind$6[_$2];
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_level$2, v_frame.val, item_1263, 1.41, item_1299, 0.24, 2.78, 0.24]);
              _tmp$4 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_level$2, v_frame.val, item_1263, 2.77, 0, 0.19, 0.14, 54]);
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      v_name.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at, [v_level$2, 0, 2.47, 26.85]);
      const _tmp$4 = v_name.val;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(v_id, "toUpperCase", []);
      const _p$7 = "#6aa49e";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sign, [_tmp$4, v_label, _tmp$5, _p$7, 0, 0, 0, 3.5]);
      return v_level$2;
    };
    v_level.val = _p$3;
    const _p$4 = (v_deck, v_id) => {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_levels.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_5906 = _bind$3[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_5906, "0");
          const v_object = _M0FP36vectie14moontown_2dweb6bridge3get(item_5906, "1");
          const _p$5 = "stack";
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_deck, _p$5);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_object, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$6, () => {
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_deck, v_key);
            return _p$7;
          }));
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_active.val);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$5) {
          const item_5986 = _bind$6[_];
          const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_5986, "0");
          const group_6001 = _M0FP36vectie14moontown_2dweb6bridge3get(item_5986, "1");
          const v_group = _M0FP36vectie14moontown_2dweb6bridge3get(group_6001, "group");
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, v_id);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_group, "visible", _p$5);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$3 = v_overlay.val;
      const _p$5 = "stack";
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_deck, _p$5);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_id])));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show.val = _p$4;
    const _p$5 = (v_time, v_id) => {
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge4call(v_active.val, "get", [v_id]);
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_entry);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_entry, "flows"));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_6181 = _bind$3[_];
          const v_curve = _M0FP36vectie14moontown_2dweb6bridge3get(item_6181, "curve");
          const v_dots = _M0FP36vectie14moontown_2dweb6bridge3get(item_6181, "dots");
          const v_distance = _M0FP36vectie14moontown_2dweb6bridge4call(v_curve, "getLength", []);
          const _p$7 = (v_dot, v_i) => {
            const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_time) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
            const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_dots, "length"));
            const _p$11 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$9, _p$10)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
            return _M0FP36vectie14moontown_2dweb6bridge4call(v_curve, "getPointAt", [_p$11, _M0FP36vectie14moontown_2dweb6bridge3get(v_dot, "position")]);
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(v_dots, "forEach", [_p$7]);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_tick.val = _p$5;
    v_root.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    const _tmp = v_root.val;
    const _p$6 = "Fab Facilities";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "name", _p$6);
    v_levels.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _tmp$2 = v_level.val;
    const _p$7 = "fan";
    const _p$8 = "风机与过滤";
    const v_fan = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$7, 5.2, _p$8]);
    const _tmp$3 = v_level.val;
    const _p$9 = "sub";
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.8);
    const _p$11 = "真空与排气";
    const v_sub = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$9, _p$10, _p$11]);
    const _tmp$4 = v_level.val;
    const _p$12 = "utility";
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(9.6);
    const _p$14 = "水务与配电";
    const v_utility = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$12, _p$13, _p$14]);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.6);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, 0, 7.6]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_1746 = _bind$3[_];
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(21);
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(12);
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(3);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17, _p$18, 6, 15, 24]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$5) {
            const item_1780 = _bind$6[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_fan, v_panel.val, item_1746, 0.27, item_1780, 3.25, 0.53, 2.7]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_fan, v_teal.val, item_1746, 0.57, item_1780, 2.92, 0.1, 2.31]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_fan, v_charcoal.val, _M0FP36vectie14moontown_2dweb6bridge3add(item_1746, 0.69), 0.73, item_1780, 0.58, 0.13]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_fan, v_plate.val, _M0FP36vectie14moontown_2dweb6bridge3add(item_1746, 0.69), 0.81, item_1780, 0.23, 0.08]);
            let v_i = 0;
            let first_2000 = true;
            while (true) {
              if (first_2000) {
                first_2000 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
                break;
              }
              const _tmp$7 = v_frame.val;
              const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1746) - _M0FP36vectie14moontown_2dweb6bridge6number(1.13);
              const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1780) - _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
              const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_fan, _tmp$7, _p$20, 0.63, _M0FP36vectie14moontown_2dweb6bridge3add(_p$21, _p$22), 0.84, 0.04, 0.057]);
              continue;
            }
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_fan, v_teal.val, item_1746, 1.37, 0, 1.33, 0.66, 51.8]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.5);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 6.5]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$5) {
        const item_2215 = _bind$6[_];
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(12);
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18, _p$19, 4, 12, 20]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$7 = 0;
        while (true) {
          const _$2 = _tmp$7;
          if (_$2 < _bind$8) {
            const item_2247 = _bind$9[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, v_frame.val, item_2215, 0.32, item_2247, 2.71, 0.16, 2.4]);
            const _tmp$8 = v_charcoal.val;
            const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2215) - _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, _tmp$8, _p$20, 0.68, item_2247, 0.97, 0.54, 1.75]);
            const _tmp$9 = v_frame.val;
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2215) - _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_sub, _tmp$9, _p$21, 0.98, _M0FP36vectie14moontown_2dweb6bridge3add(item_2247, 0.28), 0.45, 0.15]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, v_panel.val, _M0FP36vectie14moontown_2dweb6bridge3add(item_2215, 0.75), 1.04, item_2247, 0.98, 1.42, 1.33]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, v_rust.val, _M0FP36vectie14moontown_2dweb6bridge3add(item_2215, 0.75), 1.24, _M0FP36vectie14moontown_2dweb6bridge3add(item_2247, 0.682), 0.69, 0.14, 0.037]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, v_teal.val, _M0FP36vectie14moontown_2dweb6bridge3add(item_2215, 0.77), 1.83, item_2247, 0.43, 0.2, 0.58]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, v_frame.val, item_2215, 2.31, item_2247, 0.16, 0.2, 2.83]);
            _tmp$7 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, v_frame.val, item_2215, 2.61, 0, 0.37, 0.22, 51.2]);
        const _tmp$8 = v_rust.val;
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2215) - _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, _tmp$8, _p$20, 2.13, 0, 0.22, 0.18, 51.4]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, v_blue.val, _M0FP36vectie14moontown_2dweb6bridge3add(item_2215, 0.54), 2.42, 0, 0.23, 0.2, 51.4]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_sub, v_amber.val, _M0FP36vectie14moontown_2dweb6bridge3add(item_2215, 0.96), 2.59, 0, 0.19, 0.17, 51.4]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(19);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(13);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(7);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$17, _p$18, _p$19, _p$20]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$8) {
        const item_2883 = _bind$9[_];
        const _tmp$8 = v_panel.val;
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.7);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_utility, _tmp$8, _p$21, 1.25, item_2883, 0.97, 2.27]);
        const _tmp$9 = v_blue.val;
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.7);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_utility, _tmp$9, _p$22, 2.42, item_2883, 0.1, 0.2]);
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 0.66]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$11) {
            const item_3010 = _bind$12[_$2];
            const _tmp$11 = v_blue.val;
            const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.4);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_utility, _tmp$11, _p$24, 0.97, _M0FP36vectie14moontown_2dweb6bridge3add(item_2883, item_3010), 0.3, 1.51]);
            const _tmp$12 = v_frame.val;
            const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.5);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_utility, _tmp$12, _p$25, 0.29, _M0FP36vectie14moontown_2dweb6bridge3add(item_2883, item_3010), 2.47, 0.14, 0.14]);
            _tmp$10 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([4, 10, 16, 22]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$11) {
        const item_3166 = _bind$12[_];
        const _tmp$9 = v_frame.val;
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.4);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_utility, _tmp$9, _p$21, 0.21, item_3166, 3.03, 0.26, 2.16]);
        const _tmp$10 = v_blue.val;
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.4);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_utility, _tmp$10, _p$22, 0.85, item_3166, 2.5, 1.09, 1.71]);
        const _tmp$11 = v_panel.val;
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.4);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_utility, _tmp$11, _p$23, 1.49, item_3166, 2.71, 0.21, 1.84]);
        const _tmp$12 = v_charcoal.val;
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.97);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_utility, _tmp$12, _p$24, 1.62, item_3166, 0.42, 0.11]);
        const _tmp$13 = v_charcoal.val;
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.81);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum, [v_utility, _tmp$13, _p$25, 1.62, item_3166, 0.42, 0.11]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(15);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(10);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(5);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _p$22, _p$23, _p$24, 0, 5, 10, 15, 20]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$14) {
        const item_3448 = _bind$15[_];
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([5.2, 6.28, 7.36]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$17) {
            const item_3499 = _bind$18[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_utility, v_panel.val, item_3499, 1.06, item_3448, 0.96, 1.98, 1.31]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_utility, v_charcoal.val, item_3499, 1.36, _M0FP36vectie14moontown_2dweb6bridge3add(item_3448, 0.664), 0.51, 0.28, 0.04]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_utility, v_amber.val, item_3499, 1.77, _M0FP36vectie14moontown_2dweb6bridge3add(item_3448, 0.669), 0.37, 0.077, 0.02]);
            _tmp$10 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_utility, v_amber.val, 6.25, 2.54, 0, 0.32, 0.22, 51.5]);
    const _tmp$10 = v_blue.val;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.38);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_utility, _tmp$10, _p$25, 2.64, 0, 0.22, 0.18, 51.5]);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_levels.val, "values", []));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$17) {
        const item_3795 = _bind$18[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes, [item_3795]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.6);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 6.58, _p$27]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.6);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 6.58, 10]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.6);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 4.68, 10]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.6);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.14, 10]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.6);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.55);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32, 10]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(10.3);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.55);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34, 10]);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(10.3);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 6.58, 10]);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(10.3);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 6.58, _p$37]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.6);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(16);
    const _tmp$20 = { _0: "air", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 6.58, _p$39])])]) };
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([5.1, 1.37, _p$40]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.8);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([6.5, _p$41, _p$42]);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.71);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([6.5, _p$43, _p$44]);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.71);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([7.25, _p$45, _p$46]);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.67);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([7.25, _p$47, _p$48]);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.67);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(25);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([7.25, _p$49, _p$50]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.67);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(25);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([10.4, _p$51, _p$52]);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(25);
    const _tmp$28 = { _0: "exhaust", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _M0FP36vectie14moontown_2dweb6bridge4list([10.4, 7.3, _p$53])])]) };
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.7);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.13);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(13);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55, _p$56]);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.7);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.13);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$57, _p$58, 12]);
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.7);
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.38);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, _p$60, 12]);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.1);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.38);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$61, _p$62, 12]);
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.1);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$29, _tmp$30, _tmp$31, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, 1.25, 12])]);
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.7);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.13);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$64, _p$65, 12]);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.8);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.13);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$66, _p$67, 12]);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.8);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.13);
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(13);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$68, _p$69, _p$70]);
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.7);
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.13);
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(13);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$34, _tmp$35, _tmp$36, _M0FP36vectie14moontown_2dweb6bridge4list([_p$71, _p$72, _p$73])]);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.1);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74, 1.1, 12]);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.9);
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.95);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$75, _p$76, 12]);
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(9.4);
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.95);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$77, _p$78, 12]);
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(9.4);
    const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.96);
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$79, _p$80, 12]);
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(10.4);
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.96);
    const _tmp$42 = { _0: "water", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$33, _tmp$37, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$38, _tmp$39, _tmp$40, _tmp$41, _M0FP36vectie14moontown_2dweb6bridge4list([_p$81, _p$82, 24])])]) };
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.54);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([6.25, _p$83, 5]);
    const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.06);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([6.25, _p$84, 5]);
    const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.06);
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(12);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([6.25, _p$85, _p$86]);
    const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.22);
    const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(12);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([6.25, _p$87, _p$88]);
    const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(12);
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$43, _tmp$44, _tmp$45, _tmp$46, _M0FP36vectie14moontown_2dweb6bridge4list([5.1, 1.1, _p$89])]);
    const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.06);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([6.25, _p$90, 5]);
    const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.06);
    const v_paths = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, _tmp$28, _tmp$42, { _0: "power", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$47, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$48, _M0FP36vectie14moontown_2dweb6bridge4list([9.8, _p$91, 5]), _M0FP36vectie14moontown_2dweb6bridge4list([9.8, 6.18, 5]), _M0FP36vectie14moontown_2dweb6bridge4list([7.6, 6.18, 5])])]) }], 4));
    v_overlay.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at, [v_root.val]);
    const _tmp$49 = v_overlay.val;
    const _p$92 = "Utility flow overlays";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "name", _p$92);
    v_active.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_systems.val);
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$50 = 0;
    while (true) {
      const _ = _tmp$50;
      if (_ < _bind$20) {
        const item_4770 = _bind$21[_];
        const v_group = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at, [v_overlay.val]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_group, "name", _M0FP36vectie14moontown_2dweb6bridge3get(item_4770, "id"));
        const v_line_material = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: _M0FP36vectie14moontown_2dweb6bridge3get(item_4770, "color") }, { _0: "depthTest", _1: false }, { _0: "depthWrite", _1: false }, { _0: "toneMapped", _1: false }], 4))]);
        const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3get(v_paths, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_4770, "id")));
        const _p$93 = (v_path, v_index) => {
          const _p$94 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_p])]));
          const v_points = _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "map", [_p$94]);
          let v_material;
          const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge3get(item_4770, "id");
          const _p$95 = "water";
          const _p$96 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$52, _p$95);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$96, () => {
            const _p$97 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
            return _p$97;
          }))) {
            v_material = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 12883072 }, { _0: "depthTest", _1: false }, { _0: "depthWrite", _1: false }], 3))]);
          } else {
            v_material = v_line_material;
          }
          let v_i = 1;
          let first_5301 = true;
          while (true) {
            if (first_5301) {
              first_5301 = false;
            } else {
              v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
              v_i;
            }
            const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_points, "length"), "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$97)) {
              break;
            }
            const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_link, [v_group, v_material, _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$98)), _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), 0.083]), "renderOrder", 6);
            continue;
          }
          const v_curve = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CurvePath"), []);
          let v_i$2 = 1;
          let first_5442 = true;
          while (true) {
            if (first_5442) {
              first_5442 = false;
            } else {
              v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
              v_i$2;
            }
            const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, _M0FP36vectie14moontown_2dweb6bridge3get(v_points, "length"), "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$97)) {
              break;
            }
            const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "LineCurve3");
            const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_curve, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$53, [_M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$98)), _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$2))])]);
            continue;
          }
          const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 5 }], 1));
          const _p$97 = () => {
            const v_dot = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_tracer_geometry.val, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16775920 }, { _0: "toneMapped", _1: false }, { _0: "depthTest", _1: false }, { _0: "depthWrite", _1: false }], 4))])]);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "renderOrder", 7);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "add", [v_dot]);
            return v_dot;
          };
          const v_dots = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "from", [_tmp$54, _p$97]);
          return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "curve", _1: v_curve }, { _0: "dots", _1: v_dots }], 2));
        };
        const v_flows = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "map", [_p$93]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_active.val, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_4770, "id"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "group", _1: v_group }, { _0: "flows", _1: v_flows }], 2))]);
        _tmp$50 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_root.val, "visible", false);
    const _tmp$51 = v_show.val;
    const _p$93 = "stack";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$93, _M0FP36vectie14moontown_2dweb6bridge11null__value]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "root", _1: v_root.val }, { _0: "levels", _1: v_levels.val }, { _0: "overlay", _1: v_overlay.val }, { _0: "show", _1: v_show.val }, { _0: "tick", _1: v_tick.val }], 5));
  };
  v_build_facilities.val = _p$2;
  const _p$3 = "stack";
  const _tmp = { _0: "id", _1: _p$3 };
  const _p$4 = "整栋剖面";
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "name", _1: _p$4 }, { _0: "y", _1: 0 }], 3));
  const _p$5 = "fan";
  const _tmp$3 = { _0: "id", _1: _p$5 };
  const _p$6 = "风机层";
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, { _0: "name", _1: _p$6 }, { _0: "y", _1: 5.2 }], 3));
  const _p$7 = "clean";
  const _tmp$5 = { _0: "id", _1: _p$7 };
  const _p$8 = "洁净层";
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, { _0: "name", _1: _p$8 }, { _0: "y", _1: 0 }], 3));
  const _p$9 = "sub";
  const _tmp$7 = { _0: "id", _1: _p$9 };
  const _p$10 = "副厂房";
  const _tmp$8 = { _0: "name", _1: _p$10 };
  const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.8);
  const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, { _0: "y", _1: _p$11 }], 3));
  const _p$12 = "utility";
  const _tmp$10 = { _0: "id", _1: _p$12 };
  const _p$13 = "公用层";
  const _tmp$11 = { _0: "name", _1: _p$13 };
  const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(9.6);
  const v_decks = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _tmp$4, _tmp$6, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "y", _1: _p$14 }], 3))]);
  const _p$15 = "air";
  const _tmp$12 = { _0: "id", _1: _p$15 };
  const _p$16 = "洁净空气";
  const _tmp$13 = { _0: "name", _1: _p$16 };
  const _tmp$14 = { _0: "color", _1: 5756102 };
  const _p$17 = "风机和过滤器从顶部送风。地板下的回风经侧井返回风机层。";
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, _tmp$14, { _0: "detail", _1: _p$17 }], 4));
  const _p$18 = "exhaust";
  const _tmp$16 = { _0: "id", _1: _p$18 };
  const _p$19 = "工艺排气";
  const _tmp$17 = { _0: "name", _1: _p$19 };
  const _tmp$18 = { _0: "color", _1: 14385770 };
  const _p$20 = "设备排气经真空泵和就地处理，再进入独立的厂务排气管。";
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$16, _tmp$17, _tmp$18, { _0: "detail", _1: _p$20 }], 4));
  const _p$21 = "water";
  const _tmp$20 = { _0: "id", _1: _p$21 };
  const _p$22 = "超纯水";
  const _tmp$21 = { _0: "name", _1: _p$22 };
  const _tmp$22 = { _0: "color", _1: 6400766 };
  const _p$23 = "超纯水由公用层送至湿法设备。供水循环回到水站，工艺排水走单独的废水管。";
  const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$20, _tmp$21, _tmp$22, { _0: "detail", _1: _p$23 }], 4));
  const _p$24 = "power";
  const _tmp$24 = { _0: "id", _1: _p$24 };
  const _p$25 = "供电";
  const _tmp$25 = { _0: "name", _1: _p$25 };
  const _tmp$26 = { _0: "color", _1: 16107632 };
  const _p$26 = "配电柜通过母线向风机、真空泵和生产设备供电。亮点表示方向。";
  v_systems.val = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _tmp$19, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, _tmp$26, { _0: "detail", _1: _p$26 }], 4))]);
  const _p$27 = (v_color) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_color }, { _0: "roughness", _1: 0.58 }], 2))]);
  const v_mat = _p$27;
  v_frame.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat, [5928065]);
  v_panel.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat, [15134701]);
  v_plate.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat, [11123645]);
  v_charcoal.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat, [2572362]);
  v_teal.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat, [5087126]);
  v_blue.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat, [4423608]);
  v_rust.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat, [12547932]);
  v_amber.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mat, [13016406]);
  v_tracer_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SphereGeometry"), [0.16, 9, 7]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "decks", _1: v_decks }, { _0: "systems", _1: v_systems.val }, { _0: "buildFacilities", _1: v_build_facilities.val }], 3));
}

const townModule = _M0FP36vectie14moontown_2dweb19fab__facilities__js10initialize({"Rend": townImport0});
export const decks = townModule["decks"];
export const systems = townModule["systems"];
export const buildFacilities = townModule["buildFacilities"];
