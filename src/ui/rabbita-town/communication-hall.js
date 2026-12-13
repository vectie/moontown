// Generated from src/ui/town-web/communication_hall_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./communication-hall-replay.js"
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
function _M0TP36vectie14moontown_2dweb23communication__hall__js9HallState(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16, param17, param18, param19, param20, param21, param22, param23, param24, param25, param26, param27, param28, param29, param30, param31, param32, param33, param34, param35, param36, param37, param38, param39, param40, param41, param42, param43, param44, param45, param46, param47, param48, param49, param50, param51, param52, param53, param54, param55, param56, param57, param58) {
  this.slot_by_id = param0;
  this.slot_params = param1;
  this.slot_local = param2;
  this.slot_catalog = param3;
  this.slot_reduced = param4;
  this.slot_stage = param5;
  this.slot_camera = param6;
  this.slot_desk_layer = param7;
  this.slot_actor_layer = param8;
  this.slot_speech_layer = param9;
  this.slot_picker = param10;
  this.slot_seek = param11;
  this.slot_desks = param12;
  this.slot_room = param13;
  this.slot_timer = param14;
  this.slot_poll = param15;
  this.slot_playing = param16;
  this.slot_actors_on_floor = param17;
  this.slot_table_ids = param18;
  this.slot_bubbles = param19;
  this.slot_camera_frame = param20;
  this.slot_viewport = param21;
  this.slot_pose = param22;
  this.slot_node = param23;
  this.slot_control = param24;
  this.slot_notice = param25;
  this.slot_read = param26;
  this.slot_current = param27;
  this.slot_name = param28;
  this.slot_index = param29;
  this.slot_filter = param30;
  this.slot_apply_filter = param31;
  this.slot_change_address = param32;
  this.slot_live_desks = param33;
  this.slot_chair = param34;
  this.slot_lobby = param35;
  this.slot_tween = param36;
  this.slot_walk = param37;
  this.slot_resident_for = param38;
  this.slot_draw_scene = param39;
  this.slot_movement = param40;
  this.slot_draw_speech = param41;
  this.slot_measure_speech = param42;
  this.slot_place_bubbles = param43;
  this.slot_camera_target = param44;
  this.slot_animate_scene = param45;
  this.slot_render = param46;
  this.slot_set_playing = param47;
  this.slot_schedule = param48;
  this.slot_step = param49;
  this.slot_toggle_play = param50;
  this.slot_options = param51;
  this.slot_draw_options = param52;
  this.slot_draw_sources = param53;
  this.slot_sync = param54;
  this.slot_assign_metadata = param55;
  this.slot_refresh = param56;
  this.slot_open_session = param57;
  this.slot_open_hall = param58;
}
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb6bridge12loose__equal(a, b) {
  return !_M0FP36vectie14moontown_2dweb6bridge7present(a) || !_M0FP36vectie14moontown_2dweb6bridge7present(b) ? !_M0FP36vectie14moontown_2dweb6bridge7present(a) && !_M0FP36vectie14moontown_2dweb6bridge7present(b) : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(a) || _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(b) ? _M0FP36vectie14moontown_2dweb6bridge6number(a) === _M0FP36vectie14moontown_2dweb6bridge6number(b) : _M0FP36vectie14moontown_2dweb6bridge5equal(a, b);
}
function _M0FP36vectie14moontown_2dweb6bridge6remove(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Reflect"), "deleteProperty", [target, key]) : true;
}
function _M0FP36vectie14moontown_2dweb23communication__hall__js10initialize(bindings) {
  const hall = new _M0TP36vectie14moontown_2dweb23communication__hall__js9HallState(_M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing, _M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_tag, v_text, v_class_name) => {
    const v_item = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createElement", [v_tag]);
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge12loose__equal(v_text, _M0FP36vectie14moontown_2dweb6bridge11null__value);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$3)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_item, "textContent", v_text);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_class_name)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_item, "className", v_class_name);
    }
    return v_item;
  };
  hall.slot_node = _p$2;
  const _p$3 = (v_class_name, v_title, v_action) => {
    const _tmp = hall.slot_node;
    const _p$4 = "button";
    const v_item = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$4, _M0FP36vectie14moontown_2dweb6bridge11null__value, v_class_name]);
    const _p$5 = "button";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_item, "type", _p$5);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_item, "title", v_title);
    const _p$6 = "aria-label";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_item, "setAttribute", [_p$6, v_title]);
    const _p$7 = "click";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_item, "addEventListener", [_p$7, v_action]);
    return v_item;
  };
  hall.slot_control = _p$3;
  const _p$4 = (arg_0, arg_1) => {
    const v_text = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => {
      const _p$5 = "";
      return _p$5;
    });
    const v_can_retry = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
    const _tmp = hall.slot_by_id;
    const _p$5 = "notice-text";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$5]), "textContent", v_text);
    const _tmp$2 = hall.slot_by_id;
    const _p$6 = "notice";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$6]);
    const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_text);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "hidden", _p$7);
    const _tmp$4 = hall.slot_by_id;
    const _p$8 = "retry";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$8]);
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_can_retry);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "hidden", _p$9);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_notice = _p$4;
  const _p$5 = (v_url) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "resolve", []);
    const _p$6 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("fetch"), [v_url, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "signal", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("AbortSignal"), "timeout", [8000]) }], 1))]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "then", [_p$6]);
    const _p$7 = (v_response) => {
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_response, "ok"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p$9 = "Hall API ";
        return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$9, _M0FP36vectie14moontown_2dweb6bridge3get(v_response, "status"))]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_response, "json", []);
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "then", [_p$7]);
  };
  hall.slot_read = _p$5;
  const _p$6 = (v_view) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "byTable", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []));
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_2216 = _bind$3[_];
        const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "byTable"), "has", [_M0FP36vectie14moontown_2dweb6bridge3get(item_2216, "table_id")]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$7)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "byTable"), "set", [_M0FP36vectie14moontown_2dweb6bridge3get(item_2216, "table_id"), _M0FP36vectie14moontown_2dweb6bridge4list([])]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "byTable"), "get", [_M0FP36vectie14moontown_2dweb6bridge3get(item_2216, "table_id")]), "push", [item_2216]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "tables"), "values", [])])]));
    const _p$7 = (v_a, v_b) => {
      const _p$8 = (v_table) => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "byTable"), "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_table, "id")]);
        const _p$9 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "recipients"), "length");
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "filter", [_p$9]), "length"), () => 0);
      };
      const v_count = _p$8;
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_count, [v_b])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_count, [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$9, () => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_a, "title");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_b, "title");
        const _p$10 = "zh-CN";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "localeCompare", [_tmp$4, _p$10]);
      });
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "ranked", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "sort", [_p$7]));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_index = _p$6;
  const _p$7 = (v_table, v_actor) => {
    const v_group = _M0FP36vectie14moontown_2dweb6bridge5truth(v_table) ? _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "byTable"), "get", [v_table]), () => _M0FP36vectie14moontown_2dweb6bridge4list([])) : _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "events");
    const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_table);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$8, () => {
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor);
      return _p$9;
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "frames");
    }
    let _tmp;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_actor)) {
      const _p$9 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "participants"), [v_event]), "includes", [v_actor]);
      _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_group, "filter", [_p$9]);
    } else {
      _tmp = v_group;
    }
    const _tmp$2 = _tmp;
    const _p$9 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge4list([v_event]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$9]);
  };
  hall.slot_filter = _p$7;
  const _p$8 = (v_table, v_actor, arg_2) => {
    const v_seq = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_current, []), "seq"));
    _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_room, "table", v_table);
    _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_room, "actor", v_actor);
    _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_room, "stream", _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_filter, [v_table, v_actor]));
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream");
    const _p$9 = (v_frame) => {
      const _p$10 = (v_event) => {
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "seq"), v_seq);
        return _p$11;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "some", [_p$10]);
    };
    const v_match = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "findIndex", [_p$9]);
    const _tmp$2 = hall.slot_room;
    let _tmp$3;
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_match, 0, ">=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      _tmp$3 = v_match;
    } else {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "follow"))) {
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [0, _p$11]);
      } else {
        _tmp$3 = 0;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "step", _tmp$3);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_change_address, []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_render, [true]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(hall.slot_playing)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [hall.slot_timer]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_schedule, []);
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_picker, "open"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_draw_options, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_apply_filter = _p$8;
  const _p$9 = () => {
    const v_url = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]);
    const _p$10 = "session";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "id")]);
    const _p$11 = "table";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table")]);
    const _p$12 = "actor";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "actor")])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_3405 = _bind$3[_];
        const v_key = _M0FP36vectie14moontown_2dweb6bridge3get(item_3405, "0");
        const v_value = _M0FP36vectie14moontown_2dweb6bridge3get(item_3405, "1");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_value)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams"), "set", [v_key, v_value]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_url, "searchParams"), "delete", [v_key]);
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("history");
    const _p$13 = "";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "replaceState", [_M0FP36vectie14moontown_2dweb6bridge11null__value, _p$13, v_url]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_change_address = _p$9;
  const _p$10 = (v_frame) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table"))) {
      return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table") }, { _0: "point", _1: _M0FP36vectie14moontown_2dweb6bridge4list([724, 646]) }], 2))]);
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "assignDesks");
    const _tmp$2 = hall.slot_table_ids;
    const _p$11 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "table_id");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "map", [_p$11]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "ranked");
    const _p$12 = (v_table) => _M0FP36vectie14moontown_2dweb6bridge3get(v_table, "id");
    hall.slot_table_ids = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_tmp$2, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$12]), _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_desks, "length")]);
    hall.slot_table_ids;
    const _tmp$5 = hall.slot_table_ids;
    const _p$13 = (v_id, v_slot) => _M0FP36vectie14moontown_2dweb6bridge5truth(v_id) ? _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "id", _1: v_id }, { _0: "point", _1: _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_desks, _M0FP36vectie14moontown_2dweb6bridge4text(v_slot)) }], 2))]) : _M0FP36vectie14moontown_2dweb6bridge4list([]);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "flatMap", [_p$13]);
  };
  hall.slot_live_desks = _p$10;
  const _p$11 = (arg_0, v_index, v_count, v_expanded) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
    const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 12, ">=");
    const v_outer = _p$12;
    let v_ring_count;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_expanded)) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_count) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_outer) ? 12 : 0);
      v_ring_count = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "min", [12, _p$13]);
    } else {
      v_ring_count = v_count;
    }
    const _p$13 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_index), _M0FP36vectie14moontown_2dweb6bridge6number(12));
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$13, _M0FP36vectie14moontown_2dweb6bridge5truth(v_outer) ? 0.5 : 0.14)) / _M0FP36vectie14moontown_2dweb6bridge6number(v_ring_count);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const v_angle = _p$16;
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_expanded) ? (_M0FP36vectie14moontown_2dweb6bridge5truth(v_outer) ? 205 : 132) : 89);
    const _tmp = { _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$17) };
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_expanded) ? (_M0FP36vectie14moontown_2dweb6bridge5truth(v_outer) ? 104 : 64) : 42);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$18) }], 2));
  };
  hall.slot_chair = _p$11;
  const _p$12 = (v_resident, v_next, v_now, v_animate) => {
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "destination"), "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "x"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$13, () => {
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "destination"), "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "y"));
      return _p$14;
    }), () => v_animate))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "destination", v_next);
    const v_from = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "x") }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "y") }], 2));
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_next, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_from, "x"));
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_next, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_from, "y"));
    const v_distance = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "hypot", [_p$14, _p$15]);
    let _tmp$2;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_animate, () => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_distance, 4, ">");
      return _p$16;
    }))) {
      const _tmp$3 = { _0: "from", _1: v_from };
      const _tmp$4 = { _0: "start", _1: v_now };
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_distance) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _tmp$6 = { _0: "duration", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "min", [2300, _M0FP36vectie14moontown_2dweb6bridge3add(450, _p$16)]) };
      const _tmp$7 = { _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_tween, [_M0FP36vectie14moontown_2dweb6bridge3get(v_from, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "x"), 0.49]) };
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge3get(v_from, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "y")]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_distance) * _M0FP36vectie14moontown_2dweb6bridge6number(0.1);
      _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$6, { _0: "bend", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "min", [49, _p$17])) }], 2)) }], 4));
    } else {
      _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge11null__value;
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "move", _tmp$2);
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "move"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "x", _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "x"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "y", _M0FP36vectie14moontown_2dweb6bridge3get(v_next, "y"));
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_walk = _p$12;
  const _p$13 = (v_id, v_order) => {
    const v_actor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_resident = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actors_on_floor, "has", [v_id]))) {
      return _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actors_on_floor, "get", [v_id]);
    }
    const _tmp = hall.slot_control;
    const _p$14 = "actor";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_name, [v_id]);
    const _p$15 = () => {
      const v_resident$2 = _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actors_on_floor, "get", [v_id]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident$2, "table"))) {
        const _tmp$3 = hall.slot_apply_filter;
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_resident$2, "table");
        let _tmp$5;
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "actor"), v_id);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
          const _p$17 = "";
          _tmp$5 = _p$17;
        } else {
          _tmp$5 = v_id;
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _tmp$5]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_actor.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$14, _tmp$2, _p$15]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_actor.val, "dataset"), "actor", v_id);
    const _tmp$3 = hall.slot_node;
    const _p$16 = "span";
    const _p$17 = "sprite";
    const v_sprite = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$16, _M0FP36vectie14moontown_2dweb6bridge11null__value, _p$17]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_id]);
    const _p$18 = (v_hash, v_char) => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_hash) * _M0FP36vectie14moontown_2dweb6bridge6number(31);
      const _p$20 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$19, _M0FP36vectie14moontown_2dweb6bridge4call(v_char, "codePointAt", [0]))), _M0FP36vectie14moontown_2dweb6bridge6number(12));
      return _p$20;
    };
    const v_variant = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "reduce", [_p$18, 0]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_sprite, "style");
    const _p$19 = "url(\"";
    const _tmp$6 = hall.slot_local;
    const _p$20 = "/tilemap/actors/roster/resident_";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$20, v_variant);
    const _p$21 = "_walk_strip.png";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$19, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$21)]));
    const _p$22 = "\")";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "backgroundImage", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$22));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_actor.val, "append", [v_sprite]);
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actor_layer, "append", [v_actor.val]);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_lobby, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(55);
    const _p$24 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_order), _M0FP36vectie14moontown_2dweb6bridge6number(9));
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(14);
    const _tmp$9 = { _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_p$23, _p$25) };
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_lobby, "y"));
    const _p$26 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_order), _M0FP36vectie14moontown_2dweb6bridge6number(4));
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(11);
    const _p$28 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$27);
    const v_start = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "y", _1: _p$28 }], 2));
    const object_5723 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge3put(object_5723, "actor", v_actor.val);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_5723, v_start]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_5723, "destination", v_start);
    const _p$29 = "";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_5723, "table", _p$29);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_5723, "move", _M0FP36vectie14moontown_2dweb6bridge11null__value);
    v_resident.val = object_5723;
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actors_on_floor, "set", [v_id, v_resident.val]);
    return v_resident.val;
  };
  hall.slot_resident_for = _p$13;
  const _p$14 = (v_frame, v_now, v_animate, v_intro) => {
    const v_layout = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_live_desks, [v_frame]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _p$15 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "table_id"), v_event]);
    const v_active = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "map", [_p$15])]);
    const v_taken = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [_M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "flatMap", [_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "participants")])]);
    const v_assigned = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const v_expanded = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table")]);
    const _p$16 = (arg_0) => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "id");
      const v_point = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "point");
      return _M0FP36vectie14moontown_2dweb6bridge3add(v_id, _M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_layout, "map", [_p$16]);
    const _p$17 = "/";
    const v_layout_key = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "join", [_p$17]);
    const _p$18 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_desk_layer, "dataset"), "layout"), v_layout_key);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_desk_layer, "dataset"), "layout", v_layout_key);
      const _tmp$3 = hall.slot_desk_layer;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$19 = (arg_0) => {
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "id");
        const group_6347 = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "point");
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3get(group_6347, "0");
        const v_y = _M0FP36vectie14moontown_2dweb6bridge3get(group_6347, "1");
        const _tmp$5 = hall.slot_control;
        const _p$20 = "tabletop";
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "tables"), "get", [v_id]), "title");
        const _p$21 = () => {
          const _tmp$7 = hall.slot_apply_filter;
          let _tmp$8;
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table"), v_id);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
            const _p$23 = "";
            _tmp$8 = _p$23;
          } else {
            _tmp$8 = v_id;
          }
          const _tmp$9 = _tmp$8;
          const _p$23 = "";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_tmp$9, _p$23]);
        };
        const v_top = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$20, _tmp$6, _p$21]);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_top, "style");
        const _p$22 = "px";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "left", _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$22));
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_top, "style");
        const _p$23 = "px";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "top", _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$23));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_top, "style"), "zIndex", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "round", [v_y]));
        const _p$24 = "data-expanded";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_top, "toggleAttribute", [_p$24, v_expanded]);
        return v_top;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_layout, "map", [_p$19])])]));
    }
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_layout, "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_6672 = _bind$3[_];
        const v_slot = _M0FP36vectie14moontown_2dweb6bridge3get(item_6672, "0");
        const group_6690 = _M0FP36vectie14moontown_2dweb6bridge3get(item_6672, "1");
        const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(group_6690, "id");
        const v_point = _M0FP36vectie14moontown_2dweb6bridge3get(group_6690, "point");
        const v_event = _M0FP36vectie14moontown_2dweb6bridge4call(v_active, "get", [v_id]);
        const v_reserved = _M0FP36vectie14moontown_2dweb6bridge5truth(v_event) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "participants"), [v_event]), "slice", [0, _M0FP36vectie14moontown_2dweb6bridge5truth(v_expanded) ? 24 : 7]) : _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const v_seats = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [v_reserved])])]));
        const v_members = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "tables"), "get", [v_id]), "member_ids");
        const _p$19 = (v_actor) => {
          const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_taken, "has", [v_actor]));
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
            const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_assigned, "has", [v_actor]));
            return _p$21;
          });
        };
        const v_available = _M0FP36vectie14moontown_2dweb6bridge4call(v_members, "filter", [_p$19]);
        const _p$20 = (v_a, v_b) => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actors_on_floor, "get", [v_b]), "table"), v_id);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$21]));
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actors_on_floor, "get", [v_a]), "table"), v_id);
          const _p$23 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$22]));
          return _p$23;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_available, "sort", [_p$20]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_expanded) ? 24 : 6) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_seats, "length"));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_seats, "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_available, "slice", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [0, _p$21])])])]));
        const _p$22 = (v_a, v_b) => {
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_members, "indexOf", [v_a])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_members, "indexOf", [v_b]));
          return _p$23;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_seats, "sort", [_p$22]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_desk_layer, "children"), _M0FP36vectie14moontown_2dweb6bridge4text(v_slot));
        const _p$23 = "aria-pressed";
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "setAttribute", [_p$23, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [v_event])])]);
        const _p$24 = (v_actor_id, v_index) => {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_assigned, "add", [v_actor_id]);
          const v_resident = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_resident_for, [v_actor_id, _M0FP36vectie14moontown_2dweb6bridge3get(v_assigned, "size")]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "table", v_id);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "actor"), "dataset"), "table", v_id);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "actor");
          const _p$25 = "data-speaking";
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "sender"), v_actor_id);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "toggleAttribute", [_p$25, _p$26]);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "actor");
          const _p$27 = "data-listening";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "toggleAttribute", [_p$27, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "recipients"), "includes", [v_actor_id])])]);
          const v_seat = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_chair, [v_point, v_index, _M0FP36vectie14moontown_2dweb6bridge3get(v_seats, "length"), v_expanded]);
          const v_arriving = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_intro, () => {
            const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_taken, "has", [v_actor_id]));
            return _p$28;
          }), () => {
            const _p$28 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_index), _M0FP36vectie14moontown_2dweb6bridge6number(2));
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$28, 0);
            return _p$29;
          });
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_arriving)) {
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_seat, "x");
            let _tmp$10;
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_seat, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
              const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(54);
              _tmp$10 = _p$29;
            } else {
              _tmp$10 = 54;
            }
            _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _tmp$10));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(v_seat, "y"), 48));
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_walk, [v_resident, v_seat, v_now, _M0FP36vectie14moontown_2dweb6bridge11alternative(v_animate, () => v_arriving)]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_seats, "forEach", [_p$24]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(hall.slot_actors_on_floor);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$5) {
        const item_8097 = _bind$6[_];
        _L: {
          const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_8097, "0");
          const v_resident = _M0FP36vectie14moontown_2dweb6bridge3get(item_8097, "1");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_assigned, "has", [v_id]))) {
            break _L;
          }
          const _p$19 = "";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "table", _p$19);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "actor");
          const _p$20 = "data-speaking";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "removeAttribute", [_p$20]);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "actor");
          const _p$21 = "data-listening";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "removeAttribute", [_p$21]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_walk, [v_resident, hall.slot_lobby, v_now, v_animate]);
          break _L;
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_draw_scene = _p$14;
  const _p$15 = (v_resident, v_now) => {
    const _p$16 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "move"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
      return false;
    }
    const group_8438 = _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "move");
    const v_from = _M0FP36vectie14moontown_2dweb6bridge3get(group_8438, "from");
    const v_start = _M0FP36vectie14moontown_2dweb6bridge3get(group_8438, "start");
    const v_duration = _M0FP36vectie14moontown_2dweb6bridge3get(group_8438, "duration");
    const v_bend = _M0FP36vectie14moontown_2dweb6bridge3get(group_8438, "bend");
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now) - _M0FP36vectie14moontown_2dweb6bridge6number(v_start);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) / _M0FP36vectie14moontown_2dweb6bridge6number(v_duration);
    const v_t = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "min", [1, _p$18])]);
    const v_point = _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "destination");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
    const v_t2 = _p$19;
    const _p$20 = (v_axis) => {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_from, _M0FP36vectie14moontown_2dweb6bridge4text(v_axis)));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$22 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "pow", [_p$21, 2]));
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_bend, _M0FP36vectie14moontown_2dweb6bridge4text(v_axis)));
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$26 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$25);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$22, _p$26);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_point, _M0FP36vectie14moontown_2dweb6bridge4text(v_axis))) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t2);
      return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$27);
    };
    const v_curve = _p$20;
    const _p$21 = "x";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "x", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_curve, [_p$21]));
    const _p$22 = "y";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_curve, [_p$22]));
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_t, 1);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_resident, "move", _M0FP36vectie14moontown_2dweb6bridge11null__value);
    }
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "move")]);
  };
  hall.slot_movement = _p$15;
  const _p$16 = (v_frame) => {
    const v_fragment = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "createDocumentFragment", []);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "length"), 1, ">");
    const v_group = _p$17;
    const _p$18 = (v_event) => {
      const _tmp = hall.slot_node;
      const _p$19 = "article";
      const _p$20 = "speech";
      const v_element = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$19, _M0FP36vectie14moontown_2dweb6bridge11null__value, _p$20]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_element, "classList");
      const _p$21 = "speech--crowd";
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "toggle", [_p$21, v_group]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_element, "dataset"), "seq", _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "seq"));
      const _tmp$3 = hall.slot_node;
      const _p$22 = "div";
      const _p$23 = "speech-head";
      const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$22, _M0FP36vectie14moontown_2dweb6bridge11null__value, _p$23]);
      const _tmp$4 = hall.slot_node;
      const _p$24 = "strong";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_name, [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "sender")]);
      const _p$25 = "speaker";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$24, _tmp$5, _p$25]);
      const _tmp$7 = hall.slot_node;
      const _p$26 = "span";
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "label");
      const _p$27 = "speech-kind";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_head, "append", [_tmp$6, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$26, _tmp$8, _p$27])]);
      const _tmp$9 = hall.slot_node;
      const _p$28 = "p";
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "summary"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "label"));
      const _p$29 = "dialogue";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_element, "append", [v_head, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$28, _tmp$10, _p$29])]);
      const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_group);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$30, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "facts"), "length")))) {
        const _tmp$11 = hall.slot_node;
        const _p$31 = "small";
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "facts");
        const _p$32 = (v_fact) => {
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_fact, "label");
          const _p$33 = " ";
          return _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$33), _M0FP36vectie14moontown_2dweb6bridge3get(v_fact, "value"));
        };
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "map", [_p$32]);
        const _p$33 = " · ";
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "join", [_p$33]);
        const _p$34 = "terms";
        _M0FP36vectie14moontown_2dweb6bridge4call(v_element, "append", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$31, _tmp$14, _p$34])]);
      }
      const _tmp$11 = hall.slot_node;
      const _p$31 = "i";
      const _p$32 = "speech-stem";
      const v_stem = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$31, _M0FP36vectie14moontown_2dweb6bridge11null__value, _p$32]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_fragment, "append", [v_stem, v_element]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "event", _1: v_event }, { _0: "element", _1: v_element }, { _0: "stem", _1: v_stem }], 3));
    };
    hall.slot_bubbles = _M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "map", [_p$18]);
    hall.slot_bubbles;
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_speech_layer, "replaceChildren", [v_fragment]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_measure_speech, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_draw_speech = _p$16;
  const _p$17 = () => {
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(hall.slot_bubbles);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_9747 = _bind$3[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(item_9747, "width", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_9747, "element"), "offsetWidth"));
        _M0FP36vectie14moontown_2dweb6bridge3put(item_9747, "height", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(item_9747, "element"), "offsetHeight"));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_measure_speech = _p$17;
  const _p$18 = () => {
    const v_occupied = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$19 = (v_value, v_lower, v_upper) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_lower, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_value, v_upper])]);
    const v_clamp = _p$19;
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(hall.slot_bubbles);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_10015 = _bind$3[_];
        _L: {
          const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const v_event = _M0FP36vectie14moontown_2dweb6bridge3get(item_10015, "event");
          const v_element = _M0FP36vectie14moontown_2dweb6bridge3get(item_10015, "element");
          const v_stem = _M0FP36vectie14moontown_2dweb6bridge3get(item_10015, "stem");
          const v_width = _M0FP36vectie14moontown_2dweb6bridge3get(item_10015, "width");
          const v_height = _M0FP36vectie14moontown_2dweb6bridge3get(item_10015, "height");
          const v_speaker = _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actors_on_floor, "get", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "sender")]);
          const _p$20 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_speaker);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
            break _L;
          }
          const _p$21 = "data-arriving";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_element, "toggleAttribute", [_p$21, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_speaker, "move")])]);
          const _p$22 = "data-arriving";
          _M0FP36vectie14moontown_2dweb6bridge4call(v_stem, "toggleAttribute", [_p$22, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Boolean"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_speaker, "move")])]);
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_pose, "x");
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_speaker, "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_pose, "scale"));
          v_x.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$23);
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_pose, "y");
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_speaker, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(57);
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_pose, "scale"));
          v_y.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val);
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$27 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$26);
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_viewport, "width")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) - _M0FP36vectie14moontown_2dweb6bridge6number(8);
          const v_center = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clamp, [_p$27, 8, _p$29]);
          const v_left = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(v_center);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) - _M0FP36vectie14moontown_2dweb6bridge6number(10);
          const v_top = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [8, _p$31]));
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_occupied);
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$6 = 0;
          while (true) {
            const _$2 = _tmp$6;
            if (_$2 < _bind$5) {
              const item_10567 = _bind$6[_$2];
              const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_left.val, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(item_10567, "right"), 7), "<");
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$32, () => {
                const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left.val, v_width);
                const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_10567, "left")) - _M0FP36vectie14moontown_2dweb6bridge6number(7);
                const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$7, _p$33, ">");
                return _p$34;
              }), () => {
                const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_top.val, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(item_10567, "bottom"), 7), "<");
                return _p$33;
              }), () => {
                const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_top.val, v_height);
                const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_10567, "top")) - _M0FP36vectie14moontown_2dweb6bridge6number(7);
                const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$7, _p$33, ">");
                return _p$34;
              }))) {
                const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_10567, "top")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
                const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) - _M0FP36vectie14moontown_2dweb6bridge6number(8);
                const v_over = _p$34;
                const v_beside = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(item_10567, "right"), 8);
                const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_over, 8, ">=");
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
                  v_top.val = v_over;
                  v_top.val;
                } else {
                  const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_beside, v_width);
                  const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_viewport, "width")) - _M0FP36vectie14moontown_2dweb6bridge6number(8);
                  const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$7, _p$36, "<");
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
                    v_left.val = v_beside;
                    v_left.val;
                  } else {
                    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(item_10567, "left")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
                    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) - _M0FP36vectie14moontown_2dweb6bridge6number(8);
                    v_left.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "max", [8, _p$39]);
                    v_left.val;
                  }
                }
              }
              _tmp$6 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_left.val);
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(12);
          const v_tail = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_clamp, [_p$32, 12, _p$33]);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(v_element, "style");
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "round", [v_left.val]);
          const _p$34 = "px";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "left", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$34));
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(v_element, "style");
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "round", [v_top.val]);
          const _p$35 = "px";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "top", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$35));
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_element, "style");
          const _p$36 = "--tail";
          const _p$37 = "px";
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "setProperty", [_p$36, _M0FP36vectie14moontown_2dweb6bridge3add(v_tail, _p$37)]);
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_left.val);
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tail);
          const v_dx = _p$39;
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_top.val);
          const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) - _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
          const v_dy = _p$41;
          const v_length = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dx, v_dy]);
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_length, 17, "<");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_stem, "hidden", _p$42);
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stem, "style");
          const _p$43 = "px";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "width", _M0FP36vectie14moontown_2dweb6bridge3add(v_length, _p$43));
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stem, "style");
          const _p$44 = "translate(";
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$44, _M0FP36vectie14moontown_2dweb6bridge3add(v_left.val, v_tail));
          const _p$45 = "px,";
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$14, _p$45);
          const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_top.val, v_height)) - _M0FP36vectie14moontown_2dweb6bridge6number(3);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _p$46);
          const _p$47 = "px) rotate(";
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$16, _p$47), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [v_dy, v_dx]));
          const _p$48 = "rad)";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "transform", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$48));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_occupied, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "left", _1: v_left.val }, { _0: "top", _1: v_top.val }, { _0: "right", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_left.val, v_width) }, { _0: "bottom", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_top.val, v_height) }], 4))]);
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
  hall.slot_place_bubbles = _p$18;
  const _p$19 = () => {
    const group_11619 = hall.slot_viewport;
    const v_width = _M0FP36vectie14moontown_2dweb6bridge3get(group_11619, "width");
    const v_height = _M0FP36vectie14moontown_2dweb6bridge3get(group_11619, "height");
    let v_scale;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table"))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(465);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) / _M0FP36vectie14moontown_2dweb6bridge6number(480);
      v_scale = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "min", [_p$20, _p$21, 1.45]);
    } else {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(1240);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) / _M0FP36vectie14moontown_2dweb6bridge6number(760);
      v_scale = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "min", [_p$20, _p$21, 1.2]);
    }
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(724) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    const _p$22 = _tmp - _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
    const _tmp$2 = { _0: "x", _1: _p$22 };
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.54);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table")) ? 601 : 569) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    const _p$25 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "y", _1: _p$25 }, { _0: "scale", _1: v_scale }], 3));
  };
  hall.slot_camera_target = _p$19;
  const _p$20 = (v_animate) => {
    const v_tick = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("cancelAnimationFrame"), [hall.slot_camera_frame]);
    hall.slot_viewport = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "width", _1: _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_stage, "clientWidth") }, { _0: "height", _1: _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_stage, "clientHeight") }], 2));
    hall.slot_viewport;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_measure_speech, []);
    const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_camera_target, []);
    const v_start = hall.slot_pose;
    const v_began = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("performance"), "now", []);
    const _p$21 = (v_now) => {
      let v_t;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_animate)) {
        const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_now) - _M0FP36vectie14moontown_2dweb6bridge6number(v_began);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) / _M0FP36vectie14moontown_2dweb6bridge6number(480);
        v_t = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "min", [1, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [0, _p$23])]);
      } else {
        v_t = 1;
      }
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$23 = _tmp - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "pow", [_p$22, 3]));
      const v_eased = _p$23;
      hall.slot_pose = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_tween, [_M0FP36vectie14moontown_2dweb6bridge3get(v_start, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "x"), v_eased]) }, { _0: "y", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_tween, [_M0FP36vectie14moontown_2dweb6bridge3get(v_start, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "y"), v_eased]) }, { _0: "scale", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_tween, [_M0FP36vectie14moontown_2dweb6bridge3get(v_start, "scale"), _M0FP36vectie14moontown_2dweb6bridge3get(v_target, "scale"), v_eased]) }], 3));
      hall.slot_pose;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_camera, "style");
      const _p$24 = "translate(";
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$24, _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_pose, "x"));
      const _p$25 = "px,";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$25), _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_pose, "y"));
      const _p$26 = "px) scale(";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26), _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_pose, "scale"));
      const _p$27 = ")";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "transform", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$27));
      let v_moving = false;
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(hall.slot_actors_on_floor);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$7 = 0;
      while (true) {
        const _ = _tmp$7;
        if (_ < _bind$2) {
          const item_12523 = _bind$3[_];
          _L: {
            const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(item_12523, "0");
            const v_resident = _M0FP36vectie14moontown_2dweb6bridge3get(item_12523, "1");
            const v_walking = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_movement, [v_resident, v_now]);
            const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_walking);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$28, () => {
              const _p$29 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "table"));
              return _p$29;
            }))) {
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "actor"), "remove", []);
              _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actors_on_floor, "delete", [v_id]);
              break _L;
            }
            v_moving = _M0FP36vectie14moontown_2dweb6bridge11alternative(v_moving, () => v_walking);
            v_moving;
            const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "actor");
            const _p$29 = "data-walking";
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "toggleAttribute", [_p$29, v_walking]);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "actor"), "style"), "zIndex", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "round", [_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "y")]));
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "actor"), "style");
            const _p$30 = "translate3d(";
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "x"));
            const _p$31 = "px,";
            const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$31), _M0FP36vectie14moontown_2dweb6bridge3get(v_resident, "y"));
            const _p$32 = "px,0) translate(-50%, -85%)";
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "transform", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$32));
            break _L;
          }
          _tmp$7 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_place_bubbles, []);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_moving, () => {
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 1, "<");
        return _p$28;
      }))) {
        hall.slot_camera_frame = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("requestAnimationFrame"), [v_tick.val]);
        hall.slot_camera_frame;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_tick.val = _p$21;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tick.val, [v_began]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_animate_scene = _p$20;
  const _p$21 = (arg_0, arg_1) => {
    const v_animate = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_0, () => false);
    const v_intro = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"))), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const v_motion = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_animate, () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_reduced, "matches"));
      return _p$22;
    }), () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      return _p$22;
    });
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_draw_scene, [v_frame, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("performance"), "now", []), v_motion, _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_intro, () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_reduced, "matches"));
      return _p$22;
    }), () => {
      const _p$22 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      return _p$22;
    })]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_draw_speech, [v_frame]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_animate_scene, [v_motion]);
    const _tmp = hall.slot_seek;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("String");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "max", [0, _p$22])]));
    _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_seek, "value", _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"));
    const _tmp$4 = hall.slot_seek;
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length"), 2, "<");
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "disabled", _p$23);
    const _tmp$5 = hall.slot_seek;
    const _p$24 = "aria-valuetext";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "length")) ? _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"), 1) : 0;
    const _p$25 = " / ";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "setAttribute", [_p$24, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$25), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length"))]);
    const _tmp$7 = hall.slot_by_id;
    const _p$26 = "previous";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$26]);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"), 0, "<=");
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "disabled", _p$27);
    const _tmp$9 = hall.slot_by_id;
    const _p$28 = "next";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$28]);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"), 1), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length"), ">=");
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "disabled", _p$29);
    const _tmp$11 = hall.slot_by_id;
    const _p$30 = "play";
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$30]);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length"), 2, "<");
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "disabled", _p$31);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_picker, "open"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_draw_sources, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_render = _p$21;
  const _p$22 = (v_value) => {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [hall.slot_timer]);
    hall.slot_playing = v_value;
    hall.slot_playing;
    const _tmp = hall.slot_stage;
    const _p$23 = "data-paused";
    const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_value);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "toggleAttribute", [_p$23, _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$24, () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "follow"));
      return _p$25;
    })]);
    let v_label;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_value)) {
      const _p$25 = "暂停";
      v_label = _p$25;
    } else {
      const _p$25 = "播放";
      v_label = _p$25;
    }
    const _tmp$2 = hall.slot_by_id;
    const _p$25 = "play";
    const v_play = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$25]);
    const _tmp$3 = hall.slot_speech_layer;
    const _p$26 = "aria-live";
    let _tmp$4;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_value, () => _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "follow")))) {
      const _p$27 = "off";
      _tmp$4 = _p$27;
    } else {
      const _p$27 = "polite";
      _tmp$4 = _p$27;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "setAttribute", [_p$26, _tmp$4]);
    const _p$27 = "aria-label";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_play, "setAttribute", [_p$27, v_label]);
    const _p$28 = "aria-pressed";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_play, "setAttribute", [_p$28, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("String"), [v_value])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_play, "title", v_label);
    const _tmp$5 = hall.slot_by_id;
    const _p$29 = "play-icon";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$29]);
    const _p$30 = "d";
    let _tmp$7;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_value)) {
      const _p$31 = "M9 5v14m6-14v14";
      _tmp$7 = _p$31;
    } else {
      const _p$31 = "M9 5l11 7-11 7z";
      _tmp$7 = _p$31;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "setAttribute", [_p$30, _tmp$7]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_value, () => {
      const _p$31 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
      return _p$31;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_schedule, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_set_playing = _p$22;
  const _p$23 = () => {
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step")));
    const _p$24 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_frame, "length"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$25 = (v_event) => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "summary")]), "length");
    const v_longest = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "map", [_p$25])])]));
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_longest) * _M0FP36vectie14moontown_2dweb6bridge6number(72);
    const v_delay = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [15000, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [4600, _M0FP36vectie14moontown_2dweb6bridge3add(2750, _p$26)])]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
    const _p$27 = () => {
      const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(hall.slot_playing);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$28, () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden")))) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"), 1), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length"), ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_set_playing, [false]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step");
      _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_room, "step", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"), 1));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_render, [true]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_schedule, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    hall.slot_timer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$27, v_delay]);
    hall.slot_timer;
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_schedule = _p$23;
  const _p$24 = (v_index) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_room, "follow", false);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_set_playing, [false]);
    const _tmp = hall.slot_room;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "step", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "max", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "min", [v_index, _p$25])]));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_render, [true]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_step = _p$24;
  const _p$25 = () => {
    _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_room, "follow", false);
    const _p$26 = !_M0FP36vectie14moontown_2dweb6bridge5truth(hall.slot_playing);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$26, () => {
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"), 1), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length"), ">=");
      return _p$27;
    }))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_room, "step", 0);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_render, [true]);
    }
    const _tmp = hall.slot_set_playing;
    const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(hall.slot_playing);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$27]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_toggle_play = _p$25;
  const _p$26 = (v_select, v_choices, v_value) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$27 = (arg_0) => {
      const v_id = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "0");
      const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "1");
      const _tmp$2 = hall.slot_node;
      const _p$28 = "option";
      const v_option = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$28, v_label]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_option, "value", v_id);
      return v_option;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_select, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_choices, "map", [_p$27])])]));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_select, "value", v_value);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_options = _p$26;
  const _p$27 = () => {
    const _tmp = hall.slot_by_id;
    const _p$28 = "find-table";
    const v_query = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$28]), "value"), "trim", []), "toLowerCase", []);
    const _tmp$2 = hall.slot_options;
    const _tmp$3 = hall.slot_by_id;
    const _p$29 = "table";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$29]);
    const _p$30 = "";
    const _p$31 = "大厅全景";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31])]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "ranked");
    const _p$32 = (v_table) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_table, "title"), "toLowerCase", []), "includes", [v_query]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "filter", [_p$32]);
    const _p$33 = (v_table) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_table, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_table, "title")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$33])])])), _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table")]);
    const v_members = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table")) ? _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "tables"), "get", [_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table")]), "member_ids") : _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "actors"), "keys", [])])]));
    const _tmp$9 = hall.slot_options;
    const _tmp$10 = hall.slot_by_id;
    const _p$34 = "actor";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$34]);
    const _p$35 = "";
    const _p$36 = "全部参与者";
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36])]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$37 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4list([v_id, _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_name, [v_id])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$12, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_members, "map", [_p$37])])])), _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "actor")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_draw_sources, []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_draw_options = _p$27;
  const _p$28 = () => {
    const v_event = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_current, []);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"))), () => _M0FP36vectie14moontown_2dweb6bridge4list([]));
    const _p$29 = (v_message) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_message, "evidence"))) {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_name, [_M0FP36vectie14moontown_2dweb6bridge3get(v_message, "sender")]);
        const _p$30 = " · 对话回执";
        return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "label", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$30) }, { _0: "href", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_message, "evidence") }], 2))]);
      } else {
        return _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_message, "run_id")) ? _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "label", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_message, "run_id") }], 1))]) : _M0FP36vectie14moontown_2dweb6bridge4list([]);
      }
    };
    const v_links = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "flatMap", [_p$29]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_links, "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "outputs")])]));
    const _tmp$2 = hall.slot_by_id;
    const _p$30 = "sources";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$30]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$31 = (arg_0) => {
      const v_label = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "label");
      const v_href = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "href");
      const _tmp$5 = hall.slot_node;
      let _tmp$6;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_href)) {
        const _p$32 = "a";
        _tmp$6 = _p$32;
      } else {
        const _p$32 = "small";
        _tmp$6 = _p$32;
      }
      const v_item = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_tmp$6, v_label]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_href)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_item, "href", _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_local, [v_href]));
        const _p$32 = "_blank";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_item, "target", _p$32);
        const _p$33 = "noopener";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_item, "rel", _p$33);
      }
      return v_item;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "replaceChildren", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_links, "map", [_p$31])])]));
    const _tmp$5 = hall.slot_by_id;
    const _p$32 = "parent-message";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$32]);
    const _p$33 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "reply_to"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "hidden", _p$33);
    const _tmp$7 = hall.slot_by_id;
    const _p$34 = "follow";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$34]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "state");
    const _p$35 = "live";
    const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$9, _p$35);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "hidden", _p$36);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_draw_sources = _p$28;
  const _p$29 = (v_view) => {
    const v_before = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_step_page = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$30 = () => {
      const _tmp = hall.slot_read;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_view, "url");
      const _p$31 = "/events/";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$31), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"), "length"))]);
      const _p$32 = (v_page) => {
        const v_changed = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_finish = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _p$33 = () => {
          const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "stream"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$34, () => v_changed.val), () => {
            const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_view, "planned"));
            return _p$35;
          }))) {
            const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "stream"));
            const v_intro = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$35, () => {
              const _tmp$4 = hall.slot_params;
              const _p$36 = "autoplay";
              const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "get", [_p$36]);
              const _p$37 = "0";
              const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$37);
              return _p$38;
            });
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "frames"), "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "replayFrames"), [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"), "slice", [_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "planned")])])])]));
            _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "planned", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"), "length"));
            _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_index, [v_view]);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "stream", _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_filter, [_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "table"), _M0FP36vectie14moontown_2dweb6bridge3get(v_view, "actor")]));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "follow"))) {
              const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "stream"), "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
              _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "step", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [0, _p$36]));
            }
            _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_render, [_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "follow"), () => {
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_before.val, 0, ">");
              return _p$36;
            }), v_intro]);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_picker, "open"))) {
              _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_draw_options, []);
            }
          }
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "state");
          const _p$35 = "live";
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$4, _p$35);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$36, () => {
            const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "event_count"), "<");
            return _p$37;
          }))) {
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
            const _p$37 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_refresh, [v_view]);
            hall.slot_poll = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$37, _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden")) ? 10000 : 2500]);
            hall.slot_poll;
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        v_finish.val = _p$33;
        const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_view, hall.slot_room);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_page, "next"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_page, "events"), "length")));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$35, () => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "events");
          const _p$36 = (v_event, v_index) => {
            const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "seq"), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"), "length"), v_index), 1));
            return _p$37;
          };
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "some", [_p$36]);
        }), () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_page, "has_more"), () => {
          const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_page, "events"), "length"));
          return _p$36;
        })))) {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$36 = "Non-contiguous session";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$36]));
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"), "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_page, "events")])]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_page, "has_more"))) {
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step_page.val, []);
        }
        const _p$36 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "state"), _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "state"));
        v_changed.val = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$36, () => {
          const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "actors"), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "actor_count"));
          return _p$37;
        }), () => {
          const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "tables"), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "table_count"));
          return _p$37;
        }), () => {
          const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "outputs"), "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "output_count"));
          return _p$37;
        }), () => {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "tables"), "values", [])])]));
          const _p$37 = (v_count, v_table) => _M0FP36vectie14moontown_2dweb6bridge3add(v_count, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_table, "member_ids"), "length"));
          const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "reduce", [_p$37, 0]), _M0FP36vectie14moontown_2dweb6bridge3get(v_page, "seat_count"));
          return _p$38;
        });
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_changed.val)) {
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_read, [_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "url")]);
          const _p$37 = (v_metadata) => {
            const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_view, hall.slot_room);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
              return _M0FP36vectie14moontown_2dweb6bridge7missing;
            }
            _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_assign_metadata, [v_view, v_metadata]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_finish.val, []);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "then", [_p$37]);
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_finish.val, []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "then", [_p$32]);
    };
    v_step_page.val = _p$30;
    v_before.val = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "events"), "length");
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step_page.val, []);
  };
  hall.slot_sync = _p$29;
  const _p$30 = (v_view, v_meta) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "state", _M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "state"));
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "actors");
    const _p$31 = (v_actor) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_actor, "id"), v_actor]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "actors", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$31])]));
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Map");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "tables");
    const _p$32 = (v_table) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_table, "id"), v_table]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "tables", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$32])]));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "outputs", _M0FP36vectie14moontown_2dweb6bridge3get(v_meta, "outputs"));
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  hall.slot_assign_metadata = _p$30;
  const _p$31 = (v_view) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_sync, [v_view]);
    const _p$32 = () => {
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_view, hall.slot_room);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_notice, []);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "then", [_p$32]);
    const _p$33 = () => {
      const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_view, hall.slot_room);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$3 = hall.slot_notice;
      const _p$35 = "连接中断。";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$35, true]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
      const _p$36 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_refresh, [v_view]);
      hall.slot_poll = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$36, 7000]);
      hall.slot_poll;
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "catch", [_p$33]);
  };
  hall.slot_refresh = _p$31;
  const _p$32 = (v_id, arg_1) => {
    const v_initial = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => false);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_set_playing, [false]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [hall.slot_poll]);
    const _tmp = hall.slot_notice;
    const _p$33 = "正在进入大厅…";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$33]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("cancelAnimationFrame"), [hall.slot_camera_frame]);
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actors_on_floor, "clear", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_actor_layer, "replaceChildren", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_speech_layer, "replaceChildren", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_desk_layer, "replaceChildren", []);
    _M0FP36vectie14moontown_2dweb6bridge6remove(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_desk_layer, "dataset"), "layout");
    hall.slot_table_ids = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    hall.slot_table_ids;
    const _tmp$2 = { _0: "id", _1: v_id };
    const _tmp$3 = hall.slot_catalog;
    const _p$34 = "/";
    const _tmp$4 = { _0: "url", _1: _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$34), v_id) };
    const _tmp$5 = { _0: "events", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) };
    const _tmp$6 = { _0: "frames", _1: _M0FP36vectie14moontown_2dweb6bridge4list([]) };
    const _tmp$7 = { _0: "planned", _1: 0 };
    const _tmp$8 = { _0: "step", _1: 0 };
    const _p$35 = "";
    const _tmp$9 = { _0: "table", _1: _p$35 };
    const _p$36 = "";
    const v_view = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, { _0: "actor", _1: _p$36 }], 8));
    hall.slot_room = v_view;
    hall.slot_room;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_read, [_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "url")]);
    const _p$37 = (v_meta) => {
      const _p$38 = !_M0FP36vectie14moontown_2dweb6bridge5equal(hall.slot_room, v_view);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_assign_metadata, [v_view, v_meta]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(v_view, "state");
      const _p$39 = "live";
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$11, _p$39);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "follow", _p$40);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_initial, () => {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_view, "tables");
        const _tmp$13 = hall.slot_params;
        const _p$41 = "table";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "has", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "get", [_p$41])]);
      }))) {
        const _tmp$12 = hall.slot_params;
        const _p$41 = "table";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "table", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "get", [_p$41]));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_initial, () => {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(v_view, "actors");
        const _tmp$13 = hall.slot_params;
        const _p$41 = "actor";
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "has", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "get", [_p$41])]);
      }))) {
        const _tmp$12 = hall.slot_params;
        const _p$41 = "actor";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_view, "actor", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "get", [_p$41]));
      }
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_sync, [v_view]);
    };
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "then", [_p$37]);
    const _p$38 = () => {
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5equal(hall.slot_room, v_view);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_change_address, []);
      const _tmp$12 = hall.slot_by_id;
      const _p$40 = "transport";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$40]), "hidden", false);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_notice, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_set_playing, [_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_initial, () => {
        const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "follow"));
        return _p$41;
      }), () => {
        const _p$41 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_reduced, "matches"));
        return _p$41;
      }), () => {
        const _tmp$13 = hall.slot_params;
        const _p$41 = "autoplay";
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "get", [_p$41]);
        const _p$42 = "0";
        const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$14, _p$42);
        return _p$43;
      }), () => {
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_view, "stream"), "length"), 1, ">");
        return _p$41;
      })]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "then", [_p$38]);
    const _p$39 = () => {
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(hall.slot_room, v_view);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        const _tmp$13 = hall.slot_notice;
        const _p$41 = "无法载入这场对话。";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_p$41, true]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "catch", [_p$39]);
  };
  hall.slot_open_session = _p$32;
  const _p$33 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_read, [hall.slot_catalog]);
    const _p$34 = (arg_0) => {
      const v_sessions = _M0FP36vectie14moontown_2dweb6bridge3get(arg_0, "sessions");
      const _p$35 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_sessions, "length"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        const _tmp$2 = hall.slot_notice;
        const _p$36 = "这座大厅还没有场次。";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$36, true]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$2 = hall.slot_params;
      const _p$36 = "session";
      const v_wanted = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "get", [_p$36]);
      const _p$37 = (v_session) => {
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_session, "id"), v_wanted);
        return _p$38;
      };
      const v_selected = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "find", [_p$37]), () => {
        const _p$38 = (v_session) => {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "state");
          const _p$39 = "live";
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$39);
          return _p$40;
        };
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "find", [_p$38]);
      }), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_sessions, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
      const _tmp$3 = hall.slot_options;
      const _tmp$4 = hall.slot_by_id;
      const _p$38 = "session";
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$38]);
      const _p$39 = (v_session) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_session, "id"), _M0FP36vectie14moontown_2dweb6bridge3get(v_session, "title")]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$5, _M0FP36vectie14moontown_2dweb6bridge4call(v_sessions, "map", [_p$39]), _M0FP36vectie14moontown_2dweb6bridge3get(v_selected, "id")]);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_open_session, [_M0FP36vectie14moontown_2dweb6bridge3get(v_selected, "id"), true]);
    };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "then", [_p$34]);
    const _p$35 = () => {
      const _tmp$3 = hall.slot_notice;
      const _p$36 = "大厅暂时无法连接。";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$36, true]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "catch", [_p$35]);
  };
  hall.slot_open_hall = _p$33;
  const _p$34 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "getElementById", [v_id]);
  hall.slot_by_id = _p$34;
  hall.slot_params = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URLSearchParams"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "search")]);
  const _p$35 = (v_value) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$36 = "^[a-z0-9]+(?:-[a-z0-9]+)*$";
    const _p$37 = "";
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$36, _p$37]), "test", [_M0FP36vectie14moontown_2dweb6bridge11alternative(v_value, () => {
      const _p$38 = "";
      return _p$38;
    })]);
  };
  const v_slug = _p$35;
  let v_building;
  const _tmp = hall.slot_params;
  const _p$36 = "building";
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_slug, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$36])]))) {
    const _tmp$2 = hall.slot_params;
    const _p$37 = "building";
    v_building = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "get", [_p$37]);
  } else {
    const _p$37 = "valley-market";
    v_building = _p$37;
  }
  const _p$37 = (v_path) => {
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$38 = "^\\/";
    const _p$39 = "";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_p$38, _p$39]);
    const _p$40 = "";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(v_path, "replace", [_tmp$4, _p$40]), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "href");
  };
  hall.slot_local = _p$37;
  const _tmp$2 = hall.slot_local;
  const _p$38 = "/api/communication-hall/";
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$38, v_building);
  const _p$39 = "/sessions";
  hall.slot_catalog = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$39)]);
  const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("matchMedia");
  const _p$40 = "(prefers-reduced-motion: reduce)";
  hall.slot_reduced = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$40]);
  const _tmp$5 = hall.slot_by_id;
  const _p$41 = "stage";
  hall.slot_stage = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$41]);
  const _tmp$6 = hall.slot_by_id;
  const _p$42 = "camera";
  hall.slot_camera = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$42]);
  const _tmp$7 = hall.slot_by_id;
  const _p$43 = "desk-layer";
  hall.slot_desk_layer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$43]);
  const _tmp$8 = hall.slot_by_id;
  const _p$44 = "actor-layer";
  hall.slot_actor_layer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$44]);
  const _tmp$9 = hall.slot_by_id;
  const _p$45 = "speech-layer";
  hall.slot_speech_layer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$45]);
  const _tmp$10 = hall.slot_by_id;
  const _p$46 = "options";
  hall.slot_picker = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$46]);
  const _tmp$11 = hall.slot_by_id;
  const _p$47 = "seek";
  hall.slot_seek = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$47]);
  hall.slot_desks = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([490, 519]), _M0FP36vectie14moontown_2dweb6bridge4list([755, 488]), _M0FP36vectie14moontown_2dweb6bridge4list([1032, 600]), _M0FP36vectie14moontown_2dweb6bridge4list([334, 642]), _M0FP36vectie14moontown_2dweb6bridge4list([604, 693]), _M0FP36vectie14moontown_2dweb6bridge4list([876, 749])]);
  hall.slot_room = _M0FP36vectie14moontown_2dweb6bridge7missing;
  hall.slot_timer = _M0FP36vectie14moontown_2dweb6bridge7missing;
  hall.slot_poll = _M0FP36vectie14moontown_2dweb6bridge7missing;
  hall.slot_playing = false;
  hall.slot_actors_on_floor = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
  hall.slot_table_ids = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  hall.slot_bubbles = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  hall.slot_camera_frame = _M0FP36vectie14moontown_2dweb6bridge7missing;
  hall.slot_viewport = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "width", _1: 0 }, { _0: "height", _1: 0 }], 2));
  hall.slot_pose = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: 0 }, { _0: "y", _1: 0 }, { _0: "scale", _1: 1 }], 3));
  const _tmp$12 = hall.slot_by_id;
  const _p$48 = "town";
  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$48]);
  const _tmp$14 = hall.slot_params;
  const _p$49 = "embedded";
  const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "get", [_p$49]);
  const _p$50 = "true";
  const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$15, _p$50);
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "hidden", _p$51);
  const _tmp$16 = hall.slot_by_id;
  const _p$52 = "fullscreen";
  const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$52]);
  const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "requestFullscreen"));
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "hidden", _p$53);
  const _p$54 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"))), _M0FP36vectie14moontown_2dweb6bridge4text(0));
  hall.slot_current = _p$54;
  const _p$55 = (v_id) => _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "actors"), "get", [v_id]), "name"), () => v_id);
  hall.slot_name = _p$55;
  hall.slot_lobby = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: 740 }, { _0: "y", _1: 877 }], 2));
  const _p$56 = (v_a, v_b, v_t) => {
    const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_b) - _M0FP36vectie14moontown_2dweb6bridge6number(v_a);
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
    return _M0FP36vectie14moontown_2dweb6bridge3add(v_a, _p$58);
  };
  hall.slot_tween = _p$56;
  const _tmp$18 = hall.slot_by_id;
  const _p$57 = "retry";
  const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$57]);
  const _p$58 = () => {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [hall.slot_poll]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_refresh, [hall.slot_room]);
    } else {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_open_hall, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "onclick", _p$58);
  const _tmp$20 = hall.slot_by_id;
  const _p$59 = "play";
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$59]), "onclick", hall.slot_toggle_play);
  const _tmp$21 = hall.slot_by_id;
  const _p$60 = "previous";
  const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$60]);
  const _p$61 = () => {
    const _tmp$23 = hall.slot_step;
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$62]);
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "onclick", _p$61);
  const _tmp$23 = hall.slot_by_id;
  const _p$62 = "next";
  const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$62]);
  const _p$63 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_step, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"), 1)]);
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "onclick", _p$63);
  const _tmp$25 = hall.slot_seek;
  const _p$64 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_step, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("Number"), [_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_seek, "value")])]);
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "oninput", _p$64);
  const _tmp$26 = hall.slot_by_id;
  const _p$65 = "fullscreen";
  const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_p$65]);
  const _p$66 = () => {
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "resolve", []);
    const _p$67 = () => _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "fullscreenElement")) ? _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "exitFullscreen", []) : _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "requestFullscreen", []);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "then", [_p$67]);
    const _p$68 = () => {
      const _tmp$30 = hall.slot_notice;
      const _p$69 = "当前窗口已用整页显示大厅。";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_p$69]);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("setTimeout");
      const _p$70 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_notice, []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$70, 3000]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "catch", [_p$68]);
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "onclick", _p$66);
  const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$67 = "fullscreenchange";
  const _p$68 = () => {
    let v_label;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "fullscreenElement"))) {
      const _p$69 = "退出全屏";
      v_label = _p$69;
    } else {
      const _p$69 = "全屏";
      v_label = _p$69;
    }
    const _tmp$29 = hall.slot_by_id;
    const _p$69 = "fullscreen";
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$69]);
    const _p$70 = "aria-label";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "setAttribute", [_p$70, v_label]);
    const _tmp$31 = hall.slot_by_id;
    const _p$71 = "fullscreen";
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$71]), "title", v_label);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "addEventListener", [_p$67, _p$68]);
  const _tmp$29 = hall.slot_by_id;
  const _p$69 = "open-options";
  const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$69]);
  const _p$70 = () => {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_set_playing, [false]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_draw_options, []);
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_picker, "showModal", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "onclick", _p$70);
  const _tmp$31 = hall.slot_by_id;
  const _p$71 = "find-table";
  _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$71]), "oninput", hall.slot_draw_options);
  const _tmp$32 = hall.slot_by_id;
  const _p$72 = "table";
  const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_p$72]);
  const _p$73 = (v_event) => {
    const _tmp$34 = hall.slot_apply_filter;
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target"), "value");
    const _p$74 = "";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_tmp$35, _p$74]);
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_picker, "close", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "onchange", _p$73);
  const _tmp$34 = hall.slot_by_id;
  const _p$74 = "actor";
  const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_p$74]);
  const _p$75 = (v_event) => {
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_apply_filter, [_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "table"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target"), "value")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_picker, "close", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "onchange", _p$75);
  const _tmp$36 = hall.slot_by_id;
  const _p$76 = "session";
  const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_p$76]);
  const _p$77 = (v_event) => {
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_picker, "close", []);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_open_session, [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target"), "value")]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "onchange", _p$77);
  const _tmp$38 = hall.slot_by_id;
  const _p$78 = "parent-message";
  const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$78]);
  const _p$79 = () => {
    const v_event = _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_current, []);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_event, "reply_to"))) {
      _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_room, "follow", false);
      const _tmp$40 = hall.slot_apply_filter;
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "table_id");
      const _p$80 = "";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_tmp$41, _p$80, _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "reply_to")]);
      _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_picker, "close", []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "onclick", _p$79);
  const _tmp$40 = hall.slot_by_id;
  const _p$80 = "follow";
  const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_p$80]);
  const _p$81 = () => {
    _M0FP36vectie14moontown_2dweb6bridge3put(hall.slot_room, "follow", true);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_set_playing, [false]);
    const _tmp$42 = hall.slot_room;
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"), "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "step", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "max", [0, _p$82]));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_render, [true]);
    _M0FP36vectie14moontown_2dweb6bridge4call(hall.slot_picker, "close", []);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "onclick", _p$81);
  const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$82 = "keydown";
  const _p$83 = (v_event) => {
    const _p$84 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$84, () => _M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_picker, "open")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "altKey")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "ctrlKey")), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "metaKey")), () => {
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "target");
      const _p$85 = "button, input, select, a";
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "closest", [_p$85]);
    }))) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
    const _p$85 = " ";
    const _p$86 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$43, _p$85);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$86)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_event, "preventDefault", []);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_toggle_play, []);
    }
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
    const _p$87 = "ArrowLeft";
    const _p$88 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$44, _p$87);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$88)) {
      const _tmp$45 = hall.slot_step;
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$89]);
    }
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3get(v_event, "key");
    const _p$89 = "ArrowRight";
    const _p$90 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$45, _p$89);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$90)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_step, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "step"), 1)]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "addEventListener", [_p$82, _p$83]);
  const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6global("window");
  const _p$84 = "resize";
  const _p$85 = () => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_animate_scene, [false]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "addEventListener", [_p$84, _p$85]);
  const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
  const _p$86 = "visibilitychange";
  const _p$87 = () => {
    const _tmp$45 = hall.slot_stage;
    const _p$88 = "data-paused";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "toggleAttribute", [_p$88, _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"), () => {
      const _p$89 = !_M0FP36vectie14moontown_2dweb6bridge5truth(hall.slot_playing);
      return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$89, () => {
        const _p$90 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "follow"));
        return _p$90;
      });
    })]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("clearTimeout"), [hall.slot_timer]);
    const _p$89 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "hidden"));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$89, () => hall.slot_playing))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_schedule, []);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "addEventListener", [_p$86, _p$87]);
  const _tmp$45 = hall.slot_reduced;
  const _p$88 = "change";
  const _p$89 = () => {
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_reduced, "matches"))) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_set_playing, [false]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(hall.slot_room, "stream"))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_render, []);
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "addEventListener", [_p$88, _p$89]);
  _M0FP36vectie14moontown_2dweb6bridge6invoke(hall.slot_open_hall, []);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
}

_M0FP36vectie14moontown_2dweb23communication__hall__js10initialize({"assignDesks": townImport0["assignDesks"], "participants": townImport0["participants"], "replayFrames": townImport0["replayFrames"]});
