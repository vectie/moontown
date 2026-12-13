// Generated from src/ui/town-web/equipment_rendering_js/module.mbt by scripts/build-web.mbtx
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB5ArrayGRP36vectie14moontown_2dweb17equipment__shapes7ProfileE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC13ref3RefGiE(param0) {
  this.val = param0;
}
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP36vectie14moontown_2dweb17equipment__shapes7Surface(param0, param1, param2) {
  this.positions = param0;
  this.uv = param1;
  this.indices = param2;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP36vectie14moontown_2dweb17equipment__shapes7Profile(param0, param1) {
  this.radius = param0;
  this.height = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
var _M0FP36vectie14moontown_2dweb17equipment__shapes14next__resource = _M0MPC13ref3Ref3RefGiE(0);
var _M0FP36vectie14moontown_2dweb17equipment__shapes9resources = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("WeakMap"), []);
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const array = $make_array_len_and_init(length, value(0));
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < length) {
        if (i >>> 0 < array.length) {
          array[i] = value(i);
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return array;
  }
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP36vectie14moontown_2dweb17equipment__shapes7ProfileE(len) {
  return new _M0TPB5ArrayGRP36vectie14moontown_2dweb17equipment__shapes7ProfileE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5clamp(self, min, max) {
  return min <= max ? (self < min ? min : self > max ? max : self) : $panic();
}
function _M0MPC13ref3Ref3RefGiE(x) {
  return new _M0TPC13ref3RefGiE(x);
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuesE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value5applyGRP319moonbit_2dcommunity7rabbita2js5ValuedE(self, args) {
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
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math4acos(_tmp) {
  return Math.acos(_tmp);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes4tube(ctor, args) {
  const result = _M0FP36vectie14moontown_2dweb6bridge9construct(ctor, args);
  _M0FP36vectie14moontown_2dweb6bridge3put(result, "parameters", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "path", _1: 0 >>> 0 < args.length ? args[0] : $oob() }], 1)));
  return result;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sphere(ctor, args) {
  const result = _M0FP36vectie14moontown_2dweb6bridge9construct(ctor, args);
  _M0FP36vectie14moontown_2dweb6bridge3put(result, "parameters", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "radius", _1: args.length > 0 ? (0 >>> 0 < args.length ? args[0] : $oob()) : 1 }], 1)));
  return result;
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes6lookup(node, key, target) {
  const found = _M0FP36vectie14moontown_2dweb6bridge4list([]);
  const _p = (item) => {
    if (_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item, key), target)) {
      _M0FP36vectie14moontown_2dweb6bridge4call(found, "push", [item]);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  _M0FP36vectie14moontown_2dweb6bridge4call(node, "traverse", [_p]);
  return found;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS276(_env, k) {
  const wa = _env._3;
  const b = _env._2;
  const a = _env._1;
  const scale = _env._0;
  const _p = wa * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, k) + scale * _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, k);
  return _p;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes5slerp(a, b, t) {
  const dot = _M0FP36vectie14moontown_2dweb17equipment__shapes4norm(a, b);
  const angle = _M0FPC14math4acos(_M0MPC16double6Double5clamp(Math.abs(dot), 0, 1));
  let wa;
  let wb;
  _L: {
    if (angle < 1e-07) {
      wa = 1 - t;
      wb = t;
      break _L;
    } else {
      wa = _M0FPC14math3sin((1 - t) * angle) / _M0FPC14math3sin(angle);
      wb = _M0FPC14math3sin(t * angle) / _M0FPC14math3sin(angle);
      break _L;
    }
  }
  const scale = dot < 0 ? -wb : wb;
  const _env = { _0: scale, _1: a, _2: b, _3: wa };
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(a, "set", [_M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS276(_env, "x"), _M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS276(_env, "y"), _M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS276(_env, "z"), _M0FP36vectie14moontown_2dweb17equipment__shapes5slerpN3mixS276(_env, "w")]), "normalize", []);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS293(curve, t) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(curve, "getPoint", [t]);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(curve, u) {
  let lengths;
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(curve, "moonTownArcLengths")) {
    lengths = _M0FP36vectie14moontown_2dweb6bridge3get(curve, "moonTownArcLengths");
  } else {
    const table = $make_array_len_and_init(201, 0);
    let previous = _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS293(curve, 0);
    let _tmp = 1;
    let _tmp$2 = true;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const next = _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS293(curve, (i + 0) / (200 + 0));
        const _tmp$3 = i - 1 | 0;
        if (i >>> 0 < table.length) {
          table[i] = (_tmp$3 >>> 0 < table.length ? table[_tmp$3] : $oob()) + _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(next, "distanceTo", [previous]));
        } else {
          $oob();
        }
        previous = next;
        _tmp = i + 1 | 0;
        _tmp$2 = i < 200;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(curve, "moonTownArcLengths", table);
    lengths = table;
  }
  const distance = _M0MPC16double6Double5clamp(u, 0, 1) * (200 >>> 0 < lengths.length ? lengths[200] : $oob());
  let lo = 0;
  let hi = 200;
  while (true) {
    if (hi > (lo + 1 | 0)) {
      const mid = (hi + lo | 0) / 2 | 0;
      if ((mid >>> 0 < lengths.length ? lengths[mid] : $oob()) <= distance) {
        lo = mid;
      } else {
        hi = mid;
      }
      continue;
    } else {
      break;
    }
  }
  const _tmp = hi;
  const _tmp$2 = _tmp >>> 0 < lengths.length ? lengths[_tmp] : $oob();
  const _tmp$3 = lo;
  const gap = _tmp$2 - (_tmp$3 >>> 0 < lengths.length ? lengths[_tmp$3] : $oob());
  let part;
  if (gap > 0) {
    const _tmp$4 = lo;
    part = (distance - (_tmp$4 >>> 0 < lengths.length ? lengths[_tmp$4] : $oob())) / gap;
  } else {
    part = 0;
  }
  return _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS293(curve, (lo + 0 + part) / (200 + 0));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__addN7combineS312(_env, k) {
  const factor = _env._3;
  const a = _env._2;
  const b = _env._1;
  const key = _env._0;
  const base = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, k);
  const delta = key === "lerp" || key === "lerpVectors" ? _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, k) - base : _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, k);
  const _p = base + delta * factor;
  return _p;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const a = key === "lerpVectors" ? (0 >>> 0 < args.length ? args[0] : $oob()) : item;
  const b = key === "lerpVectors" ? (1 >>> 0 < args.length ? args[1] : $oob()) : 0 >>> 0 < args.length ? args[0] : $oob();
  let factor;
  switch (key) {
    case "add": {
      factor = 1;
      break;
    }
    case "sub": {
      factor = -1;
      break;
    }
    case "lerpVectors": {
      factor = _M0FP36vectie14moontown_2dweb6bridge6number(2 >>> 0 < args.length ? args[2] : $oob());
      break;
    }
    default: {
      factor = _M0FP36vectie14moontown_2dweb6bridge6number(1 >>> 0 < args.length ? args[1] : $oob());
    }
  }
  const _env = { _0: key, _1: b, _2: a, _3: factor };
  return _M0FP36vectie14moontown_2dweb6bridge4call(item, "set", [_M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__addN7combineS312(_env, "x"), _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__addN7combineS312(_env, "y")]);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__angle__to(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const b = 0 >>> 0 < args.length ? args[0] : $oob();
  const dot = _M0FP36vectie14moontown_2dweb17equipment__shapes4norm(item, b);
  const length = Math.sqrt(_M0FP36vectie14moontown_2dweb17equipment__shapes4norm(item, item) * _M0FP36vectie14moontown_2dweb17equipment__shapes4norm(b, b));
  const unit = length === 0 ? 0 : _M0MPC16double6Double5clamp(dot / length, -1, 1);
  const _p = _M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, "w") ? 2 * _M0FPC14math4acos(Math.abs(unit)) : _M0FPC14math4acos(unit);
  return _p;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__attach(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const child = 0 >>> 0 < args.length ? args[0] : $oob();
  const flags = [true, false];
  _M0FP36vectie14moontown_2dweb6bridge4call(item, "updateWorldMatrix", flags);
  _M0FP36vectie14moontown_2dweb6bridge4call(child, "updateWorldMatrix", flags);
  const matrix = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item, "matrixWorld"), "clone", []), "invert", []);
  _M0FP36vectie14moontown_2dweb6bridge4call(matrix, "multiply", [_M0FP36vectie14moontown_2dweb6bridge3get(child, "matrixWorld")]);
  _M0FP36vectie14moontown_2dweb6bridge4call(matrix, "decompose", [_M0FP36vectie14moontown_2dweb6bridge3get(child, "position"), _M0FP36vectie14moontown_2dweb6bridge3get(child, "quaternion"), _M0FP36vectie14moontown_2dweb6bridge3get(child, "scale")]);
  _M0FP36vectie14moontown_2dweb6bridge4call(item, "add", [child]);
  _M0FP36vectie14moontown_2dweb6bridge4call(child, "updateWorldMatrix", [false, true]);
  return item;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__equals(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const _p = new _M0TPB5ArrayGsE(["x", "y", "z", "w"], 4);
  let _p$2;
  let _p$3;
  _L: {
    _L$2: {
      const _p$4 = _p.len;
      const _p$5 = _p.buf;
      let _tmp = 0;
      while (true) {
        const _p$6 = _tmp;
        if (_p$6 < _p$4) {
          const _p$7 = _p$5[_p$6];
          if (!_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge3get(item, _p$7), _M0FP36vectie14moontown_2dweb6bridge3get(0 >>> 0 < args.length ? args[0] : $oob(), _p$7))) {
            _p$3 = false;
            break _L$2;
          }
          _tmp = _p$6 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _p$2 = true;
      break _L;
    }
    _p$2 = _p$3;
  }
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes36dispatch__get__objects__by__property(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  return _M0FP36vectie14moontown_2dweb17equipment__shapes6lookup(item, _M0FP36vectie14moontown_2dweb6bridge4text(0 >>> 0 < args.length ? args[0] : $oob()), 1 >>> 0 < args.length ? args[1] : $oob());
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const p = _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(item, _M0FP36vectie14moontown_2dweb6bridge6number(0 >>> 0 < args.length ? args[0] : $oob()));
  return args.length > 1 ? _M0FP36vectie14moontown_2dweb6bridge4call(1 >>> 0 < args.length ? args[1] : $oob(), "copy", [p]) : p;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes20dispatch__get__style(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(item, "getHex", []), "toString", [16]);
  const _p = "0";
  const _p$2 = `#${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "padStart", [6, _p]))}`;
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes26dispatch__get__tangent__at(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const t = _M0FP36vectie14moontown_2dweb6bridge6number(0 >>> 0 < args.length ? args[0] : $oob());
  const a = _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(item, t - 0.0001);
  const b = _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(item, t + 0.0001);
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(b, "sub", [a]), "normalize", []);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes32dispatch__get__world__quaternion(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  _M0FP36vectie14moontown_2dweb6bridge4call(item, "updateWorldMatrix", [true, false]);
  const pos = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item, "position"), "clone", []);
  const scale = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item, "scale"), "clone", []);
  _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(item, "matrixWorld"), "decompose", [pos, 0 >>> 0 < args.length ? args[0] : $oob(), scale]);
  return 0 >>> 0 < args.length ? args[0] : $oob();
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__length(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const _p = Math.sqrt(_M0FP36vectie14moontown_2dweb17equipment__shapes4norm(item, item));
  return _p;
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__set__z(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  return _M0FP36vectie14moontown_2dweb6bridge4call(item, "setXYZ", [0 >>> 0 < args.length ? args[0] : $oob(), _M0FP36vectie14moontown_2dweb6bridge4call(item, "getX", [0 >>> 0 < args.length ? args[0] : $oob()]), _M0FP36vectie14moontown_2dweb6bridge4call(item, "getY", [0 >>> 0 < args.length ? args[0] : $oob()]), 1 >>> 0 < args.length ? args[1] : $oob()]);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes15dispatch__slerp(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  return _M0FP36vectie14moontown_2dweb17equipment__shapes5slerp(item, 0 >>> 0 < args.length ? args[0] : $oob(), _M0FP36vectie14moontown_2dweb6bridge6number(1 >>> 0 < args.length ? args[1] : $oob()));
}
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface3new() {
  return new _M0TP36vectie14moontown_2dweb17equipment__shapes7Surface(new _M0TPB5ArrayGdE([], 0), new _M0TPB5ArrayGdE([], 0), new _M0TPB5ArrayGiE([], 0));
}
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6vertex(self, x, y, z, u, v) {
  _M0MPC15array5Array4pushGdE(self.positions, x);
  _M0MPC15array5Array4pushGdE(self.positions, y);
  _M0MPC15array5Array4pushGdE(self.positions, z);
  _M0MPC15array5Array4pushGdE(self.uv, u);
  _M0MPC15array5Array4pushGdE(self.uv, v);
}
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS386(_env, key, data, width) {
  const renderer = _env._1;
  const mesh = _env._0;
  const array = _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(data.len, (i) => {
    if (i < 0 || i >= data.len) {
      $panic();
    }
    const _p = data.buf[i];
    return _p;
  });
  const field = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(renderer, "Float32BufferAttribute"), [_M0FP36vectie14moontown_2dweb6bridge4list(array), width]);
  _M0FP36vectie14moontown_2dweb6bridge4call(mesh, "setAttribute", [key, field]);
}
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finish(self, renderer) {
  const mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(renderer, "BufferGeometry"), []);
  const _env = { _0: mesh, _1: renderer };
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS386(_env, "position", self.positions, 3);
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS386(_env, "uv", self.uv, 2);
  const _p = self.indices;
  if (!(_p.len === 0)) {
    _M0FP36vectie14moontown_2dweb6bridge4call(mesh, "setIndex", [_M0FP36vectie14moontown_2dweb6bridge4list(_M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.indices.len, (i) => {
      const _bind = self.indices;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _p$2 = _bind.buf[i];
      return _p$2;
    }))]);
  }
  _M0FP36vectie14moontown_2dweb6bridge4call(mesh, "computeVertexNormals", []);
  _M0FP36vectie14moontown_2dweb6bridge4call(mesh, "computeBoundingBox", []);
  _M0FP36vectie14moontown_2dweb6bridge4call(mesh, "computeBoundingSphere", []);
  return mesh;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes7revolve(profile, segments, start, arc) {
  const mesh = _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface3new();
  const count = profile.len;
  if (count > 1 && segments > 0) {
    let _tmp = 0;
    let _tmp$2 = 0 <= segments;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const u = (i + 0) / (segments + 0);
        const theta = start + u * arc;
        const x = _M0FPC14math3sin(theta);
        const z = _M0FPC14math3cos(theta);
        const _bind = profile.len;
        const _bind$2 = profile.buf;
        let _tmp$3 = 0;
        while (true) {
          const j = _tmp$3;
          if (j < _bind) {
            const p = _bind$2[j];
            _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6vertex(mesh, p.radius * x, p.height, p.radius * z, u, (j + 0) / ((count - 1 | 0) + 0));
            if (i < segments && (j + 1 | 0) < count) {
              const a = (Math.imul(i, count) | 0) + j | 0;
              const b = a + count | 0;
              _M0MPC15array5Array4pushGiE(mesh.indices, a);
              _M0MPC15array5Array4pushGiE(mesh.indices, b);
              _M0MPC15array5Array4pushGiE(mesh.indices, a + 1 | 0);
              _M0MPC15array5Array4pushGiE(mesh.indices, b);
              _M0MPC15array5Array4pushGiE(mesh.indices, b + 1 | 0);
              _M0MPC15array5Array4pushGiE(mesh.indices, a + 1 | 0);
            }
            _tmp$3 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = i + 1 | 0;
        _tmp$2 = i < segments;
        continue;
      } else {
        break;
      }
    }
    return mesh;
  } else {
    return mesh;
  }
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes5lathe(renderer, points, divisions, angle, sweep) {
  const _p = _M0FP36vectie14moontown_2dweb6bridge7entries(points);
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP36vectie14moontown_2dweb17equipment__shapes7ProfileE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp = 0;
  while (true) {
    const _p$5 = _tmp;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = new _M0TP36vectie14moontown_2dweb17equipment__shapes7Profile(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_p$6, "x")), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_p$6, "y")));
      _p$2.buf[_p$5] = _p$7;
      _tmp = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const profile = _p$2;
  const slices = _M0FP36vectie14moontown_2dweb6bridge7present(divisions) ? _M0MPC16double6Double7to__int(_M0FP36vectie14moontown_2dweb6bridge6number(divisions)) : 12;
  const start = _M0FP36vectie14moontown_2dweb6bridge7present(angle) ? _M0FP36vectie14moontown_2dweb6bridge6number(angle) : 0;
  const arc = _M0FP36vectie14moontown_2dweb6bridge7present(sweep) ? _M0MPC16double6Double5clamp(_M0FP36vectie14moontown_2dweb6bridge6number(sweep), 0, 6.28318530717958623) : 6.28318530717958623;
  const result = _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finish(_M0FP36vectie14moontown_2dweb17equipment__shapes7revolve(profile, slices, start, arc), renderer);
  _M0FP36vectie14moontown_2dweb6bridge3put(result, "parameters", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "points", _1: points }], 1)));
  return result;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes4grit(radius) {
  const mesh = _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface3new();
  let ring_buf = [{ _0: radius, _1: 0 }, { _0: 0, _1: -radius }, { _0: -radius, _1: 0 }, { _0: 0, _1: radius }];
  let ring_len = 4;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < 4) {
      if (i < 0 || i >= ring_len) {
        $panic();
      }
      const _bind = ring_buf[i];
      const _x = _bind._0;
      const _z = _bind._1;
      const _bind$2 = (i + 1 | 0) % 4 | 0;
      if (_bind$2 < 0 || _bind$2 >= ring_len) {
        $panic();
      }
      const _bind$3 = ring_buf[_bind$2];
      const _nx = _bind$3._0;
      const _nz = _bind$3._1;
      _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6vertex(mesh, _x, 0, _z, 0, 0);
      _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6vertex(mesh, _nx, 0, _nz, 1, 0);
      _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6vertex(mesh, 0, radius, 0, 0.5, 1);
      _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6vertex(mesh, _nx, 0, _nz, 1, 0);
      _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6vertex(mesh, _x, 0, _z, 0, 0);
      _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6vertex(mesh, 0, -radius, 0, 0.5, 1);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return mesh;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes10octahedron(renderer, size) {
  return _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finish(_M0FP36vectie14moontown_2dweb17equipment__shapes4grit(_M0FP36vectie14moontown_2dweb6bridge7present(size) ? _M0FP36vectie14moontown_2dweb6bridge6number(size) : 1), renderer);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(ctor, args) {
  const mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(ctor, args);
  const _p = "position";
  const position = _M0FP36vectie14moontown_2dweb6bridge4call(mesh, "getAttribute", [_p]);
  const count = _M0MPC16double6Double7to__int(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(position, "count")));
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < count) {
      const index = i;
      const x = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(position, "getX", [index]));
      const y = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(position, "getY", [index]));
      if ((Math.abs(x) < 1e-13 ? 0 : x) !== x || (Math.abs(y) < 1e-13 ? 0 : y) !== y) {
        const _p$2 = Math.abs(x) < 1e-13 ? 0 : x;
        const _p$3 = Math.abs(y) < 1e-13 ? 0 : y;
        _M0FP36vectie14moontown_2dweb6bridge4call(position, "setXY", [index, _p$2, _p$3]);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return mesh;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes4grid(width, height, columns, rows) {
  const mesh = _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface3new();
  if (rows > 0 && columns > 0) {
    let _tmp = 0;
    let _tmp$2 = 0 <= rows;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const v = (i + 0) / (rows + 0);
        let _tmp$3 = 0;
        let _tmp$4 = 0 <= columns;
        while (true) {
          const j = _tmp$3;
          const _more$2 = _tmp$4;
          if (_more$2) {
            const u = (j + 0) / (columns + 0);
            _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6vertex(mesh, (u - 0.5) * width, (0.5 - v) * height, 0, u, 1 - v);
            if (i < rows && j < columns) {
              const a = (Math.imul(i, columns + 1 | 0) | 0) + j | 0;
              const b = (a + columns | 0) + 1 | 0;
              _M0MPC15array5Array4pushGiE(mesh.indices, a);
              _M0MPC15array5Array4pushGiE(mesh.indices, b);
              _M0MPC15array5Array4pushGiE(mesh.indices, a + 1 | 0);
              _M0MPC15array5Array4pushGiE(mesh.indices, b);
              _M0MPC15array5Array4pushGiE(mesh.indices, b + 1 | 0);
              _M0MPC15array5Array4pushGiE(mesh.indices, a + 1 | 0);
            }
            _tmp$3 = j + 1 | 0;
            _tmp$4 = j < columns;
            continue;
          } else {
            break;
          }
        }
        _tmp = i + 1 | 0;
        _tmp$2 = i < rows;
        continue;
      } else {
        break;
      }
    }
    return mesh;
  } else {
    return mesh;
  }
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes5plane(renderer, width, height, columns, rows) {
  return _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finish(_M0FP36vectie14moontown_2dweb17equipment__shapes4grid(width, height, columns, rows), renderer);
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
function _M0FP36vectie14moontown_2dweb24equipment__rendering__js10initialize(_bindings) {
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "batch_key", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes10batch__key }, { _0: "dispatch_add", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add }, { _0: "dispatch_angle_to", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__angle__to }, { _0: "dispatch_attach", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__attach }, { _0: "dispatch_equals", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__equals }, { _0: "dispatch_get_objects_by_property", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes36dispatch__get__objects__by__property }, { _0: "dispatch_get_point_at", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at }, { _0: "dispatch_get_style", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes20dispatch__get__style }, { _0: "dispatch_get_tangent_at", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes26dispatch__get__tangent__at }, { _0: "dispatch_get_world_quaternion", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes32dispatch__get__world__quaternion }, { _0: "dispatch_length", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__length }, { _0: "dispatch_normalize", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize }, { _0: "dispatch_set_z", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__set__z }, { _0: "dispatch_slerp", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes15dispatch__slerp }, { _0: "extrude", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude }, { _0: "lathe", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes5lathe }, { _0: "octahedron", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes10octahedron }, { _0: "plane", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes5plane }, { _0: "sphere", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes6sphere }, { _0: "tube", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes4tube }], 20));
}

