// Generated from src/ui/town-web/pack_candidate_sources_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(item, "call")) ? "function" : "object";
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
function _M0FP36vectie14moontown_2dweb28pack__candidate__sources__js10initialize(_bindings) {
  const v_text = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ref = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_subject_key = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_capture_subject = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_assert_current_sources = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_source_context = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_attach_source_context = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_serialize_candidate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_projection, v_subject) => {
    const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_projection);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$2, () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_projection, "pack_id"), 256]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_projection, "product_id"), 256]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_projection, "version"), 100]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_projection, "generated_at"), 100]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_subject);
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ref.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "subject_ref")]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "title"), 4096]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "summary"), 16384]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "schema_id"), 256]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "lifecycle_state"), 256]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "evidence_refs")]));
      return _p$3;
    }), () => {
      const _p$3 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "evidence_refs"), "length"), 100, ">");
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "evidence_refs"), "every", [v_ref.val]));
      return _p$3;
    }), () => {
      const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), [_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "evidence_refs")]), "size"), _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "evidence_refs"), "length"));
      return _p$3;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$3 = "This projected subject has missing or oversized source information.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$3]));
    }
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pack_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_projection, "pack_id") }, { _0: "product_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_projection, "product_id") }, { _0: "pack_version", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_projection, "version") }, { _0: "captured_generated_at", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_projection, "generated_at") }, { _0: "subject_ref", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "subject_ref") }, { _0: "schema_id", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "schema_id") }, { _0: "title", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "title") }, { _0: "summary", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "summary") }, { _0: "lifecycle_state", _1: _M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "lifecycle_state") }, { _0: "evidence_refs", _1: _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_subject, "evidence_refs")])])) }], 10));
  };
  v_capture_subject.val = _p;
  const _p$2 = (v_sources, v_state) => {
    const _p$3 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_sources]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$3, () => {
      const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, "length"));
      return _p$4;
    }), () => {
      const _p$4 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_sources, "length"), 12, ">");
      return _p$4;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$4 = "Select between one and twelve projected subjects.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$4]));
    }
    const v_keys = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Set"), []);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_sources);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_1777 = _bind$3[_];
        const v_projections = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const v_key = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_subject_key.val, [_M0FP36vectie14moontown_2dweb6bridge3get(item_1777, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_1777, "subject_ref")]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_keys, "has", [v_key]))) {
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$4 = "Duplicate selected subject.";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$4]));
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_keys, "add", [v_key]);
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "projections");
        const _p$4 = (v_item) => {
          const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_1777, "pack_id"));
          return _p$5;
        };
        v_projections.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "filter", [_p$4]);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "capabilities");
        const _p$5 = (v_item) => {
          const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_1777, "pack_id"));
          return _p$6;
        };
        const v_active = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "filter", [_p$5]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(v_state, "lifecycles");
        const _p$6 = (v_item) => {
          const _p$7 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "pack_id"), _M0FP36vectie14moontown_2dweb6bridge3get(item_1777, "pack_id"));
          return _p$7;
        };
        const v_lifecycle = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "filter", [_p$6]);
        const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_projections.val, "length"), 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
          const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_active, "length"), 1);
          return _p$8;
        }), () => {
          const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_lifecycle, "length"), 1);
          return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$8, () => {
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_lifecycle, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "stage");
            const _p$9 = "projecting";
            const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$5, _p$9);
            return _p$10;
          });
        }))) {
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$8 = "A selected source pack is unavailable or degraded. Reopen Pack layers and select current sources.";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$8]));
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_projections.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "subjects");
        const _p$8 = (v_item) => {
          const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_item, "subject_ref"), _M0FP36vectie14moontown_2dweb6bridge3get(item_1777, "subject_ref"));
          return _p$9;
        };
        const v_matches = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "filter", [_p$8]);
        const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_matches, "length"), 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$10 = "A selected source disappeared or is ambiguous. Select it again.";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$10]));
        }
        const v_current = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_capture_subject.val, [_M0FP36vectie14moontown_2dweb6bridge3get(v_projections.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3get(v_matches, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_current, "captured_generated_at", _M0FP36vectie14moontown_2dweb6bridge3get(item_1777, "captured_generated_at"));
        const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_current]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [item_1777]));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$11 = "Selected source content changed. Reopen Pack layers, reselect it and review your proposal.";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$11]));
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_assert_current_sources.val = _p$2;
  const _p$3 = (v_sources, v_connections, v_uncertainty) => {
    const _p$4 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [v_uncertainty, 2000]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$5 = "Describe contrary evidence, uncertainty, or an observable reason to reject the idea.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$5]));
    }
    const _p$5 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [v_connections]));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$5, () => {
      const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(v_connections, "length"), _M0FP36vectie14moontown_2dweb6bridge3get(v_sources, "length"));
      return _p$6;
    }), () => {
      const _p$6 = (v_value) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [v_value, 2000]);
      const _p$7 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_connections, "every", [_p$6]));
      return _p$7;
    }))) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$6 = "Explain how every selected subject contributes to the idea.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$6]));
    }
    const _p$6 = "moontown.source-linked-candidate.v1";
    const _tmp = { _0: "contract_id", _1: _p$6 };
    const _p$7 = "Operator-authored proposal; selected packs have not endorsed it.";
    const _tmp$2 = { _0: "authorship", _1: _p$7 };
    const _tmp$3 = { _0: "accepted_knowledge", _1: false };
    const _tmp$4 = { _0: "genuine_emergence_verified", _1: false };
    const _tmp$5 = { _0: "uncertainty", _1: v_uncertainty };
    const _p$8 = (v_source, v_index) => {
      const object_3806 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_3806, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb6bridge6global("structuredClone"), [v_source])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(object_3806, "connection", _M0FP36vectie14moontown_2dweb6bridge3get(v_connections, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)));
      return object_3806;
    };
    const v_context = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, _tmp$3, _tmp$4, _tmp$5, { _0: "sources", _1: _M0FP36vectie14moontown_2dweb6bridge4call(v_sources, "map", [_p$8]) }], 6));
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []), "encode", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_context])]), "length"), 131072, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$10 = "Source context exceeds 128 KiB. Select fewer or smaller subjects.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$10]));
    }
    return v_context;
  };
  v_source_context.val = _p$3;
  const _p$4 = (v_candidate, v_sources, v_connections, v_uncertainty) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(v_candidate, "domain_payload");
    const _p$5 = "moontown_source_context";
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "hasOwn", [_tmp$2, _p$5]))) {
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$6 = "The domain payload already contains the reserved moontown_source_context field.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$6]));
    }
    const v_context = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_source_context.val, [v_sources, v_connections, v_uncertainty]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Set");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$6 = (v_source) => _M0FP36vectie14moontown_2dweb6bridge3get(v_source, "evidence_refs");
    const v_refs = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sources, "flatMap", [_p$6])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge3get(v_candidate, "evidence_refs")])]))])])]));
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_refs, "length"), 200, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$7, () => {
      const _p$8 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_refs, "every", [v_ref.val]));
      return _p$8;
    }))) {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$8 = "Candidate evidence references must be unique safe workspace-relative paths, at most 200.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$8]));
    }
    const object_4635 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_4635, v_candidate]);
    const _p$8 = "research-evidence";
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4635, "claim_ceiling", _p$8);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4635, "evidence_refs", v_refs);
    const object_4728 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_4728, _M0FP36vectie14moontown_2dweb6bridge3get(v_candidate, "domain_payload")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4728, "moontown_source_context", v_context);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_4635, "domain_payload", object_4728);
    return object_4635;
  };
  v_attach_source_context.val = _p$4;
  const _p$5 = (v_candidate) => {
    const v_body = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [v_candidate]);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("TextEncoder"), []), "encode", [v_body]), "length"), v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t.val, ">");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
      const _p$7 = "Candidate exceeds the native 128 KiB request limit including source context and JSON overhead. Reduce the payload or select fewer sources.";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$7]));
    }
    return v_body;
  };
  v_serialize_candidate.val = _p$5;
  const _p$6 = (v_value, v_maximum) => {
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_value);
    const _p$8 = "string";
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$7, _p$8);
    return _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$9, () => _M0FP36vectie14moontown_2dweb6bridge4call(v_value, "trim", [])), () => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3get(v_value, "length"), v_maximum, "<=");
      return _p$10;
    });
  };
  v_text.val = _p$6;
  const _p$7 = (v_value) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_text.val, [v_value, 1024]), () => {
    const _p$8 = "/";
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_value, "startsWith", [_p$8]));
    return _p$9;
  }), () => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
    const _p$8 = "[\\\\\\x00-\\x20\\x7f]";
    const _p$9 = "";
    const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$8, _p$9]), "test", [v_value]));
    return _p$10;
  }), () => {
    const _p$8 = "/";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_value, "split", [_p$8]);
    const _p$9 = (v_part) => _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_part, () => {
      const _p$10 = ".";
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_part, _p$10);
      return _p$11;
    }), () => {
      const _p$10 = "..";
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_part, _p$10);
      return _p$11;
    });
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "every", [_p$9]);
  });
  v_ref.val = _p$7;
  const _p$8 = (v_pack_id, v_subject_ref) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("JSON"), "stringify", [_M0FP36vectie14moontown_2dweb6bridge4list([v_pack_id, v_subject_ref])]);
  v_subject_key.val = _p$8;
  const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(128) * _M0FP36vectie14moontown_2dweb6bridge6number(1024);
  v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t.val = _p$9;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "subjectKey", _1: v_subject_key.val }, { _0: "captureSubject", _1: v_capture_subject.val }, { _0: "assertCurrentSources", _1: v_assert_current_sources.val }, { _0: "sourceContext", _1: v_source_context.val }, { _0: "attachSourceContext", _1: v_attach_source_context.val }, { _0: "CANDIDATE_BODY_LIMIT", _1: v__c_a_n_d_i_d_a_t_e__b_o_d_y__l_i_m_i_t.val }, { _0: "serializeCandidate", _1: v_serialize_candidate.val }], 7));
}

const townModule = _M0FP36vectie14moontown_2dweb28pack__candidate__sources__js10initialize({});
export const subjectKey = townModule["subjectKey"];
export const captureSubject = townModule["captureSubject"];
export const assertCurrentSources = townModule["assertCurrentSources"];
export const sourceContext = townModule["sourceContext"];
export const attachSourceContext = townModule["attachSourceContext"];
export const CANDIDATE_BODY_LIMIT = townModule["CANDIDATE_BODY_LIMIT"];
export const serializeCandidate = townModule["serializeCandidate"];
