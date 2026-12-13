// Generated from src/ui/town-web/fab_model_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./fab-facilities.js"
import * as townImport2 from "./fab-nxe-assemblies.js?v=3"
import * as townImport3 from "./fab-process-assemblies.js?v=2"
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
function _M0FP36vectie14moontown_2dweb14fab__model__js10initialize(bindings) {
  const v_stations = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_box_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rig_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wafer_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_crown_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_drum_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ring_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sphere_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_steel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dark = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_slate_blue = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_carrier_amber = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_glass = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wafer_surface = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wafer_pattern = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tray_colors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_drum = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_group_at = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_foup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_ports = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paint_label = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sign = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_grid_texture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_wafer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stocker = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_deposition = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_euv_purple = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_euv_volume = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_laser_orange = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_polished = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_chamber_wall = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_vertical = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_scan_axis = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_euv_exposure = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_link = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_reflector = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lithography = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_etch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_metrology = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_prober = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_clean_tool = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_track = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cmp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_package_tool = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_final_test = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tool_builders = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sign_heights = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wafer_centers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wafer_depths = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_machine = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pose_tool = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_agent = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pod = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_corridor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_batch_boxes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_fab = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_parent, v_material, v_x, v_y, v_z, v_width, v_height, v_depth) => {
    const v_mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_box_geometry.val, v_material]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "scale"), "set", [v_width, v_height, v_depth]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_mesh]);
    return v_mesh;
  };
  v_box.val = _p;
  const _p$2 = (v_parent, v_material, v_x, v_y, v_z, v_radius, v_height) => {
    const v_mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_drum_geometry.val, v_material]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "scale"), "set", [v_radius, v_height, v_radius]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_mesh]);
    return v_mesh;
  };
  v_drum.val = _p$2;
  const _p$3 = (v_parent, v_material, v_x, v_y, v_z, v_radius) => {
    const v_mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_ring_geometry.val, v_material]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "position"), "set", [v_x, v_y, v_z]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "rotation");
    const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$4) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$5);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "scale"), "setScalar", [v_radius]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_mesh]);
    return v_mesh;
  };
  v_ring.val = _p$3;
  const _p$4 = (v_parent, arg_1, arg_2, arg_3) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => 0);
    const v_y = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    const v_z = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0);
    const v_group = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_group]);
    return v_group;
  };
  v_group_at.val = _p$4;
  const _p$5 = (v_parent, v_material, v_x, v_y, v_z) => {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_parent, v_material, v_x, v_y, v_z, 0.53, 0.48, 0.52]);
    const _tmp = v_box.val;
    const _tmp$2 = v_dark.val;
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.01);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _tmp$2, v_x, _p$6, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.272), 0.39, 0.34, 0.045]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_parent, v_steel.val, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.264), v_z, 0.34, 0.056, 0.2]);
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_7219 = _bind$3[_];
        const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _p$9, 0, 0.08, 0.16]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$5) {
            const item_7250 = _bind$6[_$2];
            const _tmp$5 = v_box.val;
            const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7219) * _M0FP36vectie14moontown_2dweb6bridge6number(0.273);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, v_material, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$10), _M0FP36vectie14moontown_2dweb6bridge3add(v_y, item_7250), v_z, 0.032, 0.032, 0.38]);
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$5 = v_box.val;
        const _tmp$6 = v_steel.val;
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7219) * _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$10);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, _tmp$6, _tmp$7, _p$11, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.3), 0.044, 0.084, 0.014]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_foup.val = _p$5;
  const _p$6 = (v_parent, v_positions) => {
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_positions);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_7547 = _bind$3[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_parent, v_dark.val, item_7547, 1.41, 0.2, 0.61, 0.58, 0.074]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_parent, v_steel.val, item_7547, 1.11, 0.48, 0.58, 0.066, 0.48]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_parent, v_shell.val, item_7547, 1.174, 0.53, 0.46, 0.057, 0.31]);
        const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, 1]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_7719 = _bind$6[_$2];
            const _tmp$3 = v_box.val;
            const _tmp$4 = v_steel.val;
            const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7719) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(item_7547, _p$8), 1.19, 0.48, 0.038, 0.026, 0.27]);
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_load_ports.val = _p$6;
  const _p$7 = (v_text, v_sub, v_accent) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = "canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "createElement", [_p$8]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "width", 512);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "height", 160);
    const _p$9 = "2d";
    const v_ctx = _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "getContext", [_p$9]);
    const _p$10 = "#183746";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$10);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [0, 0, 512, 160]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", v_accent);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [0, 0, 12, 160]);
    const _p$11 = "#9ed1d9";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$11);
    const _p$12 = "24px monospace";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "font", _p$12);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillText", [v_sub, 37, 48]);
    const _p$13 = "#f3f8f4";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$13);
    const _p$14 = "600 54px system-ui";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "font", _p$14);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillText", [v_text, 36, 119]);
    const v_texture = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CanvasTexture"), [v_canvas]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_texture, "colorSpace", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SRGBColorSpace"));
    return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "map", _1: v_texture }], 1))]);
  };
  v_paint_label.val = _p$7;
  const _p$8 = (v_parent, v_text, v_sub, v_color, v_x, v_y, v_z, v_width) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PlaneGeometry");
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(160);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) / _M0FP36vectie14moontown_2dweb6bridge6number(512);
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [v_width, _p$10]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_paint_label.val, [v_text, v_sub, v_color])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_plate, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_plate]);
    return v_plate;
  };
  v_sign.val = _p$8;
  const _p$9 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$10 = "canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "createElement", [_p$10]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "width", 128);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "height", 128);
    const _p$11 = "2d";
    const v_ctx = _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "getContext", [_p$11]);
    const _p$12 = "#d3e2e4";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$12);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [0, 0, 128, 128]);
    const _p$13 = "#accaCF";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "strokeStyle", _p$13);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "strokeRect", [0.5, 0.5, 127, 127]);
    let v_x = 12;
    let first_8895 = true;
    while (true) {
      if (first_8895) {
        first_8895 = false;
      } else {
        v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 15);
        v_x;
      }
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 128, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
        break;
      }
      let v_y = 12;
      let first_8920 = true;
      while (true) {
        if (first_8920) {
          first_8920 = false;
        } else {
          v_y = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 15);
          v_y;
        }
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_y, 128, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
          break;
        }
        const _p$16 = "#bdd1d6";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$16);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [v_x, v_y, 2, 2]);
        continue;
      }
      continue;
    }
    const v_texture = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CanvasTexture"), [v_canvas]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_texture, "colorSpace", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SRGBColorSpace"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_texture, "wrapS", _M0FP36vectie14moontown_2dweb6bridge3put(v_texture, "wrapT", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "RepeatWrapping")));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_texture, "repeat"), "set", [22, 54]);
    return v_texture;
  };
  v_grid_texture.val = _p$9;
  const _p$10 = (v_parent) => {
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_wafer]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_wafer, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_wafer_geometry.val, v_wafer_surface.val])]);
    const v_dies = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "InstancedMesh"), [v_box_geometry.val, v_wafer_pattern.val, 37]);
    const v_matrix = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Matrix4"), []);
    let v_i = 0;
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(3);
    let v_x = _p$11;
    let first_9442 = true;
    while (true) {
      if (first_9442) {
        first_9442 = false;
      } else {
        v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 1);
        v_x;
      }
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 3, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
        break;
      }
      const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(3);
      let v_z = _p$13;
      let first_9464 = true;
      while (true) {
        if (first_9464) {
          first_9464 = false;
        } else {
          v_z = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 1);
          v_z;
        }
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 3, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
          break;
        }
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_p$15, _p$16), 12, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
          continue;
        }
        const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_matrix, "makeScale", [0.071, 0.002, 0.071]);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(0.085);
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.085);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "setPosition", [_p$18, 0.014, _p$19]);
        const prior = v_i;
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_dies, "setMatrixAt", [prior, v_matrix]);
        continue;
      }
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_wafer, "add", [v_dies]);
    return v_wafer;
  };
  v_build_wafer.val = _p$10;
  const _p$11 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const _tmp = v_box.val;
    const _tmp$2 = v_steel.val;
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.46);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_fixed, _tmp$2, 0, 1.65, _p$12, 2.75, 2.85, 0.12]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.35);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14, 1.35]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_9766 = _bind$3[_];
        const _tmp$4 = v_box.val;
        const _tmp$5 = v_steel.val;
        const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.87);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_fixed, _tmp$5, item_9766, 1.65, _p$15, 0.09, 2.85, 1.3]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.93, 1.53, 2.13, 2.73]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$5) {
        const item_9845 = _bind$6[_];
        _L: {
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.31, 0.91]));
          const _bind$8 = _bind$7.len;
          const _bind$9 = _bind$7.buf;
          let _tmp$5 = 0;
          while (true) {
            const _$2 = _tmp$5;
            if (_$2 < _bind$8) {
              const item_9887 = _bind$9[_$2];
              const _tmp$6 = v_box.val;
              const _tmp$7 = v_steel.val;
              const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, item_9887, item_9845, _p$15, 0.18, 0.07, 1.18]);
              _tmp$5 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$6 = v_box.val;
          const _tmp$7 = v_dark.val;
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(item_9845, 0.04);
          const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.38);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, 0.61, _tmp$8, _p$15, 1.38, 0.16, 0.12]);
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_9845, 2.13);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
            break _L;
          }
          const _tmp$9 = v_foup.val;
          const _tmp$10 = v_carrier_amber.val;
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(item_9845, 0.27);
          const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_fixed, _tmp$10, 0.61, _tmp$11, _p$17]);
          break _L;
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.17);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$8) {
        const item_10077 = _bind$9[_];
        const _tmp$6 = v_box.val;
        const _tmp$7 = v_polished.val;
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, item_10077, 1.83, _p$17, 0.042, 2.53, 0.046]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = v_box.val;
    const _tmp$7 = v_dark.val;
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, _p$17, 2.98, _p$18, 0.78, 0.2, 0.22]);
    const _tmp$8 = v_group_at.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const v_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_fixed, _p$19, 0.92, _p$20]);
    const _tmp$9 = v_box.val;
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_lift, v_accent, 0, _p$21, 0, 0.79, 0.12, 0.71]);
    const _tmp$10 = v_box.val;
    const _tmp$11 = v_steel.val;
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_lift, _tmp$11, 0, _p$22, 0, 1, 0.042, 0.34]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 0.16]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$11) {
        const item_10330 = _bind$12[_];
        const _tmp$13 = v_box.val;
        const _tmp$14 = v_dark.val;
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.008);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_lift, _tmp$14, 0, _p$24, item_10330, 0.81, 0.04, 0.06]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_fork = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_lift]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, 0.13]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$14) {
        const item_10425 = _bind$15[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_fork, v_polished.val, 0.07, 0.012, item_10425, 0.61, 0.047, 0.064]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_stored = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_lift]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_foup.val, [v_stored, v_carrier_amber.val, 0, 0.27, 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_stored, v_signal, 0, 0.31, 0.3, 0.24, 0.035, 0.014]);
    const _tmp$14 = v_group_at.val;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const v_transfer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_fixed, _p$25, 0, _p$26]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_transfer, v_shell.val, 0, 2.49, 0, 0.64, 0.17, 0.63]);
    const v_belts = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_transfer]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.1]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$17) {
        const item_10733 = _bind$18[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_belts, v_steel.val, item_10733, 0, 0, 0.023, 1, 0.046]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_belts]);
    const v_home = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$16 = v_foup.val;
    const _tmp$17 = v_carrier_amber.val;
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_home, _tmp$17, 0.61, 2.4, _p$28]);
    const _tmp$18 = v_box.val;
    const _tmp$19 = v_shell.val;
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.47);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_cover, _tmp$19, _p$29, 1.79, _p$30, 0.19, 2.97, 1.47]);
    const _tmp$20 = v_box.val;
    const _tmp$21 = v_shell.val;
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_cover, _tmp$21, 1.46, 1.79, _p$31, 0.19, 2.97, 1.47]);
    const _tmp$22 = v_box.val;
    const _tmp$23 = v_shell.val;
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_cover, _tmp$23, 0, 3.32, _p$32, 3.12, 0.25, 1.49]);
    const _tmp$24 = v_box.val;
    const _tmp$25 = v_glass.val;
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_cover, _tmp$25, 0, 2.1, _p$33, 2.73, 2.15, 0.045]);
    const _tmp$26 = v_box.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_cover, v_accent, 0, 3.17, _p$34, 2.8, 0.08, 0.08]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "lift", _1: v_lift }, { _0: "fork", _1: v_fork }, { _0: "transfer", _1: v_transfer }], 3))]);
    const _p$35 = (v_step, v_t, _v__sample, v_inspection) => {
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) / _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
      const v_traverse = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "min", [1, _p$36]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(0.73);
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) / _M0FP36vectie14moontown_2dweb6bridge6number(0.27);
      const v_withdraw = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "max", [0, _p$38]);
      const v_dock = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0, 0.77]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_transfer, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
        return _p$39;
      }));
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stored, "position");
      let _tmp$30;
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6number(0.87);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dock);
        const _p$41 = _tmp$31 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$40);
        _tmp$30 = _p$41;
      } else {
        _tmp$30 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "y", _tmp$30);
      const v_belt_end = _M0FP36vectie14moontown_2dweb6bridge3add(1.46, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stored, "position"), "y"));
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(v_belts, "scale");
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(2.41) - _M0FP36vectie14moontown_2dweb6bridge6number(v_belt_end);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "y", _p$40);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_belts, "position");
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(2.41, v_belt_end)) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "y", _p$41);
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.87, "<");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_belts, "visible", _p$42);
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fork, "position");
      let _tmp$34;
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6number(1.33);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_traverse) - _M0FP36vectie14moontown_2dweb6bridge6number(v_withdraw);
        const _p$45 = _tmp$35 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$44);
        _tmp$34 = _p$45;
      } else {
        _tmp$34 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "x", _tmp$34);
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stored, "position");
      let _tmp$36;
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(1.33) * _M0FP36vectie14moontown_2dweb6bridge6number(v_traverse);
        _tmp$36 = _p$45;
      } else {
        _tmp$36 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "x", _tmp$36);
      const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_stored, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$45, () => {
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.73, "<");
        return _p$46;
      }));
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_home, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$46, () => {
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.73, ">=");
        return _p$47;
      }));
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(v_lift, "position");
      let _tmp$38;
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
        _tmp$38 = 0.92;
      } else {
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(1.24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
          _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3add(0.92, _p$49);
        } else {
          const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6number(2.16);
          const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(0.05) * _M0FP36vectie14moontown_2dweb6bridge6number(v_withdraw);
          const _p$50 = _tmp$39 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$49);
          _tmp$38 = _p$50;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "y", _tmp$38);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$35;
  };
  v_stocker.val = _p$11;
  const _p$12 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const v_cx = 0.57;
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    const v_cz = _p$13;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_fixed, v_steel.val, v_cx, 1.08, v_cz, 0.91, 0.23]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_cover, v_shell.val, v_cx, 1.75, v_cz, 0.92, 1.15]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_cover, v_accent, v_cx, 2.33, v_cz, 0.86]);
    const _tmp = v_box.val;
    const _tmp$2 = v_shell.val;
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_cover, _tmp$2, _p$14, 1.65, _p$15, 1.12, 1.15, 1.39]);
    const _tmp$3 = v_box.val;
    const _tmp$4 = v_slate_blue.val;
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.052);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_cover, _tmp$4, _p$16, 1.89, _p$17, 0.86, 0.39, 0.041]);
    const _tmp$5 = v_load_ports.val;
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.9);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_fixed, _M0FP36vectie14moontown_2dweb6bridge4list([_p$18])]);
    const _tmp$6 = v_box.val;
    const _tmp$7 = v_steel.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, _p$19, 1.19, _p$20, 0.82, 0.09, 0.82]);
    const _tmp$8 = v_box.val;
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$10 = v_dark.val;
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    const v_gate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _tmp$10, _p$21, 1.36, _p$22, 0.075, 0.25, 0.62]);
    const v_offset = 0.37;
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, v_offset]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([v_offset, v_offset]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([v_offset, _p$24]);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
    const v_sites = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$11, _tmp$12, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, _p$26])]);
    const v_rotor = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed, v_cx, 1.16, v_cz]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_rotor, v_dark.val, 0, 0, 0, 0.19, 0.12]);
    const v_heads = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed, v_cx, 1.8, v_cz]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_sites);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$2) {
        const item_12474 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_12474, "0");
        const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_12474, "1");
        const _tmp$15 = v_box.val;
        const _tmp$16 = v_steel.val;
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_rotor, _tmp$16, _p$27, 0, _p$28, 0.63, 0.07, 0.084]), "rotation");
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [v_z, v_x]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "y", _p$29);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_rotor, v_polished.val, v_x, 0.052, v_z, 0.325, 0.1]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_rotor, v_dark.val, v_x, 0.101, v_z, 0.293]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_heads, v_steel.val, v_x, 0, v_z, 0.31, 0.09]);
        const _tmp$18 = v_drum.val;
        const _tmp$19 = v_polished.val;
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.052);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_heads, _tmp$19, v_x, _p$30, v_z, 0.271, 0.026]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_heads, v_steel.val, v_x, 0.1, v_z, 0.057, 0.17]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$15 = v_drum.val;
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 8830701 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.2 }, { _0: "depthWrite", _1: false }], 4))]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const v_glow = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_heads, _tmp$16, _p$27, _p$28, v_offset, 0.274, 0.35]);
    const v_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_fixed, v_signal, v_cx, 1.295, v_cz, 0.3, 0.009]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "rotor", _1: v_rotor }, { _0: "heads", _1: v_heads }, { _0: "sites", _1: v_sites }], 3))]);
    const _p$29 = (v_step, v_t, v_sample, v_inspection) => {
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_index_time = _p$30;
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index_time) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_index_time]));
      const v_elapsed = _p$31;
      const v_index = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_index_time]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_elapsed, 0.7, 0.99]));
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_rotor, "rotation");
      let _tmp$18;
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        _tmp$18 = v_index;
      } else {
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
          _tmp$18 = 3;
        } else {
          _tmp$18 = 0;
        }
      }
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$18);
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$35 = _tmp$19 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$34);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "y", _p$35);
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rotor, "rotation"), "y")]));
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rotor, "rotation"), "y")]));
      const v_px = _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, _p$38);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rotor, "rotation"), "y")]));
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rotor, "rotation"), "y")]));
      const v_pz = _M0FP36vectie14moontown_2dweb6bridge3add(_p$39, _p$40);
      let v_travel;
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
        v_travel = v_t;
      } else {
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
          v_travel = 1;
        } else {
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
          v_travel = _p$43;
        }
      }
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position");
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
      const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "lerp", [_p$42, _M0FP36vectie14moontown_2dweb6bridge3add(v_cx, v_px), v_travel]);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "set", [_tmp$22, 1.279, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "lerp", [_p$43, _M0FP36vectie14moontown_2dweb6bridge3add(v_cz, v_pz), v_travel])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "scale"), "setScalar", [0.9]);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_gate, "position");
      let _tmp$25;
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
        _tmp$25 = 1.36;
      } else {
        _tmp$25 = 1.63;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "y", _tmp$25);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_heads, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection) ? 1.78 : 1.72);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_glow, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        return _p$45;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_glow, "position"), "x", v_px);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_glow, "position"), "z", v_pz);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_step, 0, ">");
        return _p$45;
      }));
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_film, "scale");
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      let _tmp$28;
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
        _tmp$28 = v_t;
      } else {
        _tmp$28 = 1;
      }
      const _p$46 = _tmp$27 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$28);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.003, _p$46));
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_film, "position");
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "x");
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_film, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "set", [_tmp$30, _M0FP36vectie14moontown_2dweb6bridge3add(1.291, _p$47), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "z")]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$29;
  };
  v_deposition.val = _p$12;
  const _p$13 = (v_parent, v_material, v_a, v_b, v_radius) => {
    const v_vector = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_b, "clone", []), "sub", [v_a]);
    const v_mesh = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_parent, v_material, 0, 0, 0, v_radius, _M0FP36vectie14moontown_2dweb6bridge4call(v_vector, "length", [])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "position"), "copy", [v_a]), "lerp", [v_b, 0.5]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "quaternion"), "setFromUnitVectors", [v_vertical.val, _M0FP36vectie14moontown_2dweb6bridge4call(v_vector, "normalize", [])]);
    return v_mesh;
  };
  v_link.val = _p$13;
  const _p$14 = (v_parent, v_point, v_normal, v_radius) => {
    const v_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_parent, _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "z")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_face, "quaternion"), "setFromUnitVectors", [v_vertical.val, v_normal]);
    const _tmp = v_drum.val;
    const _tmp$2 = v_steel.val;
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.061);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_face, _tmp$2, 0, _p$15, 0, v_radius, 0.12]);
    const _tmp$3 = v_drum.val;
    const _tmp$4 = v_polished.val;
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.008);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(0.88);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_face, _tmp$4, 0, _p$16, 0, _p$17, 0.016]);
    const _tmp$5 = v_ring.val;
    const _tmp$6 = v_steel.val;
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(0.95);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_face, _tmp$6, 0, 0, 0, _p$18]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_reflector.val = _p$14;
  const _p$15 = (v_fixed, v_cover, v_accent, _v__signal, v_add_details) => {
    const _tmp = v_box.val;
    const _tmp$2 = v_dark.val;
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_fixed, _tmp$2, 0, 0.2, _p$16, 5.22, 0.39, 2.18]);
    const _tmp$3 = v_box.val;
    const _tmp$4 = v_steel.val;
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_fixed, _tmp$4, 0, 0.69, _p$17, 5, 0.53, 1.99]);
    const _tmp$5 = v_box.val;
    const _tmp$6 = v_dark.val;
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.87);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_fixed, _tmp$6, 0, 1.05, _p$18, 3.22, 0.22, 1.39]);
    const _tmp$7 = v_box.val;
    const _tmp$8 = v_steel.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_fixed, _tmp$8, 0, 1.147, _p$19, 2.56, 0.043, 1.32]);
    const _tmp$9 = v_box.val;
    const _tmp$10 = v_chamber_wall.val;
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.64);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_fixed, _tmp$10, 0, 1.92, _p$20, 5.18, 2.87, 0.1]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.49);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 2.49]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_15585 = _bind$3[_];
        const _tmp$12 = v_box.val;
        const _tmp$13 = v_dark.val;
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_fixed, _tmp$13, item_15585, 1.87, _p$22, 0.13, 3.19, 1.99]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.49);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _p$23, 1.3, 2.49]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$5) {
        const item_15658 = _bind$6[_];
        const _tmp$13 = v_box.val;
        const _tmp$14 = v_steel.val;
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.56);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_fixed, _tmp$14, item_15658, 1.91, _p$24, 0.09, 3.08, 0.12]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$13 = v_box.val;
    const _tmp$14 = v_dark.val;
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_fixed, _tmp$14, 0, 3.42, _p$24, 5.12, 0.13, 1.91]);
    const _tmp$15 = v_box.val;
    const _tmp$16 = v_steel.val;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_fixed, _tmp$16, 0.05, 3.25, _p$25, 2.44, 0.2, 1.07]);
    const _tmp$17 = v_box.val;
    const _tmp$18 = v_shell.val;
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.64);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.09);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_fixed, _tmp$18, _p$26, 2.89, _p$27, 0.87, 0.45, 0.66]);
    const _tmp$19 = v_box.val;
    const _tmp$20 = v_shell.val;
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.13);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_fixed, _tmp$20, 1.62, 2.99, _p$28, 0.82, 0.49, 0.56]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 2.01, 1.52, 1.65]);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([1.13, 2.07, 1.68, 1.5]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.99);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$21, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 2.38, 0.57, 0.55]), _M0FP36vectie14moontown_2dweb6bridge4list([1.91, 0.91, 0.78, 0.52])]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$8) {
        const item_15933 = _bind$9[_];
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_15933, "0");
        const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(item_15933, "1");
        const v_w = _M0FP36vectie14moontown_2dweb6bridge3get(item_15933, "2");
        const v_h = _M0FP36vectie14moontown_2dweb6bridge3get(item_15933, "3");
        const _tmp$24 = v_box.val;
        const _tmp$25 = v_chamber_wall.val;
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.39);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_fixed, _tmp$25, v_x, v_y, _p$31, v_w, v_h, 0.39]);
        const _tmp$26 = v_box.val;
        const _tmp$27 = v_steel.val;
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$32);
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.19);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_fixed, _tmp$27, v_x, _tmp$28, _p$33, v_w, 0.042, 0.038]);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 1]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$29 = 0;
        while (true) {
          const _$2 = _tmp$29;
          if (_$2 < _bind$11) {
            const item_16142 = _bind$12[_$2];
            const _tmp$30 = v_box.val;
            const _tmp$31 = v_steel.val;
            const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(item_16142) * _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
            const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
            const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$36);
            const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
            const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.37);
            const _p$38 = _tmp$33 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$37);
            const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.178);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_fixed, _tmp$31, _tmp$32, _p$38, _p$39, 0.05, 0.05, 0.037]);
            _tmp$29 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_i = 0;
    let first_16232 = true;
    while (true) {
      if (first_16232) {
        first_16232 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
        break;
      }
      const _tmp$24 = v_box.val;
      const _tmp$25 = v_steel.val;
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3add(1.53, _p$32);
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_fixed, _tmp$25, 2.22, _tmp$26, _p$33, 0.4, 0.23, 0.62]);
      const _tmp$27 = v_box.val;
      const _tmp$28 = v_shell.val;
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3add(1.6, _p$34);
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.073);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_fixed, _tmp$28, 2.22, _tmp$29, _p$35, 0.37, 0.095, 0.022]);
      continue;
    }
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.98, 2.08]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$24 = 0;
    while (true) {
      const _ = _tmp$24;
      if (_ < _bind$11) {
        const item_16373 = _bind$12[_];
        const _tmp$25 = v_link.val;
        const _tmp$26 = v_polished.val;
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$27, [item_16373, 0.86, _p$31]);
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_fixed, _tmp$26, _tmp$28, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$29, [item_16373, 2.43, _p$32]), 0.024]);
        const _tmp$30 = v_link.val;
        const _tmp$31 = v_polished.val;
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$32, [item_16373, 2.43, _p$33]);
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_fixed, _tmp$31, _tmp$33, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$34, [item_16373, 2.61, _p$34]), 0.024]);
        _tmp$24 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.9);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.95);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32, 0, 0.95, 1.9]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$25 = 0;
    while (true) {
      const _ = _tmp$25;
      if (_ < _bind$14) {
        const item_16591 = _bind$15[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_shell.val, item_16591, 2.02, 0.218, 0.925, 2.52, 0.14]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_steel.val, _M0FP36vectie14moontown_2dweb6bridge3add(item_16591, 0.31), 1.79, 0.299, 0.028, 0.23, 0.04]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_shell.val, item_16591, 0.62, 0.218, 0.925, 0.27, 0.14]);
        _tmp$25 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_accent, 0.97, 3, 0.298, 1.66, 0.09, 0.023]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.43);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 2.43]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$26 = 0;
    while (true) {
      const _ = _tmp$26;
      if (_ < _bind$17) {
        const item_16830 = _bind$18[_];
        const _tmp$27 = v_box.val;
        const _tmp$28 = v_shell.val;
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.75);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_cover, _tmp$28, item_16830, 1.92, _p$34, 0.14, 2.89, 2.02]);
        _tmp$26 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$27 = v_box.val;
    const _tmp$28 = v_shell.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_cover, _tmp$28, 0, 3.5, _p$34, 5.1, 0.11, 1.99]);
    const v_light_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([1.85, 1.08, _p$35]);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([1.93, 0.79, _p$36]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([1.57, 2.49, _p$37]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([1.05, 1.57, _p$38]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.93);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([0.85, 2.48, _p$39]);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([0.48, 1.66, _p$40]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0.05, 3, _p$41]);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 1.94, _p$43]);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.89);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 2.47, _p$45]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.9);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 1.82, _p$47]);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.23);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.97);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$48, 2.4, _p$49]);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.13);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, 1.38, _p$51]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, _tmp$40, _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, 1.76, _p$53])]);
    const _p$54 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_p])]));
    const v_points = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "map", [_p$54]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_points, "push", [v_euv_exposure.val]);
    const v_mask_index = 6;
    const v_mask = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    let v_i$2 = 1;
    let first_17351 = true;
    while (true) {
      if (first_17351) {
        first_17351 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, _M0FP36vectie14moontown_2dweb6bridge3get(v_points, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
        break;
      }
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_prev = _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$56));
      const v_point = _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$2));
      const _tmp$42 = v_link.val;
      const _tmp$43 = v_euv_volume.val;
      let _tmp$44;
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i$2, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
        _tmp$44 = 0.066;
      } else {
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, v_mask_index, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
          _tmp$44 = 0.043;
        } else {
          _tmp$44 = 0.028;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_light_path, _tmp$43, v_prev, v_point, _tmp$44]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_link.val, [v_light_path, v_euv_purple.val, v_prev, v_point, 0.011]);
      const _tmp$45 = v_i$2;
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_points, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$45, _p$58);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
        continue;
      }
      const v_normal = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_prev, "clone", []), "sub", [v_point]), "normalize", []), "add", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1))), "clone", []), "sub", [v_point]), "normalize", [])]), "normalize", []);
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i$2, v_mask_index);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
        v_mask.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed, _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_point, "z")]);
        v_mask.val;
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_mask.val]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_plate, "quaternion"), "setFromUnitVectors", [v_vertical.val, v_normal]);
        const _tmp$46 = v_box.val;
        const _tmp$47 = v_polished.val;
        const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_plate, _tmp$47, 0, _p$61, 0, 0.42, 0.045, 0.47]);
        const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
        let v_p = _p$62;
        let first_17917 = true;
        while (true) {
          if (first_17917) {
            first_17917 = false;
          } else {
            v_p = _M0FP36vectie14moontown_2dweb6bridge3add(v_p, 1);
            v_p;
          }
          const _p$63 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 2, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$63)) {
            break;
          }
          const _tmp$48 = v_box.val;
          const _tmp$49 = v_dark.val;
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(0.056);
          const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
          const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_p])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.028);
          const _p$66 = _tmp$50 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$65);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_plate, _tmp$49, _p$64, 0.007, 0, 0.027, 0.013, _p$66]);
          continue;
        }
      } else {
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4call(v_point, "clone", []);
        const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.081);
        const v_back = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "addScaledVector", [v_normal, _p$61]);
        const _tmp$47 = v_link.val;
        const _tmp$48 = v_steel.val;
        const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge3get(v_back, "x");
        const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3get(v_back, "y");
        const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.24);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_fixed, _tmp$48, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$49, [_tmp$50, _tmp$51, _p$62]), v_back, 0.05]);
        const _tmp$52 = v_reflector.val;
        let _tmp$53;
        const _p$63 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i$2, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$63)) {
          _tmp$53 = 0.3;
        } else {
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, v_mask_index, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$64)) {
            _tmp$53 = 0.21;
          } else {
            _tmp$53 = 0.175;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_fixed, v_point, v_normal, _tmp$53]);
      }
      continue;
    }
    const v_light_marker = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_light_path, v_euv_purple.val, 0, 0, 0, 0.029, 0.047]);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4call(v_points, "slice", [1]);
    const _p$55 = (v_sum, v_p, v_i$3) => _M0FP36vectie14moontown_2dweb6bridge3add(v_sum, _M0FP36vectie14moontown_2dweb6bridge4call(v_p, "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$3))]));
    const v_light_length = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "reduce", [_p$55, 0]);
    const v_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const v_lamp = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_sphere_geometry.val, v_euv_purple.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_lamp, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_lamp, "scale"), "set", [0.071, 0.052, 0.059]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_source, "add", [v_lamp]);
    const v_drop = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_sphere_geometry.val, v_polished.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_drop, "position"), "set", [1.85, 1.08, 0.13]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_source, "add", [v_drop]);
    const v_nozzle = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed, 1.85, 1.08, 0.24]);
    const v_nozzle_barrel = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_nozzle, v_steel.val, 0, 0, 0, 0.097, 0.23]);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(v_nozzle_barrel, "rotation");
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "x", _p$56);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const v_laser_origin = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$44, [2.29, 1.22, _p$57]);
    const _tmp$45 = v_link.val;
    const _tmp$46 = v_steel.val;
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_fixed, _tmp$46, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$47, [2.49, 1.29, _p$58]), v_laser_origin, 0.09]);
    const v_source_services = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.26);
    const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$48, [2.31, 0.55, _p$59]);
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.26);
    const v_delivery = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$49, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$50, [2.31, 1.22, _p$60]), v_laser_origin]);
    let v_i$3 = 1;
    let first_19116 = true;
    while (true) {
      if (first_19116) {
        first_19116 = false;
      } else {
        v_i$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$3, 1);
        v_i$3;
      }
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$3, _M0FP36vectie14moontown_2dweb6bridge3get(v_delivery, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
        break;
      }
      const _tmp$51 = v_link.val;
      const _tmp$52 = v_steel.val;
      const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_source_services, _tmp$52, _M0FP36vectie14moontown_2dweb6bridge3get(v_delivery, _M0FP36vectie14moontown_2dweb6bridge4text(_p$62)), _M0FP36vectie14moontown_2dweb6bridge3get(v_delivery, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$3)), 0.069]);
      continue;
    }
    const _tmp$51 = v_drum.val;
    const _tmp$52 = v_polished.val;
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.26);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_source_services, _tmp$52, 2.31, 1.23, _p$61, 0.106, 0.09]);
    const _tmp$53 = v_drum.val;
    const _tmp$54 = v_chamber_wall.val;
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    const v_collector_housing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [v_source_services, _tmp$54, 1.93, 0.66, _p$62, 0.34, 0.105]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_collector_housing, "rotation"), "x", 0.54);
    const _tmp$55 = v_ring.val;
    const _tmp$56 = v_polished.val;
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [v_source_services, _tmp$56, 1.93, 0.695, _p$63, 0.29]), "rotation");
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "x", _p$64);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.37);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.19);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.01);
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _p$66, _p$67]));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$58 = 0;
    while (true) {
      const _ = _tmp$58;
      if (_ < _bind$20) {
        const item_19455 = _bind$21[_];
        const _tmp$59 = v_box.val;
        const _tmp$60 = v_steel.val;
        const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.09);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_source_services, _tmp$60, item_19455, 1.01, _p$68, 0.094, 0.16, 0.61]);
        _tmp$58 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_pulse = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_link.val, [v_source, v_laser_orange.val, v_laser_origin, _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(0)), 0.016]);
    const v_collected = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_link.val, [v_source, v_euv_volume.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 0.067]);
    const v_stage_a = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$59 = v_group_at.val;
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.67);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_stage_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_fixed, _p$68, 1.295, _p$69]);
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_stage_a, v_stage_b]));
    const _bind$23 = _bind$22.len;
    const _bind$24 = _bind$22.buf;
    let _tmp$60 = 0;
    while (true) {
      const _ = _tmp$60;
      if (_ < _bind$23) {
        const item_19759 = _bind$24[_];
        const _tmp$61 = v_box.val;
        const _tmp$62 = v_steel.val;
        const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.082);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [item_19759, _tmp$62, 0, _p$70, 0, 0.83, 0.14, 0.79]);
        const _tmp$63 = v_drum.val;
        const _tmp$64 = v_dark.val;
        const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.024);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [item_19759, _tmp$64, 0, _p$71, 0, 0.349, 0.05]);
        const _tmp$65 = v_ring.val;
        const _tmp$66 = v_polished.val;
        const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.01);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [item_19759, _tmp$66, 0, _p$72, 0, 0.345]);
        _tmp$60 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_next_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_wafer.val, [v_stage_b]);
    const _tmp$61 = v_box.val;
    const _tmp$62 = v_shell.val;
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.68);
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [v_fixed, _tmp$62, _p$70, 1.81, _p$71, 0.51, 0.25, 0.66]);
    const _tmp$63 = v_drum.val;
    const _tmp$64 = v_steel.val;
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.67);
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [v_fixed, _tmp$64, _p$72, 1.64, _p$73, 0.08, 0.3]);
    const _tmp$65 = v_link.val;
    const _tmp$66 = v_laser_orange.val;
    const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.67);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$67, [_p$74, 1.49, _p$75]);
    const _tmp$69 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.67);
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_alignment = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [v_fixed, _tmp$66, _tmp$68, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$69, [_p$76, 1.322, _p$77]), 0.011]);
    const v_metrology_marks = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_stage_b, 0, 0.018, 0]);
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$78, 0.15]));
    const _bind$26 = _bind$25.len;
    const _bind$27 = _bind$25.buf;
    let _tmp$70 = 0;
    while (true) {
      const _ = _tmp$70;
      if (_ < _bind$26) {
        const item_20226 = _bind$27[_];
        const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$79, 0.17]));
        const _bind$29 = _bind$28.len;
        const _bind$30 = _bind$28.buf;
        let _tmp$71 = 0;
        while (true) {
          const _$2 = _tmp$71;
          if (_$2 < _bind$29) {
            const item_20252 = _bind$30[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_metrology_marks, v_laser_orange.val, item_20226, 0, item_20252, 0.068, 0.007, 0.009]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_metrology_marks, v_laser_orange.val, item_20226, 0, item_20252, 0.009, 0.007, 0.048]);
            _tmp$71 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$70 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_metrology_marks]);
    const v_slit = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]), v_euv_purple.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_euv_exposure.val, "x"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_euv_exposure.val, "y"), 0.009), _M0FP36vectie14moontown_2dweb6bridge3get(v_euv_exposure.val, "z"), 0.0572, 0.012, 0.012]);
    const _tmp$71 = v_group_at.val;
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.11);
    const v_airlock = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [v_fixed, _p$79, 1.12, 0.09]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_airlock, v_steel.val, 0, 0, 0, 0.54, 0.45, 0.59]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_airlock, v_dark.val, 0, 0.03, 0.304, 0.37, 0.055, 0.018]);
    const _tmp$72 = v_box.val;
    const _tmp$73 = v_steel.val;
    const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.17);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$72, [v_fixed, _tmp$73, _p$80, 0.95, 0.5, 0.56, 0.085, 0.56]);
    const _tmp$74 = v_group_at.val;
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.08);
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const v_handler = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$74, [v_fixed, _p$81, 1.42, _p$82]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_handler, v_steel.val, 0, 0, 0, 0.19, 0.12]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_handler, v_shell.val, 0, 0.2, 0, 0.135, 0.38]);
    const v_upper = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_handler, 0, 0.39, 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_upper, v_shell.val, 0.16, 0, 0, 0.35, 0.12, 0.16]);
    const v_wrist = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_upper, 0.31, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_wrist, v_steel.val, 0, 0, 0, 0.075, 0.12]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_wrist, v_shell.val, 0.15, 0, 0, 0.33, 0.083, 0.115]);
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
    const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$83, 0.055]));
    const _bind$29 = _bind$28.len;
    const _bind$30 = _bind$28.buf;
    let _tmp$75 = 0;
    while (true) {
      const _ = _tmp$75;
      if (_ < _bind$29) {
        const item_21040 = _bind$30[_];
        const _tmp$76 = v_box.val;
        const _tmp$77 = v_polished.val;
        const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.022);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [v_wrist, _tmp$77, 0.34, _p$84, item_21040, 0.15, 0.027, 0.035]);
        _tmp$75 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stageA", _1: v_stage_a }, { _0: "stageB", _1: v_stage_b }, { _0: "mask", _1: v_mask.val }, { _0: "upper", _1: v_upper }, { _0: "wrist", _1: v_wrist }, { _0: "points", _1: v_points }], 6))]);
    const _p$84 = (v_step, v_t, v_sample, v_inspection) => {
      const v_source_view = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$85 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
        return _p$85;
      });
      const v_optical_view = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$85 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        return _p$85;
      });
      const v_scan_view = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$85 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        return _p$85;
      });
      const _p$85 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.62, ">=");
      const v_ignition = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$85, () => {
        const _p$86 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.79, "<");
        return _p$86;
      });
      const _p$86 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.43, ">=");
      const v_prepulse = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$86, () => {
        const _p$87 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.55, "<");
        return _p$87;
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(v_source, "visible", v_source_view);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_source_services, "visible", v_inspection);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pulse, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_ignition, () => v_prepulse));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_pulse, "scale"), "x", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_pulse, "scale"), "z", _M0FP36vectie14moontown_2dweb6bridge5truth(v_ignition) ? 0.024 : 0.011));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_lamp, "visible", v_ignition);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_collected, "visible", v_ignition);
      const _p$87 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.62, "<");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "visible", _p$87);
      const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge3get(v_drop, "position");
      const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
      const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) / _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$76, "z", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$77, "lerp", [0.17, _p$88, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$78, "min", [1, _p$89])]));
      const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge3get(v_drop, "scale");
      let _tmp$80;
      const _p$90 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.43, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$90)) {
        _tmp$80 = 0.051;
      } else {
        _tmp$80 = 0.034;
      }
      const _tmp$81 = _tmp$80;
      let _tmp$82;
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.43, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$91)) {
        _tmp$82 = 0.01;
      } else {
        _tmp$82 = 0.034;
      }
      const _tmp$83 = _tmp$82;
      let _tmp$84;
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.43, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$92)) {
        _tmp$84 = 0.051;
      } else {
        _tmp$84 = 0.034;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$79, "set", [_tmp$81, _tmp$83, _tmp$84]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_light_path, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_optical_view, () => v_scan_view));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_light_marker, "visible", v_optical_view);
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v_light_length);
      const v_distance = _p$93;
      const v_advanced = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
      let v_i$4 = 0;
      let first_21930 = true;
      while (true) {
        if (first_21930) {
          first_21930 = false;
        } else {
          v_i$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$4, 1);
          v_i$4;
        }
        const _tmp$85 = v_i$4;
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_points, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$85, _p$94, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$95)) {
          break;
        }
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$4));
        const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$4, 1)));
        const v_length = _M0FP36vectie14moontown_2dweb6bridge4call(v_a, "distanceTo", [v_b]);
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_distance, v_advanced.val, ">=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$96, () => {
          const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_distance, _M0FP36vectie14moontown_2dweb6bridge3add(v_advanced.val, v_length), "<=");
          return _p$97;
        }))) {
          const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_light_marker, "position"), "copy", [v_a]);
          const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(v_distance) - _M0FP36vectie14moontown_2dweb6bridge6number(v_advanced.val);
          const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$97) / _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$86, "lerp", [v_b, _p$98]);
          break;
        }
        v_advanced.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_advanced.val, v_length);
        v_advanced.val;
        continue;
      }
      let v_sweep;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_scan_view)) {
        const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$94) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$86, "cos", [_p$95])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        const _p$97 = _tmp$85 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$96);
        const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$97) * _M0FP36vectie14moontown_2dweb6bridge6number(0.094);
        const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$98) - _M0FP36vectie14moontown_2dweb6bridge6number(0.047);
        v_sweep = _p$99;
      } else {
        v_sweep = 0;
      }
      const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mask.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_mask_index))]);
      const _tmp$86 = v_scan_axis.val;
      const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$94) * _M0FP36vectie14moontown_2dweb6bridge6number(v_sweep);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$85, "addScaledVector", [_tmp$86, _p$95]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage_a, "position"), "set", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_euv_exposure.val, "x") : _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "x"), 1.295, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_euv_exposure.val, "z"), v_sweep)]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_stage_a, "position")]);
      }
      const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage_b, "position");
      const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
      let _tmp$88;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_scan_view)) {
        const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$97) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "sin", [_p$98])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.075);
        _tmp$88 = _p$99;
      } else {
        _tmp$88 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$87, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_p$96, _tmp$88));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_next_wafer, "visible", v_inspection);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_alignment, "visible", v_scan_view);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_metrology_marks, "visible", v_scan_view);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_slit, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_optical_view, () => v_scan_view));
      const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge3get(v_upper, "rotation");
      let _tmp$90;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection)) {
        _tmp$90 = 0.64;
      } else {
        const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
        const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
        _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$91, "lerp", [0.64, _p$97, v_t]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$89, "y", _tmp$90);
      const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge3get(v_wrist, "rotation");
      let _tmp$92;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection)) {
        const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        _tmp$92 = _p$97;
      } else {
        const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
        const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
        _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$93, "lerp", [_p$97, 0.47, v_t]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$91, "y", _tmp$92);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$84;
  };
  v_lithography.val = _p$15;
  const _p$16 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const _tmp = v_box.val;
    const _tmp$2 = v_dark.val;
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_fixed, _tmp$2, 0.14, 0.74, _p$17, 2.64, 0.93, 1.58]);
    const _tmp$3 = v_drum.val;
    const _tmp$4 = v_steel.val;
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_fixed, _tmp$4, 0.67, 1.12, _p$18, 0.78, 0.21]);
    const _tmp$5 = v_ring.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_fixed, v_accent, 0.67, 1.22, _p$19, 0.72]);
    const _tmp$6 = v_drum.val;
    const _tmp$7 = v_shell.val;
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_cover, _tmp$7, 0.67, 1.77, _p$20, 0.8, 1.04]);
    const _tmp$8 = v_drum.val;
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_cover, v_accent, 0.67, 2.35, _p$21, 0.85, 0.16]);
    const _tmp$9 = v_drum.val;
    const _tmp$10 = v_steel.val;
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_cover, _tmp$10, 0.67, 2.5, _p$22, 0.32, 0.15]);
    const _tmp$11 = v_box.val;
    const _tmp$12 = v_shell.val;
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.02);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_cover, _tmp$12, _p$23, 1.83, _p$24, 0.7, 1.43, 0.94]);
    const _tmp$13 = v_box.val;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.02);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_cover, v_accent, _p$25, 2.56, _p$26, 0.7, 0.1, 0.94]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.3);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.07);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, _p$29]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$2) {
        const item_23282 = _bind$3[_];
        const _tmp$15 = v_drum.val;
        const _tmp$16 = v_steel.val;
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.16);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_fixed, _tmp$16, item_23282, 1.78, _p$30, 0.088, 0.99]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$15 = v_drum.val;
    const _tmp$16 = v_polished.val;
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_fixed, _tmp$16, 0.67, 2.15, _p$30, 0.24, 0.24]);
    const _tmp$17 = v_box.val;
    const _tmp$18 = v_dark.val;
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_fixed, _tmp$18, _p$31, 0.83, _p$32, 0.76, 0.63, 0.73]);
    let v_i = 0;
    let first_23450 = true;
    while (true) {
      if (first_23450) {
        first_23450 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        break;
      }
      const _tmp$19 = v_box.val;
      const _tmp$20 = v_steel.val;
      const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3add(0.67, _p$35);
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_fixed, _tmp$20, _p$34, _tmp$21, _p$36, 0.6, 0.038, 0.034]);
      continue;
    }
    const _tmp$19 = v_drum.val;
    const _tmp$20 = v_steel.val;
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_fixed, _tmp$20, 0.67, 2.01, _p$33, 0.6, 0.12]);
    const _tmp$21 = v_ring.val;
    const _tmp$22 = v_polished.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_fixed, _tmp$22, 0.67, 1.28, _p$34, 0.38]);
    const _tmp$23 = v_drum.val;
    const _tmp$24 = v_dark.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_fixed, _tmp$24, 0.67, 1.245, _p$35, 0.353, 0.082]);
    const _tmp$25 = v_box.val;
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$27 = v_chamber_wall.val;
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    const v_slit_door = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_tmp$26, _tmp$27, _p$36, 1.37, _p$37, 0.09, 0.28, 0.65]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.07);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, _p$39]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$28 = 0;
    while (true) {
      const _ = _tmp$28;
      if (_ < _bind$5) {
        const item_23731 = _bind$6[_];
        const _tmp$29 = v_box.val;
        const _tmp$30 = v_steel.val;
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_fixed, _tmp$30, _p$40, 1.47, item_23731, 0.105, 0.46, 0.056]);
        _tmp$28 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$29 = v_group_at.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const v_section = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_fixed, _p$40, 1.58, 0.06]);
    const _tmp$30 = v_box.val;
    const _tmp$31 = v_steel.val;
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_section, _tmp$31, 0, _p$41, 0, 1.18, 0.19, 0.61]);
    const v_etched_channels = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_section]);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.175);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 0.175]);
    const _p$43 = (v_x) => {
      const _tmp$33 = v_box.val;
      const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_etched_channels, v_accent, v_x, _p$44, 0, 0.13, 0.14, 0.6]);
    };
    const v_etched = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "map", [_p$43]);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 0, 0.35]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$33 = 0;
    while (true) {
      const _ = _tmp$33;
      if (_ < _bind$8) {
        const item_24022 = _bind$9[_];
        const _tmp$34 = v_box.val;
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_section, v_accent, item_24022, _p$45, 0, 0.22, 0.14, 0.61]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_section, v_shell.val, item_24022, 0.079, 0, 0.22, 0.05, 0.61]);
        _tmp$33 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$34 = v_group_at.val;
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    const v_chamber = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_fixed, 0.67, 0, _p$45]);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.18, 0.32, 0.47]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$35 = 0;
    while (true) {
      const _ = _tmp$35;
      if (_ < _bind$11) {
        const item_24194 = _bind$12[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_chamber, v_carrier_amber.val, 0, 2.089, 0, item_24194]);
        _tmp$35 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_plasma_mat = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 10846207 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.21 }, { _0: "depthWrite", _1: false }], 4))]);
    const v_plasma = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_chamber, v_plasma_mat, 0, 1.6, 0, 0.51, 0.16]);
    const v_ions = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 0, 0.23]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$36 = 0;
    while (true) {
      const _ = _tmp$36;
      if (_ < _bind$14) {
        const item_24459 = _bind$15[_];
        const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 0.17]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$37 = 0;
        while (true) {
          const _$2 = _tmp$37;
          if (_$2 < _bind$17) {
            const item_24487 = _bind$18[_$2];
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ions, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_chamber, v_signal, item_24459, 1.6, item_24487, 0.012, 0.064])]);
            _tmp$37 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$36 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_section]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "chamber", _1: v_chamber }], 1))]);
    const _p$47 = (v_step, v_t, _v__sample, v_inspection) => {
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(v_slit_door, "position");
      let _tmp$38;
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
        const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0, 1]));
        const _p$50 = _tmp$39 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "sin", [_p$49]));
        _tmp$38 = _p$50;
      } else {
        _tmp$38 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "y", _M0FP36vectie14moontown_2dweb6bridge3add(1.37, _tmp$38));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_chamber, "visible", v_inspection);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_plasma, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        return _p$49;
      }));
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$50 = _tmp$39 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "sin", [_p$49]));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_plasma_mat, "opacity", _M0FP36vectie14moontown_2dweb6bridge3add(0.12, _p$50));
      const _p$51 = (v_ion, v_i$2) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_ion, "visible", _M0FP36vectie14moontown_2dweb6bridge3get(v_plasma, "visible"));
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3get(v_ion, "position");
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6number(1.79);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _p$54 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$52, _p$53)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        const _p$55 = _tmp$43 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$54);
        const _p$56 = _tmp$42 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$55);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "y", _p$56);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ions, "forEach", [_p$51]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_section, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        return _p$52;
      }));
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_etched);
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$41 = 0;
      while (true) {
        const _ = _tmp$41;
        if (_ < _bind$17) {
          const item_25037 = _bind$18[_];
          const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(item_25037, "scale");
          const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
          const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.117) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
          const _p$53 = _tmp$43 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$52);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "y", _p$53);
          const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(item_25037, "position");
          const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.086);
          const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_25037, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$54, _p$55));
          _tmp$41 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$47;
  };
  v_etch.val = _p$16;
  const _p$17 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const _tmp = v_box.val;
    const _tmp$2 = v_dark.val;
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_fixed, _tmp$2, 0.02, 0.86, _p$18, 2.56, 0.71, 1.53]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 1.23]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_25244 = _bind$3[_];
        const _tmp$4 = v_box.val;
        const _tmp$5 = v_steel.val;
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_fixed, _tmp$5, item_25244, 1.68, _p$20, 0.16, 1.39, 0.21]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_box.val;
    const _tmp$5 = v_steel.val;
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.98);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_fixed, _tmp$5, 0.1, 2.36, _p$20, 2.4, 0.18, 0.39]);
    const _tmp$6 = v_group_at.val;
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, 0.67, 2.04, _p$21]);
    const _tmp$7 = v_box.val;
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_head, v_accent, 0, 0.106, _p$22, 0.31, 0.39, 0.56]);
    const _tmp$8 = v_drum.val;
    const _tmp$9 = v_steel.val;
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_head, _tmp$9, 0, _p$23, 0, 0.17, 0.24]);
    const _tmp$10 = v_drum.val;
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_head, v_signal, 0, _p$24, 0, 0.11, 0.048]);
    const _tmp$11 = v_box.val;
    const _tmp$12 = v_shell.val;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_cover, _tmp$12, 0.12, 2.67, _p$25, 2.82, 0.93, 1.26]);
    const _tmp$13 = v_box.val;
    const _tmp$14 = v_shell.val;
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_cover, _tmp$14, 1.31, 1.9, _p$26, 0.43, 2.36, 1.51]);
    const _tmp$15 = v_box.val;
    const _tmp$16 = v_shell.val;
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.3);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_cover, _tmp$16, _p$27, 1.63, _p$28, 0.34, 1.92, 1.46]);
    const _tmp$17 = v_box.val;
    const _tmp$18 = v_dark.val;
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.015);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_cover, _tmp$18, _p$29, 1.72, _p$30, 2.2, 0.84, 0.057]);
    const _tmp$19 = v_box.val;
    const _tmp$20 = v_steel.val;
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.015);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.093);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_cover, _tmp$20, _p$31, 2.17, _p$32, 2.22, 0.072, 0.055]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_accent, 1.3, 2.55, 0.076, 0.25, 0.06, 0.037]);
    const _tmp$21 = v_load_ports.val;
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.77);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_fixed, _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.77])]);
    const _tmp$22 = v_foup.val;
    const _tmp$23 = v_carrier_amber.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.77);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_fixed, _tmp$23, _p$34, 1.448, 0.48]);
    const _tmp$24 = v_group_at.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const v_stage = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_fixed, 0.67, 1.238, _p$35]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_stage, v_steel.val, 0, 0, 0, 0.43, 0.089]);
    const _tmp$25 = v_box.val;
    const _tmp$26 = v_dark.val;
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.091);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_stage, _tmp$26, 0, _p$36, 0, 0.82, 0.09, 0.77]);
    const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_stage, 0, 0.075, 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_target, v_dark.val, 0, 0, 0, 0.216, 0.01, 0.16]);
    let v_i = 0;
    let first_26101 = true;
    while (true) {
      if (first_26101) {
        first_26101 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        break;
      }
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(0.047);
      const v_x = _p$39;
      const _tmp$27 = v_box.val;
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_target, v_signal, v_x, 0.009, _p$40, 0.022, 0.01, 0.067]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_target, v_carrier_amber.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.013), 0.009, 0.045, 0.022, 0.01, 0.067]);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_target]);
    const _tmp$27 = v_group_at.val;
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const v_optics = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_fixed, 0.67, 0, _p$37]);
    const v_incident = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1.76, 0]);
    const v_grating = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1.32, 0]);
    const v_light = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_optics, v_signal, 0, 0, 0, 0.026, 0.031]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_link.val, [v_optics, v_signal, v_incident, v_grating, 0.014]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 1]);
    const _p$39 = (v_direction) => {
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_direction) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const v_receiver = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$29, [_p$40, 1.7, 0.15]);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_optics, v_steel.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_receiver, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_receiver, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_receiver, "z"), 0.13, 0.19, 0.17]), "rotation");
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_direction) * _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "z", _p$41);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_link.val, [v_optics, v_polished.val, v_grating, v_receiver, 0.012]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "receiver", _1: v_receiver }, { _0: "pulse", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_optics, v_signal, 0, 0, 0, 0.021, 0.03]) }], 2));
    };
    const v_receivers = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "map", [_p$39]);
    const _tmp$29 = v_box.val;
    const _tmp$30 = v_dark.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_fixed, _tmp$30, 0.67, 1.103, _p$40, 1.15, 0.09, 0.84]);
    const _tmp$31 = v_drum.val;
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const v_spot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_fixed, v_signal, 0.67, 1.315, _p$41, 0.067, 0.012]);
    const v_result = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_fixed, v_signal, 1.18, 1.51, 0.15, 0.27, 0.12, 0.026]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stage", _1: v_stage }, { _0: "head", _1: v_head }, { _0: "optics", _1: v_optics }], 3))]);
    const _p$42 = (v_step, v_t, v_sample, v_inspection) => {
      let v_travel;
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44);
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$46 = _tmp$32 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$45);
        v_travel = _p$46;
      } else {
        v_travel = 0;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3add(0.67, v_travel));
      } else {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "x"), v_travel));
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3add(0.67, v_travel));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "position"), "z", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "z"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "visible", v_inspection);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_optics, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        return _p$44;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_optics, "visible"))) {
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
        const _p$45 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_p$44), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        const v_pulse_time = _p$45;
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_light, "position"), "copy", [v_incident]);
        const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pulse_time) / _M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "lerp", [v_grating, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "min", [1, _p$46])]);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_receivers);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$34 = 0;
        while (true) {
          const _ = _tmp$34;
          if (_ < _bind$5) {
            const item_27479 = _bind$6[_];
            const v_receiver = _M0FP36vectie14moontown_2dweb6bridge3get(item_27479, "receiver");
            const v_pulse = _M0FP36vectie14moontown_2dweb6bridge3get(item_27479, "pulse");
            const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_pulse_time, 0.45, ">=");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_pulse, "visible", _p$47);
            const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_pulse, "position"), "copy", [v_grating]);
            const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pulse_time) - _M0FP36vectie14moontown_2dweb6bridge6number(0.45);
            const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) / _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "lerp", [v_receiver, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "max", [0, _p$49])]);
            _tmp$34 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_spot, "visible", _p$44);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_spot, "scale");
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6number(0.038);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$46 = _tmp$33 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "sin", [_p$45]));
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3add(0.023, _p$46);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6number(0.038);
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$48 = _tmp$36 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "sin", [_p$47]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "set", [_tmp$35, 0.012, _M0FP36vectie14moontown_2dweb6bridge3add(0.023, _p$48)]);
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "visible", _p$49);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(v_result, "scale");
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(0.13) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.045, _p$50));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$42;
  };
  v_metrology.val = _p$17;
  const _p$18 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const _tmp = v_box.val;
    const _tmp$2 = v_dark.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_fixed, _tmp$2, 0.12, 0.88, _p$19, 3.4, 0.72, 1.6]);
    const _tmp$3 = v_box.val;
    const _tmp$4 = v_steel.val;
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.25);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_fixed, _tmp$4, 0, 1.54, _p$20, 2.8, 0.35, 0.24]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 0.34]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_27987 = _bind$3[_];
        const _tmp$6 = v_box.val;
        const _tmp$7 = v_steel.val;
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(0.67, item_27987);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, _tmp$8, 1.115, _p$22, 0.074, 0.05, 0.77]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = v_group_at.val;
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const v_stage = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, 0.67, 1.245, _p$22]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_stage, v_steel.val, 0, 0, 0, 0.45, 0.075]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_stage, v_dark.val, 0, 0.04, 0, 0.42]);
    const _tmp$7 = v_box.val;
    const _tmp$8 = v_steel.val;
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_stage, _tmp$8, 0, _p$23, 0, 0.91, 0.14, 0.77]);
    const _tmp$9 = v_group_at.val;
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_fixed, 0.67, 1.65, _p$24]);
    const _tmp$10 = v_box.val;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_head, v_accent, 0, 0.17, _p$25, 0.95, 0.28, 0.71]);
    const _tmp$11 = v_ring.val;
    const _tmp$12 = v_steel.val;
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_head, _tmp$12, 0, _p$26, 0, 0.39]);
    const v_probes = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_head]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.07]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$5) {
        const item_28367 = _bind$6[_];
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.115);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29, 0.035, 0.115]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$14 = 0;
        while (true) {
          const _$2 = _tmp$14;
          if (_$2 < _bind$8) {
            const item_28393 = _bind$9[_$2];
            const _tmp$15 = v_box.val;
            const _tmp$16 = v_polished.val;
            const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.105);
            const v_pin = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_probes, _tmp$16, item_28393, _p$30, item_28367, 0.014, 0.186, 0.016]);
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pin, "rotation");
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(item_28393) * _M0FP36vectie14moontown_2dweb6bridge6number(1.3);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "z", _p$31);
            _tmp$14 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_probes]);
    const v_signal_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.18);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.41);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 1.63, _p$29]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.18);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 1.95, _p$31]);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([0.67, 1.95, _p$32]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$14, _tmp$15, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([0.67, 1.7, _p$33])]);
    const _p$34 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_p])]));
    const v_signal_nodes = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "map", [_p$34]);
    let v_i = 1;
    let first_28708 = true;
    while (true) {
      if (first_28708) {
        first_28708 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_signal_nodes, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        break;
      }
      const _tmp$18 = v_link.val;
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_signal_path, v_signal, _M0FP36vectie14moontown_2dweb6bridge3get(v_signal_nodes, _M0FP36vectie14moontown_2dweb6bridge4text(_p$36)), _M0FP36vectie14moontown_2dweb6bridge3get(v_signal_nodes, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), 0.016]);
      continue;
    }
    const v_pulse = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_signal_path, v_signal, 0, 0, 0, 0.037, 0.067]);
    const _tmp$18 = v_box.val;
    const _tmp$19 = v_shell.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_cover, _tmp$19, 0, 1.65, _p$35, 3.3, 0.3, 1.38]);
    const _tmp$20 = v_box.val;
    const _tmp$21 = v_shell.val;
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.04);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.07);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_cover, _tmp$21, _p$36, 1.84, _p$37, 1.09, 0.56, 0.78]);
    const _tmp$22 = v_box.val;
    const _tmp$23 = v_shell.val;
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_cover, _tmp$23, 0.74, 1.85, _p$38, 1.45, 0.3, 1.56]);
    const _tmp$24 = v_box.val;
    const _tmp$25 = v_slate_blue.val;
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_cover, _tmp$25, 0.74, 1.985, _p$39, 1.06, 0.04, 0.78]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_steel.val, 0.74, 1.47, 0.07, 1.44, 0.2, 0.052]);
    const _tmp$26 = v_box.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.19);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_fixed, v_accent, _p$40, 1.48, _p$41, 0.47, 0.29, 0.55]);
    const _tmp$27 = v_group_at.val;
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.19);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const v_meter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_fixed, _p$42, 1.67, _p$43]);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([0.11, 0.18, 0.25, 0.17]);
    const _p$44 = (v_height, v_i$2) => {
      const _tmp$29 = v_box.val;
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) - _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$45) * _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
      const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_meter, v_signal, _p$46, _p$47, 0, 0.048, v_height, 0.017]);
    };
    const v_bars = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "map", [_p$44]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stage", _1: v_stage }, { _0: "head", _1: v_head }], 2))]);
    const _p$45 = (v_step, v_t, v_sample, v_inspection) => {
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6number(0.146);
      let _tmp$30;
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
        _tmp$30 = v_t;
      } else {
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
          _tmp$30 = 1;
        } else {
          _tmp$30 = 0;
        }
      }
      const _p$47 = _tmp$29 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$30);
      const v_lift = _p$47;
      let v_shift;
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$50 = _tmp$31 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$49);
        v_shift = _p$50;
      } else {
        v_shift = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(1.245, v_lift));
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage, "position");
      const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_p$49, v_shift));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(1.295, v_lift));
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position");
      const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_p$50, v_shift));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_signal_path, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        return _p$51;
      }));
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_progress = _p$51;
      const v_segment = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [2, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_progress])]);
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_pulse, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_signal_nodes, _M0FP36vectie14moontown_2dweb6bridge4text(v_segment))]);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(v_signal_nodes, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_segment, 1)));
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress) - _M0FP36vectie14moontown_2dweb6bridge6number(v_segment);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "lerp", [_tmp$34, _p$52]);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_meter, "visible", _p$53);
      const _p$54 = (v_bar, v_i$2) => {
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(v_bar, "scale");
        const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
        const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(6.28);
        const _p$56 = _tmp$36 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "sin", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$55, v_i$2)])]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.1, _p$56));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_bars, "forEach", [_p$54]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$45;
  };
  v_prober.val = _p$18;
  const _p$19 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const _tmp = v_group_at.val;
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const v_cup = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_fixed, 0.62, 1.23, _p$20]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_cup, v_steel.val, 0, 0, 0, 0.52, 0.14]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_cup, v_polished.val, 0, 0.095, 0, 0.46]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_cup, v_dark.val, 0, 0.042, 0, 0.345, 0.05]);
    const v_details = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_cup]);
    const _tmp$2 = v_drum.val;
    const _tmp$3 = v_steel.val;
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.185);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_details, _tmp$3, 0, _p$21, 0, 0.154, 0.3]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
    const v_drain = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [0.45, _p$22, 0]);
    const _tmp$5 = v_link.val;
    const _tmp$6 = v_steel.val;
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_details, _tmp$6, v_drain, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [0.46, _p$23, 0]), 0.041]);
    const _tmp$8 = v_link.val;
    const _tmp$9 = v_steel.val;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [0.46, _p$24, 0]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_details, _tmp$9, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$12, [0.63, _p$25, 0.16]), 0.041]);
    let v_i = 0;
    let first_30383 = true;
    while (true) {
      if (first_30383) {
        first_30383 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        break;
      }
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_a = _p$28;
      const _tmp$13 = v_box.val;
      const _tmp$14 = v_polished.val;
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(0.353) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(0.353) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_details, _tmp$14, _p$29, 0.095, _p$30, 0.033, 0.039, 0.031]);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_details]);
    const _tmp$13 = v_drum.val;
    const _tmp$14 = v_steel.val;
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_fixed, _tmp$14, _p$26, 1.14, _p$27, 0.43, 0.12]);
    const _tmp$15 = v_ring.val;
    const _tmp$16 = v_polished.val;
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_fixed, _tmp$16, _p$28, 1.24, _p$29, 0.41]);
    const _tmp$17 = v_drum.val;
    const _tmp$18 = v_dark.val;
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_fixed, _tmp$18, _p$30, 1.214, _p$31, 0.325, 0.072]);
    const _tmp$19 = v_box.val;
    const _tmp$20 = v_steel.val;
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.37);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_fixed, _tmp$20, _p$32, 1.14, _p$33, 2.5, 0.075, 0.18]);
    const _tmp$21 = v_box.val;
    const _tmp$22 = v_steel.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_fixed, _tmp$22, 0, 1.21, _p$34, 1.76, 0.07, 0.16]);
    const _tmp$23 = v_load_ports.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.77);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_fixed, _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 0.77])]);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.44);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 1.42]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$24 = 0;
    while (true) {
      const _ = _tmp$24;
      if (_ < _bind$2) {
        const item_30800 = _bind$3[_];
        const _tmp$25 = v_box.val;
        const _tmp$26 = v_steel.val;
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.99);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_fixed, _tmp$26, item_30800, 1.77, _p$37, 0.13, 1.41, 0.14]);
        _tmp$24 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$25 = v_box.val;
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_fixed, v_accent, 0, 2.45, _p$37, 3.1, 0.16, 0.37]);
    const _tmp$26 = v_group_at.val;
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.29);
    const v_nozzle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_fixed, 0.62, 1.68, _p$38]);
    const _tmp$27 = v_drum.val;
    const _tmp$28 = v_steel.val;
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.29);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_fixed, _tmp$28, 0.62, 1.52, _p$39, 0.097, 0.32]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_nozzle, v_steel.val, 0, 0, 0.29, 0.07, 0.08, 0.61]);
    const _tmp$29 = v_drum.val;
    const _tmp$30 = v_polished.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.048);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_nozzle, _tmp$30, 0, _p$40, 0.59, 0.05, 0.11]);
    const _tmp$31 = v_drum.val;
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.215);
    const v_stream = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_nozzle, v_signal, 0, _p$41, 0.59, 0.014, 0.27]);
    const v_spray = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_cup, v_signal, 0, 0.091, 0, 0.43]);
    const v_runoff = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_cup]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 10 }], 1));
    const _p$42 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_runoff, v_signal, 0, 0, 0, 0.04, 0.014, 0.021]);
    const v_drops = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "from", [_tmp$33, _p$42]);
    const _tmp$34 = v_box.val;
    const _tmp$35 = v_shell.val;
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_cover, _tmp$35, 0, 2.47, _p$43, 3.35, 0.22, 1.59]);
    const _tmp$36 = v_box.val;
    const _tmp$37 = v_slate_blue.val;
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_cover, _tmp$37, _p$44, 1.83, 0.14, 1.25, 1.03, 0.075]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_slate_blue.val, 0.68, 1.83, 0.14, 1.25, 1.03, 0.075]);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$45, 0.65]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$38 = 0;
    while (true) {
      const _ = _tmp$38;
      if (_ < _bind$5) {
        const item_31461 = _bind$6[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_steel.val, _M0FP36vectie14moontown_2dweb6bridge3add(item_31461, 0.37), 1.82, 0.186, 0.035, 0.31, 0.03]);
        _tmp$38 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_accent, 0, 2.28, 0.19, 2.86, 0.07, 0.052]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 1.52]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$39 = 0;
    while (true) {
      const _ = _tmp$39;
      if (_ < _bind$8) {
        const item_31582 = _bind$9[_];
        const _tmp$40 = v_box.val;
        const _tmp$41 = v_shell.val;
        const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_cover, _tmp$41, item_31582, 1.78, _p$47, 0.32, 1.5, 1.5]);
        _tmp$39 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "cup", _1: v_cup }, { _0: "nozzle", _1: v_nozzle }], 2))]);
    const _p$47 = (v_step, v_t, v_sample, v_inspection) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_details, "visible", v_inspection);
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      const v_rinsing = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$48, () => {
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.58, "<");
        return _p$49;
      });
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      const v_wet = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$49, () => v_rinsing);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(v_nozzle, "rotation");
      let _tmp$41;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_wet)) {
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$50) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$52 = _tmp$42 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "sin", [_p$51]));
        _tmp$41 = _p$52;
      } else {
        _tmp$41 = 0.69;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "y", _tmp$41);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_stream, "visible", v_wet);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_spray, "visible", v_wet);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(v_spray, "scale");
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "setScalar", [_M0FP36vectie14moontown_2dweb6bridge3add(0.28, _p$50)]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_runoff, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => v_wet));
      const _p$51 = (v_drop, v_i$2) => {
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
        const _p$54 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$52, _p$53)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        const v_age = _p$54;
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(2.4);
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const v_angle = _M0FP36vectie14moontown_2dweb6bridge3add(_p$55, _p$56);
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_age) * _M0FP36vectie14moontown_2dweb6bridge6number(0.145);
        const v_radius = _M0FP36vectie14moontown_2dweb6bridge3add(0.31, _p$57);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(v_drop, "position");
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6number(0.087);
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(0.053) * _M0FP36vectie14moontown_2dweb6bridge6number(v_age);
        const _p$60 = _tmp$44 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$59);
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "set", [_p$58, _p$60, _p$61]);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3get(v_drop, "rotation");
        const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_angle);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$45, "y", _p$62);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_drops, "forEach", [_p$51]);
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "rotation");
      let _tmp$44;
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_step, 0, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$53) * _M0FP36vectie14moontown_2dweb6bridge6number(8);
        _tmp$44 = _p$54;
      } else {
        _tmp$44 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "y", _tmp$44);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$47;
  };
  v_clean_tool.val = _p$19;
  const _p$20 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const v_heat = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lit.val, [13269330]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _p$22]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([0.3, _p$23]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_pockets = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _M0FP36vectie14moontown_2dweb6bridge4list([0.95, _p$24])]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pockets);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_32421 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_32421, "0");
        const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_32421, "1");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_fixed, v_dark.val, v_x, 1.13, v_z, 0.45, 0.18]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_fixed, v_steel.val, v_x, 1.23, v_z, 0.39]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_drum.val;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_fixed, v_heat, 0.3, 1.25, _p$25, 0.35, 0.032]);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0.47]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$5) {
        const item_32574 = _bind$6[_];
        const _tmp$6 = v_box.val;
        const _tmp$7 = v_steel.val;
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.24);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, item_32574, 1.96, _p$27, 1.02, 0.88, 0.1]);
        let v_i = 0;
        let first_32654 = true;
        while (true) {
          if (first_32654) {
            first_32654 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            break;
          }
          const _tmp$8 = v_box.val;
          const _tmp$9 = v_steel.val;
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(1.68, _p$29);
          const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_fixed, _tmp$9, item_32574, _tmp$10, _p$30, 0.93, 0.074, 0.47]);
          const _tmp$11 = v_box.val;
          const _tmp$12 = v_dark.val;
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(1.73, _p$31);
          const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.87);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_fixed, _tmp$12, item_32574, _tmp$13, _p$32, 0.83, 0.064, 0.028]);
          continue;
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = v_box.val;
    const _tmp$7 = v_slate_blue.val;
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.13);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, 1.34, 1.44, _p$27, 0.17, 0.65, 0.9]);
    const _tmp$8 = v_load_ports.val;
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.77);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_fixed, _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.77])]);
    const v_transfer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$9 = v_box.val;
    const _tmp$10 = v_steel.val;
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_transfer, _tmp$10, 0, 1.1, _p$29, 2.63, 0.09, 0.15]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.277);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.166);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$8) {
        const item_32963 = _bind$9[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_transfer, v_polished.val, 0, 1.155, item_32963, 2.61, 0.042, 0.034]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_shuttle = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_transfer]);
    const _tmp$12 = v_box.val;
    const _tmp$13 = v_slate_blue.val;
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shuttle, _tmp$13, 0, 1.22, _p$32, 0.36, 0.125, 0.23]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.07]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$11) {
        const item_33129 = _bind$12[_];
        const _tmp$15 = v_box.val;
        const _tmp$16 = v_steel.val;
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_shuttle, _tmp$16, item_33129, 1.301, _p$34, 0.029, 0.026, 0.48]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_shuttle]);
    const v_applicator = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$15 = v_box.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.98);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_applicator, v_accent, 0, 1.59, _p$34, 0.095, 0.074, 0.54]);
    const _tmp$16 = v_drum.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_applicator, v_signal, 0, 1.42, _p$35, 0.02, 0.25]);
    const _tmp$17 = v_drum.val;
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_fixed, v_signal, 0, 1.313, _p$36, 0.32, 0.014]);
    const _tmp$18 = v_drum.val;
    const _tmp$19 = v_steel.val;
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_fixed, _tmp$19, 0.3, 1.64, _p$37, 0.388, 0.14]);
    const _tmp$20 = v_group_at.val;
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_resist = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_fixed, 0.95, 1.316, _p$38]);
    let v_i = 0;
    let first_33517 = true;
    while (true) {
      if (first_33517) {
        first_33517 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 5, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        break;
      }
      const _tmp$21 = v_box.val;
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) * _M0FP36vectie14moontown_2dweb6bridge6number(0.097);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "abs", [_p$42])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.079);
      const _p$44 = _tmp$22 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$43);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_resist, v_accent, _p$41, 0, 0, 0.052, 0.015, _p$44]);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_resist]);
    const _tmp$21 = v_ring.val;
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_rinse_ring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_fixed, v_signal, 0.95, 1.295, _p$39, 0.4]);
    const _tmp$22 = v_box.val;
    const _tmp$23 = v_shell.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_cover, _tmp$23, 0, 2.46, _p$40, 3.4, 0.28, 1.63]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_accent, 0, 2.25, 0.13, 3.13, 0.085, 0.044]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.6]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$24 = 0;
    while (true) {
      const _ = _tmp$24;
      if (_ < _bind$14) {
        const item_33779 = _bind$15[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_shell.val, item_33779, 1.8, 0.12, 1.11, 0.93, 0.053]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_slate_blue.val, item_33779, 1.88, 0.152, 0.91, 0.29, 0.038]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_steel.val, item_33779, 1.68, 0.153, 0.48, 0.042, 0.028]);
        _tmp$24 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$25 = v_box.val;
    const _tmp$26 = v_shell.val;
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.51);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_cover, _tmp$26, _p$42, 1.84, _p$43, 0.4, 1.53, 1.54]);
    const _tmp$27 = v_box.val;
    const _tmp$28 = v_shell.val;
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_cover, _tmp$28, 1.51, 1.84, _p$44, 0.4, 1.53, 1.54]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "shuttle", _1: v_shuttle }, { _0: "applicator", _1: v_applicator }], 2))]);
    const _p$45 = (v_step, v_t, v_sample, v_inspection, v_operation) => {
      let v_process;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection)) {
        v_process = v_step;
      } else {
        const _p$46 = "develop";
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_operation, _p$46);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
            v_process = 1;
          } else {
            v_process = 2;
          }
        } else {
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
            v_process = 1;
          } else {
            v_process = 0;
          }
        }
      }
      const group_34236 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pockets, _M0FP36vectie14moontown_2dweb6bridge4text(v_process));
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_34236, "0");
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(group_34236, "1");
      let v_previous;
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_process, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
        const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.16);
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
        v_previous = _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, _p$48]);
      } else {
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_process) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_previous = _M0FP36vectie14moontown_2dweb6bridge3get(v_pockets, _M0FP36vectie14moontown_2dweb6bridge4text(_p$47));
      }
      let v_transfer_end;
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_process, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
        v_transfer_end = 0.28;
      } else {
        v_transfer_end = 0.32;
      }
      const v_travel = _M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0, v_transfer_end]) : 1;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, _M0FP36vectie14moontown_2dweb6bridge4text(0)), v_x, v_travel]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "z", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(v_previous, _M0FP36vectie14moontown_2dweb6bridge4text(1)), v_z, v_travel]));
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position");
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "y");
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6number(0.1);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
      const _p$49 = _tmp$31 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "sin", [_p$48]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$30, _p$49));
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "rotation");
      let _tmp$34;
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_process, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
        _tmp$34 = 0;
      } else {
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(v_transfer_end);
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "max", [0, _p$51])) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) * _M0FP36vectie14moontown_2dweb6bridge6number(8);
        _tmp$34 = _p$53;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "y", _tmp$34);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_film, "position"), "x", v_x);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_film, "position"), "z", v_z);
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_process, 0);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$51, () => {
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_travel, 1);
        return _p$52;
      }));
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(v_film, "scale");
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_film, "scale");
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.26) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, v_transfer_end, 1]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "x", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$36, "z", _M0FP36vectie14moontown_2dweb6bridge3add(0.09, _p$52)));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_applicator, "position"), "x", v_x);
      const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_process, 1);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_applicator, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$53, () => {
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_travel, 1);
        return _p$54;
      }));
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(v_head, "position");
      let _tmp$38;
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_process, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
        const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6number(1.68);
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.27) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0.32, 0.51]));
        const _p$56 = _tmp$39 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$55);
        _tmp$38 = _p$56;
      } else {
        _tmp$38 = 1.68;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "y", _tmp$38);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_transfer, "visible", v_inspection);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_shuttle, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "x"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_resist, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_process, 2);
        return _p$55;
      }), () => {
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.4, ">");
        return _p$55;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rinse_ring, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_process, 2);
        return _p$55;
      }), () => {
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.36, ">");
        return _p$55;
      }), () => {
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.87, "<");
        return _p$55;
      }));
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3get(v_rinse_ring, "scale");
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.28) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "setScalar", [_M0FP36vectie14moontown_2dweb6bridge3add(0.19, _p$55)]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$45;
  };
  v_track.val = _p$20;
  const _p$21 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const v_beam = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.3);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 1.98, _p$23]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$24, 1.98, _p$25]);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 1.54, _p$27]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 1.53, _p$28]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([0.81, 1.3, _p$29])]);
    const _p$30 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_p])]));
    const v_path = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$30]);
    let v_i = 1;
    let first_35482 = true;
    while (true) {
      if (first_35482) {
        first_35482 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_path, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
        break;
      }
      const _tmp$6 = v_link.val;
      const _tmp$7 = v_steel.val;
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_p$32)), _M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), 0.065]);
      const _tmp$8 = v_link.val;
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_beam, v_signal, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_p$33)), "clone", []), "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 0.079, 0])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), "clone", []), "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 0.079, 0])]), 0.017]);
      continue;
    }
    const _tmp$6 = v_box.val;
    const _tmp$7 = v_dark.val;
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, _tmp$7, _p$31, 1.98, _p$32, 0.48, 0.51, 0.52]);
    const _tmp$8 = v_box.val;
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_fixed, v_accent, _p$33, 1.74, _p$34, 0.77, 0.62, 0.19]);
    const _tmp$9 = v_box.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_fixed, v_accent, _p$35, 1.74, _p$36, 0.77, 0.62, 0.19]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0.21, 0.56]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$2) {
        const item_35836 = _bind$3[_];
        const _tmp$11 = v_drum.val;
        const _tmp$12 = v_polished.val;
        let _tmp$13;
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_35836, _p$38);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
          _tmp$13 = 0.43;
        } else {
          _tmp$13 = 0;
        }
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(1.55, _tmp$13);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
        const v_flange = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_fixed, _tmp$12, item_35836, _tmp$14, _p$40, 0.131, 0.067]);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_flange, "rotation");
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "z", _p$41);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$11 = v_box.val;
    const _tmp$12 = v_steel.val;
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.35);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.88);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_fixed, _tmp$12, _p$38, 1.62, _p$39, 0.5, 0.1, 0.54]);
    const _tmp$13 = v_drum.val;
    const _tmp$14 = v_steel.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_fixed, _tmp$14, 0.81, 1.17, _p$40, 0.4, 0.18]);
    const v_extraction = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.88);
    const v_source_point = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$15, [_p$41, 2.09, _p$42]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.88);
    const v_extraction_point = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [_p$43, 2.09, _p$44]);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.29);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.14);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$45, _p$46, _p$47]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$5) {
        const item_36226 = _bind$6[_];
        const _tmp$18 = v_ring.val;
        const _tmp$19 = v_polished.val;
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.88);
        const v_aperture = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_extraction, _tmp$19, item_36226, 2.09, _p$48, 0.073]);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3get(v_aperture, "rotation");
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "set", [0, _p$49, 0]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_source_pulse = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_extraction, v_signal, 0, 0, 0, 0.041, 0.048]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_link.val, [v_extraction, v_signal, v_source_point, v_extraction_point, 0.012]);
    const v_separator = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const v_reject_point = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$18, [_p$48, 1.94, _p$49]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_separator, v_steel.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_reject_point, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_reject_point, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_reject_point, "z"), 0.13, 0.27, 0.28]);
    const v_rejected = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 12745064 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.53 }, { _0: "depthWrite", _1: false }], 4))]);
    const v_split = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "clone", []), "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 0.079, 0])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_link.val, [v_separator, v_rejected, v_split, v_reject_point, 0.014]);
    const v_stop = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_separator, v_rejected, 0, 0, 0, 0.027, 0.051]);
    const _tmp$19 = v_group_at.val;
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const v_slit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_fixed, 0.13, 1.63, _p$50]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.107);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$51, 0.107]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$20 = 0;
    while (true) {
      const _ = _tmp$20;
      if (_ < _bind$8) {
        const item_36982 = _bind$9[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_slit, v_polished.val, 0, 0, item_36982, 0.165, 0.24, 0.075]);
        _tmp$20 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$21 = v_box.val;
    const _tmp$22 = v_steel.val;
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.125);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_slit, _tmp$22, 0, _p$52, 0, 0.19, 0.044, 0.31]);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$53, _p$54]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$11) {
        const item_37094 = _bind$12[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_fixed, v_dark.val, 0.49, 1.4, item_37094, 0.25, 0.25, 0.16]);
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$24 = v_box.val;
    const _tmp$25 = v_shell.val;
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_cover, _tmp$25, _p$55, 2.55, _p$56, 1.65, 0.26, 1.73]);
    const _tmp$26 = v_box.val;
    const _tmp$27 = v_shell.val;
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_cover, _tmp$27, _p$57, 1.78, _p$58, 1.65, 1.34, 1.7]);
    const _tmp$28 = v_box.val;
    const _tmp$29 = v_shell.val;
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_cover, _tmp$29, 0.94, 1.77, _p$59, 1.3, 1.22, 1.66]);
    const _tmp$30 = v_box.val;
    const _tmp$31 = v_steel.val;
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_cover, _tmp$31, 0.015, 1.42, _p$60, 0.19, 0.57, 1.22]);
    const _tmp$32 = v_box.val;
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_cover, v_accent, _p$61, 2.32, 0.163, 1.47, 0.08, 0.03]);
    let v_i$2 = 0;
    let first_37409 = true;
    while (true) {
      if (first_37409) {
        first_37409 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 5, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
        break;
      }
      const _tmp$33 = v_box.val;
      const _tmp$34 = v_slate_blue.val;
      const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.086);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_cover, _tmp$34, _p$63, _M0FP36vectie14moontown_2dweb6bridge3add(1.37, _p$64), 0.145, 1.31, 0.034, 0.018]);
      continue;
    }
    const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_beam, v_signal, 0, 0, 0, 0.033, 0.084]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "extraction", _1: v_extraction }, { _0: "separator", _1: v_separator }], 2))]);
    const _p$62 = (v_step, v_t, v_sample, v_inspection) => {
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const v_index = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "min", [3, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "floor", [_p$63])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_slit, "visible", v_inspection);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_separator, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        return _p$64;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_extraction, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
        return _p$64;
      }));
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_source_pulse, "position"), "copy", [v_source_point]);
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$65 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_p$64), _M0FP36vectie14moontown_2dweb6bridge6number(1));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "lerp", [v_extraction_point, _p$65]);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_source_pulse, "scale");
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge3get(v_source_pulse, "scale");
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6number(0.025);
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$67 = _tmp$38 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "sin", [_p$66]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$36, "x", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "z", _M0FP36vectie14moontown_2dweb6bridge3add(0.021, _p$67)));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$68 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
        return _p$68;
      }))) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "visible", false);
      }
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_stop, "position"), "copy", [v_split]);
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$69 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_p$68), _M0FP36vectie14moontown_2dweb6bridge6number(1));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "lerp", [v_reject_point, _p$69]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_beam, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_step, 0, ">");
        return _p$70;
      }));
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_dot, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(v_index))]);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)));
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$70) - _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "lerp", [_tmp$42, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "min", [1, _p$71])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_dot, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_dot, "position"), "y"), 0.079));
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$72)) {
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position");
        const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position"), "x");
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
        const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$73) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const _p$75 = _tmp$46 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "sin", [_p$74]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$45, _p$75));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$62;
  };
  v_implant.val = _p$21;
  const _p$22 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const _tmp = v_group_at.val;
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_fixed, 0.65, 1.06, _p$23]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_pad, v_steel.val, 0, 0.04, 0, 0.64, 0.19]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_pad, v_accent, 0, 0.16, 0, 0.601, 0.044]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.22, 0.35, 0.47, 0.56]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_38410 = _bind$3[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_pad, v_dark.val, 0, 0.186, 0, item_38410]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_sweep = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_pad, v_polished.val, 0.23, 0.185, 0.08, 0.44, 0.014, 0.034]);
    const _tmp$3 = v_group_at.val;
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const v_carrier = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_fixed, 0.65, 1.61, _p$24]);
    const _tmp$4 = v_box.val;
    const _tmp$5 = v_steel.val;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_carrier, _tmp$5, 0, 0.12, _p$25, 0.39, 0.21, 0.9]);
    const v_spindle = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_carrier]);
    const _tmp$6 = v_drum.val;
    const _tmp$7 = v_polished.val;
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_spindle, _tmp$7, 0, _p$26, 0, 0.36, 0.16]);
    const _tmp$8 = v_ring.val;
    const _tmp$9 = v_steel.val;
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_spindle, _tmp$9, 0, _p$27, 0, 0.327]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.21]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$5) {
        const item_38748 = _bind$6[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_spindle, v_accent, item_38748, 0.052, 0, 0.092, 0.016, 0.061]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$11 = v_group_at.val;
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    const v_conditioner = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_fixed, 1.32, 1.384, _p$29]);
    const _tmp$12 = v_box.val;
    const _tmp$13 = v_steel.val;
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_conditioner, _tmp$13, _p$30, 0, 0.034, 0.62, 0.065, 0.095]);
    const _tmp$14 = v_drum.val;
    const _tmp$15 = v_polished.val;
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_conditioner, _tmp$15, _p$31, _p$32, 0.034, 0.095, 0.13]);
    const _tmp$16 = v_box.val;
    const _tmp$17 = v_steel.val;
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_fixed, _tmp$17, 1.29, 1.5, _p$33, 0.075, 0.083, 0.65]);
    const _tmp$18 = v_drum.val;
    const _tmp$19 = v_steel.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_fixed, _tmp$19, 1.29, 1.44, _p$34, 0.032, 0.15]);
    const _tmp$20 = v_drum.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    const v_slurry = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_fixed, v_signal, 1.25, 1.345, _p$35, 0.016, 0.18]);
    const _tmp$21 = v_ring.val;
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const v_rinse = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_fixed, v_signal, _p$36, 1.31, _p$37, 0.38]);
    const _tmp$22 = v_drum.val;
    const _tmp$23 = v_steel.val;
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_fixed, _tmp$23, _p$38, 1.11, _p$39, 0.44, 0.24]);
    const _tmp$24 = v_ring.val;
    const _tmp$25 = v_steel.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_fixed, _tmp$25, _p$40, 1.26, _p$41, 0.43]);
    const _tmp$26 = v_group_at.val;
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const v_cleaner = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_fixed, _p$42, 1.32, _p$43]);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.083);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 0.083]);
    const _p$45 = (v_y) => {
      const v_axle = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_cleaner, 0, v_y, 0]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_axle, v_shell.val, 0, 0, 0, 0.07, 0.57]), "rotation");
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "x", _p$46);
      const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
      const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$47, _p$48, 0, 0.12, 0.24]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$29 = 0;
      while (true) {
        const _ = _tmp$29;
        if (_ < _bind$8) {
          const item_39455 = _bind$9[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_axle, v_slate_blue.val, 0, 0, item_39455, 0.068]), "rotation"), "x", 0);
          _tmp$29 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_axle;
    };
    const v_brushes = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "map", [_p$45]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 0.31]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$28 = 0;
    while (true) {
      const _ = _tmp$28;
      if (_ < _bind$8) {
        const item_39577 = _bind$9[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cleaner, v_steel.val, 0, 0, item_39577, 0.2, 0.36, 0.069]);
        _tmp$28 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$29 = v_box.val;
    const _tmp$30 = v_steel.val;
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_fixed, _tmp$30, _p$47, 1.48, _p$48, 0.065, 0.5, 1.04]);
    const _tmp$31 = v_box.val;
    const _tmp$32 = v_shell.val;
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_cover, _tmp$32, 0, 2.35, _p$49, 3.42, 0.38, 1.71]);
    const _tmp$33 = v_box.val;
    const _tmp$34 = v_shell.val;
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_cover, _tmp$34, _p$50, 1.7, 0.13, 1.22, 1, 0.065]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_glass.val, 0.76, 1.78, 0.14, 1.26, 0.84, 0.042]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_dark.val, 0.76, 1.24, 0.15, 1.28, 0.092, 0.05]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.52);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$51, 1.52]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$35 = 0;
    while (true) {
      const _ = _tmp$35;
      if (_ < _bind$11) {
        const item_39881 = _bind$12[_];
        const _tmp$36 = v_box.val;
        const _tmp$37 = v_shell.val;
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_cover, _tmp$37, item_39881, 1.71, _p$52, 0.3, 1.51, 1.72]);
        _tmp$35 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pad", _1: v_pad }, { _0: "spindle", _1: v_spindle }, { _0: "cleaner", _1: v_cleaner }, { _0: "brushes", _1: v_brushes }, { _0: "conditioner", _1: v_conditioner }], 5))]);
    const _p$52 = (v_step, v_t, v_sample, v_inspection) => {
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_pad, "rotation");
      let _tmp$37;
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$54) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
        _tmp$37 = _p$55;
      } else {
        _tmp$37 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$36, "y", _tmp$37);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(v_spindle, "rotation");
      let _tmp$39;
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
        const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$55) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$56) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
        _tmp$39 = _p$57;
      } else {
        _tmp$39 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "y", _tmp$39);
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sweep, "visible", _p$55);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(v_conditioner, "rotation");
      let _tmp$41;
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.75);
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$57, _p$58);
      } else {
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.24);
        _tmp$41 = _p$57;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "y", _tmp$41);
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_slurry, "visible", _p$57);
      const v_lower = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0.54, 1]);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3get(v_carrier, "position");
      let _tmp$43;
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
        _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [1.57, 1.383, v_lower]);
      } else {
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
          _tmp$43 = 1.383;
        } else {
          _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [1.383, 1.61, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0, 0.26])]);
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "y", _tmp$43);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rinse, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        return _p$59;
      }), () => {
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.65, ">=");
        return _p$59;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_cleaner, "visible", v_inspection);
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(v_cleaner, "position");
      let _tmp$45;
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6number(1.61);
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0.64, 0.79]));
        const _p$61 = _tmp$46 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$60);
        _tmp$45 = _p$61;
      } else {
        _tmp$45 = 1.61;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "y", _tmp$45);
      const _p$60 = (v_brush, v_i) => {
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3get(v_brush, "rotation");
        let _tmp$47;
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
          let _tmp$48;
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
            _tmp$48 = 1;
          } else {
            const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            _tmp$48 = _p$63;
          }
          const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$48);
          const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
          const _p$64 = _tmp$49 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "max", [0, _p$63]));
          const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$64) * _M0FP36vectie14moontown_2dweb6bridge6number(36);
          _tmp$47 = _p$65;
        } else {
          _tmp$47 = 0;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "z", _tmp$47);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_brushes, "forEach", [_p$60]);
      const v_transfer = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0.26, 0.62]);
      const v_release = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0, 0.26]);
      const v_seat = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0.62, 0.78]);
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position");
      let _tmp$47;
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
        const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
        const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
        _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "lerp", [0.65, _p$62, v_transfer]);
      } else {
        _tmp$47 = 0.65;
      }
      const _tmp$48 = _tmp$47;
      let _tmp$49;
      const _p$62 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
        _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [1.447, 1.254, v_lower]);
      } else {
        const _p$63 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$63)) {
          _tmp$49 = 1.254;
        } else {
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(0.23) * _M0FP36vectie14moontown_2dweb6bridge6number(v_release);
          const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(1.254, _p$64));
          const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(0.164) * _M0FP36vectie14moontown_2dweb6bridge6number(v_seat);
          const _p$66 = _tmp$50 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$65);
          _tmp$49 = _p$66;
        }
      }
      const _tmp$50 = _tmp$49;
      const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "set", [_tmp$48, _tmp$50, _p$63]);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "rotation");
      let _tmp$52;
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$64)) {
        _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI");
      } else {
        const _p$65 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$65)) {
          const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0, 0.54]));
          _tmp$52 = _p$66;
        } else {
          const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_release);
          const _p$67 = _tmp$53 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$66);
          _tmp$52 = _p$67;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "x", _tmp$52);
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "rotation");
      let _tmp$54;
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$65)) {
        const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$66) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$67) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
        _tmp$54 = _p$68;
      } else {
        _tmp$54 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$53, "y", _tmp$54);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$52;
  };
  v_cmp.val = _p$22;
  const _p$23 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const v_head = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp = v_group_at.val;
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_dicing_table = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_fixed, _p$24, 0, _p$25]);
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_dicing_table]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ring.val, [v_frame, v_steel.val, 0, 1.277, 0, 0.42]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_frame, v_slate_blue.val, 0, 1.274, 0, 0.393, 0.022]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_dicing_table, v_dark.val, 0, 1.19, 0, 0.44, 0.14]);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 1]);
    const _p$27 = (v_side) => {
      const _tmp$3 = v_group_at.val;
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
      const v_clamp = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_dicing_table, _p$28, 1.28, 0]);
      const _tmp$4 = v_box.val;
      const _tmp$5 = v_steel.val;
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.024);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_clamp, _tmp$5, _p$29, 0, 0, 0.095, 0.086, 0.2]);
      const _tmp$6 = v_box.val;
      const _tmp$7 = v_polished.val;
      const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_side);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) * _M0FP36vectie14moontown_2dweb6bridge6number(0.032);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_clamp, _tmp$7, _p$31, 0.045, 0, 0.11, 0.045, 0.16]);
      return v_clamp;
    };
    const v_clamps = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$27]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 1]);
    const _p$29 = (v_side) => {
      const _tmp$4 = v_group_at.val;
      const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.128);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, _p$31);
      const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
      const v_head$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_fixed, _tmp$5, 1.51, _p$32]);
      const v_blade = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_head$2, v_polished.val, 0, 0, 0, 0.186, 0.023]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_blade, "rotation");
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "z", _p$33);
      const _tmp$7 = v_drum.val;
      const _tmp$8 = v_steel.val;
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.097);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_head$2, _tmp$8, _p$34, 0, 0, 0.105, 0.176]), "rotation");
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "z", _p$35);
      const _tmp$10 = v_box.val;
      const _tmp$11 = v_dark.val;
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.198);
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.027);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_head$2, _tmp$11, _p$36, 0.042, _p$37, 0.24, 0.27, 0.28]);
      const v_coolant = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_head$2]);
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.083);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 0.083]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$2) {
          const item_42040 = _bind$3[_];
          const _tmp$13 = v_box.val;
          const _tmp$14 = v_steel.val;
          const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.012);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_head$2, _tmp$14, 0, _p$39, item_42040, 0.07, 0.052, 0.042]);
          const _tmp$15 = v_box.val;
          const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.101);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_coolant, v_signal, 0, _p$40, item_42040, 0.013, 0.146, 0.015]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "head", _1: v_head$2 }, { _0: "coolant", _1: v_coolant }], 2));
    };
    const v_saws = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$29]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.128);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.128]);
    const _p$31 = (v_x) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_dicing_table, v_dark.val, v_x, 1.313, 0, 0.014, 0.007, 0.53]);
    const v_kerfs = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$31]);
    const _tmp$5 = v_box.val;
    const _tmp$6 = v_steel.val;
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.95);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_fixed, _tmp$6, 0, 2.18, _p$32, 2.77, 0.17, 0.38]);
    const _tmp$7 = v_group_at.val;
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    v_head.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_fixed, 0.5, 1.83, _p$33]);
    const _tmp$8 = v_box.val;
    const _tmp$9 = v_head.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$9, v_accent, 0, 0.14, _p$34, 0.36, 0.3, 0.5]);
    const _tmp$10 = v_drum.val;
    const _tmp$11 = v_head.val;
    const _tmp$12 = v_steel.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _tmp$12, 0, _p$35, 0.01, 0.07, 0.24]);
    const _tmp$13 = v_box.val;
    const _tmp$14 = v_head.val;
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
    const v_die = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, v_signal, 0, _p$36, 0.01, 0.119, 0.023, 0.097]);
    const _tmp$15 = v_drum.val;
    const _tmp$16 = v_polished.val;
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_eject = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_fixed, _tmp$16, _p$37, 1.244, _p$38, 0.023, 0.108]);
    const _tmp$17 = v_box.val;
    const _tmp$18 = v_steel.val;
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_fixed, _tmp$18, 0.98, 1.19, _p$39, 0.76, 0.16, 0.65]);
    const _tmp$19 = v_box.val;
    const _tmp$20 = v_slate_blue.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_fixed, _tmp$20, 0.93, 0.94, _p$40, 1.23, 0.57, 0.51]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.77, 1, 1.23]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$2) {
        const item_42678 = _bind$3[_];
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42, _p$43]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$22 = 0;
        while (true) {
          const _$2 = _tmp$22;
          if (_$2 < _bind$5) {
            const item_42715 = _bind$6[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_fixed, v_accent, item_42678, 1.29, item_42715, 0.136, 0.042, 0.112]);
            _tmp$22 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$21 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 2.13]), _M0FP36vectie14moontown_2dweb6bridge4list([0.88, 2.41])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$5) {
        const item_42796 = _bind$6[_];
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_42796, "0");
        const v_height = _M0FP36vectie14moontown_2dweb6bridge3get(item_42796, "1");
        const _tmp$23 = v_box.val;
        const _tmp$24 = v_shell.val;
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_cover, _tmp$24, v_x, v_height, _p$42, 1.62, 0.19, 1.7]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_slate_blue.val, v_x, 1.47, 0.123, 1.51, 0.37, 0.073]);
        const _tmp$25 = v_box.val;
        const _tmp$26 = v_glass.val;
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_height, 1.64)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(1.67);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_cover, _tmp$26, v_x, _p$43, 0.149, 1.41, _p$44, 0.036]);
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$45, 1]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$27 = 0;
        while (true) {
          const _$2 = _tmp$27;
          if (_$2 < _bind$8) {
            const item_43020 = _bind$9[_$2];
            const _tmp$28 = v_box.val;
            const _tmp$29 = v_shell.val;
            const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(item_43020) * _M0FP36vectie14moontown_2dweb6bridge6number(0.75);
            const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$46);
            const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_height, 1.1)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
            const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(1.1);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_cover, _tmp$29, _tmp$30, _p$47, _p$48, 0.14, _p$49, 1.67]);
            _tmp$27 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$22 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dicingTable", _1: v_dicing_table }, { _0: "clamps", _1: v_clamps }, { _0: "saws", _1: v_saws }, { _0: "head", _1: v_head.val }], 4))]);
    const _p$42 = (v_step, v_t, v_sample, v_inspection) => {
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_saws, "entries", []));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$23 = 0;
      while (true) {
        const _ = _tmp$23;
        if (_ < _bind$8) {
          const item_43209 = _bind$9[_];
          const v_i = _M0FP36vectie14moontown_2dweb6bridge3get(item_43209, "0");
          const group_43222 = _M0FP36vectie14moontown_2dweb6bridge3get(item_43209, "1");
          const v_head$2 = _M0FP36vectie14moontown_2dweb6bridge3get(group_43222, "head");
          const v_coolant = _M0FP36vectie14moontown_2dweb6bridge3get(group_43222, "coolant");
          const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3get(v_head$2, "position");
          let _tmp$25;
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
            const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
            _tmp$25 = _p$44;
          } else {
            const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.55);
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
            _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$44, _p$45);
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "z", _tmp$25);
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3get(v_head$2, "position");
          let _tmp$27;
          const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
            _tmp$27 = 1.476;
          } else {
            _tmp$27 = 1.82;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "y", _tmp$27);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_coolant, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
            return _p$45;
          }));
          _tmp$23 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_kerfs);
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$24 = 0;
      while (true) {
        const _ = _tmp$24;
        if (_ < _bind$11) {
          const item_43403 = _bind$12[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(item_43403, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_step, 0, ">");
            return _p$43;
          }));
          const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(item_43403, "scale");
          const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6number(0.52);
          let _tmp$27;
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
            _tmp$27 = v_t;
          } else {
            _tmp$27 = 1;
          }
          const _p$44 = _tmp$26 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$27);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "z", _p$44);
          const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3get(item_43403, "position");
          const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
          const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_43403, "scale"), "z")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_p$45, _p$46));
          _tmp$24 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_travel = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0.18, 0.87]);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_head.val, "position");
      let _tmp$26;
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(1.68) * _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
        _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$44, _p$45);
      } else {
        _tmp$26 = 0.98;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "x", _tmp$26);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3get(v_head.val, "position");
      let _tmp$28;
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6number(0.33);
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
        const _p$46 = _tmp$29 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "sin", [_p$45]));
        _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3add(1.55, _p$46);
      } else {
        _tmp$28 = 1.86;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "y", _tmp$28);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_eject, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        return _p$45;
      }));
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(v_eject, "position");
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6number(0.086);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "abs", [_p$45])) * _M0FP36vectie14moontown_2dweb6bridge6number(6);
      const _p$47 = _tmp$32 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$46);
      const _p$48 = _tmp$30 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "max", [0, _p$47]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "y", _M0FP36vectie14moontown_2dweb6bridge3add(1.228, _p$48));
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_die, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$49, () => {
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.15, ">=");
        return _p$50;
      }), () => {
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.93, "<");
        return _p$50;
      }));
      const v_mount = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0.06, 0.67]);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dicing_table, "position");
      let _tmp$35;
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
        _tmp$35 = _p$51;
      } else {
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
          const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
          const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52);
          const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.52) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
          const _p$54 = _tmp$36 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$53);
          _tmp$35 = _p$54;
        } else {
          const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
          const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.26) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0, 0.18]));
          _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$52, _p$53);
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "z", _tmp$35);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "position");
      let _tmp$37;
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
        const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mount);
        const _p$54 = _tmp$38 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$53);
        _tmp$37 = _p$54;
      } else {
        _tmp$37 = 0;
      }
      const _tmp$38 = _tmp$37;
      let _tmp$39;
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mount);
        const _p$54 = _tmp$40 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$53);
        _tmp$39 = _p$54;
      } else {
        _tmp$39 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "set", [_tmp$38, _tmp$39, 0]);
      const _p$53 = (v_clamp, v_i) => {
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(v_clamp, "position");
        let _tmp$41;
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
          const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          _tmp$41 = _p$55;
        } else {
          _tmp$41 = 1;
        }
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$41);
        let _tmp$43;
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
          const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
          const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0.67, 0.96]));
          const _p$57 = _tmp$44 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$56);
          _tmp$43 = _p$57;
        } else {
          _tmp$43 = 0;
        }
        const _p$56 = _tmp$42 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.44, _tmp$43));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "x", _p$56);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_clamps, "forEach", [_p$53]);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sample, "position");
      const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "set", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$54, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "position"), "x")), _M0FP36vectie14moontown_2dweb6bridge3add(1.295, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "position"), "y")), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_dicing_table, "position"), "z")]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$42;
  };
  v_package_tool.val = _p$23;
  const _p$24 = (v_fixed, v_cover, v_accent, v_signal, v_add_details) => {
    const _tmp = v_group_at.val;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const v_trays = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_fixed, 0, 1.16, _p$25]);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0, v_accent]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4list([1.1, _p$27, _M0FP36vectie14moontown_2dweb6bridge3get(v_tray_colors.val, _M0FP36vectie14moontown_2dweb6bridge4text(0))]), _M0FP36vectie14moontown_2dweb6bridge4list([1.1, 0.29, _M0FP36vectie14moontown_2dweb6bridge3get(v_tray_colors.val, _M0FP36vectie14moontown_2dweb6bridge4text(1))])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_44461 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_44461, "0");
        const v_z = _M0FP36vectie14moontown_2dweb6bridge3get(item_44461, "1");
        const v_material = _M0FP36vectie14moontown_2dweb6bridge3get(item_44461, "2");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_trays, v_steel.val, v_x, 0, v_z, 0.73, 0.11, 0.52]);
        let v_i = 0;
        let first_44605 = true;
        while (true) {
          if (first_44605) {
            first_44605 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            break;
          }
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
            continue;
          }
          const _tmp$4 = v_box.val;
          const _p$30 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(3));
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) * _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$32);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "floor", [_p$33])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_trays, v_material, _tmp$5, 0.088, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$35), 0.118, 0.042, 0.12]);
          continue;
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_box.val;
    const _tmp$5 = v_dark.val;
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_fixed, _tmp$5, 0, 1.19, _p$28, 0.65, 0.16, 0.61]);
    const _tmp$6 = v_box.val;
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fixed, v_accent, 0, 1.285, _p$29, 0.22, 0.075, 0.2]);
    const v_contacts = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31, 0.02, 0.06]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$5) {
        const item_44874 = _bind$6[_];
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 0.06]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$8 = 0;
        while (true) {
          const _$2 = _tmp$8;
          if (_$2 < _bind$8) {
            const item_44909 = _bind$9[_$2];
            const _tmp$9 = v_box.val;
            const _tmp$10 = v_carrier_amber.val;
            const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_contacts, _tmp$10, item_44874, 1.324, _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, item_44909), 0.016, 0.019, 0.022]);
            _tmp$8 = _$2 + 1 | 0;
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
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_contacts]);
    const v_route = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
    const v_signal_start = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [0, 1.617, _p$32]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const v_signal_end = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [0, 1.333, _p$33]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_link.val, [v_route, v_signal, v_signal_start, v_signal_end, 0.011]);
    const v_pulse = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, [v_route, v_signal, 0, 0, 0, 0.029, 0.071]);
    const _tmp$10 = v_box.val;
    const _tmp$11 = v_steel.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_fixed, _tmp$11, 0, 2.08, _p$34, 3.07, 0.13, 0.44]);
    const _tmp$12 = v_box.val;
    const _tmp$13 = v_steel.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.49);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_fixed, _tmp$13, 0, 1.1, _p$35, 1.39, 1.42, 0.52]);
    const _tmp$14 = v_box.val;
    const _tmp$15 = v_dark.val;
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_fixed, _tmp$15, 0, 1.61, _p$36, 1.23, 0.28, 0.08]);
    let v_i = 0;
    let first_45389 = true;
    while (true) {
      if (first_45389) {
        first_45389 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 7, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        break;
      }
      const _tmp$16 = v_box.val;
      const _tmp$17 = v_polished.val;
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(0.148);
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.151);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_fixed, _tmp$17, _p$39, 1.64, _p$40, 0.09, 0.106, 0.031]);
      continue;
    }
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0.36]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$8) {
        const item_45469 = _bind$9[_];
        const _tmp$17 = v_link.val;
        const _tmp$18 = v_slate_blue.val;
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$19, [item_45469, 1.61, _p$38]);
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(item_45469) * _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.94);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_fixed, _tmp$18, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$21, [_p$39, 1.3, _p$40]), 0.022]);
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$17 = v_group_at.val;
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const v_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_fixed, _p$38, 1.78, _p$39]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_arm, v_accent, 0, 0.16, 0, 0.29, 0.33, 0.35]);
    const _tmp$18 = v_drum.val;
    const _tmp$19 = v_steel.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.081);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_arm, _tmp$19, 0, _p$40, 0, 0.051, 0.25]);
    const _tmp$20 = v_box.val;
    const _tmp$21 = v_dark.val;
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const v_package_part = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_arm, _tmp$21, 0, _p$41, 0, 0.118, 0.042, 0.12]);
    const v_sorted = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]);
    const _tmp$22 = v_box.val;
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(v_tray_colors.val, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.11);
    const v_pass = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_sorted, _tmp$23, 1.1, 1.248, _p$42, 0.118, 0.042, 0.12]);
    const _tmp$24 = v_box.val;
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_tray_colors.val, _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const v_review = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_sorted, _tmp$25, 1.1, 1.248, _p$43, 0.118, 0.042, 0.12]);
    const _tmp$26 = v_box.val;
    const _tmp$27 = v_dark.val;
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const v_waiting = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_sorted, _tmp$27, 0, 1.347, _p$44, 0.118, 0.042, 0.12]);
    const v_readout = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_fixed]), v_signal, 0.54, 1.53, 0.13, 0.31, 0.11, 0.036]);
    const _tmp$28 = v_box.val;
    const _tmp$29 = v_shell.val;
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_cover, _tmp$29, 0, 2.28, _p$45, 3.55, 0.24, 1.61]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_glass.val, 0, 1.75, 0.147, 1.35, 0.69, 0.046]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.08);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 1.08]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$30 = 0;
    while (true) {
      const _ = _tmp$30;
      if (_ < _bind$11) {
        const item_46175 = _bind$12[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_shell.val, item_46175, 1.83, 0.126, 0.72, 0.61, 0.086]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_dark.val, item_46175, 1.45, 0.163, 0.71, 0.2, 0.067]);
        _tmp$30 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_cover, v_accent, 0, 2.11, 0.17, 3.26, 0.075, 0.026]);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.53);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 1.53]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$31 = 0;
    while (true) {
      const _ = _tmp$31;
      if (_ < _bind$14) {
        const item_46351 = _bind$15[_];
        const _tmp$32 = v_box.val;
        const _tmp$33 = v_shell.val;
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_cover, _tmp$33, item_46351, 1.64, _p$48, 0.3, 1.42, 1.57]);
        _tmp$31 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_add_details, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "trays", _1: v_trays }, { _0: "arm", _1: v_arm }], 2))]);
    const _p$48 = (v_step, v_t, _v__sample, v_inspection) => {
      const v_move = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "smoothstep");
      const v_transfer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_move, [v_t, 0.15, 0.7]);
      const v_to_pass = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_move, [v_t, 0.03, 0.31]);
      const v_back = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_move, [v_t, 0.36, 0.61]);
      const v_to_review = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_move, [v_t, 0.65, 0.93]);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_to_pass);
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "sin", [_p$49])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.27);
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "sin", [_p$51])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$50, _p$52);
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_to_review);
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "sin", [_p$53])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
      const v_raised = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$34, _p$54);
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_to_pass) - _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
      const v_reach = _M0FP36vectie14moontown_2dweb6bridge3add(_p$55, v_to_review);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm, "position");
      let _tmp$37;
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
        const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57);
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_transfer);
        const _p$59 = _tmp$38 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$58);
        _tmp$37 = _p$59;
      } else {
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
          _tmp$37 = 0;
        } else {
          const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(1.1) * _M0FP36vectie14moontown_2dweb6bridge6number(v_reach);
          _tmp$37 = _p$58;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$36, "x", _tmp$37);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm, "position");
      const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
      let _tmp$39;
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
        const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$59);
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_transfer);
        const _p$61 = _tmp$40 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$60);
        _tmp$39 = _p$61;
      } else {
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
          const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
          const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$60);
          const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_to_pass) - _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
          const _p$62 = _tmp$40 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$61);
          const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(0.19) * _M0FP36vectie14moontown_2dweb6bridge6number(v_to_review);
          _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$62, _p$63);
        } else {
          _tmp$39 = 0;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_p$57, _tmp$39));
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm, "position");
      let _tmp$41;
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_move, [v_t, 0.04, 0.28]));
        _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3add(1.48, _p$60);
      } else {
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
          const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6number(1.79);
          const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(0.217) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_move, [v_t, 0, 0.45]));
          const _p$62 = _tmp$42 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$61);
          _tmp$41 = _p$62;
        } else {
          const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(1.573, v_raised));
          const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(0.095) * _M0FP36vectie14moontown_2dweb6bridge6number(v_reach);
          const _p$62 = _tmp$42 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$61);
          _tmp$41 = _p$62;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "y", _tmp$41);
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_package_part, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$60, () => {
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$61, () => {
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.06, ">");
          return _p$62;
        });
      }), () => {
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$61, () => {
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.34, "<");
          return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$62, () => {
            const _p$63 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.63, ">=");
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$63, () => {
              const _p$64 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.95, "<");
              return _p$64;
            });
          });
        });
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sorted, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 2);
        return _p$61;
      }));
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.34, ">=");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pass, "visible", _p$61);
      const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.95, ">=");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_review, "visible", _p$62);
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.44, ">=");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_waiting, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$63, () => {
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.63, "<");
        return _p$64;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_route, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
        return _p$64;
      }), () => {
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.5, ">");
        return _p$64;
      }));
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_pulse, "position"), "copy", [v_signal_start]);
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$64) * _M0FP36vectie14moontown_2dweb6bridge6number(12);
      const _p$66 = _tmp$43 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "cos", [_p$65]));
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$66) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "lerp", [v_signal_end, _p$67]);
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_readout, "visible", _p$68);
      const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3get(v_readout, "scale");
      const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(0.14) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$45, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.077, _p$69));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$48;
  };
  v_final_test.val = _p$24;
  const _p$25 = (v_parent, v_s, v_index, v_contact) => {
    const v_fixed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_is_euv = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_assemblies = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_anchors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_load_assemblies = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$26 = () => {
      const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_assemblies.val, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_assemblies.val, "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_is_euv.val) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildNxeAssemblies"), [v_fixed.val, v_anchors.val]) : _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildProcessAssemblies"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "id"), v_fixed.val, v_anchors.val])])]));
      }
      return v_assemblies.val;
    };
    v_load_assemblies.val = _p$26;
    const _tmp = v_group_at.val;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x");
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x")])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.9);
    const v_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$27), 0, _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "z")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_mount, "name", _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "id"));
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mount, "rotation");
    let _tmp$4;
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x"), 0, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _tmp$4 = _p$29;
    } else {
      const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _tmp$4 = _p$30;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _tmp$4);
    const v_root = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_mount]);
    v_fixed.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_root]);
    const v_cover = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_root]);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
    v_is_euv.val = _p$29;
    const v_shadow = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PlaneGeometry"), [_M0FP36vectie14moontown_2dweb6bridge5truth(v_is_euv.val) ? 6.3 : 4.8, 3.1]), v_contact]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_shadow, "rotation");
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "x", _p$31);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_shadow, "position");
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.95);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "set", [0, 0.009, _p$32]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "add", [v_shadow]);
    const v_accent = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "color") }, { _0: "roughness", _1: 0.5 }], 2))]);
    const v_signal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lit.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "color")]);
    const v_lamp = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lit.val, [5610897]);
    const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_is_euv.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
      const _tmp$7 = v_box.val;
      const _tmp$8 = v_fixed.val;
      const _tmp$9 = v_steel.val;
      const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_tmp$8, _tmp$9, 0, 0.17, _p$34, 3.56, 0.34, 2.25]);
      const _tmp$10 = v_box.val;
      const _tmp$11 = v_fixed.val;
      const _tmp$12 = v_shell.val;
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _tmp$12, 0, 0.6, _p$35, 3.4, 0.58, 1.85]);
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_fixed.val, v_steel.val, 0, 1.11, 0.86, 0.77, 0.095, 0.69]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_fixed.val, v_dark.val, 1.48, 1.35, 0.22, 0.43, 0.57, 0.22]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_fixed.val, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lit.val, [5811392]), 1.48, 1.46, 0.34, 0.35, 0.23, 0.023]);
    let v_i = 0;
    let first_48683 = true;
    while (true) {
      if (first_48683) {
        first_48683 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        break;
      }
      const _tmp$7 = v_box.val;
      const _tmp$8 = v_fixed.val;
      const _tmp$9 = v_steel.val;
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_tmp$8, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge3add(1.36, _p$35), 1.29, 0.34, 0.064, 0.048, 0.021]);
      continue;
    }
    const _tmp$7 = v_box.val;
    const _tmp$8 = v_fixed.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_tmp$8, v_lamp, 1.54, 1.75, _p$34, 0.14, 0.18, 0.14]);
    const _tmp$9 = v_box.val;
    const _tmp$10 = v_fixed.val;
    const _tmp$11 = v_steel.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _tmp$11, 1.54, 1.64, _p$35, 0.11, 0.12, 0.11]);
    let v_i$2 = 0;
    let first_48851 = true;
    while (true) {
      if (first_48851) {
        first_48851 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 5, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
        break;
      }
      const _tmp$12 = v_box.val;
      const _tmp$13 = v_fixed.val;
      const _tmp$14 = v_steel.val;
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.13);
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, _p$38), 0.62, 0.27, 0.08, 0.055, 0.018]);
      continue;
    }
    v_assemblies.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    v_anchors.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    const _tmp$12 = v_tool_builders.val;
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4text(v_index);
    const _tmp$14 = v_fixed.val;
    const _p$36 = (v_parts) => {
      v_anchors.val = v_parts;
      v_anchors.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_action = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, _tmp$13, [_tmp$14, v_cover, v_accent, v_signal, _p$36]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_fixed.val]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_cover]);
    const _tmp$15 = v_sign.val;
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "name");
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "id");
    const _p$37 = "#";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "color"), "toString", [16]);
    const _p$38 = "0";
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "padStart", [6, _p$38]));
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const v_label = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_root, _tmp$16, _tmp$17, _tmp$19, _p$39, _M0FP36vectie14moontown_2dweb6bridge3get(v_sign_heights.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), _M0FP36vectie14moontown_2dweb6bridge5truth(v_is_euv.val) ? 0.302 : 0.18, 1.77]);
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_wafer.val, [v_root]);
    const _tmp$20 = v_box.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
    const v_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_root, v_accent, 0, 1.24, _p$40, 0.6, 0.043, 0.13]);
    const _tmp$21 = v_box.val;
    const _tmp$22 = v_dark.val;
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_sign_heights.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
    const v_pick = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_root, _tmp$22, 0, _p$41, _p$42, _M0FP36vectie14moontown_2dweb6bridge5truth(v_is_euv.val) ? 5.22 : 3.55, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_sign_heights.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), 0.4), 1.95]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pick, "visible", false);
    const _tmp$23 = { _0: "mount", _1: v_mount };
    const _tmp$24 = { _0: "root", _1: v_root };
    const _tmp$25 = { _0: "cover", _1: v_cover };
    const _tmp$26 = { _0: "label", _1: v_label };
    const _tmp$27 = { _0: "pick", _1: _M0FP36vectie14moontown_2dweb6bridge4list([v_pick]) };
    const _tmp$28 = { _0: "wafer", _1: v_wafer };
    const _tmp$29 = { _0: "arm", _1: v_arm };
    const _tmp$30 = { _0: "lamp", _1: v_lamp };
    const _tmp$31 = { _0: "action", _1: v_action };
    const _tmp$32 = { _0: "index", _1: v_index };
    const _tmp$33 = { _0: "assemblies", _1: v_assemblies.val };
    const _tmp$34 = { _0: "loadAssemblies", _1: v_load_assemblies.val };
    const _p$43 = "";
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$33, _tmp$34, { _0: "assemblyFocus", _1: _p$43 }], 13));
  };
  v_machine.val = _p$25;
  const _p$26 = (v_machine$2, v_step, v_t, v_active, arg_4, arg_5) => {
    const v_inspection = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => false);
    const v_operation = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => {
      const _p$27 = "";
      return _p$27;
    });
    const v_index = _M0FP36vectie14moontown_2dweb6bridge3get(v_machine$2, "index");
    const v_wafer = _M0FP36vectie14moontown_2dweb6bridge3get(v_machine$2, "wafer");
    const v_arm = _M0FP36vectie14moontown_2dweb6bridge3get(v_machine$2, "arm");
    const v_action = _M0FP36vectie14moontown_2dweb6bridge3get(v_machine$2, "action");
    let v_at_process;
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      v_at_process = v_t;
    } else {
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$28, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
        const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
        return _p$29;
      })))) {
        v_at_process = 1;
      } else {
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        v_at_process = _p$29;
      }
    }
    const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => {
      const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 11);
      return _p$29;
    }), () => v_active));
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "position");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "set", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "lerp", [_p$29, _M0FP36vectie14moontown_2dweb6bridge3get(v_wafer_centers.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), v_at_process]), 1.295, _M0FP36vectie14moontown_2dweb6bridge3get(v_wafer_depths.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "rotation"), "set", [0, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_action, [_M0FP36vectie14moontown_2dweb6bridge5truth(v_active) ? v_step : 0, _M0FP36vectie14moontown_2dweb6bridge5truth(v_active) ? v_t : 0, v_wafer, v_inspection, v_operation]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspection)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_machine$2, "loadAssemblies", []);
    }
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine$2, "assemblies"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_50222 = _bind$3[_];
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_50222, "id");
        const v_groups = _M0FP36vectie14moontown_2dweb6bridge3get(item_50222, "groups");
        const v_visible = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspection, () => {
          const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine$2, "assemblyFocus"));
          return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$30, () => {
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_machine$2, "assemblyFocus"), v_id);
            return _p$31;
          });
        });
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_groups);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$5) {
            const item_50356 = _bind$6[_$2];
            _M0FP36vectie14moontown_2dweb6bridge3put(item_50356, "visible", v_visible);
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_arm, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "visible")), () => {
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
      return _p$30;
    }), () => {
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_step, 0);
      return _p$30;
    }), () => {
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.05, ">");
      return _p$30;
    }), () => {
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.87, "<");
      return _p$30;
    }));
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm, "position");
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "position"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "x", _p$30);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_arm, "position"), "z", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_wafer, "position"), "z"));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_pose_tool.val = _p$26;
  const _p$27 = (v_parent, v_color, v_x) => {
    const v_person = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_person]);
    const v_suit = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_color }, { _0: "roughness", _1: 0.7 }], 2))]);
    const v_body = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_rig_geometry.val, v_suit]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "position"), "y", 1.04);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "scale"), "set", [1.55, 1.24, 1]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_person, "add", [v_body]);
    const v_head = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_rig_geometry.val, v_shell.val]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_head, "position"), "y", 1.52);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_head, "scale"), "set", [1.04, 0.69, 1]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_person, "add", [v_head]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_person, v_dark.val, 0, 1.54, 0.114, 0.166, 0.075, 0.031]);
    const v_legs = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_arms = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_51007 = _bind$3[_];
        const v_leg = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_leg, "position");
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(item_51007) * _M0FP36vectie14moontown_2dweb6bridge6number(0.1);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_p$29, 0.79, 0]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_person, "add", [v_leg]);
        const _tmp$3 = v_box.val;
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_leg, v_suit, 0, _p$30, 0, 0.15, 0.55, 0.17]);
        const _tmp$4 = v_box.val;
        const _tmp$5 = v_steel.val;
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_leg, _tmp$5, 0, _p$31, 0.048, 0.17, 0.13, 0.25]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_legs, "push", [v_leg]);
        const v_arm = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_arm, "position");
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(item_51007) * _M0FP36vectie14moontown_2dweb6bridge6number(0.207);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "set", [_p$32, 1.21, 0]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_person, "add", [v_arm]);
        const _tmp$7 = v_box.val;
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_arm, v_suit, 0, _p$33, 0, 0.13, 0.37, 0.14]);
        const _tmp$8 = v_box.val;
        const _tmp$9 = v_shell.val;
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_arm, _tmp$9, 0, _p$34, 0, 0.1, 0.12, 0.11]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_arms, "push", [v_arm]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_shadow = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CircleGeometry"), [0.4, 18]), _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 2706259 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.17 }, { _0: "depthWrite", _1: false }], 4))])]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_shadow, "rotation");
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "x", _p$30);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_shadow, "scale"), "set", [1, 0.62, 1]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_shadow, "position"), "y", 0.008);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_shadow]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "person", _1: v_person }, { _0: "legs", _1: v_legs }, { _0: "arms", _1: v_arms }, { _0: "shadow", _1: v_shadow }, { _0: "x", _1: v_x }], 5));
  };
  v_agent.val = _p$27;
  const _p$28 = (v_parent, v_hue) => {
    const v_trolley = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_trolley]);
    const v_car = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_hue }, { _0: "metalness", _1: 0.16 }, { _0: "roughness", _1: 0.32 }], 3))]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_trolley, v_steel.val, 0, 0.096, 0, 0.42, 0.16, 0.52]);
    const _tmp = v_box.val;
    const _tmp$2 = v_shell.val;
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.125);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_trolley, _tmp$2, 0, _p$29, 0, 0.73, 0.26, 0.76]);
    const _tmp$3 = v_box.val;
    const _tmp$4 = v_dark.val;
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_trolley, _tmp$4, 0, _p$30, 0.01, 0.6, 0.09, 0.59]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.33]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_52000 = _bind$3[_];
        const _tmp$6 = v_box.val;
        const _tmp$7 = v_shell.val;
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_trolley, _tmp$7, item_52000, _p$32, 0, 0.082, 0.26, 0.65]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = v_box.val;
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lit.val, [v_hue]);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_trolley, _tmp$7, 0, _p$32, 0.384, 0.19, 0.034, 0.018]);
    const v_hoist = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_trolley]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.11]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$5) {
        const item_52153 = _bind$6[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_hoist, v_steel.val, item_52153, 0, 0, 0.024, 1, 0.052]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_carrier = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_trolley]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_foup.val, [v_carrier, v_car, 0, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_carrier, v_steel.val, 0, 0.309, 0, 0.31, 0.064, 0.19]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_trolley]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_hoist]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_carrier]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "trolley", _1: v_trolley }, { _0: "hoist", _1: v_hoist }, { _0: "carrier", _1: v_carrier }], 3));
  };
  v_pod.val = _p$28;
  const _p$29 = (v_root) => {
    const v_floor = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "map", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_grid_texture.val, []) }, { _0: "roughness", _1: 0.74 }], 2))]);
    const v_wall = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 14412265 }, { _0: "roughness", _1: 0.7 }], 2))]);
    const v_beam = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 10335418 }, { _0: "roughness", _1: 0.62 }], 2))]);
    const v_white = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 15335423 }], 1))]);
    const v_stripe = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 6004132 }], 1))]);
    const v_garden = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 10337184 }, { _0: "roughness", _1: 1 }], 2))]);
    const v_foliage = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 6527368 }, { _0: "roughness", _1: 1 }], 2))]);
    const v_trunk = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 9269601 }], 1))]);
    const v_static_bits = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_root]);
    const _p$30 = "Cleanroom Structure";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_static_bits, "name", _p$30);
    const v_yard = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_root]);
    const _p$31 = "Campus";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_yard, "name", _p$31);
    const _tmp = v_box.val;
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_static_bits, v_floor, 0, _p$32, 0, 22, 0.28, 54]);
    const _tmp$2 = v_box.val;
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_static_bits, v_beam, 0, _p$33, 0, 22.4, 0.3, 54.4]);
    const _tmp$3 = v_box.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_yard, v_garden, 0, _p$34, 0, 44, 0.08, 66]);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.55);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 2.55]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_53286 = _bind$3[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_stripe, item_53286, 0.004, 0, 0.065, 0.008, 49.2]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(10.95);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 10.95]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$5) {
        const item_53364 = _bind$6[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_wall, item_53364, 0.45, 0, 0.16, 0.9, 54]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_wall, item_53364, 4.1, 0, 0.2, 1.05, 54]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_glass.val, item_53364, 2.26, 0, 0.06, 2.73, 54]);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(25);
        let v_z = _p$37;
        let first_53539 = true;
        while (true) {
          if (first_53539) {
            first_53539 = false;
          } else {
            v_z = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 5);
            v_z;
          }
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 25, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
            break;
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_beam, item_53364, 2.25, v_z, 0.23, 3.5, 0.14]);
          continue;
        }
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(23);
        let v_z$2 = _p$38;
        let first_53611 = true;
        while (true) {
          if (first_53611) {
            first_53611 = false;
          } else {
            v_z$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z$2, 4);
            v_z$2;
          }
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z$2, 23, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
            break;
          }
          const _tmp$6 = v_box.val;
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(item_53364) * _M0FP36vectie14moontown_2dweb6bridge6number(0.9);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_static_bits, v_beam, _p$40, 0.006, v_z$2, 0.74, 0.014, 1.08]);
          let v_i = 0;
          let first_53699 = true;
          while (true) {
            if (first_53699) {
              first_53699 = false;
            } else {
              v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
              v_i;
            }
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 5, "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
              break;
            }
            const _tmp$7 = v_box.val;
            const _tmp$8 = v_steel.val;
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(item_53364) * _M0FP36vectie14moontown_2dweb6bridge6number(0.9);
            const _tmp$9 = v_z$2;
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$43) * _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_static_bits, _tmp$8, _p$42, 0.016, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$44), 0.6, 0.01, 0.038]);
            continue;
          }
          continue;
        }
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(24);
        let v_z$3 = _p$39;
        let first_53789 = true;
        while (true) {
          if (first_53789) {
            first_53789 = false;
          } else {
            v_z$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z$3, 8);
            v_z$3;
          }
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z$3, 24, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
            break;
          }
          const _tmp$6 = v_box.val;
          const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(item_53364) * _M0FP36vectie14moontown_2dweb6bridge6number(1.31);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_yard, v_trunk, _p$41, 0.67, v_z$3, 0.23, 2.6, 0.23]);
          let v_i = 0;
          let first_53870 = true;
          while (true) {
            if (first_53870) {
              first_53870 = false;
            } else {
              v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
              v_i;
            }
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
              break;
            }
            const v_crown = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_crown_geometry.val, v_foliage]);
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_crown, "position");
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(item_53364) * _M0FP36vectie14moontown_2dweb6bridge6number(1.31);
            const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) * _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$43, _p$45);
            const _p$46 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
            const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) * _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(2.36, _p$47);
            const _tmp$10 = v_z$3;
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "set", [_tmp$8, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$49)]);
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_crown, "scale"), "set", [1.02, 0.92, 0.82]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_yard, "add", [v_crown]);
            continue;
          }
          continue;
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(26.92);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 26.92]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$8) {
        const item_54098 = _bind$9[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_wall, 0, 2.3, item_54098, 22, 4.6, 0.2]);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.5);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 0, 6.5]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$7 = 0;
        while (true) {
          const _$2 = _tmp$7;
          if (_$2 < _bind$11) {
            const item_54181 = _bind$12[_$2];
            const _tmp$8 = v_box.val;
            const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(item_54098) * _M0FP36vectie14moontown_2dweb6bridge6number(0.989);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_static_bits, v_beam, item_54181, 1.28, _p$39, 2.38, 2.54, 0.09]);
            const _tmp$9 = v_box.val;
            const _tmp$10 = v_shell.val;
            const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(item_54098) * _M0FP36vectie14moontown_2dweb6bridge6number(0.984);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_static_bits, _tmp$10, item_54181, 1.18, _p$40, 2.12, 2.3, 0.065]);
            const _tmp$11 = v_box.val;
            const _tmp$12 = v_dark.val;
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(item_54098) * _M0FP36vectie14moontown_2dweb6bridge6number(0.98);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_static_bits, _tmp$12, item_54181, 1.65, _p$41, 1.65, 0.54, 0.055]);
            const _tmp$13 = v_box.val;
            const _tmp$14 = v_steel.val;
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(item_54098) * _M0FP36vectie14moontown_2dweb6bridge6number(0.976);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_static_bits, _tmp$14, item_54181, 1.1, _p$42, 0.025, 2.1, 0.044]);
            _tmp$7 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_ceiling = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_root]);
    const _p$38 = "Ceiling and Filter Grid";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ceiling, "name", _p$38);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_ceiling, v_wall, 0, 4.76, 0, 22, 0.12, 54]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(24);
    let v_z = _p$39;
    let first_54559 = true;
    while (true) {
      if (first_54559) {
        first_54559 = false;
      } else {
        v_z = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 4);
        v_z;
      }
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 24, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        break;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_ceiling, v_beam, 0, 4.68, v_z, 22, 0.14, 0.16]);
      const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.8);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0, 7.8]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$11) {
          const item_54633 = _bind$12[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_ceiling, v_white, item_54633, 4.58, v_z, 3.3, 0.07, 0.35]);
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.2);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 4.2]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$11) {
        const item_54708 = _bind$12[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_steel.val, item_54708, 4.28, 0, 0.21, 0.12, 40.2]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_beam, item_54708, 4.37, 0, 0.13, 0.06, 40.2]);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
        let v_z$2 = _p$41;
        let first_54837 = true;
        while (true) {
          if (first_54837) {
            first_54837 = false;
          } else {
            v_z$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z$2, 4);
            v_z$2;
          }
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z$2, 20, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
            break;
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_steel.val, item_54708, 4.51, v_z$2, 0.086, 0.3, 0.09]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_beam, item_54708, 4.6, v_z$2, 0.52, 0.08, 0.15]);
          continue;
        }
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 20]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$14) {
        const item_54976 = _bind$15[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_steel.val, 0, 4.28, item_54976, 8.5, 0.12, 0.21]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.1);
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 0, 2.1]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$9 = 0;
        while (true) {
          const _$2 = _tmp$9;
          if (_$2 < _bind$17) {
            const item_55054 = _bind$18[_$2];
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_steel.val, item_55054, 4.51, item_54976, 0.09, 0.3, 0.086]);
            _tmp$9 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_steel.val, 6.91, 1.04, 16, 0.98, 0.23, 9.6]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_beam, 6.91, 1.27, 16, 1.08, 0.11, 9.8]);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([6.43, 7.39]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$17) {
        const item_55324 = _bind$18[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_glass.val, item_55324, 1.51, 16, 0.037, 0.43, 9.6]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([12.3, 15, 17.5, 19.9]));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$20) {
        const item_55401 = _bind$21[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_steel.val, 6.91, 0.54, item_55401, 0.55, 0.89, 0.26]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_tray_line = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_static_bits]);
    const _p$42 = "Back End Tray Conveyor";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tray_line, "name", _p$42);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_tray_line, v_steel.val, 6.91, 1.33, 16, 0.76, 0.055, 9.4]);
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([2.7, 9]));
    const _bind$23 = _bind$22.len;
    const _bind$24 = _bind$22.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$23) {
        const item_55610 = _bind$24[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_beam, item_55610, 1.72, 8, 0.12, 3.4, 0.13]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_glass.val, 5.85, 2.37, 8, 6.2, 1.91, 0.045]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_stripe, 6.4, 0.01, 8, 7.3, 0.014, 0.13]);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.65);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.3);
    const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, _p$44, _p$45]));
    const _bind$26 = _bind$25.len;
    const _bind$27 = _bind$25.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$26) {
        const item_55866 = _bind$27[_];
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_wall, item_55866, 1.24, 24.6, 1.16, 2.34, 1.17]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_static_bits, v_beam, _M0FP36vectie14moontown_2dweb6bridge3add(item_55866, 0.38), 1.24, 23.99, 0.045, 0.32, 0.03]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$13 = v_box.val;
    const _tmp$14 = v_steel.val;
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.95);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_static_bits, _tmp$14, _p$46, 0.53, 22.63, 3.14, 0.13, 0.63]);
    const _p$47 = "晶圆制造";
    const _p$48 = "MOONTOWN  /  FAB 01";
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(26.77);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, _p$48, 0, _p$49, 0, 4]);
    const _p$50 = "更衣入口";
    const _p$51 = "GOWNING";
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.55);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _p$51, _p$52, 23.99, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"), 2.7]);
    const _p$53 = "封装与终测";
    const _p$54 = "ASSEMBLY & TEST";
    const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, _p$54, 6, 8.07, 0, 3.1])]));
    const _bind$29 = _bind$28.len;
    const _bind$30 = _bind$28.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$29) {
        const item_56069 = _bind$30[_];
        const v_text = _M0FP36vectie14moontown_2dweb6bridge3get(item_56069, "0");
        const v_sub = _M0FP36vectie14moontown_2dweb6bridge3get(item_56069, "1");
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(item_56069, "2");
        const v_z$2 = _M0FP36vectie14moontown_2dweb6bridge3get(item_56069, "3");
        const v_angle = _M0FP36vectie14moontown_2dweb6bridge3get(item_56069, "4");
        const v_width = _M0FP36vectie14moontown_2dweb6bridge3get(item_56069, "5");
        const v_group = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_static_bits, v_x, 0, v_z$2]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "rotation"), "y", v_angle);
        const _tmp$18 = v_sign.val;
        const _p$55 = "#80c6ca";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_group, v_text, v_sub, _p$55, 0, 3.4, 0, v_width]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_static_bits]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_ceiling]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_boxes.val, [v_yard]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "ceiling", _1: v_ceiling }, { _0: "yard", _1: v_yard }, { _0: "structure", _1: v_static_bits }], 3));
  };
  v_corridor.val = _p$29;
  const _p$30 = (v_group) => {
    const v_batches = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "children"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_56554 = _bind$3[_];
        _L: {
          const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item_56554, "geometry"), v_box_geometry.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$31, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_56554, "material"), "transparent")))) {
            break _L;
          }
          const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_56554, "material")]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_56554, "material"), _M0FP36vectie14moontown_2dweb6bridge4list([])]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_56554, "material")]), "push", [item_56554]);
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_batches);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const item_56776 = _bind$6[_];
        _L: {
          const v_material = _M0FP36vectie14moontown_2dweb6bridge3get(item_56776, "0");
          const v_meshes = _M0FP36vectie14moontown_2dweb6bridge3get(item_56776, "1");
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_meshes, "length"), 2, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
            break _L;
          }
          const v_batch = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "InstancedMesh"), [v_box_geometry.val, v_material, _M0FP36vectie14moontown_2dweb6bridge3get(v_meshes, "length")]);
          const _p$32 = (v_mesh, v_i) => {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh, "updateMatrix", []);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_batch, "setMatrixAt", [v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "matrix")]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(v_meshes, "forEach", [_p$32]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "remove", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_meshes])]));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "add", [v_batch]);
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_batch_boxes.val = _p$30;
  const _p$31 = () => {
    const v_root = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    const _p$32 = "MoonTown Fab";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_root, "name", _p$32);
    const v_hall = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_root]);
    const _p$33 = "Cleanroom";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_hall, "name", _p$33);
    const group_57211 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_corridor.val, [v_hall]);
    const v_ceiling = _M0FP36vectie14moontown_2dweb6bridge3get(group_57211, "ceiling");
    const v_yard = _M0FP36vectie14moontown_2dweb6bridge3get(group_57211, "yard");
    const v_structure = _M0FP36vectie14moontown_2dweb6bridge3get(group_57211, "structure");
    const v_facilities = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildFacilities"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: v_box.val }, { _0: "drum", _1: v_drum.val }, { _0: "groupAt", _1: v_group_at.val }, { _0: "link", _1: v_link.val }, { _0: "sign", _1: v_sign.val }, { _0: "batchBoxes", _1: v_batch_boxes.val }], 6))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "add", [_M0FP36vectie14moontown_2dweb6bridge3get(v_facilities, "root")]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$34 = "canvas";
    const v_shading = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "createElement", [_p$34]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_shading, "width", _M0FP36vectie14moontown_2dweb6bridge3put(v_shading, "height", 64));
    const _p$35 = "2d";
    const v_ctx = _M0FP36vectie14moontown_2dweb6bridge4call(v_shading, "getContext", [_p$35]);
    const v_edge = _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "createRadialGradient", [32, 32, 11, 32, 32, 32]);
    const _p$36 = "#234c5990";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_edge, "addColorStop", [0, _p$36]);
    const _p$37 = "#234c5900";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_edge, "addColorStop", [1, _p$37]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", v_edge);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillRect", [0, 0, 64, 64]);
    const v_contact = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "map", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CanvasTexture"), [v_shading]) }, { _0: "transparent", _1: true }, { _0: "depthWrite", _1: false }], 3))]);
    const _tmp$2 = v_stations.val;
    const _p$38 = (v_s, v_index) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_machine.val, [v_hall, v_s, v_index, v_contact]);
    const v_machines = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$38]);
    const _tmp$3 = v_agent.val;
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.95);
    const v_agents = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_hall, 12245991, _p$39]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_agent.val, [v_hall, 14801338, 1.95])]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([1281430, 14851900, 8156855]);
    const _p$40 = (v_hue) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pod.val, [v_hall, v_hue]);
    const v_pods = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$40]);
    const _p$41 = (_v__, v_i) => {
      const v_tray = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group_at.val, [v_hall, 6.91, 1.4, 12]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_tray, v_steel.val, 0, 0, 0, 0.61, 0.07, 0.56]);
      const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 0, 0.16]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$2) {
          const item_58098 = _bind$3[_];
          const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 0, 0.16]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$6 = 0;
          while (true) {
            const _$2 = _tmp$6;
            if (_$2 < _bind$5) {
              const item_58126 = _bind$6[_$2];
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_tray, _M0FP36vectie14moontown_2dweb6bridge3get(v_tray_colors.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), item_58098, 0.061, item_58126, 0.104, 0.064, 0.105]);
              _tmp$6 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_tray, "visible", false);
      return v_tray;
    };
    const v_trays = _M0FP36vectie14moontown_2dweb6bridge4call(v_pods, "map", [_p$41]);
    const _tmp$5 = v_stations.val;
    const _p$42 = (v_s, v_i) => {
      let _tmp$6;
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x"), 0, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.11);
        _tmp$6 = _p$44;
      } else {
        _tmp$6 = 3.93;
      }
      const _tmp$7 = { _0: "minX", _1: _tmp$6 };
      let _tmp$8;
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x"), 0, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.93);
        _tmp$8 = _p$45;
      } else {
        _tmp$8 = 7.11;
      }
      const _tmp$9 = { _0: "maxX", _1: _tmp$8 };
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_s, "z"));
      let _tmp$11;
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
        _tmp$11 = 2.63;
      } else {
        _tmp$11 = 2.01;
      }
      const _p$46 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$11);
      const _tmp$12 = { _0: "minZ", _1: _p$46 };
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "z");
      let _tmp$14;
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
        _tmp$14 = 2.63;
      } else {
        _tmp$14 = 2.01;
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$9, _tmp$12, { _0: "maxZ", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _tmp$14) }], 4));
    };
    const v_blocks = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$42]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "minX", _1: 6.37 }, { _0: "maxX", _1: 7.45 }, { _0: "minZ", _1: 11.1 }, { _0: "maxZ", _1: 20.9 }], 4));
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.6);
    const _tmp$7 = { _0: "minX", _1: _p$43 };
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.69);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_blocks, "push", [_tmp$6, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "maxX", _1: _p$44 }, { _0: "minZ", _1: 22.27 }, { _0: "maxZ", _1: 25.19 }], 4))]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "root", _1: v_root }, { _0: "hall", _1: v_hall }, { _0: "ceiling", _1: v_ceiling }, { _0: "yard", _1: v_yard }, { _0: "structure", _1: v_structure }, { _0: "facilities", _1: v_facilities }, { _0: "machines", _1: v_machines }, { _0: "agents", _1: v_agents }, { _0: "pods", _1: v_pods }, { _0: "trays", _1: v_trays }, { _0: "blocks", _1: v_blocks }], 11));
  };
  v_build_fab.val = _p$31;
  const _p$32 = "ST-01";
  const _tmp = { _0: "id", _1: _p$32 };
  const _p$33 = "晶圆入库";
  const _tmp$2 = { _0: "name", _1: _p$33 };
  const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.2);
  const _tmp$3 = { _0: "x", _1: _p$34 };
  const _tmp$4 = { _0: "z", _1: 20 };
  const _tmp$5 = { _0: "color", _1: 3374737 };
  const _p$35 = "接收";
  const _p$36 = "搬运机将密封晶圆盒交给入库台。叉台从下方托起晶圆盒。";
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36]);
  const _p$37 = "提升";
  const _p$38 = "升降台沿双导轨到达目标货位的高度。";
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$37, _p$38]);
  const _p$39 = "暂存";
  const _p$40 = "伸缩叉把晶圆盒送上货架，放下后收回。";
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40])]) }], 6));
  const _p$41 = "DP-02";
  const _tmp$9 = { _0: "id", _1: _p$41 };
  const _p$42 = "薄膜沉积";
  const _tmp$10 = { _0: "name", _1: _p$42 };
  const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.2);
  const _tmp$11 = { _0: "x", _1: _p$43 };
  const _tmp$12 = { _0: "z", _1: 4 };
  const _tmp$13 = { _0: "color", _1: 5279408 };
  const _p$44 = "进片";
  const _p$45 = "晶圆经隔离阀进入多工位反应腔。";
  const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, _p$45]);
  const _p$46 = "沉积";
  const _p$47 = "晶圆在共用腔体内逐工位转位，分布板把气体送至承片台上方。";
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, _p$47]);
  const _p$48 = "出片";
  const _p$49 = "晶圆通过传片口返回缓冲区。";
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$14, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([_p$48, _p$49])]) }], 6));
  const _p$50 = "LI-03";
  const _tmp$17 = { _0: "id", _1: _p$50 };
  const _p$51 = "EUV 光刻";
  const _tmp$18 = { _0: "name", _1: _p$51 };
  const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.2);
  const _tmp$19 = { _0: "x", _1: _p$52 };
  const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(12);
  const _tmp$20 = { _0: "z", _1: _p$53 };
  const _tmp$21 = { _0: "color", _1: 6912962 };
  const _p$54 = "锡滴光源";
  const _p$55 = "预脉冲将锡滴压扁，主脉冲产生等离子体。集光镜收集其中的 13.5 nm EUV。";
  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55]);
  const _p$56 = "反射光路";
  const _p$57 = "光束经照明镜照到反射式掩模，再由投影镜将图形缩小 4 倍。紫光为真空光路示意。";
  const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, _p$57]);
  const _p$58 = "双台扫描";
  const _p$59 = "一台曝光时，另一台测量并对准下一片晶圆。掩模台与曝光晶圆台反向扫描。";
  const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$22, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([_p$58, _p$59])]) }], 6));
  const _p$60 = "ET-04";
  const _tmp$25 = { _0: "id", _1: _p$60 };
  const _p$61 = "刻蚀";
  const _tmp$26 = { _0: "name", _1: _p$61 };
  const _tmp$27 = { _0: "x", _1: 4.2 };
  const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
  const _tmp$28 = { _0: "z", _1: _p$62 };
  const _tmp$29 = { _0: "color", _1: 9206713 };
  const _p$63 = "定位";
  const _p$64 = "机械手经侧面传片口，把晶圆放到静电吸盘上。";
  const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, _p$64]);
  const _p$65 = "等离子刻蚀";
  const _p$66 = "腔顶耦合能量产生等离子体，衬底偏置有助于离子朝晶圆运动。";
  const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _p$66]);
  const _p$67 = "图形转移";
  const _p$68 = "剖面放大显示开口处被刻成凹槽，掩膜下的材料保留。";
  const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$30, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, _p$68])]) }], 6));
  const _p$69 = "IN-05";
  const _tmp$33 = { _0: "id", _1: _p$69 };
  const _p$70 = "量测";
  const _tmp$34 = { _0: "name", _1: _p$70 };
  const _tmp$35 = { _0: "x", _1: 4.2 };
  const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
  const _tmp$36 = { _0: "z", _1: _p$71 };
  const _tmp$37 = { _0: "color", _1: 3374996 };
  const _p$72 = "对位";
  const _p$73 = "样品台把两层套刻标记移到光学探头下。";
  const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$72, _p$73]);
  const _p$74 = "采样";
  const _p$75 = "入射光照亮栅格，探头采集不同方向的衍射信号。";
  const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74, _p$75]);
  const _p$76 = "读数";
  const _p$77 = "比较衍射信号并结合标定，估算两层图形的套刻偏差。";
  const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$38, _tmp$39, _M0FP36vectie14moontown_2dweb6bridge4list([_p$76, _p$77])]) }], 6));
  const _p$78 = "TE-06";
  const _tmp$41 = { _0: "id", _1: _p$78 };
  const _p$79 = "电性测试";
  const _tmp$42 = { _0: "name", _1: _p$79 };
  const _tmp$43 = { _0: "x", _1: 4.2 };
  const _tmp$44 = { _0: "z", _1: 4 };
  const _tmp$45 = { _0: "color", _1: 5734750 };
  const _p$80 = "定位";
  const _p$81 = "承片台对准芯粒上的测试焊盘。";
  const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, _p$81]);
  const _p$82 = "探针接触";
  const _p$83 = "承片台抬升，晶圆焊盘与探针卡接触。";
  const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, _p$83]);
  const _p$84 = "测量";
  const _p$85 = "测试仪通过探针施加信号并读取响应。";
  const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$46, _tmp$47, _M0FP36vectie14moontown_2dweb6bridge4list([_p$84, _p$85])]) }], 6));
  const _p$86 = "WC-07";
  const _tmp$49 = { _0: "id", _1: _p$86 };
  const _p$87 = "单片清洗";
  const _tmp$50 = { _0: "name", _1: _p$87 };
  const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.2);
  const _tmp$51 = { _0: "x", _1: _p$88 };
  const _tmp$52 = { _0: "z", _1: 12 };
  const _tmp$53 = { _0: "color", _1: 4955799 };
  const _p$89 = "上片";
  const _p$90 = "卡盘托住晶圆边缘，外圈集液杯接住甩出的液体。";
  const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$89, _p$90]);
  const _p$91 = "喷淋";
  const _p$92 = "摆臂喷嘴扫过旋转晶圆，液体由集液杯排出。";
  const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$91, _p$92]);
  const _p$93 = "冲洗干燥";
  const _p$94 = "超纯水冲洗结束后，停液并甩干。";
  const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$49, _tmp$50, _tmp$51, _tmp$52, _tmp$53, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$54, _tmp$55, _M0FP36vectie14moontown_2dweb6bridge4list([_p$93, _p$94])]) }], 6));
  const _p$95 = "CT-08";
  const _tmp$57 = { _0: "id", _1: _p$95 };
  const _p$96 = "涂胶显影";
  const _tmp$58 = { _0: "name", _1: _p$96 };
  const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.2);
  const _tmp$59 = { _0: "x", _1: _p$97 };
  const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
  const _tmp$60 = { _0: "z", _1: _p$98 };
  const _tmp$61 = { _0: "color", _1: 12878933 };
  const _p$99 = "旋涂";
  const _p$100 = "旋转承片台将光刻胶铺成均匀薄膜。";
  const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$99, _p$100]);
  const _p$101 = "烘烤";
  const _p$102 = "机械手把晶圆移至热板。曝光前后可使用独立烘烤模块。";
  const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$101, _p$102]);
  const _p$103 = "显影";
  const _p$104 = "曝光后的晶圆返回轨道机，显影液选择性溶解除去部分胶层。";
  const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$57, _tmp$58, _tmp$59, _tmp$60, _tmp$61, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$62, _tmp$63, _M0FP36vectie14moontown_2dweb6bridge4list([_p$103, _p$104])]) }], 6));
  const _p$105 = "IM-09";
  const _tmp$65 = { _0: "id", _1: _p$105 };
  const _p$106 = "离子注入";
  const _tmp$66 = { _0: "name", _1: _p$106 };
  const _p$107 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.2);
  const _tmp$67 = { _0: "x", _1: _p$107 };
  const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
  const _tmp$68 = { _0: "z", _1: _p$108 };
  const _tmp$69 = { _0: "color", _1: 13933126 };
  const _p$109 = "产生离子";
  const _p$110 = "离子源形成用于掺杂的束流。";
  const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$109, _p$110]);
  const _p$111 = "质量筛选";
  const _p$112 = "分析磁铁按质荷比分离所需离子。";
  const _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$111, _p$112]);
  const _p$113 = "束流扫描";
  const _p$114 = "束流照射目标区域，改变硅的电学性质。";
  const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$65, _tmp$66, _tmp$67, _tmp$68, _tmp$69, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$70, _tmp$71, _M0FP36vectie14moontown_2dweb6bridge4list([_p$113, _p$114])]) }], 6));
  const _p$115 = "CP-10";
  const _tmp$73 = { _0: "id", _1: _p$115 };
  const _p$116 = "CMP 抛光";
  const _tmp$74 = { _0: "name", _1: _p$116 };
  const _tmp$75 = { _0: "x", _1: 4.2 };
  const _p$117 = -_M0FP36vectie14moontown_2dweb6bridge6number(12);
  const _tmp$76 = { _0: "z", _1: _p$117 };
  const _tmp$77 = { _0: "color", _1: 9335384 };
  const _p$118 = "装片";
  const _p$119 = "载头翻转晶圆，将正面压向抛光垫。";
  const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$118, _p$119]);
  const _p$120 = "抛光";
  const _p$121 = "转盘与载头相对旋转，浆料辅助去除凸起材料，修整盘维护抛光垫。";
  const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$120, _p$121]);
  const _p$122 = "抛后清洗";
  const _p$123 = "双辊刷清洁两面，后续冲洗去除浆料残留。";
  const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$73, _tmp$74, _tmp$75, _tmp$76, _tmp$77, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$78, _tmp$79, _M0FP36vectie14moontown_2dweb6bridge4list([_p$122, _p$123])]) }], 6));
  const _p$124 = "PK-11";
  const _tmp$81 = { _0: "id", _1: _p$124 };
  const _p$125 = "划片贴装";
  const _tmp$82 = { _0: "name", _1: _p$125 };
  const _tmp$83 = { _0: "x", _1: 4.2 };
  const _tmp$84 = { _0: "z", _1: 12 };
  const _tmp$85 = { _0: "color", _1: 10642780 };
  const _p$126 = "固定晶圆";
  const _p$127 = "环形框架张紧胶膜，将晶圆固定在切割台上。";
  const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$126, _p$127]);
  const _p$128 = "沿划片道切割";
  const _p$129 = "对置主轴沿划片道切入，胶膜仍托住分开的裸晶。";
  const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$128, _p$129]);
  const _p$130 = "拾取贴装";
  const _p$131 = "顶针辅助脱膜，吸头举起裸晶并贴到封装基板。";
  const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$81, _tmp$82, _tmp$83, _tmp$84, _tmp$85, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$86, _tmp$87, _M0FP36vectie14moontown_2dweb6bridge4list([_p$130, _p$131])]) }], 6));
  const _p$132 = "FT-12";
  const _tmp$89 = { _0: "id", _1: _p$132 };
  const _p$133 = "封装终测";
  const _tmp$90 = { _0: "name", _1: _p$133 };
  const _tmp$91 = { _0: "x", _1: 4.2 };
  const _tmp$92 = { _0: "z", _1: 20 };
  const _tmp$93 = { _0: "color", _1: 7433129 };
  const _p$134 = "上料";
  const _p$135 = "取放头从输入托盘拾起一颗封装芯片。";
  const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$134, _p$135]);
  const _p$136 = "插座测试";
  const _p$137 = "取放头压接测试插座，自动测试设备施加信号并读取响应。";
  const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$136, _p$137]);
  const _p$138 = "分选回盘";
  const _p$139 = "取放头按测试结果将芯片分别送到合格和复核托盘。";
  v_stations.val = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _tmp$16, _tmp$24, _tmp$32, _tmp$40, _tmp$48, _tmp$56, _tmp$64, _tmp$72, _tmp$80, _tmp$88, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$89, _tmp$90, _tmp$91, _tmp$92, _tmp$93, { _0: "steps", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$94, _tmp$95, _M0FP36vectie14moontown_2dweb6bridge4list([_p$138, _p$139])]) }], 6))]);
  const _p$140 = "Daifuku · 晶圆搬运设备";
  const _p$141 = "https://www.daifuku.com/daifuku-square/article/000999/";
  const _tmp$96 = { _0: "ST-01", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$140, _p$141]) };
  const _p$142 = "Lam Research · VECTOR";
  const _p$143 = "https://www.lamresearch.com/product/vector-product-family/";
  const _tmp$97 = { _0: "DP-02", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$142, _p$143]) };
  const _p$144 = "ASML · TWINSCAN NXE:3400C";
  const _p$145 = "https://www.asml.com/en/products/euv-lithography-systems/twinscan-nxe3400c";
  const _tmp$98 = { _0: "LI-03", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$144, _p$145]) };
  const _p$146 = "Lam Research · Kiyo";
  const _p$147 = "https://www.lamresearch.com/product/kiyo-product-family/";
  const _tmp$99 = { _0: "ET-04", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$146, _p$147]) };
  const _p$148 = "ASML · YieldStar 1385";
  const _p$149 = "https://www.asml.com/en/products/metrology-and-inspection-systems/yieldstar-1385";
  const _tmp$100 = { _0: "IN-05", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$148, _p$149]) };
  const _p$150 = "TEL · Prexa";
  const _p$151 = "https://www.tel.com/product/prexa.html";
  const _tmp$101 = { _0: "TE-06", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$150, _p$151]) };
  const _p$152 = "TEL · CELLESTA";
  const _p$153 = "https://www.tel.com/product/cellesta.html";
  const _tmp$102 = { _0: "WC-07", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$152, _p$153]) };
  const _p$154 = "TEL · 涂胶显影轨道机";
  const _p$155 = "https://www.tel.com/product/lithius.html";
  const _tmp$103 = { _0: "CT-08", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$154, _p$155]) };
  const _p$156 = "Applied Materials · VIISta";
  const _p$157 = "https://www.appliedmaterials.com/us/en/product-library/viista-900-3d.html";
  const _tmp$104 = { _0: "IM-09", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$156, _p$157]) };
  const _p$158 = "Applied Materials · Opta CMP";
  const _p$159 = "https://www.appliedmaterials.com/us/en/product-library/opta-cmp.html";
  const _tmp$105 = { _0: "CP-10", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$158, _p$159]) };
  const _p$160 = "DISCO · DFD6363";
  const _p$161 = "https://www.disco.co.jp/eg/products/dicer/dfd6363.html";
  const _tmp$106 = { _0: "PK-11", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$160, _p$161]) };
  const _p$162 = "Advantest · V93000";
  const _p$163 = "https://www.advantest.com/en/products/semiconductor-test-system/soc/v93000/";
  const v_tool_references = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$96, _tmp$97, _tmp$98, _tmp$99, _tmp$100, _tmp$101, _tmp$102, _tmp$103, _tmp$104, _tmp$105, _tmp$106, { _0: "FT-12", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$162, _p$163]) }], 12));
  const _p$164 = "Daifuku · 洁净室仓储与搬运";
  const _p$165 = "https://www.daifuku.com/solution/cleanroom/";
  const _tmp$107 = { _0: "ST-01", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$164, _p$165]) };
  const _p$166 = "Lam Research · 多工位沉积";
  const _p$167 = "https://newsroom.lamresearch.com/2007-07-16-Novellus-Systems-Sets-New-Industry-Benchmark-for-PECVD-Throughput-with-VECTOR-Extreme";
  const _tmp$108 = { _0: "DP-02", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$166, _p$167]) };
  const _p$168 = "ASML · 光源原理";
  const _p$169 = "https://www.asml.com/en/technology/lithography-principles/light-and-lasers";
  const _tmp$109 = { _0: "LI-03", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$168, _p$169]) };
  const _p$170 = "Lam Research · 刻蚀原理";
  const _p$171 = "https://www.lamresearch.com/products/our-processes/etch/";
  const _tmp$110 = { _0: "ET-04", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$170, _p$171]) };
  const _p$172 = "ASML · 套刻量测原理";
  const _p$173 = "https://www.asml.com/technology/lithography-principles/measuring-accuracy";
  const _tmp$111 = { _0: "IN-05", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$172, _p$173]) };
  const _p$174 = "Advantest · 晶圆测试原理";
  const _p$175 = "https://www.advantest.com/en/investors/ir-library/glossary/";
  const _tmp$112 = { _0: "TE-06", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$174, _p$175]) };
  const _p$176 = "TEL · 单片清洗技术";
  const _p$177 = "https://www.tel.com/news/product/2019/20190313_001.html";
  const _tmp$113 = { _0: "WC-07", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$176, _p$177]) };
  const _p$178 = "TEL · 涂胶显影技术";
  const _p$179 = "https://www.tel.com/blog/all/20260428_001.html";
  const _tmp$114 = { _0: "CT-08", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$178, _p$179]) };
  const _p$180 = "Applied Materials · 离子注入原理";
  const _p$181 = "https://www.appliedmaterials.com/content/applied-materials/us/en/semiconductor/products/processes/implant";
  const _tmp$115 = { _0: "IM-09", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$180, _p$181]) };
  const _p$182 = "Applied Materials · CMP 原理";
  const _p$183 = "https://www.appliedmaterials.com/in/en/semiconductor/products/shape/cmp.html";
  const _tmp$116 = { _0: "CP-10", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$182, _p$183]) };
  const _p$184 = "DISCO · 划片图解";
  const _p$185 = "https://disco.co.jp/eg/solution/library/dicing/basic.html";
  const _tmp$117 = { _0: "PK-11", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$184, _p$185]) };
  const _p$186 = "Advantest · 测试与分选";
  const _p$187 = "https://www.advantest.com/en/investors/ir-library/glossary/";
  const v_process_references = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$107, _tmp$108, _tmp$109, _tmp$110, _tmp$111, _tmp$112, _tmp$113, _tmp$114, _tmp$115, _tmp$116, _tmp$117, { _0: "FT-12", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_p$186, _p$187]) }], 12));
  const v_floor_limit = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: 10.65 }, { _0: "z", _1: 26.5 }], 2));
  v_box_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "BoxGeometry"), []);
  v_rig_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CapsuleGeometry"), [0.12, 0.24, 4, 8]);
  v_wafer_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CylinderGeometry"), [0.33, 0.33, 0.026, 40]);
  v_crown_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "IcosahedronGeometry"), [1, 1]);
  v_drum_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CylinderGeometry"), [1, 1, 1, 24]);
  v_ring_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "TorusGeometry"), [1, 0.065, 8, 28]);
  v_sphere_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SphereGeometry"), [1, 16, 12]);
  v_steel.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 5270392 }, { _0: "metalness", _1: 0.36 }, { _0: "roughness", _1: 0.42 }], 3))]);
  v_shell.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 15068655 }, { _0: "roughness", _1: 0.48 }], 2))]);
  v_dark.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 2177866 }, { _0: "roughness", _1: 0.55 }], 2))]);
  v_slate_blue.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 4222347 }, { _0: "roughness", _1: 0.55 }], 2))]);
  v_carrier_amber.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 12548421 }, { _0: "roughness", _1: 0.52 }], 2))]);
  const _p$188 = (v_color) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_color }, { _0: "emissive", _1: v_color }, { _0: "emissiveIntensity", _1: 0.48 }, { _0: "roughness", _1: 0.42 }], 4))]);
  v_lit.val = _p$188;
  v_glass.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 9228501 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.15 }, { _0: "depthWrite", _1: false }, { _0: "roughness", _1: 0.2 }], 5))]);
  v_wafer_surface.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 10279149 }, { _0: "metalness", _1: 0.18 }, { _0: "roughness", _1: 0.28 }, { _0: "emissive", _1: 2246758 }], 4))]);
  v_wafer_pattern.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 7892916 }], 1))]);
  const _tmp$118 = _M0FP36vectie14moontown_2dweb6bridge4list([4885647, 13411421, 8549290]);
  const _p$189 = (v_color) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: v_color }], 1))]);
  v_tray_colors.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$118, "map", [_p$189]);
  v_euv_purple.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 7883263 }, { _0: "toneMapped", _1: false }], 2))]);
  v_euv_volume.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 9265663 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.24 }, { _0: "depthWrite", _1: false }, { _0: "toneMapped", _1: false }], 5))]);
  v_laser_orange.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16744789 }, { _0: "toneMapped", _1: false }], 2))]);
  v_polished.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 12044250 }, { _0: "metalness", _1: 0.25 }, { _0: "roughness", _1: 0.19 }], 3))]);
  v_chamber_wall.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 8689316 }, { _0: "metalness", _1: 0.2 }, { _0: "roughness", _1: 0.48 }], 3))]);
  v_vertical.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1, 0]);
  v_scan_axis.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 0, 1]);
  const _tmp$119 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
  const _p$190 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
  const _p$191 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
  v_euv_exposure.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$119, [_p$190, 1.308, _p$191]);
  v_tool_builders.val = _M0FP36vectie14moontown_2dweb6bridge4list([v_stocker.val, v_deposition.val, v_lithography.val, v_etch.val, v_metrology.val, v_prober.val, v_clean_tool.val, v_track.val, v_implant.val, v_cmp.val, v_package_tool.val, v_final_test.val]);
  v_sign_heights.val = _M0FP36vectie14moontown_2dweb6bridge4list([2.97, 2.17, 3.03, 2.78, 2.53, 1.97, 2.38, 2.35, 2.31, 2.4, 2.36, 2.19]);
  const _p$192 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
  const _tmp$120 = _M0FP36vectie14moontown_2dweb6bridge3get(v_euv_exposure.val, "x");
  const _p$193 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
  const _p$194 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
  v_wafer_centers.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$192, 0.79, _tmp$120, 0.67, 0.67, 0.67, 0.62, _p$193, 0.81, 0.65, _p$194, 0]);
  const _p$195 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
  const _p$196 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
  const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge3get(v_euv_exposure.val, "z");
  const _p$197 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
  const _p$198 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
  const _p$199 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
  const _p$200 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
  const _p$201 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _p$202 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
  const _p$203 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
  const _p$204 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
  const _p$205 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
  v_wafer_depths.val = _M0FP36vectie14moontown_2dweb6bridge4list([_p$195, _p$196, _tmp$121, _p$197, _p$198, _p$199, _p$200, _p$201, _p$202, _p$203, _p$204, _p$205]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stations", _1: v_stations.val }, { _0: "toolReferences", _1: v_tool_references }, { _0: "processReferences", _1: v_process_references }, { _0: "floorLimit", _1: v_floor_limit }, { _0: "poseTool", _1: v_pose_tool.val }, { _0: "buildFab", _1: v_build_fab.val }], 6));
}

const townModule = _M0FP36vectie14moontown_2dweb14fab__model__js10initialize({"Rend": townImport0, "buildFacilities": townImport1["buildFacilities"], "buildNxeAssemblies": townImport2["buildNxeAssemblies"], "buildProcessAssemblies": townImport3["buildProcessAssemblies"]});
export const stations = townModule["stations"];
export const toolReferences = townModule["toolReferences"];
export const processReferences = townModule["processReferences"];
export const floorLimit = townModule["floorLimit"];
export const poseTool = townModule["poseTool"];
export const buildFab = townModule["buildFab"];
