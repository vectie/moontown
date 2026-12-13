// Generated from src/ui/town-web/equipment_cutaway_package_rig_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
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
function _M0TPC13ref3RefGiE(param0) {
  this.val = param0;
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
function $oob() {
  throw new Error("Index out of bounds");
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
var _M0FP36vectie14moontown_2dweb17equipment__shapes14next__resource = _M0MPC13ref3Ref3RefGiE(0);
var _M0FP36vectie14moontown_2dweb17equipment__shapes9resources = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("WeakMap"), []);
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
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
function _M0MPC13ref3Ref3RefGiE(x) {
  return new _M0TPC13ref3RefGiE(x);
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes8identity(resource) {
  const previous = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb17equipment__shapes9resources, "get", [resource]);
  if (_M0FP36vectie14moontown_2dweb6bridge7present(previous)) {
    return _M0FP36vectie14moontown_2dweb6bridge4text(previous);
  }
  const id = _M0MPC13int3Int18to__string_2einner(_M0FP36vectie14moontown_2dweb17equipment__shapes14next__resource.val, 10);
  _M0FP36vectie14moontown_2dweb17equipment__shapes14next__resource.val = _M0FP36vectie14moontown_2dweb17equipment__shapes14next__resource.val + 1 | 0;
  _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb17equipment__shapes9resources, "set", [resource, id]);
  return id;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes10batch__key(mesh) {
  const _p = `${_M0FP36vectie14moontown_2dweb17equipment__shapes8identity(_M0FP36vectie14moontown_2dweb6bridge3get(mesh, "geometry"))}:${_M0FP36vectie14moontown_2dweb17equipment__shapes8identity(_M0FP36vectie14moontown_2dweb6bridge3get(mesh, "material"))}`;
  return _p;
}
function _M0FP36vectie14moontown_2dweb18equipment__support8required(target, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key);
}
function _M0FP36vectie14moontown_2dweb36equipment__cutaway__package__rig__js10initialize(bindings) {
  const v_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_materials = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_point = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ease = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lerp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_group = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mesh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_block = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_moving = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_batch_rigid_parts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_drum = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rim = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_conduit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rail_pair = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_motor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bench = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_guarding_glass = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_glazing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_signal_tower = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_emergency_stop = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_operator_screen = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_vents = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_part = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_make_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_parent, v_name, arg_2, arg_3, arg_4) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    const v_y = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0);
    const v_z = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0);
    const v_part$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_part$2, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_part$2]);
    return v_part$2;
  };
  v_group.val = _p;
  const _p$2 = (v_parent, v_shape, v_material, v_x, v_y, v_z, v_sx, v_sy, v_sz) => {
    const v_part$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_geometry.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_shape)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_material))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "scale"), "set", [v_sx, v_sy, v_sz]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_part$2]);
    return v_part$2;
  };
  v_mesh.val = _p$2;
  const _p$3 = (v_parent, v_material, v_x, v_y, v_z, v_width, v_height, v_depth) => {
    const _tmp = v_mesh.val;
    const _p$4 = "box";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$4, v_material, v_x, v_y, v_z, v_width, v_height, v_depth]);
  };
  v_block.val = _p$3;
  const _p$4 = (v_part$2) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "userData"), "animated", true);
    return v_part$2;
  };
  v_moving.val = _p$4;
  const _p$5 = (v_root) => {
    const v_groups = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$6 = (v_node) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_node, "isGroup"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "push", [v_node]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "traverse", [_p$6]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_groups);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_1671 = _bind$3[_];
        const v_batches = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_1671, "children"));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_1737 = _bind$6[_$2];
            _L: {
              const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_1737, "isMesh"));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_1737, "userData"), "animated")))) {
                break _L;
              }
              const v_key = _M0FP36vectie14moontown_2dweb17equipment__shapes10batch__key(item_1737);
              const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "has", [v_key]));
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
                _M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "set", [v_key, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
              }
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "get", [v_key]), "push", [item_1737]);
              break _L;
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "values", []));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$8) {
            const item_1998 = _bind$9[_$2];
            _L: {
              const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_1998, "length"), 2, "<");
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
                break _L;
              }
              const v_first = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_1998, "0");
              const v_instance = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_first, "geometry"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_first, "material"), _M0FP36vectie14moontown_2dweb18equipment__support8required(item_1998, "length")]);
              const _p$8 = (v_part$2, v_index) => {
                _M0FP36vectie14moontown_2dweb6bridge4call(v_part$2, "updateMatrix", []);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_instance, "setMatrixAt", [v_index, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "matrix")]);
                return _M0FP36vectie14moontown_2dweb6bridge7missing;
              };
              _M0FP36vectie14moontown_2dweb6bridge4call(item_1998, "forEach", [_p$8]);
              _M0FP36vectie14moontown_2dweb6bridge4call(item_1671, "remove", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [item_1998])]));
              _M0FP36vectie14moontown_2dweb6bridge4call(item_1671, "add", [v_instance]);
              break _L;
            }
            _tmp$3 = _$2 + 1 | 0;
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
  v_batch_rigid_parts.val = _p$5;
  const _p$6 = (v_parent, v_material, v_x, v_y, v_z, v_diameter, v_height, arg_7) => {
    const v_axis = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => {
      const _p$7 = "y";
      return _p$7;
    });
    const _tmp = v_mesh.val;
    const _p$7 = "cylinder";
    const v_part$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$7, v_material, v_x, v_y, v_z, v_diameter, v_height, v_diameter]);
    const _p$8 = "x";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$8);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "rotation");
      const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "z", _p$11);
    }
    const _p$10 = "z";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$10);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "rotation");
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "x", _p$12);
    }
    return v_part$2;
  };
  v_drum.val = _p$6;
  const _p$7 = (v_parent, v_material, v_x, v_y, v_z, v_diameter) => {
    const _tmp = v_mesh.val;
    const _p$8 = "torus";
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$8, v_material, v_x, v_y, v_z, v_diameter, v_diameter, v_diameter]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_ring, "rotation");
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "x", _p$9);
    return v_ring;
  };
  v_rim.val = _p$7;
  const _p$8 = (v_parent, v_material, v_from, v_to, v_width) => {
    const v_a = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_from])]));
    const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_to])]));
    const v_middle = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_a, "clone", []), "lerp", [v_b, 0.5]);
    const v_part$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drum.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_parent]), _M0FP36vectie14moontown_2dweb6bridge4list([v_material]), _M0FP36vectie14moontown_2dweb6bridge4call(v_middle, "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4list([v_width]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4call(v_a, "distanceTo", [v_b])])]));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "quaternion"), "setFromUnitVectors", [v__y.val, _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(v_b, "sub", [v_a]), "normalize", [])]);
    return v_part$2;
  };
  v_conduit.val = _p$8;
  const _p$9 = (v_parent, v_x, v_y, v_z, v_spacing, v_length, arg_6) => {
    const v_axis = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => {
      const _p$10 = "z";
      return _p$10;
    });
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$10, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_3241 = _bind$3[_];
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3241) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spacing);
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const v_across = _p$12;
        const _p$13 = "z";
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$13);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
          const _tmp$2 = v_block.val;
          const _p$15 = "frame";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$15, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_across), v_y, v_z, 0.18, 0.13, v_length]);
          const _tmp$3 = v_block.val;
          const _p$16 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$16, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_across), _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.08), v_z, 0.09, 0.045, v_length]);
        } else {
          const _tmp$2 = v_block.val;
          const _p$15 = "frame";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$15, v_x, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_across), v_length, 0.13, 0.18]);
          const _tmp$3 = v_block.val;
          const _p$16 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$16, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.08), _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_across), v_length, 0.045, 0.09]);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_rail_pair.val = _p$9;
  const _p$10 = (v_parent, v_x, v_y, v_z, v_diameter, v_length, v_axis) => {
    const _tmp = v_drum.val;
    const _p$11 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$11, v_x, v_y, v_z, v_diameter, v_length, v_axis]);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    let v_i = _p$12;
    let first_3760 = true;
    while (true) {
      if (first_3760) {
        first_3760 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 2, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
        break;
      }
      const _tmp$2 = v_drum.val;
      const _p$14 = "charcoal";
      let _tmp$3;
      const _p$15 = "x";
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$15);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) / _M0FP36vectie14moontown_2dweb6bridge6number(7);
        _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$18);
      } else {
        _tmp$3 = v_x;
      }
      const _tmp$4 = _tmp$3;
      let _tmp$5;
      const _p$17 = "y";
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$17);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) / _M0FP36vectie14moontown_2dweb6bridge6number(7);
        _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$20);
      } else {
        _tmp$5 = v_y;
      }
      const _tmp$6 = _tmp$5;
      let _tmp$7;
      const _p$19 = "z";
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$19);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) / _M0FP36vectie14moontown_2dweb6bridge6number(7);
        _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$22);
      } else {
        _tmp$7 = v_z;
      }
      const _tmp$8 = _tmp$7;
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(1.02);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$14, _tmp$4, _tmp$6, _tmp$8, _p$21, 0.035, v_axis]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_motor.val = _p$10;
  const _p$11 = (v_parent, v_x, v_z, v_w, v_d) => {
    const _tmp = v_block.val;
    const _p$12 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$12, v_x, 0.22, v_z, v_w, 0.44, v_d]);
    const _tmp$2 = v_block.val;
    const _p$13 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$13, v_x, 0.47, v_z, _M0FP36vectie14moontown_2dweb6bridge3add(v_w, 0.08), 0.09, _M0FP36vectie14moontown_2dweb6bridge3add(v_d, 0.08)]);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) * _M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_4134 = _bind$3[_];
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_d);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) * _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$5) {
            const item_4178 = _bind$6[_$2];
            const _tmp$5 = v_block.val;
            const _p$20 = "charcoal";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, _p$20, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_4134), 0.04, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, item_4178), 0.3, 0.08, 0.28]);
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
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_bench.val = _p$11;
  const _p$12 = (v_parent, v_x, v_y, v_z, v_width, v_height, v_depth) => {
    const _tmp = v_block.val;
    const _p$13 = "steelDark";
    const v_pane = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$13, v_x, v_y, v_z, v_width, v_height, v_depth]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pane, "material", v_guarding_glass.val);
    return v_pane;
  };
  v_glazing.val = _p$12;
  const _p$13 = (v_parent, v_x, v_y, v_z) => {
    const _tmp = v_drum.val;
    const _p$14 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$14, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.153), v_z, 0.061, 0.306]);
    const _p$15 = "green";
    const _p$16 = "amber";
    const _p$17 = "red";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17]), "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_4728 = _bind$3[_];
        const v_level = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_4728, "0");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_4728, "1");
        const _tmp$3 = v_drum.val;
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.34);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_level) * _M0FP36vectie14moontown_2dweb6bridge6number(0.086);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, v_color, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$18), v_z, 0.12, 0.084]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_signal_tower.val = _p$13;
  const _p$14 = (v_parent, v_x, v_y, v_z) => {
    const _tmp = v_drum.val;
    const _p$15 = "amber";
    const _p$16 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$15, v_x, v_y, v_z, 0.155, 0.027, _p$16]);
    const _tmp$2 = v_drum.val;
    const _p$17 = "red";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.028);
    const _p$18 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$17, v_x, v_y, _tmp$3, 0.099, 0.045, _p$18]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_emergency_stop.val = _p$14;
  const _p$15 = (v_parent, v_x, v_y, v_z, v_width, v_height) => {
    const _tmp = v_block.val;
    const _p$16 = "charcoal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$16, v_x, v_y, v_z, _M0FP36vectie14moontown_2dweb6bridge3add(v_width, 0.088), _M0FP36vectie14moontown_2dweb6bridge3add(v_height, 0.1), 0.085]);
    const _tmp$2 = v_block.val;
    const _p$17 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$17, v_x, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.05), v_width, v_height, 0.021]);
    const _tmp$3 = v_block.val;
    const _p$18 = "white";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(0.04) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$20 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(0.34) * _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$21);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.065);
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(0.8) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.065) * _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$18, _p$20, _tmp$5, _tmp$6, _p$22, _p$23, 0.009]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$2) {
        const item_5294 = _bind$3[_];
        const _tmp$8 = v_block.val;
        const _p$25 = "steel";
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(item_5294) * _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$27);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(0.061) * _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
        const _p$29 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.065);
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(0.37) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(0.44) * _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_parent, _p$25, _tmp$9, _p$29, _tmp$11, _p$30, _p$31, 0.008]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_operator_screen.val = _p$15;
  const _p$16 = (v_parent, v_x, v_y, v_z, v_width, v_height) => {
    const _tmp = v_block.val;
    const _p$17 = "charcoal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$17, v_x, v_y, v_z, v_width, v_height, 0.024]);
    let v_index = 1;
    let first_5538 = true;
    while (true) {
      if (first_5538) {
        first_5538 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 8, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        break;
      }
      const _tmp$2 = v_block.val;
      const _p$19 = "steelDark";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) / _M0FP36vectie14moontown_2dweb6bridge6number(8);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) - _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$22 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$22);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.015);
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.97);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$19, v_x, _tmp$4, _tmp$5, _p$23, 0.023, 0.016]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_vents.val = _p$16;
  const _p$17 = (v_name, v_detail, v_target, v_mount, v_run, v_view) => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name }, { _0: "detail", _1: v_detail }, { _0: "target", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_target])])) }, { _0: "mount", _1: v_mount }, { _0: "run", _1: v_run }, { _0: "view", _1: v_view }], 6));
  v_part.val = _p$17;
  const _p$18 = (v_root, v_shell, v_parts, arg_3) => {
    const v_before_pose = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => {
      const _p$19 = () => _M0FP36vectie14moontown_2dweb6bridge7missing;
      return _p$19;
    });
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_rigid_parts.val, [v_root]);
    const _tmp = { _0: "root", _1: v_root };
    const _tmp$2 = { _0: "shell", _1: v_shell };
    const _p$19 = (arg_0) => {
      const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "name");
      const v_detail = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "detail");
      const v_target = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "target");
      const v_view = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "view");
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name }, { _0: "detail", _1: v_detail }, { _0: "target", _1: v_target }, { _0: "view", _1: v_view }], 4));
    };
    const _tmp$3 = { _0: "assemblies", _1: _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "map", [_p$19]) };
    const _p$20 = (v_index, v_mode, v_phase) => {
      const v_current = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      const v_t = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "clamp", [v_phase, 0, 1]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_before_pose, [v_index]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_parts);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$2) {
          const item_6177 = _bind$3[_];
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_6177, v_current);
          const v_selected = _p$21;
          _M0FP36vectie14moontown_2dweb6bridge4call(item_6177, "mount", [1, _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
            const _p$22 = "run";
            const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$22);
            return _p$23;
          }), _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
            const _p$22 = "shell";
            const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$22);
            return _p$23;
          })]);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$21 = "assemble";
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$21);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_current, "mount", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease.val, [v_t, 0, 1]), false, true]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_current, "run", [v_t]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, { _0: "animate", _1: _p$20 }], 4));
  };
  v_make_inspection.val = _p$18;
  v_geometry.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BoxGeometry"), []) }, { _0: "cylinder", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [0.5, 0.5, 1, 32]) }, { _0: "torus", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TorusGeometry"), [0.5, 0.035, 8, 44]) }], 3));
  const v_palette = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "frame", _1: 4940913 }, { _0: "steel", _1: 10794941 }, { _0: "steelDark", _1: 6783114 }, { _0: "skin", _1: 15657174 }, { _0: "charcoal", _1: 2702663 }, { _0: "blue", _1: 4488088 }, { _0: "cyan", _1: 6862271 }, { _0: "white", _1: 14476763 }, { _0: "green", _1: 5086071 }, { _0: "amber", _1: 15048791 }, { _0: "gold", _1: 14465142 }, { _0: "copper", _1: 12151621 }, { _0: "purple", _1: 7500708 }, { _0: "red", _1: 13000290 }, { _0: "board", _1: 4093027 }], 15));
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_palette]);
  const _p$19 = (arg_0) => {
    const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
    const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshStandardMaterial");
    const _tmp$4 = { _0: "color", _1: v_color };
    let _tmp$5;
    const _p$20 = "steel";
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_name, _p$20);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
      _tmp$5 = 0.35;
    } else {
      _tmp$5 = 0.65;
    }
    const _tmp$6 = { _0: "roughness", _1: _tmp$5 };
    let _tmp$7;
    const _p$22 = "steel";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_name, "startsWith", [_p$22]))) {
      _tmp$7 = 0.45;
    } else {
      _tmp$7 = 0.1;
    }
    return _M0FP36vectie14moontown_2dweb6bridge4list([v_name, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$6, { _0: "metalness", _1: _tmp$7 }], 3))])]);
  };
  v_materials.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$19])]);
  v__y.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [0, 1, 0]);
  const _p$20 = (v_x, v_y, v_z) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [v_x, v_y, v_z]);
  v_point.val = _p$20;
  const _p$21 = (v_p, v_start, v_end) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_p, v_start, v_end]);
  v_ease.val = _p$21;
  v_lerp.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp");
  v_guarding_glass.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steelDark"), "clone", []);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_guarding_glass.val, "transparent", true);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_guarding_glass.val, "depthWrite", false);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_guarding_glass.val, "opacity", 0.38);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "geometry", _1: v_geometry.val }, { _0: "materials", _1: v_materials.val }, { _0: "point", _1: v_point.val }, { _0: "ease", _1: v_ease.val }, { _0: "lerp", _1: v_lerp.val }, { _0: "group", _1: v_group.val }, { _0: "mesh", _1: v_mesh.val }, { _0: "block", _1: v_block.val }, { _0: "moving", _1: v_moving.val }, { _0: "batchRigidParts", _1: v_batch_rigid_parts.val }, { _0: "drum", _1: v_drum.val }, { _0: "rim", _1: v_rim.val }, { _0: "conduit", _1: v_conduit.val }, { _0: "railPair", _1: v_rail_pair.val }, { _0: "motor", _1: v_motor.val }, { _0: "bench", _1: v_bench.val }, { _0: "glazing", _1: v_glazing.val }, { _0: "signalTower", _1: v_signal_tower.val }, { _0: "emergencyStop", _1: v_emergency_stop.val }, { _0: "operatorScreen", _1: v_operator_screen.val }, { _0: "vents", _1: v_vents.val }, { _0: "part", _1: v_part.val }, { _0: "makeInspection", _1: v_make_inspection.val }], 23));
}

const townModule = _M0FP36vectie14moontown_2dweb36equipment__cutaway__package__rig__js10initialize({"Rend": townImport0});
export const geometry = townModule["geometry"];
export const materials = townModule["materials"];
export const point = townModule["point"];
export const ease = townModule["ease"];
export const lerp = townModule["lerp"];
export const group = townModule["group"];
export const mesh = townModule["mesh"];
export const block = townModule["block"];
export const moving = townModule["moving"];
export const batchRigidParts = townModule["batchRigidParts"];
export const drum = townModule["drum"];
export const rim = townModule["rim"];
export const conduit = townModule["conduit"];
export const railPair = townModule["railPair"];
export const motor = townModule["motor"];
export const bench = townModule["bench"];
export const glazing = townModule["glazing"];
export const signalTower = townModule["signalTower"];
export const emergencyStop = townModule["emergencyStop"];
export const operatorScreen = townModule["operatorScreen"];
export const vents = townModule["vents"];
export const part = townModule["part"];
export const makeInspection = townModule["makeInspection"];
