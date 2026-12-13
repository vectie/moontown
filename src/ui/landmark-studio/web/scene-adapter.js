// Generated from src/ui/town-web/scene_adapter_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./vendor/moonrend-v1.js"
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
function _M0FP36vectie14moontown_2dweb18scene__adapter__js10initialize(bindings) {
  const v_create_materials = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rounded_shape = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_extrude = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_study = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = () => {
    const _p$2 = "#e8e9dd";
    const _tmp = { _0: "ivory", _1: _p$2 };
    const _p$3 = "#b6baad";
    const _tmp$2 = { _0: "stone", _1: _p$3 };
    const _p$4 = "#c6cbbc";
    const _tmp$3 = { _0: "concrete", _1: _p$4 };
    const _p$5 = "#c8c7b5";
    const _tmp$4 = { _0: "paving", _1: _p$5 };
    const _p$6 = "#aeb5aa";
    const _tmp$5 = { _0: "paving2", _1: _p$6 };
    const _p$7 = "#3d626b";
    const _tmp$6 = { _0: "glass", _1: _p$7 };
    const _p$8 = "#65929b";
    const _tmp$7 = { _0: "glassLight", _1: _p$8 };
    const _p$9 = "#556c68";
    const _tmp$8 = { _0: "glassAmber", _1: _p$9 };
    const _p$10 = "#384f59";
    const _tmp$9 = { _0: "glassSmoke", _1: _p$10 };
    const _p$11 = "#457f9f";
    const _tmp$10 = { _0: "glassAzure", _1: _p$11 };
    const _p$12 = "#aebfbb";
    const _tmp$11 = { _0: "silver", _1: _p$12 };
    const _p$13 = "#be642d";
    const _tmp$12 = { _0: "copper", _1: _p$13 };
    const _p$14 = "#e09340";
    const _tmp$13 = { _0: "amber", _1: _p$14 };
    const _p$15 = "#7a8a86";
    const _tmp$14 = { _0: "roof", _1: _p$15 };
    const _p$16 = "#506567";
    const _tmp$15 = { _0: "metal", _1: _p$16 };
    const _p$17 = "#8caa74";
    const _tmp$16 = { _0: "grass", _1: _p$17 };
    const _p$18 = "#6b7963";
    const _tmp$17 = { _0: "earth", _1: _p$18 };
    const _p$19 = "#b7b794";
    const _tmp$18 = { _0: "sand", _1: _p$19 };
    const _p$20 = "#527e57";
    const _tmp$19 = { _0: "leaf", _1: _p$20 };
    const _p$21 = "#99b36a";
    const _tmp$20 = { _0: "lime", _1: _p$21 };
    const _p$22 = "#7f9a68";
    const _tmp$21 = { _0: "sage", _1: _p$22 };
    const _p$23 = "#3e6857";
    const _tmp$22 = { _0: "pine", _1: _p$23 };
    const _p$24 = "#789354";
    const _tmp$23 = { _0: "shrub", _1: _p$24 };
    const _p$25 = "#746651";
    const _tmp$24 = { _0: "bark", _1: _p$25 };
    const _p$26 = "#deafa9";
    const _tmp$25 = { _0: "blossom", _1: _p$26 };
    const _p$27 = "#ad96b8";
    const _tmp$26 = { _0: "flower", _1: _p$27 };
    const _p$28 = "#a68c64";
    const _tmp$27 = { _0: "wood", _1: _p$28 };
    const _p$29 = "#687575";
    const _tmp$28 = { _0: "asphalt", _1: _p$29 };
    const _p$30 = "#e7dfb9";
    const _tmp$29 = { _0: "mark", _1: _p$30 };
    const _p$31 = "#659994";
    const _tmp$30 = { _0: "water", _1: _p$31 };
    const _p$32 = "#a4c2b4";
    const _tmp$31 = { _0: "ripple", _1: _p$32 };
    const _p$33 = "#ad6551";
    const _tmp$32 = { _0: "coral", _1: _p$33 };
    const _p$34 = "#405b62";
    const _tmp$33 = { _0: "navy", _1: _p$34 };
    const _p$35 = "#d4b99b";
    const _tmp$34 = { _0: "skin", _1: _p$35 };
    const _p$36 = "#394748";
    const _tmp$35 = { _0: "rubber", _1: _p$36 };
    const _p$37 = "#a5b8b6";
    const _tmp$36 = { _0: "cable", _1: _p$37 };
    const _p$38 = "#e4d9a8";
    const _tmp$37 = { _0: "lamp", _1: _p$38 };
    const _p$39 = "#e4d9b3";
    const _tmp$38 = { _0: "trimLight", _1: _p$39 };
    const _p$40 = "#eeeae0";
    const _tmp$39 = { _0: "plaster", _1: _p$40 };
    const _p$41 = "#c39d6b";
    const _tmp$40 = { _0: "oak", _1: _p$41 };
    const _p$42 = "#647a72";
    const _tmp$41 = { _0: "fabric", _1: _p$42 };
    const _p$43 = "#c5c3ab";
    const _tmp$42 = { _0: "linen", _1: _p$43 };
    const _p$44 = "#b8c4af";
    const _tmp$43 = { _0: "carpetSage", _1: _p$44 };
    const _p$45 = "#c9b4a8";
    const _tmp$44 = { _0: "carpetRose", _1: _p$45 };
    const _p$46 = "#d5cbb3";
    const _tmp$45 = { _0: "carpetSand", _1: _p$46 };
    const _p$47 = "#b47a5e";
    const _tmp$46 = { _0: "terracotta", _1: _p$47 };
    const _p$48 = "#79a3ad";
    const _tmp$47 = { _0: "screen", _1: _p$48 };
    const _p$49 = "#b1d0cc";
    const v_colors = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _tmp$30, _tmp$31, _tmp$32, _tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, _tmp$40, _tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, _tmp$47, { _0: "partitionGlass", _1: _p$49 }], 48));
    const v_materials = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_colors]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$48 = 0;
    while (true) {
      const _ = _tmp$48;
      if (_ < _bind$2) {
        const item_1303 = _bind$3[_];
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_1303, "0");
        const v_color = _M0FP36vectie14moontown_2dweb6bridge3get(item_1303, "1");
        const _p$50 = "glass";
        const v_glass = _M0FP36vectie14moontown_2dweb6bridge4call(v_key, "startsWith", [_p$50]);
        const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge4text(v_key);
        const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial");
        const _tmp$51 = { _0: "color", _1: v_color };
        let _tmp$52;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_glass)) {
          _tmp$52 = 0.22;
        } else {
          const _p$51 = "water";
          const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$51);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
            _tmp$52 = 0.16;
          } else {
            _tmp$52 = 0.8;
          }
        }
        const _tmp$53 = { _0: "roughness", _1: _tmp$52 };
        let _tmp$54;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_glass)) {
          _tmp$54 = 0.42;
        } else {
          const _p$51 = "silver";
          const _p$52 = "metal";
          const _p$53 = "copper";
          const _p$54 = "cable";
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$51, _p$52, _p$53, _p$54]), "includes", [v_key]))) {
            _tmp$54 = 0.48;
          } else {
            _tmp$54 = 0;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_materials, _tmp$49, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$50, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$51, _tmp$53, { _0: "metalness", _1: _tmp$54 }, { _0: "side", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DoubleSide") }], 4))]));
        const _p$51 = "lamp";
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$51);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$52, () => {
          const _p$53 = "trimLight";
          const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$53);
          return _p$54;
        }))) {
          const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_materials, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), "emissive");
          const _p$53 = "#ffe1a0";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "set", [_p$53]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_materials, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), "emissiveIntensity", 0.1);
        }
        _tmp$48 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_materials, "partitionGlass"), "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_materials, "partitionGlass"), "opacity", 0.23);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_materials, "partitionGlass"), "depthWrite", false);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_materials, "partitionGlass"), "roughness", 0.18);
    return v_materials;
  };
  v_create_materials.val = _p;
  const _p$2 = (v_w, v_d, v_radius) => {
    const v_s = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Shape"), []);
    const _p$3 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_w);
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$3) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_x = _p$4;
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_d);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$5) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_z = _p$6;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "min", [v_radius, _p$7, _p$8]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "moveTo", [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_r), v_z]);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_w)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "lineTo", [_p$9, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "quadraticCurveTo", [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_w), v_z, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_w), _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_r)]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_w);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_d)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "lineTo", [_tmp$2, _p$10]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_w);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_d);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_w)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "quadraticCurveTo", [_tmp$3, _tmp$4, _p$11, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_d)]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "lineTo", [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_r), _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_d)]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_d);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_d)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "quadraticCurveTo", [v_x, _tmp$5, v_x, _p$12]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "lineTo", [v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_r)]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_s, "quadraticCurveTo", [v_x, v_z, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_r), v_z]);
    return v_s;
  };
  v_rounded_shape.val = _p$2;
  const _p$3 = (v_shape, v_height) => {
    const v_g = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "ExtrudeGeometry"), [v_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: v_height }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 8 }, { _0: "steps", _1: 1 }], 4))]);
    const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_g, "attributes"), "position");
    let v_i = 0;
    let first_2620 = true;
    while (true) {
      if (first_2620) {
        first_2620 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "count"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        break;
      }
      const v_y = _M0FP36vectie14moontown_2dweb6bridge4call(v_a, "getY", [v_i]);
      const v_z = _M0FP36vectie14moontown_2dweb6bridge4call(v_a, "getZ", [v_i]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_a, "setXYZ", [v_i, _M0FP36vectie14moontown_2dweb6bridge4call(v_a, "getX", [v_i]), v_z, v_y]);
      continue;
    }
    const v_faces = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_g, "index"), "array");
    let v_i$2 = 0;
    let first_2820 = true;
    while (true) {
      if (first_2820) {
        first_2820 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 3);
        v_i$2;
      }
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, _M0FP36vectie14moontown_2dweb6bridge3get(v_faces, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        break;
      }
      const v_b = _M0FP36vectie14moontown_2dweb6bridge3get(v_faces, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1)));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_faces, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_faces, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 2))));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_faces, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 2)), v_b);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "computeVertexNormals", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "computeBoundingSphere", []);
    return v_g;
  };
  v_extrude.val = _p$3;
  const _p$4 = (v_data, v_materials) => {
    const v_root = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    const v_context = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    const v_landmark = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "add", [v_context, v_landmark]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_root, "name", _M0FP36vectie14moontown_2dweb6bridge3get(v_data, "id"));
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _p$5 = "context";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$5, v_context]);
    const _p$6 = "landmark";
    const v_layers = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4list([_p$6, v_landmark])])]);
    const v_geometry_cache = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_batches = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const v_owned = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_owned_materials = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_owned_textures = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_primitive_geometry = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "BoxGeometry"), [1, 1, 1]) }, { _0: "sphere", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SphereGeometry"), [0.5, 10, 8]) }, { _0: "crown", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "IcosahedronGeometry"), [0.5, 1]) }, { _0: "cone", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "ConeGeometry"), [0.5, 1, 8]) }, { _0: "cylinder", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CylinderGeometry"), [0.5, 0.5, 1, 8]) }, { _0: "beam", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CylinderGeometry"), [1, 1, 1, 6]) }, { _0: "girder", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "BoxGeometry"), [1, 1, 1]) }], 7));
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "values", [v_primitive_geometry]);
    const _p$7 = (v_g) => _M0FP36vectie14moontown_2dweb6bridge4call(v_owned, "add", [v_g]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "forEach", [_p$7]);
    const v_dummy = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Object3D"), []);
    const v_up = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), [0, 1, 0]);
    const v_reflector = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "parts"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_3879 = _bind$3[_];
        _L: {
          const v_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_materials, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "material"))));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
            const _p$9 = "Unknown material ";
            return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$9, _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "material"))]));
          }
          const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_layers, "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "layer")]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
            const v_layer = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Group"), []);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_layer, "name", _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "layer"));
            _M0FP36vectie14moontown_2dweb6bridge4call(v_landmark, "add", [v_layer]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_layers, "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "layer"), v_layer]);
          }
          const v_group = _M0FP36vectie14moontown_2dweb6bridge4call(v_layers, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "layer")]);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind");
          const _p$10 = "sign";
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$10);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
            const _p$12 = "canvas";
            const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "createElement", [_p$12]);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "width", 1024);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_canvas, "height", 256);
            const _p$13 = "2d";
            const v_ctx = _M0FP36vectie14moontown_2dweb6bridge4call(v_canvas, "getContext", [_p$13]);
            const _p$14 = "#334643";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "fillStyle", _p$14);
            const _p$15 = "center";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "textAlign", _p$15);
            const _p$16 = "middle";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "textBaseline", _p$16);
            const _p$17 = "500 150px \"PingFang SC\", \"Microsoft YaHei\", sans-serif";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_ctx, "font", _p$17);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_ctx, "fillText", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "caption"), 512, 128, 980]);
            const v_texture = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "CanvasTexture"), [v_canvas]);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_texture, "colorSpace", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "SRGBColorSpace"));
            _M0FP36vectie14moontown_2dweb6bridge4call(v_owned_textures, "push", [v_texture]);
            const v_material = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "map", _1: v_texture }, { _0: "transparent", _1: true }, { _0: "roughness", _1: 0.7 }, { _0: "depthWrite", _1: false }, { _0: "side", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "DoubleSide") }], 5))]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_owned_materials, "push", [v_material]);
            const v_geometry$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PlaneGeometry"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_owned, "add", [v_geometry$2]);
            const v_mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_geometry$2, v_material]);
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "position"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "position")]);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "rotation"), "y", _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "rotation"));
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "userData"), "originalMaterial", v_material);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "add", [v_mesh]);
            break _L;
          }
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind");
          const _p$12 = "triangles";
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$6, _p$12);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
            const v_g = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "BufferGeometry"), []);
            const _p$14 = "position";
            _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "setAttribute", [_p$14, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Float32BufferAttribute"), [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "points"), "flat", []), 3])]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "computeVertexNormals", []);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "computeBoundingSphere", []);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_owned, "add", [v_g]);
            const v_m = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Mesh"), [v_g, _M0FP36vectie14moontown_2dweb6bridge3get(v_materials, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "material")))]);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_m, "castShadow", true);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_m, "receiveShadow", true);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_m, "userData"), "originalMaterial", _M0FP36vectie14moontown_2dweb6bridge3get(v_m, "material"));
            _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "add", [v_m]);
            break _L;
          }
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "material");
          const _p$14 = "water";
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$14);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$15, () => {
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), 200, ">");
            return _p$16;
          }))) {
            const v_g = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "PlaneGeometry"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(2))]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_owned, "add", [v_g]);
            v_reflector.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Reflector"), [v_g, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 7643807 }, { _0: "textureWidth", _1: 768 }, { _0: "textureHeight", _1: 768 }, { _0: "clipBias", _1: 0.003 }], 4))]);
            v_reflector.val;
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_reflector.val, "rotation");
            const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
            const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "x", _p$17);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_reflector.val, "position");
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "position"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "position"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(1))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "set", [_tmp$10, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$18), 0.01), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "position"), _M0FP36vectie14moontown_2dweb6bridge4text(2))]);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_reflector.val, "userData"), "originalMaterial", _M0FP36vectie14moontown_2dweb6bridge3get(v_reflector.val, "material"));
            _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "add", [v_reflector.val]);
            break _L;
          }
          let v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind");
          v_geometry.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_primitive_geometry, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind")));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_dummy, "position"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "position")]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_dummy, "rotation"), "set", [0, _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "rotation"), 0]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_dummy, "scale"), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale")]);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind");
          const _p$16 = "profile";
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$16);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
            const _p$18 = "profile:";
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$18, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "points")]));
            const _p$19 = ":";
            v_key = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$19), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
            v_key;
            v_geometry.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_geometry_cache, "get", [v_key]);
            v_geometry.val;
            const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_geometry.val);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Shape");
              const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "points");
              const _p$21 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector2"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
              const v_shape = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$21])]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_shape, "closePath", []);
              v_geometry.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_extrude.val, [v_shape, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
              v_geometry.val;
              _M0FP36vectie14moontown_2dweb6bridge4call(v_geometry_cache, "set", [v_key, v_geometry.val]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_owned, "add", [v_geometry.val]);
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_dummy, "scale"), "set", [1, 1, 1]);
          } else {
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind");
            const _p$18 = "round";
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$18);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
              const _p$20 = "round:";
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale");
              const _p$21 = ",";
              v_key = _M0FP36vectie14moontown_2dweb6bridge3add(_p$20, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "join", [_p$21]));
              v_key;
              v_geometry.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_geometry_cache, "get", [v_key]);
              v_geometry.val;
              const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_geometry.val);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
                const _tmp$11 = v_extrude.val;
                const _tmp$12 = v_rounded_shape.val;
                const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
                const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(2));
                const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(2))])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
                v_geometry.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _tmp$14, _p$23]), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(1))]);
                v_geometry.val;
                const _tmp$15 = v_geometry.val;
                const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(1)));
                const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "translate", [0, _p$25, 0]);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_geometry_cache, "set", [v_key, v_geometry.val]);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_owned, "add", [v_geometry.val]);
              }
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_dummy, "scale"), "set", [1, 1, 1]);
            } else {
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind");
              const _p$20 = "beam";
              const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$10, _p$20);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => {
                const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind");
                const _p$22 = "girder";
                const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$22);
                return _p$23;
              }))) {
                const v_length = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
                const v_a = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "position")]);
                const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []), "fromArray", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "points"), _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
                const v_direction = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_b, "clone", []), "sub", [v_a]);
                v_length.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_direction, "length", []);
                const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_length.val, 1e-07, "<");
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
                  break _L;
                }
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_dummy, "position"), "copy", [v_a]), "add", [v_b]), "multiplyScalar", [0.5]);
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_dummy, "quaternion"), "setFromUnitVectors", [v_up, _M0FP36vectie14moontown_2dweb6bridge4call(v_direction, "normalize", [])]);
                const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_dummy, "scale");
                const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
                const _tmp$13 = v_length.val;
                let _tmp$14;
                const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind");
                const _p$23 = "girder";
                const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$23);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
                  _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(2));
                } else {
                  _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "scale"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
                }
                _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "set", [_tmp$12, _tmp$13, _tmp$14]);
              }
            }
          }
          const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_geometry.val);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
            const _p$19 = "Unsupported primitive ";
            return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$19, _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "kind"))]));
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_dummy, "updateMatrix", []);
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "layer");
          const _p$19 = "|";
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$19), _M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "material"));
          const _p$20 = "|";
          const v_batch_key = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$20), v_key);
          const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "has", [v_batch_key]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "set", [v_batch_key, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "geometry", _1: v_geometry.val }, { _0: "material", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_materials, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "material"))) }, { _0: "group", _1: v_group }, { _0: "matrices", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }, { _0: "entities", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) }], 5))]);
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "get", [v_batch_key]), "matrices"), "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_dummy, "matrix"), "clone", [])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "get", [v_batch_key]), "entities"), "push", [_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(item_3879, "caption"), () => {
            const _p$22 = "";
            return _p$22;
          })]);
          break _L;
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_batches, "values", []));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$5) {
        const item_7662 = _bind$6[_];
        const v_mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb6bridge3get(item_7662, "geometry"), _M0FP36vectie14moontown_2dweb6bridge3get(item_7662, "material"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_7662, "matrices"), "length")]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(item_7662, "matrices");
        const _p$8 = (v_m, v_i) => _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh, "setMatrixAt", [v_i, v_m]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "forEach", [_p$8]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "instanceMatrix"), "needsUpdate", true);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_mesh, "computeBoundingSphere", []);
        const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_7662, "material"), "transparent"));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_mesh, "castShadow", _p$9);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_mesh, "receiveShadow", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "userData"), "originalMaterial", _M0FP36vectie14moontown_2dweb6bridge3get(item_7662, "material"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_mesh, "userData"), "entities", _M0FP36vectie14moontown_2dweb6bridge3get(item_7662, "entities"));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_7662, "group"), "add", [v_mesh]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = { _0: "root", _1: v_root };
    const _tmp$7 = { _0: "context", _1: v_context };
    const _tmp$8 = { _0: "landmark", _1: v_landmark };
    const _tmp$9 = { _0: "layers", _1: v_layers };
    const _tmp$10 = { _0: "reflector", _1: v_reflector.val };
    const _p$8 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_reflector.val)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_reflector.val, "getRenderTarget", []), "dispose", []);
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_reflector.val)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_reflector.val, "material"), "dispose", []);
      }
      const _p$9 = (v_o) => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_o, "isInstancedMesh"))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_o, "dispose", []);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "traverse", [_p$9]);
      const _p$10 = (v_g) => _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_owned, "forEach", [_p$10]);
      const _p$11 = (v_m) => _M0FP36vectie14moontown_2dweb6bridge4call(v_m, "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_owned_materials, "forEach", [_p$11]);
      const _p$12 = (v_t) => _M0FP36vectie14moontown_2dweb6bridge4call(v_t, "dispose", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_owned_textures, "forEach", [_p$12]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "dispose", _1: _p$8 }], 6));
  };
  v_build_study.val = _p$4;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "createMaterials", _1: v_create_materials.val }, { _0: "buildStudy", _1: v_build_study.val }], 2));
}

const townModule = _M0FP36vectie14moontown_2dweb18scene__adapter__js10initialize({"Rend": townImport0, "Reflector": townImport1["Reflector"]});
export const createMaterials = townModule["createMaterials"];
export const buildStudy = townModule["buildStudy"];
