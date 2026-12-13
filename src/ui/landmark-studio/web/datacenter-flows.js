// Generated from src/ui/town-web/datacenter_flows_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb21datacenter__flows__js10initialize(bindings) {
  const v_palette = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_flows = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_definitions, v_span) => {
    const v_items = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_up = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_tick = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$2 = (v_time) => {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_items.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_1213 = _bind$3[_];
          _L: {
            const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_1213, "tube"), "visible"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
              break _L;
            }
            const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(item_1213, "arrows");
            const _p$4 = (v_a, v_i) => {
              const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(5);
              const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_time) * _M0FP36vectie14moontown_2dweb6bridge6number(0.09);
              const _p$7 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$5, _p$6)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
              const v_t = _p$7;
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_1213, "curve"), "getPoint", [v_t])]);
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "quaternion"), "setFromUnitVectors", [v_up.val, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_1213, "curve"), "getTangent", [v_t]), "normalize", [])]);
              return _M0FP36vectie14moontown_2dweb6bridge7missing;
            };
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "forEach", [_p$4]);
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
    v_tick.val = _p$2;
    const v_root = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    v_items.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_root, "renderOrder", 20);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_definitions);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_313 = _bind$3[_];
        const v_points = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(item_313, "points");
        const _p$3 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "fromArray", [v_p]);
        v_points.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$3]);
        const v_curve = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CurvePath"), []);
        let v_i = 1;
        let first_446 = true;
        while (true) {
          if (first_446) {
            first_446 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_points.val, "length"), "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
            break;
          }
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "LineCurve3");
          const _tmp$4 = v_points.val;
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_curve, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge3get(_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4text(_p$5)), _M0FP36vectie14moontown_2dweb6bridge3get(v_points.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))])]);
          continue;
        }
        const v_material = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_palette.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_313, "family"))) }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.85 }, { _0: "depthTest", _1: false }, { _0: "depthWrite", _1: false }], 5))]);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "TubeGeometry");
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_points.val, "length")) * _M0FP36vectie14moontown_2dweb6bridge6number(12);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [32, _p$4]);
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0022);
        const v_tube = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [v_curve, _tmp$6, _p$5, 6, false]), v_material]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_tube, "renderOrder", 20);
        const v_arrows = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "ConeGeometry");
        const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span) * _M0FP36vectie14moontown_2dweb6bridge6number(0.006);
        const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_span) * _M0FP36vectie14moontown_2dweb6bridge6number(0.02);
        const v_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_p$6, _p$7, 7]);
        const v_arrow_material = _M0FP36vectie14moontown_2dweb6bridge4call(v_material, "clone", []);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_arrow_material, "opacity", 1);
        let v_i$2 = 0;
        let first_949 = true;
        while (true) {
          if (first_949) {
            first_949 = false;
          } else {
            v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
            v_i$2;
          }
          const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 5, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
            break;
          }
          const v_m = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_geometry, v_arrow_material]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_m, "renderOrder", 21);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "add", [v_m]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_arrows, "push", [v_m]);
          continue;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "add", [v_tube]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_items.val, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "flow", _1: item_313 }, { _0: "curve", _1: v_curve }, { _0: "tube", _1: v_tube }, { _0: "arrows", _1: v_arrows }, { _0: "geometry", _1: v_geometry }, { _0: "material", _1: v_material }, { _0: "arrowMaterial", _1: v_arrow_material }], 7))]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    v_up.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1, 0]);
    const _tmp$2 = { _0: "root", _1: v_root };
    const _tmp$3 = { _0: "tick", _1: v_tick.val };
    const _p$3 = (v_family, v_active) => {
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_items.val);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$5) {
          const item_1480 = _bind$6[_];
          const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_1480, "flow"), "family"), v_family);
          const v_visible = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$4, () => {
            const _p$5 = "cooling";
            const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_family, _p$5);
            return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
              const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_1480, "flow"), "family");
              const _p$7 = "heat";
              const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$7);
              return _p$8;
            });
          });
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(item_1480, "tube"), "visible", v_visible);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(item_1480, "arrows");
          const _p$5 = (v_a) => _M0FP36vectie14moontown_2dweb6bridge3put(v_a, "visible", v_visible);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "forEach", [_p$5]);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(item_1480, "material");
          let _tmp$7;
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_1480, "flow"), "id"), v_active);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
            _tmp$7 = 0.9;
          } else {
            _tmp$7 = 0.22;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "opacity", _tmp$7);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(item_1480, "arrowMaterial");
          let _tmp$9;
          const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_1480, "flow"), "id"), v_active);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
            _tmp$9 = 1;
          } else {
            _tmp$9 = 0.25;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "opacity", _tmp$9);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tick.val, [0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$4 = { _0: "set", _1: _p$3 };
    const _p$4 = () => {
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_items.val);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$5) {
          const item_1789 = _bind$6[_];
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_1789, "tube"), "geometry"), "dispose", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_1789, "geometry"), "dispose", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_1789, "material"), "dispose", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_1789, "arrowMaterial"), "dispose", []);
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "dispose", _1: _p$4 }], 4));
  };
  v_build_flows.val = _p;
  v_palette.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "data", _1: 2653301 }, { _0: "power", _1: 13077566 }, { _0: "cooling", _1: 3772356 }, { _0: "heat", _1: 13003592 }], 4));
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildFlows", _1: v_build_flows.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb21datacenter__flows__js10initialize({"Rend": townImport0});
export const buildFlows = townModule["buildFlows"];
