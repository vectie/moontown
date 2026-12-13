// Generated from src/ui/town-web/equipment_manufacturing_trolley_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./equipment-cutaway-st.js"
import * as townImport2 from "./equipment-workshop-core.js"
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
function _M0FP36vectie14moontown_2dweb18equipment__support8required(target, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key);
}
function _M0FP36vectie14moontown_2dweb37equipment__manufacturing__trolley__js10initialize(bindings) {
  const runtime = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "workshopTools");
  const v_group = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "group");
  const v_batch_architecture = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "batch_architecture");
  const v_animate_agent = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "animate_agent");
  const v_checkpoint_results = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "checkpoint_results");
  const v_paint = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "paint");
  const v_box = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "box");
  const v_workbench = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "workbench");
  const v_shadow = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "shadow");
  const v_controller = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "controller");
  const v_make_agent = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "make_agent");
  const v_running_datum = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "running_datum");
  const v_ease = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "ease");
  const v_disc = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "disc");
  const v_make_hall = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "make_hall");
  const v_serial_plate = _M0FP36vectie14moontown_2dweb18equipment__support8required(runtime, "serial_plate");
  const _p = (v_parent) => {
    const _p$2 = "First FOUP";
    const _p$3 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_box_node = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_parent, _p$2, 19.5, 0.934, _p$3]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildSpectraCarrier"), [v_box_node, 0.796, 0.261, 0.091, 0.41, 0.42]);
    const _p$4 = "First FOUP lifting flange";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "name", _p$4);
    return v_box_node;
  };
  const v_first_box = _p;
  const v__d_u_r_a_t_i_o_n = 48;
  const _p$2 = "assembly";
  const _tmp = { _0: "kind", _1: _p$2 };
  const _p$3 = "轮组与编码器";
  const _tmp$2 = { _0: "name", _1: _p$3 };
  const _tmp$3 = { _0: "start", _1: 0 };
  const _tmp$4 = { _0: "previewAt", _1: 1.6 };
  const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(17);
  const _tmp$5 = { _0: "x", _1: _p$4 };
  const _tmp$6 = { _0: "staff", _1: 0 };
  const _tmp$7 = { _0: "chapter", _1: 0 };
  const _p$5 = "轮组落入车架，驱动电机与编码器沿轴线就位。";
  const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, { _0: "detail", _1: _p$5 }], 8));
  const _p$6 = "assembly";
  const _tmp$9 = { _0: "kind", _1: _p$6 };
  const _p$7 = "卷筒与抓具";
  const _tmp$10 = { _0: "name", _1: _p$7 };
  const _tmp$11 = { _0: "start", _1: 2.1 };
  const _tmp$12 = { _0: "previewAt", _1: 3.5 };
  const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(17);
  const _tmp$13 = { _0: "x", _1: _p$8 };
  const _tmp$14 = { _0: "staff", _1: 0 };
  const _tmp$15 = { _0: "chapter", _1: 2 };
  const _p$9 = "安装同步卷筒和双吊带，再将抓具与控制器接入。";
  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, { _0: "detail", _1: _p$9 }], 8));
  const _p$10 = "calibration";
  const _tmp$17 = { _0: "kind", _1: _p$10 };
  const _p$11 = "短轨停车标定";
  const _tmp$18 = { _0: "name", _1: _p$11 };
  const _tmp$19 = { _0: "start", _1: 9 };
  const _tmp$20 = { _0: "checkAt", _1: 13.4 };
  const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.5);
  const _tmp$21 = { _0: "x", _1: _p$12 };
  const _tmp$22 = { _0: "staff", _1: 1 };
  const _tmp$23 = { _0: "chapter", _1: 1 };
  const _p$13 = "用短轨上独立的基准标记核对编码器停车位置。";
  const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, _tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, { _0: "detail", _1: _p$13 }], 8));
  const _p$14 = "test";
  const _tmp$25 = { _0: "kind", _1: _p$14 };
  const _p$15 = "空载轮轨往返";
  const _tmp$26 = { _0: "name", _1: _p$15 };
  const _tmp$27 = { _0: "start", _1: 13.9 };
  const _tmp$28 = { _0: "checkAt", _1: 15 };
  const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
  const _tmp$29 = { _0: "x", _1: _p$16 };
  const _tmp$30 = { _0: "staff", _1: 1 };
  const _tmp$31 = { _0: "chapter", _1: 0 };
  const _p$17 = "短轨台往返运行后，检查四只走行轮与轨面的接触。";
  const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _tmp$30, _tmp$31, { _0: "detail", _1: _p$17 }], 8));
  const _p$18 = "transport";
  const _tmp$33 = { _0: "kind", _1: _p$18 };
  const _p$19 = "防震运输";
  const _tmp$34 = { _0: "name", _1: _p$19 };
  const _tmp$35 = { _0: "start", _1: 18 };
  const _tmp$36 = { _0: "previewAt", _1: 23 };
  const _tmp$37 = { _0: "x", _1: 1 };
  const _tmp$38 = { _0: "staff", _1: 2 };
  const _tmp$39 = { _0: "chapter", _1: 0 };
  const _p$20 = "整机锁在防震载具上，沿地面运至试验轨道的安装口。";
  const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _tmp$38, _tmp$39, { _0: "detail", _1: _p$20 }], 8));
  const _p$21 = "assembly";
  const _tmp$41 = { _0: "kind", _1: _p$21 };
  const _p$22 = "升轨安装";
  const _tmp$42 = { _0: "name", _1: _p$22 };
  const _tmp$43 = { _0: "start", _1: 27 };
  const _tmp$44 = { _0: "previewAt", _1: 32.5 };
  const _tmp$45 = { _0: "x", _1: 10 };
  const _tmp$46 = { _0: "staff", _1: 3 };
  const _tmp$47 = { _0: "chapter", _1: 0 };
  const _p$23 = "升降台将天车送到安装轨，车轮就位后撤走升降台。";
  const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$41, _tmp$42, _tmp$43, _tmp$44, _tmp$45, _tmp$46, _tmp$47, { _0: "detail", _1: _p$23 }], 8));
  const _p$24 = "calibration";
  const _tmp$49 = { _0: "kind", _1: _p$24 };
  const _p$25 = "装载口示教";
  const _tmp$50 = { _0: "name", _1: _p$25 };
  const _tmp$51 = { _0: "start", _1: 36 };
  const _tmp$52 = { _0: "checkAt", _1: 40.8 };
  const _tmp$53 = { _0: "x", _1: 19.5 };
  const _tmp$54 = { _0: "staff", _1: 4 };
  const _tmp$55 = { _0: "chapter", _1: 2 };
  const _p$26 = "用装载口夹具核对抓具下放后的三轴位置。";
  const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$49, _tmp$50, _tmp$51, _tmp$52, _tmp$53, _tmp$54, _tmp$55, { _0: "detail", _1: _p$26 }], 8));
  const _p$27 = "test";
  const _tmp$57 = { _0: "kind", _1: _p$27 };
  const _p$28 = "首次接盒";
  const _tmp$58 = { _0: "name", _1: _p$28 };
  const _tmp$59 = { _0: "start", _1: 41.1 };
  const _tmp$60 = { _0: "previewAt", _1: 43.7 };
  const _tmp$61 = { _0: "checkAt", _1: 41.55 };
  const _tmp$62 = { _0: "x", _1: 19.5 };
  const _tmp$63 = { _0: "staff", _1: 4 };
  const _tmp$64 = { _0: "chapter", _1: 3 };
  const _p$29 = "双夹爪触及测试晶圆盒法兰后才允许提升和驶离。";
  const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$57, _tmp$58, _tmp$59, _tmp$60, _tmp$61, _tmp$62, _tmp$63, _tmp$64, { _0: "detail", _1: _p$29 }], 9));
  const _p$30 = "test";
  const _tmp$66 = { _0: "kind", _1: _p$30 };
  const _p$31 = "带载制动与留盒";
  const _tmp$67 = { _0: "name", _1: _p$31 };
  const _tmp$68 = { _0: "start", _1: 44.2 };
  const _tmp$69 = { _0: "checkAt", _1: 47.8 };
  const _tmp$70 = { _0: "x", _1: 21.45 };
  const _tmp$71 = { _0: "staff", _1: 4 };
  const _tmp$72 = { _0: "chapter", _1: 3 };
  const _p$32 = "带盒起步、减速、停车，沿程复查夹爪和法兰，停稳后核对独立的离站标记。";
  const v__s_t_a_g_e_s = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _tmp$16, _tmp$24, _tmp$32, _tmp$40, _tmp$48, _tmp$56, _tmp$65, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$66, _tmp$67, _tmp$68, _tmp$69, _tmp$70, _tmp$71, _tmp$72, { _0: "detail", _1: _p$32 }], 8))]);
  const _p$33 = "Daifuku · 洁净室试验线实图";
  const _p$34 = "https://www.daifuku.com/ir/assets/FY2026Q1e_presentation.pdf#page=19";
  const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, _p$34]);
  const _p$35 = "Daifuku · 洁净室搬运系统";
  const _p$36 = "https://www.daifuku.com/solution/cleanroom/";
  const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36]);
  const _p$37 = "Murata · 抓具和装载口示教偏差";
  const _p$38 = "https://patents.google.com/patent/EP4249405B1/en";
  const _tmp$75 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$37, _p$38]);
  const _p$39 = "Murata · 装载口示教夹具侧视图";
  const _p$40 = "https://patents.google.com/patent/JP2015086019A/en";
  const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40]);
  const _p$41 = "Murata · 带载加减速与移载机构";
  const _p$42 = "https://patents.google.com/patent/US11735454B2/en";
  const v__s_t__r_e_f_e_r_e_n_c_e_s = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$73, _tmp$74, _tmp$75, _tmp$76, _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42])]);
  const _p$43 = (v_parent) => {
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(17);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_workbench, [v_parent, _p$44, _p$45, 3.55]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(18.5);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_workbench, [v_parent, _p$46, _p$47, 3.8]);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(19.55);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.8);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_controller, [v_parent, _p$48, _p$49]);
    const _p$50 = "teal";
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(19.3);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.25);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$50, _p$51, 1.66, _p$52, 3.64, 1.75, 0.15]);
    let v_i = 0;
    let first_7551 = true;
    while (true) {
      if (first_7551) {
        first_7551 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 5, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
        break;
      }
      const _p$54 = "bench";
      const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(20.67);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$55, _p$56);
      const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.1);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$54, _tmp$77, 1.18, _p$57, 0.45, 0.16, 0.31]);
      const _p$58 = "steel";
      const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(20.67);
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$59, _p$60);
      const _p$61 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$61) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge3add(1.6, _p$62);
      const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.07);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$58, _tmp$78, _tmp$79, _p$63, 0.09, 0.43, 0.058]);
      const _p$64 = "amber";
      const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(20.67);
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$65, _p$66);
      const _p$67 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$67) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge3add(1.8, _p$68);
      const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.07);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$64, _tmp$80, _tmp$81, _p$69, 0.13, 0.11, 0.07]);
      continue;
    }
    let v_i$2 = 0;
    let first_7780 = true;
    while (true) {
      if (first_7780) {
        first_7780 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
        break;
      }
      let _tmp$77;
      const _p$54 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i$2), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$54, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
        const _p$56 = "crate";
        _tmp$77 = _p$56;
      } else {
        const _p$56 = "teal";
        _tmp$77 = _p$56;
      }
      const _tmp$78 = _tmp$77;
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(20);
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(0.64) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
      const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$56, _p$57);
      const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.13);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _tmp$78, _tmp$79, 0.87, _p$58, 0.54, 0.24, 0.6]);
      continue;
    }
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(15.6);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(14.8);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(14);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(13.2);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(12.4);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(11.6);
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(10.8);
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(10);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$53, _p$54, _p$55, _p$56, _p$57, _p$58, _p$59, _p$60]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$77 = 0;
    while (true) {
      const _ = _tmp$77;
      if (_ < _bind$2) {
        const item_7883 = _bind$3[_];
        const _p$61 = "bench";
        const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$61, item_7883, 0.71, _p$62, 0.06, 0.07, 0.68]);
        _tmp$77 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$61 = "rail";
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(12.9);
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$61, _p$62, 0.6, _p$63, 5.8, 0.12, 0.76]);
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(15.4);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(13.1);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(10.5);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$64, _p$65, _p$66]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$78 = 0;
    while (true) {
      const _ = _tmp$78;
      if (_ < _bind$5) {
        const item_8046 = _bind$6[_];
        const _p$67 = "rail";
        const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$67, item_8046, 0.29, _p$68, 0.12, 0.59, 0.67]);
        _tmp$78 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_assemble_set = _p$43;
  const _p$44 = (v_parent) => {
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const v_x = _p$45;
    const _p$46 = "aisle";
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$46, v_x, 0.027, _p$47, 10.7, 0.022, 3.4]);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$48, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$77 = 0;
    while (true) {
      const _ = _tmp$77;
      if (_ < _bind$2) {
        const item_8777 = _bind$3[_];
        const _p$49 = "stripe";
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(item_8777) * _M0FP36vectie14moontown_2dweb6bridge6number(1.58);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$49, v_x, 0.04, _M0FP36vectie14moontown_2dweb6bridge3add(_p$50, _p$51), 10.75, 0.02, 0.07]);
        _tmp$77 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_i = 0;
    let first_8871 = true;
    while (true) {
      if (first_8871) {
        first_8871 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 5, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
        break;
      }
      const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.4);
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(1.08);
      const v_px = _M0FP36vectie14moontown_2dweb6bridge3add(_p$50, _p$51);
      const _p$52 = "crate";
      const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.92);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$52, v_px, 0.33, _p$53, 0.92, 0.58, 0.81]);
      const _p$54 = "foam";
      const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.92);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$54, v_px, 0.62, _p$55, 0.97, 0.07, 0.86]);
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$56, 0.37]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$78 = 0;
      while (true) {
        const _ = _tmp$78;
        if (_ < _bind$5) {
          const item_9024 = _bind$6[_];
          const _p$57 = "shell";
          const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge3add(v_px, item_9024);
          const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.48);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$57, _tmp$79, 0.31, _p$58, 0.07, 0.47, 0.03]);
          _tmp$78 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.48);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_controller, [v_parent, 0.8, _p$49]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_shipping_set = _p$44;
  const _p$45 = (v_parent) => {
    const _p$46 = "bench";
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$46, 19.5, 0.28, _p$47, 0.98, 0.56, 1.05]);
    const _p$48 = "steel";
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$48, 19.5, 0.55, _p$49, 1.22, 0.09, 1.16]);
    const _p$50 = "navy";
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.46);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$50, 19.5, 0.27, _p$51, 0.72, 0.28, 0.045]);
    const _p$52 = "glass";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.427);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$52, 19.5, 0.34, _p$53, 0.57, 0.11, 0.028]);
    const _p$54 = "shell";
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$54, 19.5, 0.61, _p$55, 0.88, 0.07, 0.82]);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_shadow, [v_parent, 19.5, _p$56, 1.55, 1.7]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([20.7, 22.7]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$77 = 0;
    while (true) {
      const _ = _tmp$77;
      if (_ < _bind$2) {
        const item_9953 = _bind$3[_];
        const _p$57 = "steel";
        const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.35);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$57, item_9953, 1.18, _p$58, 0.12, 2.36, 0.18]);
        _tmp$77 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.28, 1.13, 1.95]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$78 = 0;
    while (true) {
      const _ = _tmp$78;
      if (_ < _bind$5) {
        const item_10041 = _bind$6[_];
        const _p$57 = "bench";
        const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.35);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$57, 21.7, item_10041, _p$58, 2.18, 0.12, 0.93]);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([21.15, 22.25]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$79 = 0;
        while (true) {
          const _$2 = _tmp$79;
          if (_$2 < _bind$8) {
            const item_10139 = _bind$9[_$2];
            const _p$59 = "teal";
            const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge3add(item_10041, 0.29);
            const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.35);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$59, item_10139, _tmp$80, _p$60, 0.66, 0.46, 0.62]);
            _tmp$79 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$78 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.6);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_controller, [v_parent, 17.8, _p$57]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_receiving_set = _p$45;
  const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_running_datum, 0.38)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.118);
  const v_tread_height = _p$46;
  const _p$47 = (v_parent, v_from, v_to, v_z) => {
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_from, v_to)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_midpoint = _p$48;
    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_to) - _M0FP36vectie14moontown_2dweb6bridge6number(v_from);
    const v_span = _p$49;
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$50, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$77 = 0;
    while (true) {
      const _ = _tmp$77;
      if (_ < _bind$2) {
        const item_6713 = _bind$3[_];
        const _p$51 = "rail";
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tread_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.121);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6713) * _M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$51, v_midpoint, _p$52, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$53), v_span, 0.19, 0.17]);
        const _p$54 = "steel";
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tread_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.0325);
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6713) * _M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$54, v_midpoint, _p$55, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$56), v_span, 0.065, 0.13]);
        const _p$57 = "amber";
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tread_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.105);
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6713) * _M0FP36vectie14moontown_2dweb6bridge6number(0.546);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$57, v_midpoint, _p$58, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$59), v_span, 0.075, 0.026]);
        const _p$60 = "copper";
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6713) * _M0FP36vectie14moontown_2dweb6bridge6number(0.383);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$60, v_midpoint, 3.145, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$61), v_span, 0.097, 0.036]);
        _tmp$77 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_from, 0.24);
    let first_7045 = true;
    while (true) {
      if (first_7045) {
        first_7045 = false;
      } else {
        v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 1.55);
        v_x;
      }
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_to, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
        break;
      }
      const _p$52 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$52, v_x, 3.45, v_z, 0.17, 0.11, 1.22]);
      continue;
    }
    const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge3add(v_from, 0.2);
    const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_to) - _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$78, _p$51]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$79 = 0;
    while (true) {
      const _ = _tmp$79;
      if (_ < _bind$5) {
        const item_7124 = _bind$6[_];
        const _p$52 = "steel";
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.96);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$52, item_7124, 1.75, _p$53, 0.23, 3.5, 0.24]);
        const _p$54 = "steel";
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$54, item_7124, 3.47, _p$55, 0.21, 0.16, 1.47]);
        const _p$56 = "dark";
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.96);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$56, item_7124, 0.1, _p$57, 0.52, 0.2, 0.49]);
        const _p$58 = "orange";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$58, item_7124, 3.24, v_z, 0.14, 0.23, 1.09]);
        _tmp$79 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_trial_rail = _p$47;
  const _p$48 = (v_parent) => {
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(11.1);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.5);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_trial_rail, [v_parent, _p$49, _p$50, _p$51]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.66);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.34);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$77 = 0;
    while (true) {
      const _ = _tmp$77;
      if (_ < _bind$2) {
        const item_8193 = _bind$3[_];
        const _p$54 = "bench";
        const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(10);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$54, _p$55, 1.5, item_8193, 0.14, 3, 0.14]);
        _tmp$77 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.1);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.5);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_controller, [v_parent, _p$54, _p$55]);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.5);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.7);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_workbench, [v_parent, _p$56, _p$57, 2.7]);
    const _p$58 = "dark";
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.15);
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.7);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$58, _p$59, 1.12, _p$60, 0.75, 0.5, 0.09]);
    const _p$61 = "glass";
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.15);
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.646);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$61, _p$62, 1.15, _p$63, 0.64, 0.31, 0.025]);
    const _p$64 = "bench";
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.52);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$64, _p$65, 0.92, _p$66, 0.35, 0.19, 0.31]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(9.7);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$67, _p$68]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$78 = 0;
    while (true) {
      const _ = _tmp$78;
      if (_ < _bind$5) {
        const item_8490 = _bind$6[_];
        const _p$69 = "amber";
        const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.35);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$69, item_8490, 0.76, _p$70, 0.12, 1.52, 0.12]);
        const _p$71 = "rubber";
        const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.35);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$71, item_8490, 0.17, _p$72, 0.16, 0.18, 0.17]);
        _tmp$78 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$69 = "amber";
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.4);
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.35);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$69, _p$70, 1.38, _p$71, 4.7, 0.075, 0.1]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_test_set = _p$48;
  const _p$49 = (v_parent) => {
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_trial_rail, [v_parent, 8.85, 23.7, _p$50]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$51, 0.62]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$77 = 0;
    while (true) {
      const _ = _tmp$77;
      if (_ < _bind$2) {
        const item_9212 = _bind$3[_];
        const _p$52 = "bench";
        const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$52, 10, 1.65, _M0FP36vectie14moontown_2dweb6bridge3add(_p$53, item_9212), 0.19, 3.32, 0.22]);
        const _p$54 = "steel";
        const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$54, 10.17, 1.63, _M0FP36vectie14moontown_2dweb6bridge3add(_p$55, item_9212), 0.09, 3.25, 0.11]);
        _tmp$77 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$52 = "dark";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$52, 10, 3.68, _p$53, 0.46, 0.3, 1.7]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([8, 8.28, 8.56, 8.84]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$78 = 0;
    while (true) {
      const _ = _tmp$78;
      if (_ < _bind$5) {
        const item_9400 = _bind$6[_];
        const _p$54 = "amber";
        const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$54, item_9400, 0.035, _p$55, 0.14, 0.02, 0.44]);
        _tmp$78 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_controller, [v_parent, 11.65, _p$54]);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.15);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_workbench, [v_parent, 13.1, _p$55, 2.55]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([12.4, 13, 13.6]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$79 = 0;
    while (true) {
      const _ = _tmp$79;
      if (_ < _bind$8) {
        const item_9555 = _bind$9[_];
        const _p$56 = "orange";
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(5.12);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_parent, _p$56, item_9555, 0.89, _p$57, 0.33, 0.17, 0.51]);
        _tmp$79 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_installation_set = _p$49;
  const _p$50 = (v_time, v_keys) => {
    let v_last = _M0FP36vectie14moontown_2dweb6bridge3get(v_keys, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    let v_index = 1;
    let first_14296 = true;
    while (true) {
      if (first_14296) {
        first_14296 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, _M0FP36vectie14moontown_2dweb6bridge3get(v_keys, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
        break;
      }
      const v_next = _M0FP36vectie14moontown_2dweb6bridge3get(v_keys, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_time, _M0FP36vectie14moontown_2dweb6bridge3get(v_next, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "<=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
        return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(v_last, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge3get(v_next, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_time, _M0FP36vectie14moontown_2dweb6bridge3get(v_last, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_next, _M0FP36vectie14moontown_2dweb6bridge4text(0))])]);
      }
      v_last = v_next;
      v_last;
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge3get(v_last, _M0FP36vectie14moontown_2dweb6bridge4text(1));
  };
  const v_track = _p$50;
  const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(17);
  const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$51]);
  const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(17);
  const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge4list([5.4, _p$52]);
  const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(10);
  const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge4list([9, _p$53]);
  const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(10);
  const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge4list([10.7, _p$54]);
  const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.5);
  const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge4list([13.4, _p$55]);
  const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
  const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge4list([15, _p$56]);
  const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.7);
  const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge4list([16.6, _p$57]);
  const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.7);
  const v_travel = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$77, _tmp$78, _tmp$79, _tmp$80, _tmp$81, _tmp$82, _tmp$83, _M0FP36vectie14moontown_2dweb6bridge4list([18, _p$58]), _M0FP36vectie14moontown_2dweb6bridge4list([27, 8]), _M0FP36vectie14moontown_2dweb6bridge4list([28, 8]), _M0FP36vectie14moontown_2dweb6bridge4list([29.7, 10]), _M0FP36vectie14moontown_2dweb6bridge4list([32.5, 10]), _M0FP36vectie14moontown_2dweb6bridge4list([36, 15.7]), _M0FP36vectie14moontown_2dweb6bridge4list([38.4, 19.5]), _M0FP36vectie14moontown_2dweb6bridge4list([43.7, 19.5]), _M0FP36vectie14moontown_2dweb6bridge4list([47.2, 22.45])]);
  const v_height = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 1.02]), _M0FP36vectie14moontown_2dweb6bridge4list([9, 1.02]), _M0FP36vectie14moontown_2dweb6bridge4list([10.7, v_running_datum]), _M0FP36vectie14moontown_2dweb6bridge4list([16.6, v_running_datum]), _M0FP36vectie14moontown_2dweb6bridge4list([18, 1.09]), _M0FP36vectie14moontown_2dweb6bridge4list([30, 1.09]), _M0FP36vectie14moontown_2dweb6bridge4list([32.5, v_running_datum])]);
  const _p$59 = (v_parent, v_x, v_y, v_z) => {
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$60, 0.34]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$84 = 0;
    while (true) {
      const _ = _tmp$84;
      if (_ < _bind$2) {
        const item_10299 = _bind$3[_];
        const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$61, 0.23]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$85 = 0;
        while (true) {
          const _$2 = _tmp$85;
          if (_$2 < _bind$5) {
            const item_10334 = _bind$6[_$2];
            const _p$62 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_parent, _p$62, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_10299), v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, item_10334), 0.095, 0.055]);
            _tmp$85 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$84 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  const v_fasteners = _p$59;
  const _p$60 = (v_parent) => {
    const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "SERIAL");
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(17);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_parent, _tmp$84, _p$61, 0.98, _p$62]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_body, "userData"), "serial", _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "SERIAL"));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "hoistFloor"), [v_body, 0, 1.42, 0.19, 0.8, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "dark"), "color"), "getHex", [])]);
    const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "hoistFloor");
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [v_body, _p$63, 1.3, 0.1, 0.74, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "bench"), "color"), "getHex", [])]);
    const v_mechanics = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildTrolleyMechanics"), [v_body]);
    const _p$64 = "Control assembly";
    const v_control = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_body, _p$64]);
    const _p$65 = "navy";
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_control, _p$65, 0.43, 0.15, _p$66, 0.23, 0.2, 0.21]);
    const _p$67 = "amber";
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_control, _p$67, 0.43, 0.29, _p$68, 0.073, 0.045, 0.09]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fasteners, [v_control, 0.38, 0.317, 0]);
    const v_housing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "buildTrolleyCover"), [v_body]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_serial_plate, [v_housing, _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "SERIAL")]);
    const _p$69 = "amber";
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    const v_lamp = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_housing, _p$69, _p$70, 0.32, 0.26, 0.1, 0.12]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "body", _1: v_body }, { _0: "mechanics", _1: v_mechanics }, { _0: "control", _1: v_control }, { _0: "housing", _1: v_housing }, { _0: "lamp", _1: v_lamp }], 5));
  };
  const v_make_trolley = _p$60;
  const _p$61 = (v_parent) => {
    const _p$62 = "Shock-isolated cart";
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.7);
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_node = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_parent, _p$62, _p$63, 0, _p$64]);
    const v_wheels = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$65 = "teal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_node, _p$65, 0, 0.46, 0, 2.45, 0.22, 1.38]);
    const _p$66 = "foam";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_node, _p$66, 0, 0.61, 0, 2.32, 0.12, 1.24]);
    const _p$67 = "bench";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_node, _p$67, 0, 0.77, 0, 1.55, 0.13, 0.81]);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.87);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$68, 0.87]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$84 = 0;
    while (true) {
      const _ = _tmp$84;
      if (_ < _bind$2) {
        const item_12040 = _bind$3[_];
        const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$69, 0.61]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$85 = 0;
        while (true) {
          const _$2 = _tmp$85;
          if (_$2 < _bind$5) {
            const item_12074 = _bind$6[_$2];
            const _p$70 = "rubber";
            const v_wheel = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_node, _p$70, item_12040, 0.23, item_12074, 0.39, 0.16]);
            const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge3get(v_wheel, "rotation");
            const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$86, "x", _p$71);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_wheels, "push", [v_wheel]);
            _tmp$85 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$84 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$69, 0, 0.86]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$85 = 0;
    while (true) {
      const _ = _tmp$85;
      if (_ < _bind$5) {
        const item_12231 = _bind$6[_];
        const _p$70 = "amber";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_node, _p$70, item_12231, 0.52, 0.72, 0.16, 0.083, 0.036]);
        _tmp$85 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "node", _1: v_node }, { _0: "wheels", _1: v_wheels }], 2));
  };
  const v_cart = _p$61;
  const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
  const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$62]);
  const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
  const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge4list([38.55, _p$63]);
  const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.515);
  const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge4list([40.8, _p$64]);
  const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.515);
  const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge4list([41.55, _p$65]);
  const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
  const v_extension = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$84, _tmp$85, _tmp$86, _tmp$87, _M0FP36vectie14moontown_2dweb6bridge4list([43.45, _p$66])]);
  const _p$67 = (v_scene) => {
    const v_vehicle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_foup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_test_lift = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lift = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_beacon = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_teaching_jig = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_actors = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_body = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_mechanics = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_control = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_housing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lamp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_stages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_settle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_checks = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_animate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$68 = (v_t, v_active) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_body.val, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_track, [v_t, v_travel]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_body.val, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_track, [v_t, v_height]));
      const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "drive"), "position");
      const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.75);
      const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$69);
      const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 0.25, 1.45]));
      const _p$71 = _tmp$89 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$70);
      const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge6number(0.73);
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 0.75, 2.1]));
      const _p$73 = _tmp$90 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$72);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$88, "set", [_p$71, _p$73, 0]);
      const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "motor"), "position");
      const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
      const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 1.15, 2.65]));
      const _p$75 = _tmp$92 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$74);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$91, "z", _p$75);
      const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "hoist"), "position");
      const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
      const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 2.2, 3.6]));
      const _p$77 = _tmp$94 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$76);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$93, "z", _p$77);
      const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge3get(v_control.val, "position");
      const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 1.9, 3.2]));
      const _p$79 = _tmp$96 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$78);
      const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge6number(0.53);
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 2.15, 3.4]));
      const _p$81 = _tmp$97 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$80);
      const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 2.1, 3.5]));
      const _p$83 = _tmp$98 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$82);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$95, "set", [_p$79, _p$81, _p$83]);
      const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge3get(v_housing.val, "position");
      const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge6number(0.99);
      const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 3.3, 5.3]));
      const _p$85 = _tmp$100 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$84);
      const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
      const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 3.65, 5.4]));
      const _p$87 = _tmp$101 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$86);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$99, "set", [0, _p$85, _p$87]);
      const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_track, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "clamp", [v_t, 10.7, 18]), v_travel])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_track, [10.7, v_travel]));
      const v_test_distance = _p$88;
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_track, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_t, 32.5]), v_travel])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_track, [32.5, v_travel]));
      const v_rail_distance = _p$89;
      let v_taught;
      const _p$90 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_active, 6, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$90)) {
        const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge3get(v_checks.val, "prior");
        const _p$91 = "装载口示教";
        v_taught = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$102, "get", [_p$91]), "adjustment"), () => 0);
      } else {
        v_taught = 0;
      }
      const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge6number(v_taught);
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 41.1, 41.55])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 41.55, 43.45]));
      const _p$92 = _tmp$102 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$91);
      const v_correction = _p$92;
      const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "setTrolleyMotion");
      const _tmp$104 = v_mechanics.val;
      const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_test_distance, v_rail_distance));
      const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$93) / _M0FP36vectie14moontown_2dweb6bridge6number(0.118);
      const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_track, [v_t, v_extension]));
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$95) - _M0FP36vectie14moontown_2dweb6bridge6number(v_correction);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$103, [_tmp$104, _p$94, _p$96, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 40.8, 41.55])]);
      const _tmp$105 = v_lamp.val;
      let _tmp$106;
      const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 16.6, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$97)) {
        _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "green");
      } else {
        _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "amber");
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$105, "material", _tmp$106);
      const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_vehicle.val, "node"), "position");
      const _tmp$108 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils");
      const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.7);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$107, "x", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$108, "lerp", [_p$98, 8, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_t, 18, 27])]));
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge3get(v_vehicle.val, "wheels"));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$109 = 0;
      while (true) {
        const _ = _tmp$109;
        if (_ < _bind$2) {
          const item_19953 = _bind$3[_];
          const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge3get(item_19953, "rotation");
          const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_vehicle.val, "node"), "position"), "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(5.12);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$110, "y", _p$99);
          _tmp$109 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_test_lift.val, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_track, [v_t, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.7]), _M0FP36vectie14moontown_2dweb6bridge4list([9, 0.7]), _M0FP36vectie14moontown_2dweb6bridge4list([10.7, 2.51]), _M0FP36vectie14moontown_2dweb6bridge4list([12.6, 2.51]), _M0FP36vectie14moontown_2dweb6bridge4list([13.8, 0.7])])]));
      const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge3get(v_lift.val, "position");
      let _tmp$111;
      const _p$99 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 30, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$99)) {
        _tmp$111 = 0.71;
      } else {
        const _p$100 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 32.5, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$100)) {
          const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_body.val, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
          _tmp$111 = _p$101;
        } else {
          _tmp$111 = 2.49;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$110, "y", _tmp$111);
      const _tmp$112 = v_teaching_jig.val;
      const _p$100 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_active, 6);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$112, "visible", _p$100);
      const _tmp$113 = v_foup.val;
      const _p$101 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_active, 6);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$113, "visible", _p$101);
      const _p$102 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 41.55, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$102)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_foup.val, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_body.val, "position"), "x"));
        const _tmp$114 = _M0FP36vectie14moontown_2dweb6bridge3get(v_foup.val, "position");
        const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_body.val, "position"), "y"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "hook"), "position"), "y"))) - _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$114, "y", _p$103);
      } else {
        const _tmp$114 = _M0FP36vectie14moontown_2dweb6bridge3get(v_foup.val, "position");
        const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$114, "set", [19.5, 0.934, _p$103]);
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_actors.val);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$114 = 0;
      while (true) {
        const _ = _tmp$114;
        if (_ < _bind$5) {
          const item_20422 = _bind$6[_];
          const _tmp$115 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_active)), "staff");
          const _tmp$116 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_active)), "kind");
          const _p$103 = "transport";
          const _p$104 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$116, _p$103);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate_agent, [item_20422, v_t, _tmp$115, _p$104]);
          _tmp$114 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_settle.val = _p$68;
    const _p$69 = (v_time) => {
      const v_reading = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_requested = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "clamp", [v_time, 0, v__d_u_r_a_t_i_o_n]);
      const v_failure = _M0FP36vectie14moontown_2dweb6bridge4call(v_checks.val, "evaluate", [v_requested]);
      const _p$70 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_failure, 0, ">=");
      const v_blocked = _p$70;
      const v_t = _M0FP36vectie14moontown_2dweb6bridge5truth(v_blocked) ? _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_failure)), "checkAt") : v_requested;
      let v_stage;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_blocked)) {
        v_stage = v_failure;
      } else {
        const _tmp$88 = v_stages.val;
        const _p$71 = (v_step) => {
          const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "start"), ">=");
          return _p$72;
        };
        v_stage = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$88, "findLastIndex", [_p$71]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_settle.val, [v_t, v_stage]);
      v_reading.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_checks.val, "reading", [v_stage]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_beacon.val, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_reading.val) ? (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_reading.val, "passed")) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "green") : _M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "red")) : _M0FP36vectie14moontown_2dweb6bridge3get(v_paint, "amber"));
      const _p$71 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, v__d_u_r_a_t_i_o_n, ">=");
      const v_complete = _p$71;
      const _tmp$88 = { _0: "stage", _1: v_stage };
      const _tmp$89 = { _0: "time", _1: v_t };
      const _tmp$90 = { _0: "blocked", _1: v_blocked };
      const _tmp$91 = { _0: "reading", _1: v_reading.val };
      const _tmp$92 = { _0: "completed", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(v_complete) ? _M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, "length") : v_stage };
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 41.55, ">=");
      const _tmp$93 = { _0: "loaded", _1: _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$72, () => {
        const _p$73 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_blocked);
        return _p$73;
      }) };
      let _tmp$94;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_blocked)) {
        const _p$73 = "未通过 · 天车留在工位";
        _tmp$94 = _p$73;
      } else {
        _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$88, _tmp$89, _tmp$90, _tmp$91, _tmp$92, _tmp$93, { _0: "status", _1: _tmp$94 }], 7));
    };
    v_animate.val = _p$69;
    const _p$70 = "ST-01 manufacturing workshop";
    const v_stage_root = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_scene, _p$70]);
    const _p$71 = "Architecture source";
    const v_architecture = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_stage_root, _p$71]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_hall, [v_architecture]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assemble_set, [v_architecture]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_test_set, [v_architecture]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_shipping_set, [v_architecture]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_installation_set, [v_architecture]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_receiving_set, [v_architecture]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_architecture, [v_architecture, v_stage_root]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_architecture, "removeFromParent", []);
    const _p$72 = "Workshop activity";
    const v_moving = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_stage_root, _p$72]);
    const v_trolley = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_trolley, [v_moving]);
    v_vehicle.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cart, [v_moving]);
    v_foup.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_first_box, [v_moving]);
    const _p$73 = "Test lift";
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(10);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    v_test_lift.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_moving, _p$73, _p$74, 0.7, _p$75]);
    const _tmp$88 = v_test_lift.val;
    const _p$76 = "amber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$88, _p$76, 0, 0, 0, 1.54, 0.13, 1.05]);
    const _p$77 = "Install lift";
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    v_lift.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_moving, _p$77, 10, 0.55, _p$78]);
    const _tmp$89 = v_lift.val;
    const _p$79 = "amber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$89, _p$79, 0, 0, 0, 1.7, 0.13, 1.12]);
    const _tmp$90 = v_lift.val;
    const _p$80 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$90, _p$80, 0, 0.095, 0, 1.51, 0.058, 0.84]);
    const _p$81 = "amber";
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(8.1);
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.5);
    v_beacon.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc, [v_moving, _p$81, _p$82, 1.47, _p$83, 0.16, 0.16]);
    const _p$84 = "Short rail reference mark";
    const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(6.5);
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_rail_datum = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_moving, _p$84, _p$85, v_running_datum, _p$86]);
    const _p$87 = "amber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rail_datum, _p$87, 0, 0.31, 0.545, 0.072, 0.162, 0.069]);
    const _p$88 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_rail_datum, _p$88, 0, 0.64, 0.545, 0.061, 0.6, 0.061]);
    const _p$89 = "Loaded braking position datum";
    const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_dispatch_datum = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_moving, _p$89, 22.45, v_running_datum, _p$90]);
    const _p$91 = "green";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_dispatch_datum, _p$91, 0, 0.34, 0.545, 0.07, 0.155, 0.085]);
    const _p$92 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [v_dispatch_datum, _p$92, 0, 0.62, 0.545, 0.065, 0.5, 0.065]);
    const _p$93 = "Independent load port teaching target";
    const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    v_teaching_jig.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group, [v_moving, _p$93, 19.5, 1.334, _p$94]);
    const _tmp$91 = v_teaching_jig.val;
    const _p$95 = "dark";
    const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$91, _p$95, 0, _p$96, 0, 0.7, 0.1, 0.72]);
    const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$97, 0.37]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$92 = 0;
    while (true) {
      const _ = _tmp$92;
      if (_ < _bind$2) {
        const item_16271 = _bind$3[_];
        const _tmp$93 = v_teaching_jig.val;
        const _p$98 = "steel";
        const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$93, _p$98, item_16271, _p$99, 0, 0.12, 0.49, 0.14]);
        const _tmp$94 = v_teaching_jig.val;
        const _p$100 = "copper";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$94, _p$100, item_16271, 0, 0, 0.13, 0.063, 0.47]);
        _tmp$92 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$93 = v_teaching_jig.val;
    const _p$98 = "glass";
    const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box, [_tmp$93, _p$98, 0, _p$99, 0, 0.45, 0.025, 0.32]);
    const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(16.2);
    const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_agent, [v_moving, 0, _p$100, _p$101, 4757896]);
    const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(7.8);
    const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.98);
    const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_agent, [v_moving, 1, _p$102, _p$103, 6388923]);
    const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_agent, [v_moving, 2, 3.7, _p$104, 13137740]);
    const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.92);
    const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_agent, [v_moving, 3, 10.75, _p$105, 5406382]);
    const _p$106 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    v_actors.val = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$94, _tmp$95, _tmp$96, _tmp$97, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_agent, [v_moving, 4, 18.65, _p$106, 4955537])]);
    v_body.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_trolley, "body");
    v_mechanics.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_trolley, "mechanics");
    v_control.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_trolley, "control");
    v_housing.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_trolley, "housing");
    v_lamp.val = _M0FP36vectie14moontown_2dweb6bridge3get(v_trolley, "lamp");
    const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge3get(v_stage_root, "children");
    const _p$107 = (v_part) => _M0FP36vectie14moontown_2dweb6bridge3get(v_part, "isInstancedMesh");
    const v_slab = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$98, "filter", [_p$107]);
    const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Raycaster");
    const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
    const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_ray = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$99, [_tmp$100, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$101, [0, _p$108, 0]), 0.01, 0.22]);
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    const v_datum = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3"), []);
    const _tmp$102 = v_foup.val;
    const _p$109 = "First FOUP lifting flange";
    const v_flange = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$102, "getObjectByName", [_p$109]);
    const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "jaws");
    const _p$110 = (v_jaw) => {
      const _p$111 = "Jaw flange contact pad";
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_jaw, "getObjectByName", [_p$111]);
    };
    const v_contact_pads = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$103, "map", [_p$110]);
    const _p$111 = () => {
      const _p$112 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const v_flange_y = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_flange, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_datum, "set", [0, _p$112, 0])]), "y");
      const _tmp$104 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$113 = (v_pad) => {
        const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_pad, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sample, "set", [0, 0.5, 0])]), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_flange_y);
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$106, "abs", [_p$114]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$104, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$105, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_contact_pads, "map", [_p$113])])]));
    };
    const v_flange_gap = _p$111;
    const _p$112 = "停车偏差";
    const _tmp$104 = { _0: "metric", _1: _p$112 };
    const _p$113 = () => {
      const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_body.val, "position"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rail_datum, "position"), "x"));
      const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$106, "abs", [_p$114]);
      const _tmp$108 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$115 = -_M0FP36vectie14moontown_2dweb6bridge6number(10);
      const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "encoder"), "rotation"), "z")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.059);
      const _p$117 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$115, _p$116)) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rail_datum, "position"), "x"));
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$105, "max", [_tmp$107, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$108, "abs", [_p$117])]);
    };
    const _tmp$105 = { _0: "measure", _1: _p$113 };
    const _p$114 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_rail_datum, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_rail_datum, "position"), "x"), 0.09));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$106 = { _0: "2", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$104, _tmp$105, { _0: "fault", _1: _p$114 }], 3)) };
    const _p$115 = "轮轨最大间隙偏差";
    const _tmp$107 = { _0: "metric", _1: _p$115 };
    const _tmp$108 = { _0: "samples", _1: _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.25, 0.5, 0.75, 1]) };
    const _p$116 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_stage_root, "updateMatrixWorld", [true]);
      const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$111 = _M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "wheels");
      const _p$117 = (v_wheel) => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_wheel, "getWorldPosition", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_ray, "ray"), "origin")]);
        const v_hit = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_ray, "intersectObjects", [v_slab, false]), _M0FP36vectie14moontown_2dweb6bridge4text(0));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_hit)) {
          const _tmp$112 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_hit, "distance")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.118);
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$112, "abs", [_p$118]);
        } else {
          return _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
        }
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$109, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$110, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$111, "map", [_p$117])])]));
    };
    const _tmp$109 = { _0: "measure", _1: _p$116 };
    const _p$117 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "wheels"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "wheels"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position"), "y"), 0.055));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$110 = { _0: "3", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$107, _tmp$108, _tmp$109, { _0: "fault", _1: _p$117 }], 4)) };
    const _p$118 = "抓具定位偏差";
    const _tmp$111 = { _0: "metric", _1: _p$118 };
    const _p$119 = () => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "hook"), "getWorldPosition", [v_sample]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge4call(v_teaching_jig.val, "getWorldPosition", [v_datum])]);
    const _tmp$112 = { _0: "measure", _1: _p$119 };
    const _p$120 = () => {
      const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(v_teaching_jig.val, "getWorldPosition", [v_datum]), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_mechanics.val, "hook"), "getWorldPosition", [v_sample]), "y"));
      return _p$121;
    };
    const _tmp$113 = { _0: "calibration", _1: _p$120 };
    const _p$121 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_teaching_jig.val, "position"), "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_teaching_jig.val, "position"), "z"), 0.09));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$114 = { _0: "6", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$111, _tmp$112, _tmp$113, { _0: "fault", _1: _p$121 }], 4)) };
    const _p$122 = "夹爪与法兰间隙";
    const _tmp$115 = { _0: "metric", _1: _p$122 };
    const _tmp$116 = { _0: "measure", _1: v_flange_gap };
    const _p$123 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_flange, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_flange, "position"), "y"), 0.055));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$117 = { _0: "7", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$115, _tmp$116, { _0: "fault", _1: _p$123 }], 3)) };
    const _p$124 = "带载保持与停车最大偏差";
    const _tmp$118 = { _0: "metric", _1: _p$124 };
    const _tmp$119 = { _0: "samples", _1: _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.35, 0.7, 0.9, 1]) };
    const _p$125 = (_v__, arg_1) => {
      const v_phase = _M0FP36vectie14moontown_2dweb6bridge3get(arg_1, "phase");
      const _tmp$120 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flange_gap, []);
      const _tmp$122 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$126 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_foup.val, "position"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_body.val, "position"), "x"));
      const _tmp$123 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$122, "abs", [_p$126]);
      let _tmp$124;
      const _p$127 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$127)) {
        const _tmp$125 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_body.val, "position"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_dispatch_datum, "position"), "x"));
        _tmp$124 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$125, "abs", [_p$128]);
      } else {
        _tmp$124 = 0;
      }
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$120, "max", [_tmp$121, _tmp$123, _tmp$124]);
    };
    const _tmp$120 = { _0: "measure", _1: _p$125 };
    const _p$126 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge3get(v_dispatch_datum, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_dispatch_datum, "position"), "x"), 0.09));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_measurements = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$106, _tmp$110, _tmp$114, _tmp$117, { _0: "8", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$118, _tmp$119, _tmp$120, { _0: "fault", _1: _p$126 }], 4)) }], 5));
    const _p$127 = (v_step, v_index) => {
      const object_18609 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_18609, v_step]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_18609, _M0FP36vectie14moontown_2dweb6bridge3get(v_measurements, _M0FP36vectie14moontown_2dweb6bridge4text(v_index))]);
      const _p$128 = "模型单位";
      _M0FP36vectie14moontown_2dweb6bridge3put(object_18609, "unit", _p$128);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_18609, "limit", 0.025);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_18609, "previewAt", _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "previewAt"), () => _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "checkAt")));
      const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "Vector3");
      const _tmp$122 = _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "x");
      const _p$129 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_18609, "position", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$121, [_tmp$122, 1.64, _p$129]));
      return object_18609;
    };
    v_stages.val = _M0FP36vectie14moontown_2dweb6bridge4call(v__s_t_a_g_e_s, "map", [_p$127]);
    const _tmp$121 = v_stages.val;
    const _p$128 = (v_time, v_index, v_phase) => {
      let v_sample_time;
      const _p$129 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_phase, _M0FP36vectie14moontown_2dweb6bridge7missing);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$129)) {
        v_sample_time = v_time;
      } else {
        v_sample_time = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "start"), v_time, v_phase]);
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_settle.val, [v_sample_time, v_index]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_checks.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_checkpoint_results, [_tmp$121, _p$128, _M0FP36vectie14moontown_2dweb6bridge7missing, v_stage_root]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_animate.val, [0]);
    const _tmp$122 = { _0: "serial", _1: _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "SERIAL") };
    const _tmp$123 = { _0: "stages", _1: v_stages.val };
    const _tmp$124 = { _0: "duration", _1: v__d_u_r_a_t_i_o_n };
    const _tmp$125 = { _0: "animate", _1: v_animate.val };
    const _tmp$126 = { _0: "references", _1: v__s_t__r_e_f_e_r_e_n_c_e_s };
    const _tmp$127 = { _0: "injectFault", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_checks.val, "injectFault") };
    const _tmp$128 = { _0: "repairFault", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_checks.val, "repairFault") };
    const _p$129 = (v_time, v_index) => {
      const v_step = _M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      const v_end = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge3get(v_step, "checkAt"), () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_stages.val, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1))), "start")), () => v__d_u_r_a_t_i_o_n);
      const _tmp$129 = { _0: "index", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "chapter") };
      let _tmp$130;
      const _tmp$131 = _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "kind");
      const _p$130 = "assembly";
      const _p$131 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$131, _p$130);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$131)) {
        const _p$132 = "assemble";
        _tmp$130 = _p$132;
      } else {
        const _p$132 = "run";
        _tmp$130 = _p$132;
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$129, { _0: "mode", _1: _tmp$130 }, { _0: "phase", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_time, _M0FP36vectie14moontown_2dweb6bridge3get(v_step, "start"), v_end]) }], 3));
    };
    const _tmp$129 = { _0: "inspectionAt", _1: _p$129 };
    const _tmp$130 = { _0: "trolley", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_trolley, "body") };
    const _tmp$131 = { _0: "foup", _1: v_foup.val };
    const _tmp$132 = v_actors.val;
    const _p$130 = (v_actor) => _M0FP36vectie14moontown_2dweb6bridge3get(v_actor, "root");
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$122, _tmp$123, _tmp$124, _tmp$125, _tmp$126, _tmp$127, _tmp$128, _tmp$129, _tmp$130, _tmp$131, { _0: "agents", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$132, "map", [_p$130]) }], 11));
  };
  const v_build_workshop = _p$67;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildWorkshop", _1: v_build_workshop }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb37equipment__manufacturing__trolley__js10initialize({"Rend": townImport0, "buildSpectraCarrier": townImport1["buildSpectraCarrier"], "buildTrolleyCover": townImport1["buildTrolleyCover"], "buildTrolleyMechanics": townImport1["buildTrolleyMechanics"], "hoistFloor": townImport1["hoistFloor"], "setTrolleyMotion": townImport1["setTrolleyMotion"], "SERIAL": townImport1["trolleySerial"], "workshopTools": townImport2["workshopTools"]});
export const buildWorkshop = townModule["buildWorkshop"];