const townModule = _M0FP36vectie14moontown_2dweb24equipment__rendering__js10initialize({});
export const batch_key = townModule["batch_key"];
export const dispatch_add = townModule["dispatch_add"];
export const dispatch_angle_to = townModule["dispatch_angle_to"];
export const dispatch_attach = townModule["dispatch_attach"];
export const dispatch_equals = townModule["dispatch_equals"];
export const dispatch_get_objects_by_property = townModule["dispatch_get_objects_by_property"];
export const dispatch_get_point_at = townModule["dispatch_get_point_at"];
export const dispatch_get_style = townModule["dispatch_get_style"];
export const dispatch_get_tangent_at = townModule["dispatch_get_tangent_at"];
export const dispatch_get_world_quaternion = townModule["dispatch_get_world_quaternion"];
export const dispatch_length = townModule["dispatch_length"];
export const dispatch_normalize = townModule["dispatch_normalize"];
export const dispatch_set_z = townModule["dispatch_set_z"];
export const dispatch_slerp = townModule["dispatch_slerp"];
export const extrude = townModule["extrude"];
export const lathe = townModule["lathe"];
export const octahedron = townModule["octahedron"];
export const plane = townModule["plane"];
export const sphere = townModule["sphere"];
export const tube = townModule["tube"];
