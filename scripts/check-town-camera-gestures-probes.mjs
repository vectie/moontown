// Generated from src/ui/town-web/check_town_camera_gestures_probes_mjs/module.mbt by scripts/build-web.mbtx
export function probe0(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe0"](...args);
}
export function probe1(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe1"](...args);
}
export function probe2(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe2"](...args);
}
export function probe3(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe3"](...args);
}
export function probe4(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe4"](...args);
}
export function probe5(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe5"](...args);
}
export function probe6(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe6"](...args);
}
export function probe7(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe7"](...args);
}
export function probe8(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe8"](...args);
}
export function probe9(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe9"](...args);
}
export function probe10(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe10"](...args);
}
export function probe11(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe11"](...args);
}
export function probe12(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe12"](...args);
}
export function probe13(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe13"](...args);
}
export function probe14(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe14"](...args);
}
export function probe15(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe15"](...args);
}
export function probe16(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe16"](...args);
}
export function probe17(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe17"](...args);
}
export function probe18(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe18"](...args);
}
export function probe19(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe19"](...args);
}
export function probe20(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe20"](...args);
}
export function probe21(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe21"](...args);
}
export function probe22(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe22"](...args);
}
export function probe23(...args) {
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi(self, key);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value17set__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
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
function _M0FP36vectie14moontown_2dweb6bridge10method__if(target, name, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(target, name)) ? _M0FP36vectie14moontown_2dweb6bridge4call(target, name, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize(_bindings) {
  const _p = () => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$2 = "#energy-valley-canvas";
    return _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$2]), "dataset"), "townTool");
  });
  const v_probe0 = _p;
  const _p$2 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$3 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$3]), "textContent");
    const _p$4 = "国贤";
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$4]), () => {
      const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$5;
    });
  };
  const v_probe1 = _p$2;
  const _p$3 = () => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z")]);
  };
  const v_probe2 = _p$3;
  const _p$4 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$5 = "#energy-valley-canvas";
    const v_canvas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$5]);
    const v_v = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("globalThis"), "__townDisplay"), "forCanvas", [v_canvas]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "h"), _M0FP36vectie14moontown_2dweb6bridge3get(v_canvas, "clientHeight"));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$6, () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "shear"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_v, "offset"), 0);
      return _p$7;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [32, 16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "screenY", [0, 0]));
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, 16);
      return _p$8;
    }), () => {
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(v_v, "localY", [32, 16]), 16);
      return _p$7;
    });
  };
  const v_probe3 = _p$4;
  const _p$5 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$8 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$7);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "abs", [_p$8]), 0.005, "<");
    return _p$9;
  };
  const v_probe4 = _p$5;
  const _p$6 = (v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z");
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp, _p$7, "<");
    return _p$8;
  };
  const v_probe5 = _p$6;
  const _p$7 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$8 = ".town-landmark-inspector h2";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$8]), "textContent");
    const _p$9 = "机器人";
    return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "includes", [_p$9]);
  };
  const v_probe6 = _p$7;
  const _p$8 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("location"), "href")]), "searchParams");
    const _p$9 = "district";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$9]);
    const _p$10 = "vision";
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$2, _p$10);
    return _p$11;
  };
  const v_probe7 = _p$8;
  const _p$9 = (v_z) => {
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, "<");
    return _p$10;
  };
  const v_probe8 = _p$9;
  const _p$10 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$11 = "energy-valley-canvas";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$11]), "ownerDocument");
    const _p$12 = ".town-project-picker";
    const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "querySelector", [_p$12]), "hidden"));
    return _p$13;
  };
  const v_probe9 = _p$10;
  const _p$11 = (v_state) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$12, () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$13;
    }), () => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_state, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$13;
    });
  };
  const v_probe10 = _p$11;
  const _p$12 = (v_c) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$13 = "energy-valley-canvas";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_c, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$13]));
    return _p$14;
  };
  const v_probe11 = _p$12;
  const _p$13 = (v_z) => {
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "z"), v_z, ">");
    return _p$14;
  };
  const v_probe12 = _p$13;
  const _p$14 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("URL"), [_M0FP36vectie14moontown_2dweb6bridge6global("location")]), "searchParams");
    const _p$15 = "landmarks";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "get", [_p$15]), v_u);
    return _p$16;
  };
  const v_probe13 = _p$14;
  const _p$15 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$16 = "street-overview";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "getElementById", [_p$16]);
    const _p$17 = "aria-pressed";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "getAttribute", [_p$17]);
    const _p$18 = "true";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$3, _p$18);
    return _p$19;
  };
  const v_probe14 = _p$15;
  const _p$16 = () => {
    const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
    return _p$17;
  };
  const v_probe15 = _p$16;
  const _p$17 = (v_u) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$18 = "select[aria-label=\"未来中心楼栋\"]";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$18]), "value"), v_u);
    return _p$19;
  };
  const v_probe16 = _p$17;
  const _p$18 = (v_v) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "x"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$19, () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "y"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
      return _p$20;
    }), () => {
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), _M0FP36vectie14moontown_2dweb6bridge3get(v_v, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
      return _p$20;
    });
  };
  const v_probe17 = _p$18;
  const _p$19 = (v_z) => {
    const v_c = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "z"), v_z, "<");
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$20, () => {
      const _p$21 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_c, "streetTransition"));
      return _p$21;
    });
  };
  const v_probe18 = _p$19;
  const _p$20 = () => _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument", true);
  const v_probe19 = _p$20;
  const _p$21 = () => _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "spatialHistoryDocument");
  const v_probe20 = _p$21;
  const _p$22 = () => _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__townLandmarkPainter"), "districtReady", []);
  const v_probe21 = _p$22;
  const _p$23 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("document");
    const _p$24 = "#street-cafe";
    const v_b = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "querySelector", [_p$24]);
    const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "getBoundingClientRect", []);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width"), () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("document");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "x");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "width")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$25);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(v_r, "y");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(v_r, "height")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "contains", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "elementFromPoint", [_tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$26)])]);
    }), () => {
      const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("window"), "__moontownGoldenValleyCamera"), "streetTransition"));
      return _p$25;
    });
  };
  const v_probe22 = _p$23;
  const _p$24 = () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetVisit");
    const _p$25 = "cafe";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp, _p$25);
    return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$26, () => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("document"), "documentElement"), "dataset"), "streetMemories");
      const _p$27 = ",";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$2, "split", [_p$27]);
      const _p$28 = "cafe";
      return _M0FP36vectie14moontown_2dweb6bridge10method__if(_tmp$3, "includes", [_p$28]);
    });
  };
  const v_probe23 = _p$24;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "probe0", _1: v_probe0 }, { _0: "probe1", _1: v_probe1 }, { _0: "probe2", _1: v_probe2 }, { _0: "probe3", _1: v_probe3 }, { _0: "probe4", _1: v_probe4 }, { _0: "probe5", _1: v_probe5 }, { _0: "probe6", _1: v_probe6 }, { _0: "probe7", _1: v_probe7 }, { _0: "probe8", _1: v_probe8 }, { _0: "probe9", _1: v_probe9 }, { _0: "probe10", _1: v_probe10 }, { _0: "probe11", _1: v_probe11 }, { _0: "probe12", _1: v_probe12 }, { _0: "probe13", _1: v_probe13 }, { _0: "probe14", _1: v_probe14 }, { _0: "probe15", _1: v_probe15 }, { _0: "probe16", _1: v_probe16 }, { _0: "probe17", _1: v_probe17 }, { _0: "probe18", _1: v_probe18 }, { _0: "probe19", _1: v_probe19 }, { _0: "probe20", _1: v_probe20 }, { _0: "probe21", _1: v_probe21 }, { _0: "probe22", _1: v_probe22 }, { _0: "probe23", _1: v_probe23 }], 24));
}

return _M0FP36vectie14moontown_2dweb42check__town__camera__gestures__probes__mjs10initialize({})["probe23"](...args);
}
