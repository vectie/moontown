// Generated from src/ui/town-web/display_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./display-awards.js?v=3"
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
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
function _M0FP36vectie14moontown_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(item, "call")) ? "function" : "object";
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
function _M0FP36vectie14moontown_2dweb11display__js10initialize(bindings) {
  const v_display = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_track = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_motion = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dialog = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_detail_image = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_detail_prize = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_manual_paused = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_focused = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_positions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_items = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sync = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_show_detail = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bind_item = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_make_card = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cycle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_layout = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = () => {
    let v_reason;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_manual_paused.val)) {
      const _p$2 = "manual";
      v_reason = _p$2;
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_dialog.val, "open"))) {
        const _p$2 = "detail";
        v_reason = _p$2;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_focused.val)) {
          const _p$2 = "keyboard";
          v_reason = _p$2;
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"))) {
            const _p$2 = "hidden";
            v_reason = _p$2;
          } else {
            const _p$2 = "";
            v_reason = _p$2;
          }
        }
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_display.val, "dataset"), "pauseReason", v_reason);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(v_display.val, "dataset");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
    const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_reason);
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "paused", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$3]));
    const _tmp$3 = v_motion.val;
    const _p$4 = ".motion-play";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "querySelector", [_p$4]);
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manual_paused.val);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", _p$5);
    const _tmp$5 = v_motion.val;
    const _p$6 = ".motion-pause";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "querySelector", [_p$6]), "hidden", v_manual_paused.val);
    let v_label;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_manual_paused.val)) {
      const _p$7 = "继续滚动";
      v_label = _p$7;
    } else {
      const _p$7 = "暂停滚动";
      v_label = _p$7;
    }
    const _tmp$6 = v_motion.val;
    const _p$7 = "aria-label";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "setAttribute", [_p$7, v_label]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_motion.val, "title", v_label);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_sync.val = _p;
  const _p$2 = (v_item) => {
    const v_full = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = "#detail-title";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "title"));
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$4 = "#detail-caption";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$4]), "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "caption"));
    v_full.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "full");
    const _tmp$3 = v_detail_image.val;
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_full.val);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$5);
    const _tmp$4 = v_detail_prize.val;
    const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_full.val);
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "hidden", _p$7);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_full.val)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_detail_image.val, "alt", _M0FP36vectie14moontown_2dweb6bridge3get(v_item, "title"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_detail_image.val, "src", v_full.val);
    } else {
      const _tmp$5 = v_detail_image.val;
      const _p$8 = "src";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "removeAttribute", [_p$8]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_detail_prize.val, "style"), "backgroundPosition", _M0FP36vectie14moontown_2dweb6bridge3get(v_positions.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "sprite"))));
      const _tmp$6 = v_detail_prize.val;
      const _p$9 = "aria-label";
      const _p$10 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "title"))}示意图`;
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "setAttribute", [_p$9, _p$10]);
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "showModal", []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_show_detail.val = _p$2;
  const _p$3 = (v_button, v_item) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_button, "dataset"), "item", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_items.val, "length")]));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_items.val, "push", [v_item]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_bind_item.val = _p$3;
  const _p$4 = (v_group, v_work) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "button";
    const v_card = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "createElement", [_p$5]);
    const _p$6 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_card, "type", _p$6);
    const _p$7 = "slide";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_card, "className", _p$7);
    const _p$8 = "aria-label";
    const _p$9 = `放大查看第${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "issue"))}期${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_group, "rank"))}：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title"))}，${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_work, "author"))}`;
    _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "setAttribute", [_p$8, _p$9]);
    const _tmp$2 = v_bind_item.val;
    const object_3520 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3520, v_work]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_3520, "caption", _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "workCaption"), [v_group, v_work]));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_card, object_3520]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$10 = "img";
    const v_img = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "createElement", [_p$10]);
    const _p$11 = "slide-image";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "className", _p$11);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "src", _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "thumb"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "width", 384);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "height", 384);
    const _p$12 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "alt", _p$12);
    const _p$13 = "async";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_img, "decoding", _p$13);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$14 = "span";
    const v_copy = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "createElement", [_p$14]);
    const _p$15 = "slide-copy";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_copy, "className", _p$15);
    const _p$16 = "slide-kicker";
    const _p$17 = "获奖作品";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17]);
    const _p$18 = "slide-title";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "title")]);
    const _p$19 = "slide-author";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _M0FP36vectie14moontown_2dweb6bridge3get(v_work, "author")])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$2) {
        const item_3781 = _bind$3[_];
        const v_cls = _M0FP36vectie14moontown_2dweb6bridge3get(item_3781, "0");
        const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(item_3781, "1");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
        const _p$20 = "span";
        const v_text = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "createElement", [_p$20]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_text, "className", v_cls);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_text, "textContent", v_value);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_copy, "append", [v_text]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_card, "append", [v_img, v_copy]);
    return v_card;
  };
  v_make_card.val = _p$4;
  const _p$5 = () => {
    const v_width = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    v_width.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_cycle.val, "getBoundingClientRect", []), "width");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$6 = ".carousel-viewport";
    const v_visible = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$6]), "getBoundingClientRect", []), "width");
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_width.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track.val, "style");
    const _p$8 = "--cycle-width";
    const _p$9 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_width.val)}px`;
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "setProperty", [_p$8, _p$9]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_track.val, "style");
    const _p$10 = "--duration";
    const _p$11 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "tickerDuration"), [v_width.val, _M0FP36vectie14moontown_2dweb6bridge3get(v_display.val, "clientWidth")]))}s`;
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "setProperty", [_p$10, _p$11]);
    const _tmp$4 = v_track.val;
    const _p$12 = "[data-clone]";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "querySelectorAll", [_p$12]);
    const _p$13 = (v_node) => _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "remove", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "forEach", [_p$13]);
    let v_i = 1;
    let first_5616 = true;
    while (true) {
      if (first_5616) {
        first_5616 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _tmp$6 = v_i;
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_visible) / _M0FP36vectie14moontown_2dweb6bridge6number(v_width.val);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$6, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "ceil", [_p$14]), 1), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        break;
      }
      const v_clone = _M0FP36vectie14moontown_2dweb6bridge4call(v_cycle.val, "cloneNode", [true]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_clone, "dataset");
      const _p$16 = "true";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "clone", _p$16);
      const _p$17 = "aria-hidden";
      const _p$18 = "true";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_clone, "setAttribute", [_p$17, _p$18]);
      const _p$19 = "button";
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(v_clone, "querySelectorAll", [_p$19]);
      const _p$20 = (v_button) => {
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        return _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "tabIndex", _p$21);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "forEach", [_p$20]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_track.val, "append", [v_clone]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_layout.val = _p$5;
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$6 = ".display";
  v_display.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$6]);
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$7 = "#track";
  v_track.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$7]);
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$8 = "#motion";
  v_motion.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "querySelector", [_p$8]);
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$9 = "#detail";
  v_dialog.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "querySelector", [_p$9]);
  const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$10 = "#detail-image";
  v_detail_image.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "querySelector", [_p$10]);
  const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$11 = "#detail-prize";
  v_detail_prize.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "querySelector", [_p$11]);
  const _p$12 = _M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "lepusa"), "invoke"));
  const _p$13 = "function";
  const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$12, _p$13);
  const v_exhibition = _p$14;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_exhibition)) {
    const v_root = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement");
    const v_timer = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_last_pointer = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$15 = () => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_root, "dataset"), "cursorHidden");
      const _p$16 = "true";
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$16);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_root, "dataset");
        const _p$18 = "true";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "cursorHidden", _p$18);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_hide = _p$15;
    const _p$16 = () => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_root, "dataset"), "cursorHidden");
      const _p$17 = "false";
      const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$17);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_root, "dataset");
        const _p$19 = "false";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "cursorHidden", _p$19);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timer.val]);
      v_timer.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setTimeout"), [v_hide, 1800]);
      v_timer.val;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_reveal = _p$16;
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$17 = "pointermove";
    const _p$18 = (v_event) => {
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerType");
      const _p$19 = "mouse";
      const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$8, _p$19);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_last_pointer.val, () => {
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_last_pointer.val, "x"));
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_last_pointer.val, "y"));
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "hypot", [_p$21, _p$22]), 4, "<");
        return _p$23;
      }))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_last_pointer.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientX") }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "clientY") }], 2));
      v_last_pointer.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reveal, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "addEventListener", [_p$17, _p$18, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$19 = "pointerdown";
    const _p$20 = (v_event) => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "pointerType");
      const _p$21 = "mouse";
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$21);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reveal, []);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hide, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "addEventListener", [_p$19, _p$20, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passive", _1: true }], 1))]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$21 = "keydown";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "addEventListener", [_p$21, v_hide]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$22 = "visibilitychange";
    const _p$23 = () => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [v_timer.val]);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hide, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "addEventListener", [_p$22, _p$23]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hide, []);
  }
  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
  const _p$15 = "(prefers-reduced-motion: reduce)";
  const v_reduced = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$15]);
  const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_exhibition);
  v_manual_paused.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$16, () => _M0FP36vectie14moontown_2dweb6bridge3get(v_reduced, "matches"));
  v_focused.val = false;
  const v_playback_chosen = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  const v_keyboard_navigation = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "dataset"), "opensMs"))) {
    const v_starts_at = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "body"), "dataset"), "opensMs")]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$17 = ".join-direct";
    const v_entry = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "querySelector", [_p$17]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = ".entry figcaption";
    const v_caption = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "querySelector", [_p$18]);
    const _p$19 = () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Date"), "now", []), v_starts_at, "<");
      const v_waiting = _p$20;
      let _tmp$10;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_waiting)) {
        const _p$21 = "查看赛题 · 11月30日开赛";
        _tmp$10 = _p$21;
      } else {
        const _p$21 = "创作参赛";
        _tmp$10 = _p$21;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_entry, "textContent", _tmp$10);
      let _tmp$11;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_waiting)) {
        const _p$21 = "扫码查看赛题";
        _tmp$11 = _p$21;
      } else {
        const _p$21 = "一键参赛有奖";
        _tmp$11 = _p$21;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_caption, "textContent", _tmp$11);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_sync_entry = _p$19;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync_entry, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("setInterval"), [v_sync_entry, 60000]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$20 = "visibilitychange";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "addEventListener", [_p$20, v_sync_entry]);
  }
  const _p$17 = "0% 50%";
  const _tmp$8 = { _0: "figure", _1: _p$17 };
  const _p$18 = "50% 50%";
  const _tmp$9 = { _0: "tote", _1: _p$18 };
  const _p$19 = "100% 50%";
  v_positions.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "coffee", _1: _p$19 }], 3));
  v_items.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$20 = "keydown";
  const _p$21 = (v_event) => {
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
    const _p$22 = "Tab";
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$22);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      v_keyboard_navigation.val = true;
      v_keyboard_navigation.val;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "addEventListener", [_p$20, _p$21, true]);
  const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$22 = "pointerdown";
  const _p$23 = () => {
    v_keyboard_navigation.val = false;
    v_keyboard_navigation.val;
    v_focused.val = false;
    v_focused.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "addEventListener", [_p$22, _p$23, true]);
  const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$24 = "div";
  v_cycle.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "createElement", [_p$24]);
  const _tmp$13 = v_cycle.val;
  const _p$25 = "carousel-cycle";
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "className", _p$25);
  const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "awardGroups"));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$14 = 0;
  while (true) {
    const _ = _tmp$14;
    if (_ < _bind$2) {
      const item_4102 = _bind$3[_];
      const v_issue = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_rank = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_prize = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$26 = "section";
      const v_section = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "createElement", [_p$26]);
      const _p$27 = "award-group";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_section, "className", _p$27);
      const _p$28 = "aria-label";
      const _p$29 = `第${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_4102, "issue"))}期${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_4102, "theme"))} · ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_4102, "rank"))}`;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_section, "setAttribute", [_p$28, _p$29]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$30 = "div";
      const v_lead = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "createElement", [_p$30]);
      const _p$31 = "award-lead";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_lead, "className", _p$31);
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$32 = "span";
      v_issue.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "createElement", [_p$32]);
      const _tmp$18 = v_issue.val;
      const _p$33 = "group-issue";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "className", _p$33);
      const _tmp$19 = v_issue.val;
      const _p$34 = `第${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_4102, "issue"))}期`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "textContent", _p$34);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$35 = "strong";
      v_rank.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "createElement", [_p$35]);
      const _tmp$21 = v_rank.val;
      const _p$36 = "group-rank";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "className", _p$36);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rank.val, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(item_4102, "rank"));
      const v_data = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "prizeItems"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_4102, "prize")));
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$37 = "button";
      v_prize.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "createElement", [_p$37]);
      const _tmp$23 = v_prize.val;
      const _p$38 = "button";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "type", _p$38);
      const _tmp$24 = v_prize.val;
      const _p$39 = `group-prize ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "sprite"))}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "className", _p$39);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "thumb"))) {
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3get(v_prize.val, "style");
        const _p$40 = `url(\"${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "thumb"))}\")`;
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "backgroundImage", _p$40);
      }
      const _tmp$25 = v_prize.val;
      const _p$40 = "aria-label";
      const _p$41 = `查看第${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_4102, "issue"))}期${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(item_4102, "rank"))}奖品：${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "title"))}`;
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "setAttribute", [_p$40, _p$41]);
      const _tmp$26 = v_bind_item.val;
      const _tmp$27 = v_prize.val;
      const object_4879 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_4879, v_data]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_4879, "caption", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "caption"), () => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_data, "full"))) {
          const _p$42 = "实物奖品照片";
          return _p$42;
        } else {
          const _p$42 = "咖啡券示意，以主办方兑奖安排为准";
          return _p$42;
        }
      }));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_tmp$27, object_4879]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _p$42 = "span";
      const v_prize_name = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "createElement", [_p$42]);
      const _p$43 = "group-prize-name";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_prize_name, "className", _p$43);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_prize_name, "textContent", _M0FP36vectie14moontown_2dweb6bridge3get(v_data, "title"));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_lead, "append", [v_issue.val, v_rank.val, v_prize.val, v_prize_name]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_section, "append", [v_lead]);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3get(item_4102, "works");
      const _p$44 = (v_work) => _M0FP36vectie14moontown_2dweb6bridge4call(v_section, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_card.val, [item_4102, v_work])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "forEach", [_p$44]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_cycle.val, "append", [v_section]);
      _tmp$14 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0FP36vectie14moontown_2dweb6bridge4call(v_track.val, "append", [v_cycle.val]);
  const _tmp$15 = v_track.val;
  const _p$26 = "click";
  const _p$27 = (v_event) => {
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target");
    const _p$28 = "[data-item]";
    const v_card = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "closest", [_p$28]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_card)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_detail.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_items.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_card, "dataset"), "item")])))]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "addEventListener", [_p$26, _p$27]);
  const _tmp$16 = v_motion.val;
  const _p$28 = "click";
  const _p$29 = () => {
    v_playback_chosen.val = true;
    v_playback_chosen.val;
    const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_manual_paused.val);
    v_manual_paused.val = _p$30;
    v_manual_paused.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "addEventListener", [_p$28, _p$29]);
  const _tmp$17 = v_track.val;
  const _p$30 = "focusin";
  const _p$31 = () => {
    v_focused.val = v_keyboard_navigation.val;
    v_focused.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "addEventListener", [_p$30, _p$31]);
  const _tmp$18 = v_track.val;
  const _p$32 = "focusout";
  const _p$33 = (v_event) => {
    v_focused.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_keyboard_navigation.val, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_track.val, "contains", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "relatedTarget")]));
    v_focused.val;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "addEventListener", [_p$32, _p$33]);
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$34 = "#close-detail";
  const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "querySelector", [_p$34]);
  const _p$35 = "click";
  const _p$36 = () => _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "close", []);
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "addEventListener", [_p$35, _p$36]);
  const _tmp$21 = v_dialog.val;
  const _p$37 = "click";
  const _p$38 = (v_event) => {
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target"), v_dialog.val);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_dialog.val, "close", []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "addEventListener", [_p$37, _p$38]);
  const _tmp$22 = v_dialog.val;
  const _p$39 = "close";
  const _p$40 = () => {
    const _tmp$23 = v_detail_image.val;
    const _p$41 = "src";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "removeAttribute", [_p$41]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "addEventListener", [_p$39, _p$40]);
  const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$41 = "visibilitychange";
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "addEventListener", [_p$41, v_sync.val]);
  const _p$42 = "change";
  const _p$43 = () => {
    const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_exhibition);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$44, () => {
      const _p$45 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_playback_chosen.val);
      return _p$45;
    }))) {
      v_manual_paused.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_reduced, "matches");
      v_manual_paused.val;
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync.val, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(v_reduced, "addEventListener", [_p$42, _p$43]);
  _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("ResizeObserver"), [v_layout.val]), "observe", [v_display.val]);
  _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "fonts"), "ready"), "then", [v_layout.val]);
  _M0FP36vectie14moontown_2dweb6bridge6invoke(v_layout.val, []);
  _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sync.val, []);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb11display__js10initialize({"awardGroups": townImport0["awardGroups"], "prizeItems": townImport0["prizeItems"], "workCaption": townImport0["workCaption"], "tickerDuration": townImport0["tickerDuration"]});
