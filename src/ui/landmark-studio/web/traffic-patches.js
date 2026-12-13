// Generated from src/ui/town-web/traffic_patches_js/module.mbt by scripts/build-web.mbtx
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
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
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
function _M0FP36vectie14moontown_2dweb6bridge8or__else(item, f) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(item) ? item : f();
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
function _M0FP36vectie14moontown_2dweb20traffic__patches__js10initialize(_bindings) {
  const v_make_traffic_patches = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_target, v_rows, v_frame, v_ratio, v_strips) => {
    const v_width = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_boxes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_owner = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_surface = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_atlas = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_scratch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_index = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_flush = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_advance = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$3 = (v_key, v_w, v_h) => {
      const v_tile = _M0FP36vectie14moontown_2dweb6bridge3put(v_owner.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_key), _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_owner.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_key)), () => {
        const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$4 = "canvas";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "createElement", [_p$4]);
      }));
      const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "width"), v_w);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_tile, "width", v_w);
      }
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_tile, "height"), v_h);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_tile, "height", v_h);
      }
      const _p$6 = "2d";
      const v_g = _M0FP36vectie14moontown_2dweb6bridge4call(v_tile, "getContext", [_p$6]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "setTransform", [1, 0, 0, 1, 0, 0]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_g, "clearRect", [0, 0, v_w, v_h]);
      return v_g;
    };
    v_surface.val = _p$3;
    const _p$4 = () => {
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index.val, 0, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$5)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const group_2365 = _M0FP36vectie14moontown_2dweb6bridge3get(v_strips, _M0FP36vectie14moontown_2dweb6bridge4text(v_index.val));
      const v_top = _M0FP36vectie14moontown_2dweb6bridge3get(group_2365, "top");
      const v_bottom = _M0FP36vectie14moontown_2dweb6bridge3get(group_2365, "bottom");
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_bottom, v_top, "<=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "save", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "setTransform", [1, 0, 0, 1, 0, 0]);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_scratch.val, "canvas");
      const _tmp$2 = v_width.val;
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bottom) - _M0FP36vectie14moontown_2dweb6bridge6number(v_top);
      const _tmp$3 = v_width.val;
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bottom) - _M0FP36vectie14moontown_2dweb6bridge6number(v_top);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "drawImage", [_tmp, 0, v_top, _tmp$2, _p$7, 0, v_top, _tmp$3, _p$8]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "restore", []);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_boxes.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$2) {
          const item_2577 = _bind$3[_];
          const v_t = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_a = _M0FP36vectie14moontown_2dweb6bridge3get(item_2577, "active");
          v_t.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_top, _M0FP36vectie14moontown_2dweb6bridge3get(item_2577, "t")]);
          const v_end = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_bottom, _M0FP36vectie14moontown_2dweb6bridge3get(item_2577, "b")]);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_a, () => {
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t.val, v_end, "<");
            return _p$9;
          }))) {
            const _tmp$5 = v_atlas.val;
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_scratch.val, "canvas");
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(item_2577, "l");
            const _tmp$8 = v_t.val;
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(item_2577, "width");
            const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t.val);
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "x");
            const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_a, "y"), v_t.val)) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_2577, "t"));
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(item_2577, "width");
            const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t.val);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "drawImage", [_tmp$6, _tmp$7, _tmp$8, _tmp$9, _p$9, _tmp$10, _p$10, _tmp$11, _p$11]);
          }
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_scratch.val, "setTransform", [1, 0, 0, 1, 0, 0]);
      const _tmp$5 = v_scratch.val;
      const _tmp$6 = v_width.val;
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bottom) - _M0FP36vectie14moontown_2dweb6bridge6number(v_top);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "clearRect", [0, v_top, _tmp$6, _p$9]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_flush.val = _p$4;
    const _p$5 = (v_i) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flush.val, []);
      v_index.val = v_i;
      v_index.val;
      const v_d = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_strips, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), "depth");
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_boxes.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_2934 = _bind$3[_];
          _L: {
            const v_next = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "layers"), "get", [v_d]);
            const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_next);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
              break _L;
            }
            const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_d, _M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "first"));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_atlas.val, "drawImage", [_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "canvas"), _M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "l"), _M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "t"), _M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "width"), _M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "height"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "base"), "x"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "base"), "y"), _M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "width"), _M0FP36vectie14moontown_2dweb6bridge3get(item_2934, "height")]);
            }
            _M0FP36vectie14moontown_2dweb6bridge3put(item_2934, "active", v_next);
            break _L;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_scratch.val, "setTransform", [v_ratio, 0, 0, v_ratio, 0, 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_advance.val = _p$5;
    v_width.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "canvas"), "width");
    v_height.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_target, "canvas"), "height");
    v_boxes.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_rows);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_376 = _bind$3[_];
        const v_depth = _M0FP36vectie14moontown_2dweb6bridge3get(item_376, "0");
        const v_items = _M0FP36vectie14moontown_2dweb6bridge3get(item_376, "1");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_items);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_409 = _bind$6[_$2];
            _L: {
              const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(item_409, "k");
              const _p$6 = "lamp";
              const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$6);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
                break _L;
              }
              const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "z")) * _M0FP36vectie14moontown_2dweb6bridge6number(18);
              const v_radius = _M0FP36vectie14moontown_2dweb6bridge3add(_p$8, 4);
              const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_409, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
              const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
              const _tmp$6 = { _0: "l", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "floor", [_p$10])]) };
              const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_409, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
              const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
              const _tmp$9 = { _0: "t", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "floor", [_p$12])]) };
              const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _tmp$11 = v_width.val;
              const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(item_409, "x"), v_radius)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
              const _tmp$13 = { _0: "r", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "min", [_tmp$11, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "ceil", [_p$13])]) };
              const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _tmp$15 = v_height.val;
              const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(item_409, "y"), v_radius)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
              const v_box = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$6, _tmp$9, _tmp$13, { _0: "b", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "min", [_tmp$15, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "ceil", [_p$14])]) }, { _0: "depths", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [_M0FP36vectie14moontown_2dweb6bridge4list([v_depth, _M0FP36vectie14moontown_2dweb6bridge3get(item_409, "adjacent")])]) }], 5));
              const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "l"), _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "r"), ">=");
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$15, () => {
                const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "t"), _M0FP36vectie14moontown_2dweb6bridge3get(v_box, "b"), ">=");
                return _p$16;
              }))) {
                break _L;
              }
              let v_i = 0;
              while (true) {
                const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb6bridge3get(v_boxes.val, "length"), "<");
                if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
                  break;
                }
                const v_other = _M0FP36vectie14moontown_2dweb6bridge3get(v_boxes.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
                const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "r"), _M0FP36vectie14moontown_2dweb6bridge3get(v_other, "l"), "<=");
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$17, () => {
                  const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "l"), _M0FP36vectie14moontown_2dweb6bridge3get(v_other, "r"), ">=");
                  return _p$18;
                }), () => {
                  const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "b"), _M0FP36vectie14moontown_2dweb6bridge3get(v_other, "t"), "<=");
                  return _p$18;
                }), () => {
                  const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "t"), _M0FP36vectie14moontown_2dweb6bridge3get(v_other, "b"), ">=");
                  return _p$18;
                }))) {
                  v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                  v_i;
                  continue;
                }
                _M0FP36vectie14moontown_2dweb6bridge3put(v_box, "l", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "l"), _M0FP36vectie14moontown_2dweb6bridge3get(v_other, "l")]));
                _M0FP36vectie14moontown_2dweb6bridge3put(v_box, "r", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "r"), _M0FP36vectie14moontown_2dweb6bridge3get(v_other, "r")]));
                _M0FP36vectie14moontown_2dweb6bridge3put(v_box, "t", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "t"), _M0FP36vectie14moontown_2dweb6bridge3get(v_other, "t")]));
                _M0FP36vectie14moontown_2dweb6bridge3put(v_box, "b", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "b"), _M0FP36vectie14moontown_2dweb6bridge3get(v_other, "b")]));
                const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_other, "depths"));
                const _bind$8 = _bind$7.len;
                const _bind$9 = _bind$7.buf;
                let _tmp$17 = 0;
                while (true) {
                  const _$3 = _tmp$17;
                  if (_$3 < _bind$8) {
                    const item_1088 = _bind$9[_$3];
                    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_box, "depths"), "add", [item_1088]);
                    _tmp$17 = _$3 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _M0FP36vectie14moontown_2dweb6bridge4call(v_boxes.val, "splice", [v_i, 1]);
                v_i = 0;
                v_i;
                continue;
              }
              _M0FP36vectie14moontown_2dweb6bridge4call(v_boxes.val, "push", [v_box]);
              break _L;
            }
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
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _p$6 = (v_s) => _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "depth");
    const v_cuts = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(v_strips, "map", [_p$6])]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([512]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$6 = v_boxes.val;
    const _p$7 = (v_b) => {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "r")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "l"));
      return _p$8;
    };
    const v_atlas_width = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$7])])]));
    v_x.val = 0;
    v_y.val = 0;
    const v_shelf = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_boxes.val);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$5) {
        const item_1319 = _bind$6[_];
        const v_depths = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "r")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "l"));
        _M0FP36vectie14moontown_2dweb6bridge3put(item_1319, "width", _p$8);
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "b")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "t"));
        _M0FP36vectie14moontown_2dweb6bridge3put(item_1319, "height", _p$9);
        _M0FP36vectie14moontown_2dweb6bridge3put(item_1319, "layers", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []));
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "depths")])]));
        const _p$10 = (v_d) => _M0FP36vectie14moontown_2dweb6bridge4call(v_cuts, "has", [v_d]);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "filter", [_p$10]);
        const _p$11 = (v_a, v_b) => {
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_a) - _M0FP36vectie14moontown_2dweb6bridge6number(v_b);
          return _p$12;
        };
        v_depths.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "sort", [_p$11]);
        _M0FP36vectie14moontown_2dweb6bridge3put(item_1319, "first", _M0FP36vectie14moontown_2dweb6bridge3get(v_depths.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge11null__value]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_depths.val])])));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$8) {
            const item_1520 = _bind$9[_$2];
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_x.val, _M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "width")), v_atlas_width, ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
              v_y.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, v_shelf.val);
              v_y.val;
              v_shelf.val = 0;
              v_shelf.val;
              v_x.val = 0;
              v_x.val;
            }
            const v_slot = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: v_x.val }, { _0: "y", _1: v_y.val }], 2));
            const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_1520, _M0FP36vectie14moontown_2dweb6bridge11null__value);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
              _M0FP36vectie14moontown_2dweb6bridge3put(item_1319, "base", v_slot);
            } else {
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "layers"), "set", [item_1520, v_slot]);
            }
            v_x.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_x.val, _M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "width"));
            v_x.val;
            v_shelf.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_shelf.val, _M0FP36vectie14moontown_2dweb6bridge3get(item_1319, "height")]);
            v_shelf.val;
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
    const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_boxes.val, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_atlas_width) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, v_shelf.val));
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$9, 1800000, ">");
      return _p$10;
    }), () => {
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, v_shelf.val), 4096, ">");
      return _p$9;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    v_owner.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__moontownGoldenValleyCanvasLifecycle");
    const _tmp$8 = v_surface.val;
    const _p$9 = "trafficPatchAtlas";
    v_atlas.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$9, v_atlas_width, _M0FP36vectie14moontown_2dweb6bridge3add(v_y.val, v_shelf.val)]);
    const _tmp$9 = v_surface.val;
    const _p$10 = "trafficScratch";
    v_scratch.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$10, v_width.val, v_height.val]);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    v_index.val = _p$11;
    const _p$12 = (v_d) => {
      while (true) {
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_index.val, 1), _M0FP36vectie14moontown_2dweb6bridge3get(v_strips, "length"), "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$13, () => {
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_strips, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index.val, 1))), "first"), v_d, "<=");
          return _p$14;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_advance.val, [_M0FP36vectie14moontown_2dweb6bridge3add(v_index.val, 1)]);
          continue;
        } else {
          break;
        }
      }
      return v_scratch.val;
    };
    const _tmp$10 = { _0: "depth", _1: _p$12 };
    const _tmp$11 = { _0: "finish", _1: v_flush.val };
    const _p$13 = (v_current, v_draw_cars) => {
      const v_blit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$14 = (v_b, v_s) => {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_atlas.val, "canvas");
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "x");
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(v_s, "y");
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "width");
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "height");
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "l")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "t")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_b, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "drawImage", [_tmp$12, _tmp$13, _tmp$14, _tmp$15, _tmp$16, _p$15, _p$16, _p$17, _p$18]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_blit.val = _p$14;
      const v_groups = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_current);
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$8) {
          const item_3418 = _bind$9[_];
          const v_d = _M0FP36vectie14moontown_2dweb6bridge3get(item_3418, "0");
          const v_items = _M0FP36vectie14moontown_2dweb6bridge3get(item_3418, "1");
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_items);
          const _bind$11 = _bind$10.len;
          const _bind$12 = _bind$10.buf;
          let _tmp$13 = 0;
          while (true) {
            const _$2 = _tmp$13;
            if (_$2 < _bind$11) {
              const item_3449 = _bind$12[_$2];
              _L: {
                const v_b = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
                const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(item_3449, "k");
                const _p$15 = "lamp";
                const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$15);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
                  break _L;
                }
                const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_3449, "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
                const v_px = _p$17;
                const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_3449, "y")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
                const v_py = _p$18;
                const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "z")) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
                const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$19, 1)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ratio);
                const v_pad = _p$20;
                const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_px, v_pad), 0, "<=");
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$21, () => {
                  const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(v_py, v_pad), 0, "<=");
                  return _p$22;
                }), () => {
                  const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_px) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pad);
                  const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$22, v_width.val, ">=");
                  return _p$23;
                }), () => {
                  const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_py) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pad);
                  const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$22, v_height.val, ">=");
                  return _p$23;
                }))) {
                  break _L;
                }
                const _tmp$15 = v_boxes.val;
                const _p$22 = (v_b$2) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_b$2, "layers"), "has", [v_d]), () => {
                  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                  const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_px) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pad);
                  const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "max", [0, _p$23]), _M0FP36vectie14moontown_2dweb6bridge3get(v_b$2, "l"), ">=");
                  return _p$24;
                }), () => {
                  const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_width.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_px, v_pad)]), _M0FP36vectie14moontown_2dweb6bridge3get(v_b$2, "r"), "<=");
                  return _p$23;
                }), () => {
                  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                  const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_py) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pad);
                  const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "max", [0, _p$23]), _M0FP36vectie14moontown_2dweb6bridge3get(v_b$2, "t"), ">=");
                  return _p$24;
                }), () => {
                  const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_height.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_py, v_pad)]), _M0FP36vectie14moontown_2dweb6bridge3get(v_b$2, "b"), "<=");
                  return _p$23;
                });
                v_b.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "find", [_p$22]);
                const _p$23 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_b.val);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
                  return false;
                }
                const v_layer = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_b.val, "layers"), "get", [v_d]);
                const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "has", [v_layer]));
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "set", [v_layer, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
                }
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "get", [v_layer]), "push", [item_3449]);
                break _L;
              }
              _tmp$13 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_boxes.val);
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$13 = 0;
      while (true) {
        const _ = _tmp$13;
        if (_ < _bind$11) {
          const item_4116 = _bind$12[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_blit.val, [item_4116, _M0FP36vectie14moontown_2dweb6bridge3get(item_4116, "base")]);
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(item_4116, "layers"));
          const _bind$14 = _bind$13.len;
          const _bind$15 = _bind$13.buf;
          let _tmp$14 = 0;
          while (true) {
            const _$2 = _tmp$14;
            if (_$2 < _bind$14) {
              const item_4170 = _bind$15[_$2];
              const v_d = _M0FP36vectie14moontown_2dweb6bridge3get(item_4170, "0");
              const v_layer = _M0FP36vectie14moontown_2dweb6bridge3get(item_4170, "1");
              const v_cars = _M0FP36vectie14moontown_2dweb6bridge4call(v_groups, "get", [v_layer]);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_cars)) {
                _M0FP36vectie14moontown_2dweb6bridge6invoke(v_draw_cars, [v_d, v_cars]);
              }
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_blit.val, [item_4116, v_layer]);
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
      return true;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, { _0: "present", _1: _p$13 }], 3));
  };
  v_make_traffic_patches.val = _p$2;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "makeTrafficPatches", _1: v_make_traffic_patches.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb20traffic__patches__js10initialize({});
export const makeTrafficPatches = townModule["makeTrafficPatches"];
