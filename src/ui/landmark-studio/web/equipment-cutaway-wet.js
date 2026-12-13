// Generated from src/ui/town-web/equipment_cutaway_wet_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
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
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
}
function _M0TPB5ArrayGRP36vectie14moontown_2dweb17equipment__shapes7ProfileE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0MPC16double6Double8mod__ffi = (a, b) => (a % b);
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
function _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
const _p = _M0MP319moonbit_2dcommunity7rabbita2js8Nullable4nullGRP319moonbit_2dcommunity7rabbita2js5ValueE();
var _M0FP36vectie14moontown_2dweb6bridge11null__value = _p;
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
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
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
    const _p$2 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$3 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$4 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$5 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$6 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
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
      const _p$2 = src.length;
      if (src_offset >= 0 && src_offset <= (_p$2 - len | 0)) {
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
    const _p$2 = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$3 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$4 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$5 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$6 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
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
      const _p$2 = self.charCodeAt(start);
      if (_p$2 >= 56320 && _p$2 <= 57343) {
        const _p$3 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$3 >= 55296 && _p$3 <= 56319;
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
        const _p$2 = self.charCodeAt(_e);
        if (_p$2 >= 56320 && _p$2 <= 57343) {
          const _p$3 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$3 >= 55296 && _p$3 <= 56319;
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
function _M0MPC16string6String16lexical__compare(self, other) {
  return _M0MPC16string10StringView16lexical__compare(new _M0TPC16string10StringView(self, 0, self.length), new _M0TPC16string10StringView(other, 0, other.length));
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
function _M0IPC16double6DoublePB3Mod3mod(self, other) {
  return _M0MPC16double6Double8mod__ffi(self, other);
}
function _M0MPC16double6Double5clamp(self, min, max) {
  return min <= max ? (self < min ? min : self > max ? max : self) : $panic();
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
function _M0FP36vectie14moontown_2dweb6bridge10invoke__if(target, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(target, args) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS311(curve, t) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(curve, "getPoint", [t]);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(curve, u) {
  let lengths;
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(curve, "moonTownArcLengths")) {
    lengths = _M0FP36vectie14moontown_2dweb6bridge3get(curve, "moonTownArcLengths");
  } else {
    const table = $make_array_len_and_init(201, 0);
    let previous = _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS311(curve, 0);
    let _tmp = 1;
    let _tmp$2 = true;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const next = _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS311(curve, (i + 0) / (200 + 0));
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
  return _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS311(curve, (lo + 0 + part) / (200 + 0));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const p = _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(item, _M0FP36vectie14moontown_2dweb6bridge6number(0 >>> 0 < args.length ? args[0] : $oob()));
  return args.length > 1 ? _M0FP36vectie14moontown_2dweb6bridge4call(1 >>> 0 < args.length ? args[1] : $oob(), "copy", [p]) : p;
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
  const _p$2 = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(item, "x") * scale;
  const _p$3 = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(item, "y") * scale;
  return _M0FP36vectie14moontown_2dweb6bridge4call(item, "set", [_p$2, _p$3]);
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
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS345(_env, key, data, width) {
  const renderer = _env._1;
  const mesh = _env._0;
  const array = _M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(data.len, (i) => {
    if (i < 0 || i >= data.len) {
      $panic();
    }
    const _p$2 = data.buf[i];
    return _p$2;
  });
  const field = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(renderer, "Float32BufferAttribute"), [_M0FP36vectie14moontown_2dweb6bridge4list(array), width]);
  _M0FP36vectie14moontown_2dweb6bridge4call(mesh, "setAttribute", [key, field]);
}
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finish(self, renderer) {
  const mesh = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge3get(renderer, "BufferGeometry"), []);
  const _env = { _0: mesh, _1: renderer };
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS345(_env, "position", self.positions, 3);
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS345(_env, "uv", self.uv, 2);
  const _p$2 = self.indices;
  if (!(_p$2.len === 0)) {
    _M0FP36vectie14moontown_2dweb6bridge4call(mesh, "setIndex", [_M0FP36vectie14moontown_2dweb6bridge4list(_M0MPC15array10FixedArray5makeiGRP319moonbit_2dcommunity7rabbita2js5ValueE(self.indices.len, (i) => {
      const _bind = self.indices;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _p$3 = _bind.buf[i];
      return _p$3;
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
  const _p$2 = _M0FP36vectie14moontown_2dweb6bridge7entries(points);
  const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP36vectie14moontown_2dweb17equipment__shapes7ProfileE(_p$2.len);
  const _p$4 = _p$2.len;
  const _p$5 = _p$2.buf;
  let _tmp = 0;
  while (true) {
    const _p$6 = _tmp;
    if (_p$6 < _p$4) {
      const _p$7 = _p$5[_p$6];
      const _p$8 = new _M0TP36vectie14moontown_2dweb17equipment__shapes7Profile(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_p$7, "x")), _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_p$7, "y")));
      _p$3.buf[_p$6] = _p$8;
      _tmp = _p$6 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const profile = _p$3;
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
  const _p$2 = "position";
  const position = _M0FP36vectie14moontown_2dweb6bridge4call(mesh, "getAttribute", [_p$2]);
  const count = _M0MPC16double6Double7to__int(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(position, "count")));
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < count) {
      const index = i;
      const x = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(position, "getX", [index]));
      const y = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(position, "getY", [index]));
      if ((Math.abs(x) < 1e-13 ? 0 : x) !== x || (Math.abs(y) < 1e-13 ? 0 : y) !== y) {
        const _p$3 = Math.abs(x) < 1e-13 ? 0 : x;
        const _p$4 = Math.abs(y) < 1e-13 ? 0 : y;
        _M0FP36vectie14moontown_2dweb6bridge4call(position, "setXY", [index, _p$3, _p$4]);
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
  const _p$2 = `${_M0FP36vectie14moontown_2dweb17equipment__shapes8identity(_M0FP36vectie14moontown_2dweb6bridge3get(mesh, "geometry"))}:${_M0FP36vectie14moontown_2dweb17equipment__shapes8identity(_M0FP36vectie14moontown_2dweb6bridge3get(mesh, "material"))}`;
  return _p$2;
}
function _M0FP36vectie14moontown_2dweb18equipment__support8required(target, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key);
}
function _M0FP36vectie14moontown_2dweb27equipment__cutaway__wet__js19install__wet__parts(bindings, v__p_i, v_sin, v_cos, v__t_a_u, v_smoothstep, v_lerp, v__v, v_box_geometry, v_cylinder_geometry, v_particle_geometry, v_paint, v_group, v_part, v_box, v_rail_slider, v_disc, v_sphere, v_ring, v_curved_wall, v_pipe, v_hardware, v_fastener_ring, v_motor, v_wafer, v_jets, v_batch_rigid_parts, v_casework, v_mechanical_rig, v_wet_load_port, v_spin_bowl, v_diaphragm_valve, v_cleaning_stream, v_cleaner_nozzles, v_cleaner_recovery, v_cleaner_liquid_separation, v_cleaner_cover, v_build_cleaner, v_module_frame, v_bake_station, v_track_spin, v_track_back_rinse, v_coat_recovery, v_liquid_band) {
  const _p$2 = (v_parent, v_name, arg_2, arg_3, arg_4) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    const v_y = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0);
    const v_z = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0);
    const v_object = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_object, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_object]);
    return v_object;
  };
  v_group.val = _p$2;
  const _p$3 = (v_parent, v_geometry, v_color, v_x, v_y, v_z, arg_6, arg_7, arg_8) => {
    const v_width = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => 1);
    const v_height = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => 1);
    const v_depth = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_8, () => 1);
    const v_object = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_geometry, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "scale"), "set", [v_width, v_height, v_depth]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_object]);
    return v_object;
  };
  v_part.val = _p$3;
  const _p$4 = (v_parent, v_color, v_x, v_y, v_z, v_width, v_height, v_depth) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part.val, [v_parent, v_box_geometry.val, v_color, v_x, v_y, v_z, v_width, v_height, v_depth]);
  v_box.val = _p$4;
  const _p$5 = (v_parent, v_name, v_x, v_y, v_z, v_unit) => {
    const v_slider = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_parent, v_name, v_x, v_y, v_z]);
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_1827 = _bind$3[_];
        const _tmp$2 = v_box.val;
        const _p$7 = "rail";
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1827) * _M0FP36vectie14moontown_2dweb6bridge6number(12.325);
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unit);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(12.9) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unit);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(9.35) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unit);
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(22.2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unit);
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(56.9) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unit);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_slider, _p$7, _p$9, _p$10, 0, _p$11, _p$12, _p$13]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$2 = v_box.val;
    const _p$7 = "steel";
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(18.4) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unit);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(34) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unit);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(11.2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unit);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(56.9) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unit);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_slider, _p$7, 0, _p$8, 0, _p$9, _p$10, _p$11]);
    return v_slider;
  };
  v_rail_slider.val = _p$5;
  const _p$6 = (v_parent, v_color, v_x, v_y, v_z, v_diameter, v_height, arg_7) => {
    const v_axis = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => {
      const _p$7 = "y";
      return _p$7;
    });
    const v_object = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part.val, [v_parent, v_cylinder_geometry.val, v_color, v_x, v_y, v_z, v_diameter, v_height, v_diameter]);
    const _p$7 = "x";
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$7);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "rotation");
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "z", _p$9);
    }
    const _p$9 = "z";
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$9);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "rotation");
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$11);
    }
    return v_object;
  };
  v_disc.val = _p$6;
  const _p$7 = (v_parent, v_color, v_x, v_y, v_z, v_size) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part.val, [v_parent, v_particle_geometry.val, v_color, v_x, v_y, v_z, v_size, v_size, v_size]);
  v_sphere.val = _p$7;
  const _p$8 = (v_parent, v_color, v_x, v_y, v_z, v_radius, v_gauge, arg_7) => {
    const v_arc = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => v__t_a_u.val);
    const v_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TorusGeometry"), [v_radius, v_gauge, 6, 44, v_arc]);
    const v_object = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part.val, [v_parent, v_geometry, v_color, v_x, v_y, v_z]);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "rotation");
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$9);
    return v_object;
  };
  v_ring.val = _p$8;
  const _p$9 = (v_parent, v_color, v_x, v_y, v_z, v_radius, v_height) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry");
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$13 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
    const v_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [v_radius, v_radius, v_height, 42, 1, true, _p$10, _p$13]);
    const v_material = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color)), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const v_object = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_geometry, v_material]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_object]);
    return v_object;
  };
  v_curved_wall.val = _p$9;
  const _p$10 = (v_parent, v_color, v_radius, v_points) => {
    const v_path = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CurvePath"), []);
    let v_index = 1;
    let first_3135 = true;
    while (true) {
      if (first_3135) {
        first_3135 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        break;
      }
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineCurve3");
      const _tmp$2 = v__v.val;
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$12))])])), _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_index))])]))])]);
      continue;
    }
    const _tmp = v_part.val;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry");
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_tmp$2, [v_path, _p$12, v_radius, 7, false]), v_color, 0, 0, 0]);
    return v_path;
  };
  v_pipe.val = _p$10;
  const _p$11 = (v_parent, v_x, v_y, v_z, v_width, v_depth) => {
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_3449 = _bind$3[_];
        const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, _p$17]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_3497 = _bind$6[_$2];
            const _tmp$3 = v_disc.val;
            const _p$18 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$18, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_3449), v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, item_3497), 0.09, 0.041]);
            const _tmp$4 = v_box.val;
            const _p$19 = "black";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$19, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, item_3449), _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.021), _M0FP36vectie14moontown_2dweb6bridge3add(v_z, item_3497), 0.046, 0.006, 0.013]);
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
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_hardware.val = _p$11;
  const _p$12 = (v_parent, v_color, v_y, v_radius, v_count) => {
    let v_index = 0;
    let first_3744 = true;
    while (true) {
      if (first_3744) {
        first_3744 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, v_count, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
        break;
      }
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
      const v_angle = _p$15;
      const _tmp = v_disc.val;
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, v_color, _p$16, v_y, _p$17, 0.068, 0.045]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_fastener_ring.val = _p$12;
  const _p$13 = (v_parent, v_y, v_radius, v_length) => {
    const _tmp = v_disc.val;
    const _p$14 = "dark";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$14, 0, v_y, 0, _p$15, v_length]);
    let v_index = 0;
    let first_4017 = true;
    while (true) {
      if (first_4017) {
        first_4017 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 8, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        break;
      }
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) / _M0FP36vectie14moontown_2dweb6bridge6number(8);
      const v_angle = _p$18;
      const _tmp$2 = v_box.val;
      const _p$19 = "frame";
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.79);
      const v_fin = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$19, _p$20, v_y, _p$21, 0.13, _p$22, 0.047]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fin, "rotation");
      const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_angle);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _p$23);
      continue;
    }
    const _tmp$2 = v_disc.val;
    const _p$16 = "steel";
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$17);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(2.1);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$16, 0, _tmp$3, 0, _p$18, 0.085]);
    const _tmp$4 = v_disc.val;
    const _p$19 = "gold";
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$20), 0.085);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$19, 0, _tmp$5, 0, _p$21, 0.1]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_motor.val = _p$13;
  const _p$14 = (v_parent, v_y, v_radius) => {
    const _tmp = v_disc.val;
    const _p$15 = "wafer";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$15, 0, v_y, 0, _p$16, 0.032]);
    const _tmp$2 = v_box.val;
    const _p$17 = "dark";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.019);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    const v_notch = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$17, 0, _tmp$3, _p$18, 0.1, 0.009, 0.058]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_notch, "rotation");
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(8);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "y", _p$19);
    return v_face;
  };
  v_wafer.val = _p$14;
  const _p$15 = (v_parent, v_count, arg_2) => {
    const v_color = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => {
      const _p$16 = "water";
      return _p$16;
    });
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: v_count }], 1));
    const _p$16 = () => {
      const v_drop = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sphere.val, [v_parent, v_color, 0, 0, 0, 0.055]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "userData"), "moving", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "visible", false);
      return v_drop;
    };
    const v_drops = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$16]);
    const _p$17 = (v_phase, v_enabled, v_start, v_end) => {
      let v_index = 0;
      let first_4891 = true;
      while (true) {
        if (first_4891) {
          first_4891 = false;
        } else {
          v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
          v_index;
        }
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_drops, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
          break;
        }
        const v_drop = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_drops, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "visible", v_enabled);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), "copy", [v_start]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_enabled)) {
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(7);
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drops, "length"));
          const _p$21 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$19, _p$20)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          const v_distance = _p$21;
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), "lerp", [v_end, v_distance]);
          const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position");
          const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), "x");
          const _tmp$5 = v_sin.val;
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$22])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) * _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$24));
          const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position");
          const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), "z");
          const _tmp$8 = v_cos.val;
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$25])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$27));
        }
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$17;
  };
  v_jets.val = _p$15;
  const _p$16 = (v_object) => {
    const v_families = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "children")])])));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_5378 = _bind$3[_];
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_5378, "isGroup"))) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_rigid_parts.val, [item_5378]);
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_5378, "isMesh"), () => {
            const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_5378, "userData"), "moving"));
            return _p$17;
          }))) {
            const v_key = _M0FP36vectie14moontown_2dweb17equipment__shapes10batch__key(item_5378);
            const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_families, "has", [v_key]));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
              _M0FP36vectie14moontown_2dweb6bridge4call(v_families, "set", [v_key, _M0FP36vectie14moontown_2dweb6bridge4list([])]);
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_families, "get", [v_key]), "push", [item_5378]);
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_families, "values", []));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const item_5699 = _bind$6[_];
        _L: {
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_5699, "length"), 2, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
            break _L;
          }
          const v_instances = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_5699, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "geometry"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_5699, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "material"), _M0FP36vectie14moontown_2dweb18equipment__support8required(item_5699, "length")]);
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(item_5699, "entries", []));
          const _bind$8 = _bind$7.len;
          const _bind$9 = _bind$7.buf;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$8) {
              const item_5878 = _bind$9[_$2];
              const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_5878, "0");
              const v_part$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_5878, "1");
              _M0FP36vectie14moontown_2dweb6bridge4call(v_part$2, "updateMatrix", []);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_instances, "setMatrixAt", [v_index, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "matrix")]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_part$2, "removeFromParent", []);
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(v_instances, "computeBoundingSphere", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_object, "add", [v_instances]);
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_batch_rigid_parts.val = _p$16;
  const _p$17 = (v_root, v_top, v_build_cover) => {
    const _tmp = v_group.val;
    const _p$18 = "Enclosure doors and roof";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$18]);
    const _tmp$2 = v_group.val;
    const _p$19 = "Machine base and supports";
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$19]);
    const _tmp$3 = v_box.val;
    const _p$20 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_frame, _p$20, 0, 0.14, 0, 6.93, 0.27, 3.64]);
    const _tmp$4 = v_box.val;
    const _p$21 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_frame, _p$21, 0, 0.31, 0, 6.8, 0.07, 3.5]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.08);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 0, 3.08]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_6370 = _bind$3[_];
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.56);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1.56]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$5) {
            const item_6410 = _bind$6[_$2];
            const _tmp$7 = v_box.val;
            const _p$24 = "gasket";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_frame, _p$24, item_6370, 0.075, item_6410, 0.25, 0.19, 0.25]);
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_cover, [v_shell, v_frame, v_top]);
    return v_shell;
  };
  v_casework.val = _p$17;
  const _p$18 = (v_name, v_height, v_build_cover) => {
    const v_root = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_root, "name", v_name);
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_casework.val, [v_root, v_height, v_build_cover]);
    const v_rigs = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _tmp = { _0: "root", _1: v_root };
    const _p$19 = (v_name$2, v_detail, v_target, v_run, v_view) => {
      const v_items = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_rigs, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name$2 }, { _0: "detail", _1: v_detail }, { _0: "target", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_target])])) }, { _0: "items", _1: v_items }, { _0: "run", _1: v_run }, { _0: "view", _1: v_view }], 6))]);
      const _p$20 = (v_object, v_dx, v_dy, v_dz) => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_items, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "object", _1: v_object }, { _0: "seated", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "position"), "clone", []) }, { _0: "exploded", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [v_dx, v_dy, v_dz]) }], 3))]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _p$20;
    };
    const _tmp$2 = { _0: "add", _1: _p$19 };
    const _p$20 = (v_after_animate) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_batch_rigid_parts.val, [v_root]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_shell, "visible", false);
      const _tmp$3 = { _0: "root", _1: v_root };
      const _tmp$4 = { _0: "shell", _1: v_shell };
      const _p$21 = (arg_0) => {
        const v_name$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "name");
        const v_detail = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "detail");
        const v_target = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "target");
        const v_view = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "view");
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name$2 }, { _0: "detail", _1: v_detail }, { _0: "target", _1: v_target }, { _0: "view", _1: v_view }], 4));
      };
      const _tmp$5 = { _0: "assemblies", _1: _M0FP36vectie14moontown_2dweb6bridge4call(v_rigs, "map", [_p$21]) };
      const _p$22 = (v_active, v_mode, v_phase) => {
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_rigs, "entries", []));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$6 = 0;
        while (true) {
          const _ = _tmp$6;
          if (_ < _bind$2) {
            const item_7321 = _bind$3[_];
            const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_7321, "0");
            const v_rig = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_7321, "1");
            const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, v_active);
            const v_selected = _p$23;
            let v_exploded;
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
              const _p$24 = "assemble";
              const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$24);
              return _p$25;
            }))) {
              const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0, 1]));
              v_exploded = _p$24;
            } else {
              v_exploded = 0;
            }
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rig, "items"));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$7 = 0;
            while (true) {
              const _$2 = _tmp$7;
              if (_$2 < _bind$5) {
                const item_7521 = _bind$6[_$2];
                const v_object = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_7521, "object");
                const v_seated = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_7521, "seated");
                const v_offset = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_7521, "exploded");
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "position"), "copy", [v_seated]), "addScaledVector", [v_offset, v_exploded]);
                _tmp$7 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const v_operating = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
              const _p$24 = "run";
              const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$24);
              return _p$25;
            });
            _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "run", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_operating) ? v_phase : 0, v_operating, _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
              const _p$24 = "shell";
              const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$24);
              return _p$25;
            }), v_exploded]);
            _tmp$6 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge10invoke__if(v_after_animate, [v_active, v_mode, v_phase]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "animate", _1: _p$22 }], 4));
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, _tmp$2, { _0: "result", _1: _p$20 }], 3));
  };
  v_mechanical_rig.val = _p$18;
  const _p$19 = (v_parent, v_index, v_x, v_front, v_installed_carrier) => {
    const _tmp = v_group.val;
    const _p$20 = `FOUP load port ${_M0FP36vectie14moontown_2dweb6bridge4text(v_index)}`;
    const v_port = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$20, v_x, 1.02, v_front]);
    const _tmp$2 = v_group.val;
    const _p$21 = "Front-opening dock door";
    const v_door = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_port, _p$21]);
    const _tmp$3 = v_box.val;
    const _p$22 = "black";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_door, _p$22, 0, 0.44, 0, 1.34, 0.89, 0.06]);
    const _tmp$4 = v_box.val;
    const _p$23 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_door, _p$23, 0, 0.42, 0.045, 1.25, 0.8, 0.07]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.41);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, 0.41]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_8219 = _bind$3[_];
        const _tmp$6 = v_disc.val;
        const _p$25 = "gasket";
        const _p$26 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_door, _p$25, item_8219, 0.53, 0.089, 0.074, 0.028, _p$26]);
        const _tmp$7 = v_disc.val;
        const _p$27 = "steel";
        const _p$28 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_door, _p$27, item_8219, 0.53, 0.108, 0.031, 0.011, _p$28]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_seat_depth = _M0FP36vectie14moontown_2dweb6bridge5truth(v_installed_carrier) ? 0.94 : 0.79;
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seat_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_seat_z = _p$25;
    const _tmp$6 = v_box.val;
    const _p$26 = "light";
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_port, _p$26, 0, _p$27, v_seat_z, 1.45, 0.68, v_seat_depth]);
    const _tmp$7 = v_box.val;
    const _p$28 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_port, _p$28, 0, 0.015, _M0FP36vectie14moontown_2dweb6bridge3add(v_seat_z, 0.026), 1.43, 0.085, _M0FP36vectie14moontown_2dweb6bridge3add(v_seat_depth, 0.06)]);
    const _tmp$8 = v_box.val;
    const _p$29 = "steel";
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seat_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_port, _p$29, 0, 0.085, v_seat_z, 1.21, 0.077, _p$30]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.64]), _M0FP36vectie14moontown_2dweb6bridge4list([0.38, 0.64]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.25])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$5) {
        const item_8658 = _bind$6[_];
        const v_px = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_8658, "0");
        const v_pz = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_8658, "1");
        const _tmp$10 = v_disc.val;
        const _p$32 = "gasket";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_port, _p$32, v_px, 0.137, v_pz, 0.075, 0.03]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$32 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_installed_carrier);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    }
    const v_width = 1.16;
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(333);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) / _M0FP36vectie14moontown_2dweb6bridge6number(416);
    const v_depth = _p$34;
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(335);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) / _M0FP36vectie14moontown_2dweb6bridge6number(416);
    const v_height = _p$36;
    const _tmp$10 = v_group.val;
    const _p$37 = "Seated wafer carrier";
    const v_carrier = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_port, _p$37, 0, 0.15, v_seat_z]);
    const _tmp$11 = v_box.val;
    const _p$38 = "carrier";
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.055);
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.055);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_carrier, _p$38, 0, _p$40, 0, v_width, _p$41, v_depth]);
    const _tmp$12 = v_box.val;
    const _p$42 = "copper";
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) - _M0FP36vectie14moontown_2dweb6bridge6number(0.012);
    const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_carrier, _p$42, 0, _p$43, _p$45, 1, _p$46, 0.024]);
    const _tmp$13 = v_box.val;
    const _p$47 = "carrier";
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.089);
    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.037);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_carrier, _p$47, 0, _p$48, 0, 1.07, 0.07, _p$49]);
    const _tmp$14 = v_box.val;
    const _p$50 = "dark";
    const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.0275);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_carrier, _p$50, 0, _p$51, 0, 0.52, 0.055, 0.36]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$52, 1]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$8) {
        const item_9299 = _bind$9[_];
        let v_rib = 0;
        let first_9334 = true;
        while (true) {
          if (first_9334) {
            first_9334 = false;
          } else {
            v_rib = _M0FP36vectie14moontown_2dweb6bridge3add(v_rib, 1);
            v_rib;
          }
          const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_rib, 5, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
            break;
          }
          const _tmp$16 = v_box.val;
          const _p$54 = "copper";
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6number(item_9299);
          const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.038) * _M0FP36vectie14moontown_2dweb6bridge6number(v_rib);
          const _p$56 = _tmp$17 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.38, _p$55));
          const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
          const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$58) - _M0FP36vectie14moontown_2dweb6bridge6number(0.012);
          const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.78);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_carrier, _p$54, _p$56, _p$57, _p$59, 0.013, _p$60, 0.024]);
          continue;
        }
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_wet_load_port.val = _p$19;
  const _p$20 = (v_parent, v_radius, v_accent) => {
    const _tmp = v_disc.val;
    const _p$21 = "steel";
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_radius, 0.12)) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$21, 0, _p$22, 0, _p$23, 0.13]);
    const _tmp$2 = v_disc.val;
    const _p$24 = "dark";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_radius, 0.015)) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$24, 0, _p$25, 0, _p$26, 0.08]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_curved_wall.val, [v_parent, v_accent, 0, 0.16, 0, v_radius, 0.32]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.08, 0.34]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_9776 = _bind$3[_];
        const _tmp$4 = v_ring.val;
        const _p$27 = "steel";
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
        const _p$30 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
        const v_rim = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$27, 0, item_9776, 0, v_radius, 0.025, _p$30]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rim, "rotation");
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(5) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) / _M0FP36vectie14moontown_2dweb6bridge6number(6);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "z", _p$32);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_fastener_ring.val;
    const _p$27 = "steel";
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.008);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$27, _p$28, _M0FP36vectie14moontown_2dweb6bridge3add(v_radius, 0.07), 10]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_spin_bowl.val = _p$20;
  const _p$21 = (v_root) => {
    const _tmp = v_group.val;
    const _p$22 = "Supply valve bracket";
    const v_backplate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$22]);
    const _tmp$2 = v_box.val;
    const _p$23 = "frame";
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_backplate, _p$23, 0, 0.31, _p$24, 1.34, 1.34, 0.12]);
    const _tmp$3 = v_box.val;
    const _p$25 = "steel";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.043);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_backplate, _p$25, 0, _p$26, _p$27, 1.38, 0.1, 0.63]);
    const _tmp$4 = v_hardware.val;
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_backplate, 0, 0.017, _p$28, 1.21, 0.49]);
    const _tmp$5 = v_group.val;
    const _p$29 = "Sectioned pneumatic diaphragm valve";
    const v_valve = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_root, _p$29]);
    const _tmp$6 = v_box.val;
    const _p$30 = "panel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_valve, _p$30, 0, 0.036, 0, 0.84, 0.072, 0.32]);
    const _tmp$7 = v_box.val;
    const _p$31 = "panel";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_valve, _p$31, 0, 0.16, _p$32, 0.6, 0.211, 0.054]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.175);
    const v_shape = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "moveTo", [_p$33, 0.072]), "lineTo", [0.175, 0.072]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(v_shape, "quadraticCurveTo", [0.082, 0.072, 0.037, 0.153]);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "lineTo", [_p$34, 0.153]);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.082);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.175);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "quadraticCurveTo", [_p$35, 0.072, _p$36, 0.072]);
    const _tmp$11 = v_part.val;
    const _tmp$12 = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.243 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 12 }], 3))]);
    const _p$37 = "enamel";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1215);
    const v_weir = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_valve, _tmp$12, _p$37, 0, 0, _p$38]);
    const _p$39 = "Diaphragm weir seat";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_weir, "name", _p$39);
    const v_section_metal = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "steel"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_section_metal, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$2) {
        const item_10901 = _bind$3[_];
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.295, 0.105, 0.11]), _M0FP36vectie14moontown_2dweb6bridge4list([0.377, 0.094, 0.056]), _M0FP36vectie14moontown_2dweb6bridge4list([0.44, 0.071, 0.082])]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$14 = 0;
        while (true) {
          const _$2 = _tmp$14;
          if (_$2 < _bind$5) {
            const item_10933 = _bind$6[_$2];
            const v_offset = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_10933, "0");
            const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_10933, "1");
            const v_width = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_10933, "2");
            const _tmp$15 = v_part.val;
            const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry");
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [v_radius, v_radius, v_width, 8, 1, true, _p$41, v__p_i.val]);
            const _p$42 = "steel";
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(item_10901) * _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
            const v_union = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_valve, _tmp$17, _p$42, _p$43, 0.15, 0]);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_union, "material", v_section_metal);
            const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_union, "rotation");
            const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "z", _p$45);
            _tmp$14 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$15 = v_box.val;
        const _p$41 = "panel";
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(item_10901) * _M0FP36vectie14moontown_2dweb6bridge6number(0.236);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_valve, _p$41, _p$42, 0.255, 0, 0.05, 0.056, 0.32]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = v_box.val;
    const _p$41 = "steel";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.167);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_valve, _p$41, 0, 0.257, _p$42, 0.49, 0.068, 0.065]);
    const v_diaphragm_geometry = _M0FP36vectie14moontown_2dweb17equipment__shapes5plane(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), 0.45, 0.34, 24, 16);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$43) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_diaphragm_geometry, "rotateX", [_p$44]);
    const _tmp$15 = v_part.val;
    const _p$45 = "light";
    const v_membrane = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_valve, v_diaphragm_geometry, _p$45, 0, 0, 0]);
    const _p$46 = "Flexible valve diaphragm";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_membrane, "name", _p$46);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_membrane, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_membrane, "material"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_membrane, "material"), "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_membrane, "frustumCulled", false);
    const _p$47 = "position";
    const v_vertices = _M0FP36vectie14moontown_2dweb6bridge4call(v_diaphragm_geometry, "getAttribute", [_p$47]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_vertices, "setUsage", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DynamicDrawUsage")]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: _M0FP36vectie14moontown_2dweb18equipment__support8required(v_vertices, "count") }], 1));
    const _p$48 = (_v__, v_i) => {
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(v_vertices, "getX", [v_i])]), 0.039, 0.225]));
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$49);
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(v_vertices, "getZ", [v_i])]), 0.122, 0.17]));
      const _p$51 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$50);
      return _p$51;
    };
    const v_profile = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "from", [_tmp$17, _p$48]);
    const _tmp$18 = v_group.val;
    const _p$49 = "Sectioned actuator bonnet";
    const v_bonnet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_root, _p$49]);
    const _tmp$19 = v_curved_wall.val;
    const _p$50 = "teal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_bonnet, _p$50, 0, 0.56, 0, 0.214, 0.49]);
    const _tmp$20 = v_disc.val;
    const _p$51 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_bonnet, _p$51, 0, 0.813, 0, 0.459, 0.052]);
    const _tmp$21 = v_disc.val;
    const _p$52 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_bonnet, _p$52, 0, 0.852, 0, 0.212, 0.047]);
    const _tmp$22 = v_fastener_ring.val;
    const _p$53 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_bonnet, _p$53, 0.849, 0.178, 6]);
    const _tmp$23 = v_group.val;
    const _p$54 = "Diaphragm piston and stem";
    const v_piston = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_valve, _p$54]);
    const _tmp$24 = v_disc.val;
    const _p$55 = "gold";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_piston, _p$55, 0, 0.528, 0, 0.362, 0.069]);
    const _tmp$25 = v_ring.val;
    const _p$56 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_piston, _p$56, 0, 0.524, 0, 0.183, 0.014]);
    const _tmp$26 = v_disc.val;
    const _p$57 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_piston, _p$57, 0, 0.357, 0, 0.072, 0.34]);
    const _tmp$27 = v_disc.val;
    const _p$58 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_piston, _p$58, 0, 0.178, 0, 0.108, 0.05]);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 63 }], 1));
    const _p$59 = (_v__, v_i) => {
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(62);
      const v_t = _p$60;
      const _tmp$31 = v__v.val;
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6number(0.106);
      const _tmp$33 = v_cos.val;
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$61) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$63 = _tmp$32 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$62]));
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(0.216) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6number(0.106);
      const _tmp$35 = v_sin.val;
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$65) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$67 = _tmp$34 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_p$66]));
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_p$63, _p$64, _p$67]);
    };
    const v_coil = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$28, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "from", [_tmp$30, _p$59])]);
    const v_spring_geometry = _M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry"), [v_coil, 62, 0.008, 6, false]);
    const _tmp$31 = v_part.val;
    const _p$60 = "copper";
    const v_spring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_valve, v_spring_geometry, _p$60, 0, 0.572, 0]);
    const _p$61 = "Diaphragm return spring";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_spring, "name", _p$61);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spring, "userData"), "moving", true);
    const _p$62 = "position";
    const v_wire = _M0FP36vectie14moontown_2dweb6bridge4call(v_spring_geometry, "getAttribute", [_p$62]);
    const v_wire_rest = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wire, "array"), "slice", []);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_wire, "setUsage", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DynamicDrawUsage")]);
    const _tmp$32 = v_pipe.val;
    const _p$63 = "amber";
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([0.53, 0.46, _p$64]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([0.4, 0.46, _p$65]);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    const v_inlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_bonnet, _p$63, 0.027, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$33, _tmp$34, _M0FP36vectie14moontown_2dweb6bridge4list([0.28, 0.46, _p$66]), _M0FP36vectie14moontown_2dweb6bridge4list([0.17, 0.46, 0])])]);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 3 }], 1));
    const _p$67 = () => {
      const _tmp$37 = v_sphere.val;
      const _p$68 = "gold";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_valve, _p$68, 0, 0, 0, 0.032]);
    };
    const v_pilots = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "from", [_tmp$36, _p$67]);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 9 }], 1));
    const _p$68 = () => {
      const _tmp$39 = v_sphere.val;
      const _p$69 = "water";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_valve, _p$69, 0, 0, 0.064, 0.041]);
    };
    const v_liquid = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "from", [_tmp$38, _p$68]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_pilots]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_liquid])])));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$39 = 0;
    while (true) {
      const _ = _tmp$39;
      if (_ < _bind$5) {
        const item_13188 = _bind$6[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_13188, "userData"), "moving", true);
        _tmp$39 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$69 = (v_drop) => {
      const _p$70 = "Pilot air marker";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "name", _p$70);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_pilots, "forEach", [_p$69]);
    const _p$70 = (v_drop) => {
      const _p$71 = "Valve liquid marker";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "name", _p$71);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_liquid, "forEach", [_p$70]);
    const _tmp$40 = v_group.val;
    const _p$71 = "Inlet and outlet pipes";
    const v_pipes = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_valve, _p$71]);
    const _tmp$41 = v_pipe.val;
    const _p$72 = "water";
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, _p$74, 0]);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$75, _p$76, 0]);
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$77, 0.15, 0]);
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_pipes, _p$72, 0.044, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$42, _tmp$43, _tmp$44, _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, 0.15, 0])])]);
    const _tmp$45 = v_pipe.val;
    const _p$79 = "water";
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([0.48, 0.15, 0]);
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([0.56, 0.15, 0]);
    const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([0.56, _p$80, 0]);
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_pipes, _p$79, 0.044, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$46, _tmp$47, _tmp$48, _M0FP36vectie14moontown_2dweb6bridge4list([0.66, _p$81, 0])])]);
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_last_lift = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$82);
    const _tmp$49 = { _0: "valve", _1: v_valve };
    const _tmp$50 = { _0: "bonnet", _1: v_bonnet };
    const _p$83 = (v_phase, v_active) => {
      const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6number(0.137);
      const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.19, 0.37])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.67, 0.85]));
      const _p$85 = _tmp$51 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$84);
      const v_lift = _p$85;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_piston, "position"), "y", v_lift);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spring, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.572, v_lift));
      const _p$86 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_lift, v_last_lift.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$86)) {
        let v_i = 0;
        let first_13858 = true;
        while (true) {
          if (first_13858) {
            first_13858 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$87 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_vertices, "count"), "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$87)) {
            break;
          }
          const _tmp$52 = v_i;
          const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.278);
          const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(0.125) - _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
          const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$88) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profile, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)));
          const _p$90 = _tmp$53 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$89);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_vertices, "setY", [_tmp$52, _p$90]);
          continue;
        }
        let v_i$2 = 0;
        let first_13947 = true;
        while (true) {
          if (first_13947) {
            first_13947 = false;
          } else {
            v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
            v_i$2;
          }
          const _p$87 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wire, "count"), "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$87)) {
            break;
          }
          const _tmp$52 = v_i$2;
          const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(3) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
          const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wire_rest, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(_p$88, 1))));
          const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
          const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) / _M0FP36vectie14moontown_2dweb6bridge6number(7);
          const _p$90 = _tmp$54 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "floor", [_p$89]));
          const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$90) / _M0FP36vectie14moontown_2dweb6bridge6number(62);
          const _p$92 = _tmp$53 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$91);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_wire, "setY", [_tmp$52, _p$92]);
          continue;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_vertices, "needsUpdate", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_wire, "needsUpdate", true);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_diaphragm_geometry, "computeVertexNormals", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_spring_geometry, "computeVertexNormals", []);
        v_last_lift.val = v_lift;
        v_last_lift.val;
      }
      const v_air_on = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$87 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.11, ">");
        return _p$87;
      }), () => {
        const _p$87 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.71, "<");
        return _p$87;
      });
      const _p$87 = (v_dot, v_i) => {
        const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
        const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pilots, "length"));
        const _p$90 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$88, _p$89)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        const v_progress = _p$90;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", v_air_on);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_inlet, "getPoint", [v_progress, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pilots, "forEach", [_p$87]);
      const _p$88 = (v_dot, v_i) => {
        const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
        const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_liquid, "length"));
        const _p$91 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$89, _p$90)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        const v_progress = _p$91;
        const _p$92 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_lift, 0.061, ">");
        const v_open = _p$92;
        const _tmp$52 = v_lerp.val;
        const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.445);
        let _tmp$53;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_open)) {
          _tmp$53 = 0.445;
        } else {
          const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.146);
          _tmp$53 = _p$94;
        }
        const v_x = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_p$93, _tmp$53, v_progress]);
        const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position");
        const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.034);
        const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_x])) / _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$95 = _tmp$57 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$94);
        const _p$96 = _tmp$55 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$56, "max", [0, _p$95]));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "set", [v_x, _M0FP36vectie14moontown_2dweb6bridge3add(0.15, _p$96), 0.063]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
          const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.03, ">");
          return _p$97;
        }), () => {
          const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.96, "<");
          return _p$97;
        }));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_liquid, "forEach", [_p$88]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$49, _tmp$50, { _0: "run", _1: _p$83 }], 3));
  };
  v_diaphragm_valve.val = _p$21;
  const _p$22 = (v_parent, v_name, v_count, v_color, v_size) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: v_count }], 1));
    const _p$23 = () => {
      const v_drop = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sphere.val, [v_parent, v_color, 0, 0, 0, v_size]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "name", v_name);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "userData"), "moving", true);
      return v_drop;
    };
    const v_drops = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$23]);
    const _p$24 = (v_phase, v_on, v_point_at) => {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_drops, "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$2) {
          const item_15057 = _bind$3[_];
          _L: {
            const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_15057, "0");
            const v_drop = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_15057, "1");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "visible", v_on);
            const _p$25 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_on);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), "set", [0, 0, 0]);
              break _L;
            }
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(7);
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
            const _p$28 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$26, _p$27)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point_at, [_p$28, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), v_i]);
            break _L;
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$24;
  };
  v_cleaning_stream.val = _p$22;
  const _p$23 = (v_arm, v_reach) => {
    const _tmp = v_group.val;
    const _p$24 = "Internal mixing nozzle";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_reach);
    const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_arm, _p$24, _p$25, 0, 0]);
    const _tmp$2 = v_part.val;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.204);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.09, _p$26]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.204);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0.122, _p$27]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.043);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.122, _p$28]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.043);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.09, _p$29]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.204);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([0.09, _p$30])]);
    const _p$31 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$31]);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(1.04);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$3, _tmp$9, 36, _p$32, _p$33]);
    const _p$34 = "steel";
    const v_section = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_head, _tmp$10, _p$34, 0, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_section, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "steel"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_section, "material"), "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const _tmp$11 = v_group.val;
    const _p$35 = "Sectioned atomizer outlet";
    const v_cartridge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_head, _p$35]);
    const _tmp$12 = v_part.val;
    const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.298);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.021, _p$36]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.298);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.053, _p$37]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([0.105, _p$38]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0.079, _p$39]);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.298);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$14, _tmp$15, _tmp$16, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([0.021, _p$40])]);
    const _p$41 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$13, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "map", [_p$41]), 36]);
    const _p$42 = "copper";
    const v_mouth = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_cartridge, _tmp$19, _p$42, 0, 0, 0]);
    const _p$43 = "Atomizer outlet bore";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_mouth, "name", _p$43);
    const _tmp$20 = v__v.val;
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.193);
    const v_mixing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [0, _p$44, 0]);
    const _p$45 = "water";
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.061);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([0.058, 0.076, _p$46]);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.047);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([0.026, 0.005, _p$47]);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.138);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.028);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$21, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge4list([0.023, _p$48, _p$49])])]);
    const _p$50 = "amber";
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([0.043, 0.064, 0.071]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0.087, _p$51, 0.057]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.152);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([0.066, _p$52, 0.038])])])]);
    const _p$53 = (arg_0) => {
      const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_path = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_tail = _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "at", [_p$54]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pipe.val, [v_head, v_color, 0.017, v_path]);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pipe.val, [v_head, v_color, 0.009, _M0FP36vectie14moontown_2dweb6bridge4list([v_tail, _M0FP36vectie14moontown_2dweb6bridge4call(v_mixing, "toArray", [])])]);
    };
    const v_inlet_routes = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "map", [_p$53]);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.061);
    const _p$55 = "water";
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55]);
    const _p$56 = "amber";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, _M0FP36vectie14moontown_2dweb6bridge4list([0.071, _p$56])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$28 = 0;
    while (true) {
      const _ = _tmp$28;
      if (_ < _bind$2) {
        const item_16272 = _bind$3[_];
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_16272, "0");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_16272, "1");
        const _tmp$29 = v_pipe.val;
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.08, v_z]);
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_reach);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_arm, v_color, 0.024, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$30, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_p$57, 0.086), 0.08, v_z])])]);
        const _tmp$31 = v_disc.val;
        const _p$58 = "dark";
        const _p$59 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_head, _p$58, 0.06, 0.08, v_z, 0.066, 0.033, _p$59]);
        _tmp$28 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$29 = v_group.val;
    const _p$57 = "Independent front rinse nozzle";
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_reach);
    const v_rinse_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_arm, _p$57, _M0FP36vectie14moontown_2dweb6bridge3add(_p$58, 0.228), 0, 0]);
    const _tmp$30 = v_pipe.val;
    const _p$59 = "water";
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.103);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([0.02, 0.071, _p$60]);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.103);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([0.019, _p$61, _p$62]);
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.156);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_rinse_head, _p$59, 0.018, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$31, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$63, 0])])]);
    const _tmp$33 = v_part.val;
    const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.231);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0.022, _p$64]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.231);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([0.042, _p$65]);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.145);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([0.051, _p$66]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.145);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([0.022, _p$67]);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.231);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$35, _tmp$36, _tmp$37, _tmp$38, _M0FP36vectie14moontown_2dweb6bridge4list([0.022, _p$68])]);
    const _p$69 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$34, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "map", [_p$69]), 28]);
    const _p$70 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_rinse_head, _tmp$40, _p$70, 0, 0, 0]);
    const _tmp$41 = v_cleaning_stream.val;
    const _p$71 = "Front pre-rinse tracer";
    const _p$72 = "water";
    const v_wetting = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_rinse_head, _p$71, 5, _p$72, 0.028]);
    const _p$73 = "water";
    const _p$74 = "amber";
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, _p$74]);
    const _p$75 = (v_color, v_i) => {
      const _tmp$43 = v_cleaning_stream.val;
      const _p$76 = "Atomizer inlet tracer ";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_head, _M0FP36vectie14moontown_2dweb6bridge3add(_p$76, v_i), 4, v_color, 0.027]);
    };
    const v_feeds = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "map", [_p$75]);
    const _tmp$43 = v_cleaning_stream.val;
    const _p$76 = "Mixed spray tracer";
    const _p$77 = "water";
    const v_spray = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_head, _p$76, 11, _p$77, 0.029]);
    const _tmp$44 = v_part.val;
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "RingGeometry"), [0.031, 0.067, 24]);
    const _p$78 = "water";
    const v_active_impact = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_arm, _tmp$45, _p$78, 0, 0, 0]);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_active_impact, "rotation");
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$79) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "x", _p$80);
    const _p$81 = "Front spray impact";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_active_impact, "name", _p$81);
    const v_front_hit = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 0, 0]);
    const v_rinse_hit = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 0, 0]);
    const v_wafer_local = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 0, 0]);
    const _tmp$47 = v__v.val;
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.298);
    const v_outlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [0, _p$82, 0]);
    const _tmp$48 = v__v.val;
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.231);
    const v_rinse_outlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [0, _p$83, 0]);
    const _p$84 = (v_phase, v_rinsing, v_mixing_on, v_sample, v_gap) => {
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cartridge, "position");
      const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
      const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$85) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "y", _p$86);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_front_hit, "set", [0, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4call(v_head, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sample, "getWorldPosition", [v_wafer_local])]), "y"), 0.016), 0]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_rinse_hit, "set", [0, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4call(v_rinse_head, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sample, "getWorldPosition", [v_wafer_local])]), "y"), 0.016), 0]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_feeds, "entries", []));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$50 = 0;
      while (true) {
        const _ = _tmp$50;
        if (_ < _bind$5) {
          const item_17629 = _bind$6[_];
          const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_17629, "0");
          const v_feed = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_17629, "1");
          const _p$87 = (v_t, v_out) => _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_inlet_routes, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), "getPoint", [v_t])]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_feed, [v_phase, v_mixing_on, _p$87]);
          _tmp$50 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$87 = (v_t, v_out, v_i) => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "lerpVectors", [v_mixing, v_front_hit, v_t]);
        const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6number(0.058);
        const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_outlet, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_out, "y"));
        const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$88);
        const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_outlet, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_front_hit, "y"));
        const _p$90 = _tmp$53 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$89);
        const _p$91 = _tmp$51 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "max", [0, _p$90]));
        const v_fan = _p$91;
        const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_out, "x");
        const _tmp$55 = v_cos.val;
        const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2.4);
        const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_p$92])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fan);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_out, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$54, _p$93));
        const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_out, "z");
        const _tmp$57 = v_sin.val;
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2.4);
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$94])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fan);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_out, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$56, _p$95));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_spray, [v_phase, v_mixing_on, _p$87]);
      const _p$88 = (v_t, v_out) => _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "lerpVectors", [v_rinse_outlet, v_rinse_hit, v_t]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wetting, [v_phase, v_rinsing, _p$88]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_active_impact, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_rinsing, () => v_mixing_on));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active_impact, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_mixing_on) ? v_front_hit : v_rinse_hit]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active_impact, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active_impact, "position"), "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge5truth(v_mixing_on) ? v_head : v_rinse_head, "position"), "x")));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active_impact, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active_impact, "position"), "y"), 0.003));
      return v_active_impact;
    };
    return _p$84;
  };
  v_cleaner_nozzles.val = _p$23;
  const _p$24 = (v_cup) => {
    const v_section = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_plumbing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$25 = (v_parent, v_name, v_color, v_profile, arg_4, arg_5) => {
      const v_start = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0.94);
      const v_sweep = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => {
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
        return _p$26;
      });
      const _p$26 = (arg_0) => {
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
      };
      const v_contour = _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$26]);
      const v_surface = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part.val, [v_parent, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), v_contour, 36, v_start, v_sweep]), v_color, 0, 0, 0]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_surface, "material"), "clone", []));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_surface, "material"), "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "name", v_name);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_sweep, v__t_a_u.val, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        const v_cap = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ShapeGeometry"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), [v_contour])]);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_start, _M0FP36vectie14moontown_2dweb6bridge3add(v_start, v_sweep)]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$2) {
            const item_19421 = _bind$3[_];
            const v_face = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_cap, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_surface, "material")]);
            const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_face, "rotation");
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(item_19421);
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$29 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "y", _p$29);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_face]);
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_section.val = _p$25;
    const _p$26 = (v_color, v_radius, v_points) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pipe.val, [v_cup, v_color, v_radius, v_points]);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cup, "children");
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_body = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "at", [_p$27]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_body, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body, "material"), "clone", []));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body, "material"), "transparent", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body, "material"), "opacity", 0.4);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body, "material"), "depthWrite", false);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_plumbing.val = _p$26;
    const _p$27 = (v_points) => {
      const v_path = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CurvePath"), []);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_points, "slice", [1]);
      const _p$28 = (v_v, v_i) => _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineCurve3"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))])])), _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_v])]))])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "forEach", [_p$28]);
      return v_path;
    };
    v_route.val = _p$27;
    const v_angle = 0.81;
    const _p$28 = (v_r, v_y) => {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle]));
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle]));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, v_y, _p$30]);
    };
    const v_radial = _p$28;
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    const v_liquid_port = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [1.096, _p$29]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    const v_air_port = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [0.815, _p$30]);
    const v_floor = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "absarc", [0, 0, 1.214, 0, v__t_a_u.val]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_floor, "holes"), "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []), "absarc", [0, 0, 0.516, 0, v__t_a_u.val, true])]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_liquid_port, 0.047]), _M0FP36vectie14moontown_2dweb6bridge4list([v_air_port, 0.042])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_18623 = _bind$3[_];
        const group_18635 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_18623, "0");
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_18635, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_18635, "2");
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_18623, "1");
        const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_floor, "holes");
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "absarc", [v_x, _p$31, v_r, 0, v__t_a_u.val, true])]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$2 = v_part.val;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_floor, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.04 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 32 }], 3))]);
    const _p$31 = "steel";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.227);
    const v_tray = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_cup, _tmp$3, _p$31, 0, _p$32, 0]);
    const _p$33 = "Cleaner recovery floor with two ports";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tray, "name", _p$33);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tray, "rotation");
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "x", _p$35);
    const _tmp$5 = v_group.val;
    const _p$36 = "Cleaner outer splash cup";
    const v_outer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_cup, _p$36]);
    const _tmp$6 = v_section.val;
    const _p$37 = "Turned outer splash hood";
    const _p$38 = "teal";
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([1.178, _p$39]);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([1.214, _p$40]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([1.214, 0.323]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([1.088, 0.455]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([1.055, 0.455]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([1.178, 0.308]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_outer, _p$37, _p$38, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([1.178, _p$41])])]);
    const _tmp$13 = v_section.val;
    const _p$42 = "Outer cup clamping flange";
    const _p$43 = "steel";
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.137);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([1.183, _p$44]);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.137);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([1.274, _p$45]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.088);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([1.274, _p$46]);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.088);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([1.183, _p$47]);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.137);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_outer, _p$42, _p$43, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$14, _tmp$15, _tmp$16, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([1.183, _p$48])])]);
    const _tmp$18 = v_group.val;
    const _p$49 = "Cleaner chevron guide and hanging skirt";
    const v_inner = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_cup, _p$49]);
    const _tmp$19 = v_section.val;
    const _p$50 = "Annular sloped drip guide";
    const _p$51 = "panel";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([0.64, 0.062]);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([0.686, 0.108]);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([1.026, 0.022]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([1.026, _p$52]);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_inner, _p$50, _p$51, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, _tmp$21, _tmp$22, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([0.995, _p$53]), _M0FP36vectie14moontown_2dweb6bridge4list([0.995, 0.001]), _M0FP36vectie14moontown_2dweb6bridge4list([0.686, 0.084]), _M0FP36vectie14moontown_2dweb6bridge4list([0.64, 0.039]), _M0FP36vectie14moontown_2dweb6bridge4list([0.64, 0.062])])]);
    const _tmp$24 = v_group.val;
    const _p$54 = "Cleaner mist separation baffle";
    const v_weir = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_cup, _p$54]);
    const _tmp$25 = v_section.val;
    const _p$55 = "Raised annular separating wall";
    const _p$56 = "amber";
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([0.893, _p$57]);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([0.93, _p$58]);
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.054);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([0.93, _p$59]);
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.044);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([0.919, _p$60]);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.044);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([0.893, _p$61]);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_weir, _p$55, _p$56, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$26, _tmp$27, _tmp$28, _tmp$29, _tmp$30, _M0FP36vectie14moontown_2dweb6bridge4list([0.893, _p$62])])]);
    const _tmp$31 = v_section.val;
    const _p$63 = "Inner exhaust plenum wall";
    const _p$64 = "frame";
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([0.635, _p$65]);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([0.672, _p$66]);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([0.672, 0.064]);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0.635, 0.064]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_cup, _p$63, _p$64, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$32, _tmp$33, _tmp$34, _tmp$35, _M0FP36vectie14moontown_2dweb6bridge4list([0.635, _p$67])])]);
    const _p$68 = "waste";
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([v_liquid_port, 0.047, _p$68]);
    const _p$69 = "teal";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$36, _M0FP36vectie14moontown_2dweb6bridge4list([v_air_port, 0.042, _p$69])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$37 = 0;
    while (true) {
      const _ = _tmp$37;
      if (_ < _bind$5) {
        const item_20550 = _bind$6[_];
        const group_20562 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20550, "0");
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_20562, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_20562, "2");
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20550, "1");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20550, "2");
        const _tmp$38 = v_section.val;
        const _tmp$39 = v_group.val;
        const _p$70 = "Port flange";
        const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.228);
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_cup, _p$70, v_x, _p$71, v_z]);
        const _p$72 = "Bored outlet fitting";
        const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.071);
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([v_r, _p$73]);
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3add(v_r, 0.021);
        const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.071);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$42, _p$74]);
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_r, 0.021), 0.001]);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([v_r, 0.001]);
        const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.071);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_tmp$40, _p$72, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$41, _tmp$43, _tmp$44, _tmp$45, _M0FP36vectie14moontown_2dweb6bridge4list([v_r, _p$75])]), 0, v__t_a_u.val]);
        _tmp$37 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.165);
    const v_gutter = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [1.096, _p$70]);
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.315);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [1.096, _p$71]);
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.316);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([1.25, _p$72, 0.751]);
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.361);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([1.52, _p$73, 0.751]);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.361);
    const v_waste_line = _M0FP36vectie14moontown_2dweb6bridge4list([v_gutter, v_liquid_port, _tmp$38, _tmp$39, _tmp$40, _M0FP36vectie14moontown_2dweb6bridge4list([2.47, _p$74, 0.751])]);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.283);
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [0.815, _p$75]);
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.283);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([0.683, _p$76, 0.482]);
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.283);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([1.14, _p$77, 0.38]);
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.127);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([1.62, _p$78, 0.318]);
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.127);
    const v_exhaust_line = _M0FP36vectie14moontown_2dweb6bridge4list([v_air_port, _tmp$41, _tmp$42, _tmp$43, _tmp$44, _M0FP36vectie14moontown_2dweb6bridge4list([2.47, _p$79, 0.318])]);
    const _tmp$45 = v_plumbing.val;
    const _p$80 = "waste";
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.296);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$80, 0.054, _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [1.096, _p$81])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_waste_line, "slice", [2])])]))]);
    const _tmp$46 = v_plumbing.val;
    const _p$82 = "teal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [_p$82, 0.049, _M0FP36vectie14moontown_2dweb6bridge4call(v_exhaust_line, "slice", [1])]);
    const _p$83 = "Cleaner liquid outlet flange";
    const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.361);
    const _p$85 = "waste";
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$83, _p$84, 0.751, 0.077, _p$85]);
    const _p$86 = "Cleaner exhaust outlet flange";
    const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.127);
    const _p$88 = "teal";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$47, _M0FP36vectie14moontown_2dweb6bridge4list([_p$86, _p$87, 0.318, 0.071, _p$88])]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$48 = 0;
    while (true) {
      const _ = _tmp$48;
      if (_ < _bind$8) {
        const item_21473 = _bind$9[_];
        const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21473, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21473, "1");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21473, "2");
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21473, "3");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21473, "4");
        const v_joint = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_cup, v_name, 2.46, v_y, v_z]);
        const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_joint, "rotation");
        const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
        const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$89) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "z", _p$90);
        const _tmp$50 = v_section.val;
        const _p$91 = "Through-bore downstream flange";
        const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) - _M0FP36vectie14moontown_2dweb6bridge6number(0.022);
        const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$92, _p$93]);
        const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([v_r, _p$94]);
        const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge4list([v_r, 0.045]);
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) - _M0FP36vectie14moontown_2dweb6bridge6number(0.022);
        const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$95, 0.045]);
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) - _M0FP36vectie14moontown_2dweb6bridge6number(0.022);
        const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_joint, _p$91, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$51, _tmp$52, _tmp$53, _tmp$54, _M0FP36vectie14moontown_2dweb6bridge4list([_p$96, _p$97])]), 0, v__t_a_u.val]);
        _tmp$48 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$49 = v_route.val;
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [0.76, 0.401]);
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [0.97, 0.363]);
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [1.166, 0.27]);
    const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.125);
    const v_shed = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$50, _tmp$51, _tmp$52, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [1.166, _p$89]), v_gutter])]);
    const v_drain = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_route.val, [v_waste_line]);
    const _tmp$53 = v_route.val;
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [1.085, 0.259])]);
    const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.146);
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [1.085, _p$90])]);
    const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.146);
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [0.962, _p$91])]);
    const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.015);
    const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [0.962, _p$92])]);
    const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.015);
    const v_mist = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$54, _tmp$55, _tmp$56, _tmp$57, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [0.838, _p$93])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_exhaust_line])]))]);
    const _tmp$58 = v_cleaning_stream.val;
    const _p$94 = "Cleaner shed liquid tracer";
    const _p$95 = "water";
    const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge4list([v_shed, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [v_cup, _p$94, 8, _p$95, 0.033]), 0.13, 0.64]);
    const _tmp$60 = v_cleaning_stream.val;
    const _p$96 = "Cleaner waste outlet tracer";
    const _p$97 = "water";
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge4list([v_drain, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [v_cup, _p$96, 11, _p$97, 0.033]), 0.19, 0.82]);
    const _tmp$62 = v_cleaning_stream.val;
    const _p$98 = "Cleaner exhaust tracer";
    const _p$99 = "gold";
    const v_routes = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$59, _tmp$61, _M0FP36vectie14moontown_2dweb6bridge4list([v_mist, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [v_cup, _p$98, 16, _p$99, 0.029]), 0.035, 0.96])]);
    const _tmp$63 = { _0: "outer", _1: v_outer };
    const _tmp$64 = { _0: "inner", _1: v_inner };
    const _tmp$65 = { _0: "weir", _1: v_weir };
    const _p$100 = (v_phase, v_active) => {
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_routes);
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$66 = 0;
      while (true) {
        const _ = _tmp$66;
        if (_ < _bind$11) {
          const item_22683 = _bind$12[_];
          const v_path = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_22683, "0");
          const v_drops = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_22683, "1");
          const v_start = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_22683, "2");
          const v_end = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_22683, "3");
          const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
            const _p$101 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, v_start, ">");
            return _p$101;
          }), () => {
            const _p$101 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, v_end, "<");
            return _p$101;
          });
          const _p$101 = (v_progress, v_out) => _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "getPoint", [v_progress, v_out]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drops, [v_phase, _tmp$67, _p$101]);
          _tmp$66 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$63, _tmp$64, _tmp$65, { _0: "run", _1: _p$100 }], 4));
  };
  v_cleaner_recovery.val = _p$24;
  const _p$25 = (v_parent) => {
    const v_wall = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$26 = (v_owner, v_name, v_color, v_profile, arg_4, arg_5) => {
      const v_start = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0.94);
      const v_sweep = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => {
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
        return _p$27;
      });
      const _tmp = v_part.val;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
      const _p$27 = (arg_0) => {
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
      };
      const v_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_owner, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$27]), 32, v_start, v_sweep]), v_color, 0, 0, 0]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_face, "name", v_name);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_face, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color)), "clone", []));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_face, "material"), "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_wall.val = _p$26;
    const _tmp = v_group.val;
    const _p$27 = "CELLESTA-i chemistry recovery study";
    const v_station = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$27]);
    const _tmp$2 = v_group.val;
    const _p$28 = "Cleaner lifted drain selector";
    const v_selector = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_station, _p$28]);
    const _tmp$3 = v_wall.val;
    const _p$29 = "Two-tier guard lip";
    const _p$30 = "panel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_selector, _p$29, _p$30, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.866, 0.378]), _M0FP36vectie14moontown_2dweb6bridge4list([0.937, 0.347]), _M0FP36vectie14moontown_2dweb6bridge4list([1.009, 0.28]), _M0FP36vectie14moontown_2dweb6bridge4list([1.009, 0.191]), _M0FP36vectie14moontown_2dweb6bridge4list([0.977, 0.191]), _M0FP36vectie14moontown_2dweb6bridge4list([0.977, 0.276]), _M0FP36vectie14moontown_2dweb6bridge4list([0.926, 0.32]), _M0FP36vectie14moontown_2dweb6bridge4list([0.866, 0.349]), _M0FP36vectie14moontown_2dweb6bridge4list([0.866, 0.378])])]);
    const _tmp$4 = v_wall.val;
    const _p$31 = "Guard lower return skirt";
    const _p$32 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_selector, _p$31, _p$32, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.981, 0.201]), _M0FP36vectie14moontown_2dweb6bridge4list([1.013, 0.201]), _M0FP36vectie14moontown_2dweb6bridge4list([1.013, 0.067]), _M0FP36vectie14moontown_2dweb6bridge4list([0.981, 0.067]), _M0FP36vectie14moontown_2dweb6bridge4list([0.981, 0.201])])]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 1]);
    const _p$34 = (v_side) => {
      const _tmp$6 = v_group.val;
      const _p$35 = "Cup selector cylinder";
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(1.16);
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_station, _p$35, _p$36, 0, _p$37]);
      const _tmp$7 = v_disc.val;
      const _p$38 = "frame";
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.041);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_cylinder, _p$38, 0, _p$39, 0, 0.112, 0.23]);
      const _tmp$8 = v_disc.val;
      const _p$40 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_cylinder, _p$40, 0, 0.067, 0, 0.134, 0.033]);
      const _tmp$9 = v_box.val;
      const _p$41 = "steel";
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(1.04);
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_selector, _p$41, _p$42, 0.278, _p$43, 0.31, 0.042, 0.106]);
      const _tmp$10 = v_disc.val;
      const _p$44 = "steel";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_cylinder, _p$44, 0, 0.16, 0, 0.043, 0.24]);
    };
    const v_selector_rods = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$34]);
    const v_outlet_angle = 0.81;
    const _p$35 = (v_r, v_y) => {
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_outlet_angle]));
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_outlet_angle]));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, v_y, _p$37]);
    };
    const v_radial = _p$35;
    const _p$36 = "water";
    const _p$37 = "waste";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.887, _p$36, _p$37]);
    const _p$38 = "gold";
    const _p$39 = "teal";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([1.108, _p$38, _p$39])]);
    const _p$40 = (arg_0, v_index) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_fluid = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const v_hardware$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "2");
      const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const group_24184 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [v_r, _p$41]);
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_24184, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_24184, "2");
      const v_limits = _M0FP36vectie14moontown_2dweb6bridge5truth(v_index) ? _M0FP36vectie14moontown_2dweb6bridge4list([1.033, 1.198]) : _M0FP36vectie14moontown_2dweb6bridge4list([0.809, 0.963]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(0)), 0.023)]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(1));
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _p$42])]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$10 = 0;
      while (true) {
        const _ = _tmp$10;
        if (_ < _bind$2) {
          const item_24269 = _bind$3[_];
          const v_edge = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24269, "0");
          const v_inner = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24269, "1");
          const _tmp$11 = v_wall.val;
          const _p$43 = "Gutter upstand";
          const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.189);
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([v_edge, _p$44]);
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([v_edge, 0.031]);
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([v_inner, 0.031]);
          const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.189);
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([v_inner, _p$45]);
          const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.189);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_station, _p$43, v_hardware$2, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _tmp$13, _tmp$14, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([v_edge, _p$46])])]);
          _tmp$10 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_floor = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "absarc", [0, 0, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 0, v__t_a_u.val]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 0, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_limits, _M0FP36vectie14moontown_2dweb6bridge4text(0))]), _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_z, 0.037])]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$5) {
          const item_24543 = _bind$6[_];
          const v_fx = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24543, "0");
          const v_fz = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24543, "1");
          const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24543, "2");
          const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_floor, "holes");
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
          const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_fz);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "absarc", [v_fx, _p$43, v_radius, 0, v__t_a_u.val, true])]);
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$12 = v_part.val;
      const _tmp$13 = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_floor, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.035 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 24 }], 3))]);
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.189);
      const v_gutter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_station, _tmp$13, v_hardware$2, 0, _p$43, 0]);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_gutter, "rotation");
      const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "x", _p$45);
      let _tmp$15;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$46 = "Cleaner reuse gutter";
        _tmp$15 = _p$46;
      } else {
        const _p$46 = "Cleaner rinse gutter";
        _tmp$15 = _p$46;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_gutter, "name", _tmp$15);
      const _tmp$16 = v_group.val;
      let _tmp$17;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$46 = "Cleaner reuse port";
        _tmp$17 = _p$46;
      } else {
        const _p$46 = "Cleaner rinse port";
        _tmp$17 = _p$46;
      }
      const _tmp$18 = _tmp$17;
      const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.182);
      const v_fitting = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_station, _tmp$18, v_x, _p$46, v_z]);
      const _tmp$19 = v_wall.val;
      const _p$47 = "Drain nipple with open bore";
      const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.112);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([0.037, _p$48]);
      const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.112);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([0.055, _p$49]);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([0.055, 0]);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([0.037, 0]);
      const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.112);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_fitting, _p$47, v_hardware$2, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, _tmp$21, _tmp$22, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([0.037, _p$50])]), 0, v__t_a_u.val]);
      let v_y;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
        v_y = _p$51;
      } else {
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.424);
        v_y = _p$51;
      }
      const v_terminal = _M0FP36vectie14moontown_2dweb6bridge5truth(v_index) ? 0.38 : 0.92;
      const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.285);
      const v_route = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [v_r, _p$51]), _M0FP36vectie14moontown_2dweb6bridge4list([1.19, v_y, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([1.5, v_y, v_terminal]), _M0FP36vectie14moontown_2dweb6bridge4list([2.13, v_y, v_terminal])]);
      const v_line = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pipe.val, [v_station, v_hardware$2, 0.045, v_route]);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_station, "children");
      const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_sleeve = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "at", [_p$52]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sleeve, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_hardware$2)), "clone", []));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sleeve, "material"), "transparent", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sleeve, "material"), "opacity", 0.45);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sleeve, "material"), "depthWrite", false);
      const _tmp$25 = v_group.val;
      let _tmp$26;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$53 = "Cleaner chemistry return";
        _tmp$26 = _p$53;
      } else {
        const _p$53 = "Cleaner rinse discharge";
        _tmp$26 = _p$53;
      }
      const v_joint = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_station, _tmp$26, 2.12, v_y, v_terminal]);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_joint, "rotation");
      const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$53) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "z", _p$54);
      const _tmp$28 = v_wall.val;
      const _p$55 = "Bored hose union";
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([0.044, _p$56]);
      const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([0.072, _p$57]);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([0.072, 0.06]);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([0.044, 0.06]);
      const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_joint, _p$55, v_hardware$2, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$29, _tmp$30, _tmp$31, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([0.044, _p$58])]), 0, v__t_a_u.val]);
      const _tmp$33 = v_cleaning_stream.val;
      let _tmp$34;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$59 = "Cleaner reuse stream";
        _tmp$34 = _p$59;
      } else {
        const _p$59 = "Cleaner rinse stream";
        _tmp$34 = _p$59;
      }
      const v_flow = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_station, _tmp$34, 12, v_fluid, 0.042]);
      const _tmp$35 = v_cleaning_stream.val;
      let _tmp$36;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$59 = "Cleaner reuse falling liquid";
        _tmp$36 = _p$59;
      } else {
        const _p$59 = "Cleaner rinse falling liquid";
        _tmp$36 = _p$59;
      }
      const v_fall = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_station, _tmp$36, 7, v_fluid, 0.036]);
      const _tmp$37 = { _0: "line", _1: v_line };
      const _tmp$38 = { _0: "flow", _1: v_flow };
      const _tmp$39 = { _0: "fall", _1: v_fall };
      const _tmp$40 = { _0: "from", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [0.76, 0.403])])])) };
      const _tmp$41 = { _0: "at", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [v_r, _M0FP36vectie14moontown_2dweb6bridge5truth(v_index) ? 0.32 : 0.35])])])) };
      const _tmp$42 = v__v.val;
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.285);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$37, _tmp$38, _tmp$39, _tmp$40, _tmp$41, { _0: "to", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_radial, [v_r, _p$59])])])) }], 6));
    };
    const v_branches = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "map", [_p$40]);
    const _tmp$8 = { _0: "station", _1: v_station };
    const _tmp$9 = { _0: "selector", _1: v_selector };
    const _p$41 = (v_phase, v_active, v_selected, v_exploded) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_station, "visible", v_selected);
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.44, 0.57])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.86, 0.97]));
      const v_raised = _p$42;
      const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_selector, "position");
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(0.13) * _M0FP36vectie14moontown_2dweb6bridge6number(v_raised);
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(0.44) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$43, _p$44));
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_selector_rods);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$2) {
          const item_26432 = _bind$3[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_26432, "scale"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.22, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_selector, "position"), "y")));
          const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26432, "position");
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_26432, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.061, _p$45));
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_branches, "entries", []));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$5) {
          const item_26564 = _bind$6[_];
          const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26564, "0");
          const group_26582 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26564, "1");
          const v_line = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26582, "line");
          const v_flow = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26582, "flow");
          const v_fall = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26582, "fall");
          const v_from = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26582, "from");
          const v_at = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26582, "at");
          const v_to = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26582, "to");
          const v_enabled = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
              const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.58, ">");
              return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$45, () => {
                const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.86, "<");
                return _p$46;
              });
            } else {
              const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.14, ">");
              return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$45, () => {
                const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.4, "<");
                return _p$46;
              });
            }
          });
          const _p$45 = (v_progress, v_out) => _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(v_line, "getPoint", [v_progress])]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flow, [v_phase, v_enabled, _p$45]);
          const _p$46 = (v_progress, v_out) => {
            const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_progress, 0.3, "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
              const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress) / _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
              return _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "lerpVectors", [v_from, v_at, _p$48]);
            } else {
              const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress) - _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
              const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) / _M0FP36vectie14moontown_2dweb6bridge6number(0.7);
              return _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "lerpVectors", [v_at, v_to, _p$49]);
            }
          };
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fall, [v_phase, v_enabled, _p$46]);
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$8, _tmp$9, { _0: "animate", _1: _p$41 }], 3));
  };
  v_cleaner_liquid_separation.val = _p$25;
  const _p$26 = (v_shell, v_frame, v_top) => {
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "userData"), "inspectionDirection", _M0FP36vectie14moontown_2dweb6bridge4list([0.7, 0.22, 1]));
    const v_front = 2.88;
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.77);
    const v_back = _p$27;
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_back, v_front)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_center = _p$28;
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
    const v_depth = _p$29;
    const _tmp = v_group.val;
    const _p$30 = "CELLESTA-i four-port enclosure";
    const v_outer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_shell, _p$30]);
    const _tmp$2 = v_box.val;
    const _p$31 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_outer, _p$31, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_top, 0.045), v_center, 6.79, 0.11, _M0FP36vectie14moontown_2dweb6bridge3add(v_depth, 0.085)]);
    const _tmp$3 = v_box.val;
    const _p$32 = "light";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.357);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$34, 0.16);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_outer, _p$32, _p$33, _tmp$4, v_center, 0.1, _p$35, v_depth]);
    const _tmp$5 = v_box.val;
    const _p$36 = "light";
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, 0.16);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.73);
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_outer, _p$36, 0, _tmp$6, _p$38, 6.7, _p$39, 0.09]);
    const _tmp$7 = v_box.val;
    const _p$40 = "steel";
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.66);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_frame, _p$40, 0, 0.43, _p$41, 6.62, 0.17, 0.13]);
    const _tmp$8 = v_box.val;
    const _p$42 = "light";
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$43, 0.16);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.075);
    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_outer, _p$42, 0, _tmp$9, _p$44, 6.76, _p$45, 0.09]);
    const _tmp$10 = v_box.val;
    const _p$46 = "gasket";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_outer, _p$46, 0, 0.15, 2.28, 6.76, 0.25, 1.05]);
    const _tmp$11 = v_box.val;
    const _p$47 = "light";
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.41);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_outer, _p$47, 0, _p$48, v_front, 6.76, 0.83, 0.085]);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.7);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 1.7]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$2) {
        const item_27839 = _bind$3[_];
        const _tmp$13 = v_box.val;
        const _p$50 = "light";
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(1.03);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_outer, _p$50, item_27839, _p$51, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.01), 3.36, 0.5, 0.088]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$13 = v_group.val;
    const _p$50 = "CELLESTA-i front load island";
    const v_loader = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_shell, _p$50]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.52);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$51, _p$52, 0.84, 2.52]), "entries", []));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$5) {
        const item_28011 = _bind$6[_];
        const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_28011, "0");
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_28011, "1");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wet_load_port.val, [v_loader, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1), v_x, v_front, false]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$15 = v_group.val;
    const _p$53 = "CELLESTA-i right process fascia";
    const v_bank = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_shell, _p$53]);
    const _tmp$16 = v_box.val;
    const _p$54 = "light";
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$55, 0.16);
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_bank, _p$54, 3.36, _tmp$17, v_center, 0.09, _p$56, v_depth]);
    const _tmp$18 = v_box.val;
    const _p$57 = "black";
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$58, 0.13);
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_bank, _p$57, 3.418, _tmp$19, 1.28, 0.028, _p$59, 0.2]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.15, 1.8, 2.39]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$20 = 0;
    while (true) {
      const _ = _tmp$20;
      if (_ < _bind$8) {
        const item_28340 = _bind$9[_];
        const _tmp$21 = v_box.val;
        const _p$60 = "fascia";
        const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.235);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_bank, _p$60, 3.42, item_28340, _p$61, 0.028, 0.59, 2.807]);
        _tmp$20 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.47, 2.09]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$11) {
        const item_28443 = _bind$12[_];
        const v_band = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
        const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.99);
        const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_band, "moveTo", [_p$60, _p$61]);
        const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.068);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_band, "quadraticCurveTo", [0.04, 0.091, 0.99, _p$62]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_band, "lineTo", [0.99, 0.071]);
        const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.99);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_band, "quadraticCurveTo", [0.06, 0.134, _p$63, 0.058]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_band, "closePath", []);
        const _tmp$22 = v_part.val;
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ShapeGeometry"), [v_band, 8]);
        const _p$64 = "black";
        const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.235);
        const v_insert = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_bank, _tmp$23, _p$64, 3.44, item_28443, _p$65, 1.407]);
        const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_insert, "rotation");
        const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "y", _p$66);
        _tmp$21 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$22 = v_group.val;
    const _p$60 = "CELLESTA-i corner operator panel";
    const v_console = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_shell, _p$60, 3.425, 1.53, 2.15]);
    const _tmp$23 = v_box.val;
    const _p$61 = "black";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_console, _p$61, 0, 0, 0, 0.034, 0.73, 0.5]);
    const _tmp$24 = v_box.val;
    const _p$62 = "gasket";
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_console, _p$62, 0.025, _p$63, 0, 0.02, 0.28, 0.36]);
    const _tmp$25 = v_disc.val;
    const _p$64 = "gold";
    const _p$65 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_console, _p$64, 0.025, 0.243, 0.134, 0.114, 0.021, _p$65]);
    const _tmp$26 = v_disc.val;
    const _p$66 = "stop";
    const _p$67 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_console, _p$66, 0.04, 0.243, 0.134, 0.07, 0.024, _p$67]);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.125);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$68, _p$69, 0.052]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$27 = 0;
    while (true) {
      const _ = _tmp$27;
      if (_ < _bind$14) {
        const item_29124 = _bind$15[_];
        const _tmp$28 = v_box.val;
        const _p$70 = "panel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_console, _p$70, 0.021, 0.135, item_29124, 0.014, 0.037, 0.049]);
        _tmp$27 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_cleaner_cover.val = _p$26;
  const _p$27 = () => {
    const _tmp = v_mechanical_rig.val;
    const _p$28 = "WC-07 Single-wafer cleaner";
    const v_rig = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$28, 2.77, v_cleaner_cover.val]);
    const v_root = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rig, "root");
    const _tmp$2 = v_group.val;
    const _p$29 = "Chamber base";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const v_pedestal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$29, _p$30, 0.97, 0.14]);
    const _tmp$3 = v_box.val;
    const _p$31 = "frame";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.512);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_pedestal, _p$31, 0, _p$32, 0, 2.72, 0.164, 2.49]);
    const _tmp$4 = v_box.val;
    const _p$33 = "frame";
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.326);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.121);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_pedestal, _p$33, 0, _p$34, _p$35, 2.72, 0.26, 0.18]);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.246);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 1.246]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_29525 = _bind$3[_];
        const _tmp$6 = v_box.val;
        const _p$37 = "rail";
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.317);
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.754);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_pedestal, _p$37, item_29525, _p$38, _p$39, 0.18, 0.27, 0.66]);
        const _tmp$7 = v_box.val;
        const _p$40 = "rail";
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.317);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_pedestal, _p$40, item_29525, _p$41, 1.03, 0.18, 0.27, 0.31]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = v_hardware.val;
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.203);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_pedestal, 0, _p$37, 0, 2.49, 2.01]);
    const _tmp$7 = v_group.val;
    const _p$38 = "Spin cup and seal";
    const v_cup = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_pedestal, _p$38]);
    const v_recovery = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cleaner_recovery.val, [v_cup]);
    const _tmp$8 = v_group.val;
    const _p$39 = "Spindle and motor cartridge";
    const v_rotor_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_pedestal, _p$39]);
    const _tmp$9 = v_motor.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_rotor_mount, _p$40, 0.32, 0.37]);
    const _tmp$10 = v_disc.val;
    const _p$41 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_rotor_mount, _p$41, 0, 0.017, 0, 0.8, 0.1]);
    const _tmp$11 = v_group.val;
    const _p$42 = "Cleaner spin chuck";
    const v_spindle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_rotor_mount, _p$42]);
    const _tmp$12 = v_disc.val;
    const _p$43 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_spindle, _p$43, 0, 0.135, 0, 0.8, 0.15]);
    const _tmp$13 = v_ring.val;
    const _p$44 = "steel";
    const v_chuck_rim = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_spindle, _p$44, 0, 0.222, 0, 0.87, 0.053]);
    const v_section_rim = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "steel"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_section_rim, "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_section_rim, "opacity", 0.24);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_section_rim, "depthWrite", false);
    const _tmp$14 = v_ring.val;
    const _p$45 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_spindle, _p$45, 0, 0.159, 0, 0.87, 0.032]);
    const _tmp$15 = v_group.val;
    const _p$46 = "Cleaner edge-held wafer";
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_spindle, _p$46]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_sample, 0, 0.76]);
    const _p$47 = "Cleaner wafer face";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "name", _p$47);
    const _tmp$17 = v_group.val;
    const _p$48 = "Cleaner chuck handoff datum";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_spindle, _p$48, 0, 0.387, 0]);
    const _tmp$18 = v_disc.val;
    const _p$49 = "water";
    const v_wet_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_sample, _p$49, 0, 0.019, 0, 0.12, 0.004]);
    const _p$50 = "Cleaner rotating wet film";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_wet_film, "name", _p$50);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_wet_film, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "water"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_film, "material"), "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_film, "material"), "opacity", 0.28);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_film, "material"), "depthWrite", false);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_film, "userData"), "moving", true);
    const _tmp$19 = v_group.val;
    const _p$51 = "Cleaner spindle runout gauge";
    const v_runout_gauge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_pedestal, _p$51, 0, 0.387, 0]);
    const _tmp$20 = v_group.val;
    const _p$52 = "Cleaner runout probe tip";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_runout_gauge, _p$52, _p$53, 0, 0]);
    const _tmp$21 = v_box.val;
    const _p$54 = "frame";
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.97);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.081);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_runout_gauge, _p$54, _p$55, _p$56, 0.21, 0.18, 0.46, 0.19]);
    const _tmp$22 = v_disc.val;
    const _p$57 = "gold";
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.92);
    const _p$59 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_runout_gauge, _p$57, _p$58, 0, 0.14, 0.15, 0.05, _p$59]);
    const _tmp$23 = v_box.val;
    const _p$60 = "steel";
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_runout_gauge, _p$60, _p$61, 0, 0.092, 0.18, 0.025, 0.035]);
    const v_clamped_wafer_y = 0.387;
    const v_pivots = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_index = 0;
    let first_31132 = true;
    while (true) {
      if (first_31132) {
        first_31132 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 3, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
        break;
      }
      const _tmp$24 = v_group.val;
      const _p$63 = "Pin mount";
      const v_bracket = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_spindle, _p$63]);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bracket, "rotation");
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 0.14)) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$64) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "y", _p$65);
      const _tmp$26 = v_box.val;
      const _p$66 = "frame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_bracket, _p$66, 0.57, 0.164, 0.05, 0.62, 0.08, 0.14]);
      const _tmp$27 = v_disc.val;
      const _p$67 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_bracket, _p$67, 0.854, 0.24, 0, 0.18, 0.101]);
      const _tmp$28 = v_disc.val;
      const _p$68 = "dark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_bracket, _p$68, 0.854, 0.295, 0, 0.14, 0.028]);
      const _tmp$29 = v_group.val;
      const _p$69 = "Cleaner eccentric pin";
      const v_pin = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_bracket, _p$69, 0.854, 0.27, 0]);
      const _tmp$30 = v_disc.val;
      const _p$70 = "gold";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_pin, _p$70, 0, 0.028, 0, 0.103, 0.121]);
      const _tmp$31 = v_box.val;
      const _p$71 = "copper";
      const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_pin, _p$71, _p$72, 0.069, 0.06, 0.19, 0.056, 0.116]);
      const _tmp$32 = v_box.val;
      const _p$73 = "gold";
      const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.151);
      const v_ramp = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_pin, _p$73, _p$74, 0.049, 0.117, 0.254, 0.032, 0.094]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_ramp, "rotation"), "z", 0.28);
      const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$75, 1]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$33 = 0;
      while (true) {
        const _ = _tmp$33;
        if (_ < _bind$5) {
          const item_31718 = _bind$6[_];
          const _tmp$34 = v_box.val;
          const _p$76 = "gold";
          const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
          const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31718) * _M0FP36vectie14moontown_2dweb6bridge6number(0.03);
          const v_lip = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_pin, _p$76, _p$77, _M0FP36vectie14moontown_2dweb6bridge3add(0.117, _p$78), 0.123, 0.096, 0.028, 0.098]);
          const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lip, "rotation");
          const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(item_31718);
          const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$79) * _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "z", _p$80);
          _tmp$33 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$34 = v_box.val;
      const _p$76 = "steel";
      const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.022);
      const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_pin, _p$76, _p$77, 0.176, 0.138, 0.182, 0.034, 0.124]), "rotation");
      const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "z", _p$78);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pivots, "push", [v_pin]);
      continue;
    }
    const _p$62 = "旋转卡盘与集液杯";
    const _p$63 = "三枚偏心销先托片，再转入 V 槽夹住边缘。卡盘停稳后，销才松开晶圆。";
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$64, 1.27, 0.29]);
    const _p$65 = (v_phase, v_active) => {
      let v_grip;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.1, 0.27])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.83, 0.97]));
        v_grip = _p$66;
      } else {
        v_grip = 1;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pivots);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$25 = 0;
      while (true) {
        const _ = _tmp$25;
        if (_ < _bind$5) {
          const item_32225 = _bind$6[_];
          const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32225, "rotation");
          const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.92);
          const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_grip);
          const _p$67 = _tmp$27 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$66);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "y", _p$67);
          _tmp$25 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$66 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "parent"), v_spindle);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$66)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_spindle, "add", [v_sample]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "position"), "set", [0, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [0.317, v_clamped_wafer_y, v_grip]), 0]);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spindle, "rotation");
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$67) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.31, 0.79]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "y", _p$68);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_rotor_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$62, _p$63, _tmp$24, _p$65]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rotor_assembly, [v_cup, 0, 0.92, 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rotor_assembly, [v_rotor_mount, 0.53, 0.39, 0.48]);
    const _tmp$25 = v_group.val;
    const _p$66 = "Cleaner splash cup lift drives";
    const v_cup_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_pedestal, _p$66]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.21);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, 1.21]);
    const _p$68 = (v_x) => {
      const _tmp$27 = v_group.val;
      const _p$69 = "Vertical cup actuator";
      const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
      const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      const v_drive = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_cup_lift, _p$69, v_x, _p$70, _p$71]);
      const _tmp$28 = v_disc.val;
      const _p$72 = "frame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_drive, _p$72, 0, 0, 0, 0.166, 0.34]);
      const _tmp$29 = v_disc.val;
      const _p$73 = "dark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_drive, _p$73, 0, 0.177, 0, 0.171, 0.045]);
      const _tmp$30 = v_disc.val;
      const _p$74 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_drive, _p$74, 0.162, 0.3, 0, 0.041, 0.651]);
      const _tmp$31 = v_group.val;
      const _p$75 = "Cup piston and guide carriage";
      const v_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_drive, _p$75]);
      const _tmp$32 = v_disc.val;
      const _p$76 = "steel";
      const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.157);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_lift, _p$76, 0, _p$77, 0, 0.058, 0.39]);
      const _tmp$33 = v_disc.val;
      const _p$78 = "rail";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_lift, _p$78, 0.162, 0.027, 0, 0.07, 0.077]);
      const _tmp$34 = v_box.val;
      const _p$79 = "frame";
      const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.122);
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$80) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [v_x]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_lift, _p$79, _p$81, 0, 0, 0.39, 0.067, 0.116]);
      return v_lift;
    };
    const v_cup_rods = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "map", [_p$68]);
    const _tmp$27 = v_group.val;
    const _p$69 = "Spray arm motor";
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
    const v_arm_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_root, _p$69, 0.7, 1.19, _p$70]);
    const _tmp$28 = v_disc.val;
    const _p$71 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_arm_mount, _p$71, 0, 0.1, 0, 0.61, 0.18]);
    const _tmp$29 = v_fastener_ring.val;
    const _p$72 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_arm_mount, _p$72, 0.21, 0.24, 6]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_motor.val, [v_arm_mount, 0.31, 0.19, 0.26]);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pedestal, "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm_mount, "position"), "z"));
    const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm_mount, "position"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pedestal, "position"), "x"));
    const v_aligned = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "atan2", [_p$73, _p$74]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm_mount, "position"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pedestal, "position"), "x"));
    const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pedestal, "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm_mount, "position"), "z"));
    const v_reach = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "hypot", [_p$75, _p$76]);
    const _tmp$32 = v_group.val;
    const _p$77 = "Cleaner nozzle height gauge";
    const v_height_gauge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_pedestal, _p$77, 0.96, 0.662, 0.25]);
    const _tmp$33 = v_disc.val;
    const _p$78 = "steel";
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_height_gauge, _p$78, 0, _p$79, 0, 0.045, 0.48]);
    const _tmp$34 = v_box.val;
    const _p$80 = "gold";
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.012);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_height_gauge, _p$80, 0, _p$81, 0, 0.22, 0.024, 0.11]);
    const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(v_aligned) - _M0FP36vectie14moontown_2dweb6bridge6number(1.15);
    const v_parked = _p$82;
    const _tmp$35 = v_group.val;
    const _p$83 = "Swinging spray head";
    const v_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_arm_mount, _p$83, 0, 0.74, 0]);
    const _tmp$36 = v_disc.val;
    const _p$84 = "frame";
    const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_arm, _p$84, 0, _p$85, 0, 0.203, 0.282]);
    const _tmp$37 = v_disc.val;
    const _p$86 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_arm, _p$86, 0, 0.017, 0, 0.258, 0.05]);
    const _tmp$38 = v_box.val;
    const _p$87 = "light";
    const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_arm, _p$87, _p$88, 0, 0, 1.17, 0.112, 0.185]);
    const v_front_spray = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cleaner_nozzles.val, [v_arm, v_reach]);
    const _tmp$39 = v_group.val;
    const _p$89 = "Backside and bevel nozzle";
    const v_backside = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_pedestal, _p$89, 0.57, 0.109, 0.24]);
    const v_outlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 0.103, 0]);
    const _tmp$40 = v__v.val;
    const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(v_clamped_wafer_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.016);
    const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$90) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_backside, "position"), "y"));
    const v_underside_hit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [0.077, _p$91, 0.056]);
    const _tmp$41 = v_group.val;
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([v_backside]);
    const _p$92 = "Angled back rinse tip";
    const v_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$42, _M0FP36vectie14moontown_2dweb6bridge4list([_p$92]), _M0FP36vectie14moontown_2dweb6bridge4call(v_outlet, "toArray", [])]));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body, "quaternion"), "setFromUnitVectors", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 1, 0]), _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_underside_hit, "clone", []), "sub", [v_outlet]), "normalize", [])]);
    const _tmp$43 = v_part.val;
    const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.085);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([0.019, _p$93]);
    const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.085);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([0.052, _p$94]);
    const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([0.052, _p$95]);
    const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([0.019, _p$96]);
    const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.085);
    const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$45, _tmp$46, _tmp$47, _tmp$48, _M0FP36vectie14moontown_2dweb6bridge4list([0.019, _p$97])]);
    const _p$98 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$44, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$49, "map", [_p$98]), 24]);
    const _p$99 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_body, _tmp$50, _p$99, 0, 0, 0]);
    const _tmp$51 = v_part.val;
    const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.03);
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge4list([0.019, _p$100]);
    const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.03);
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([0.039, _p$101]);
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge4list([0.03, 0]);
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge4list([0.019, 0]);
    const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.03);
    const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$53, _tmp$54, _tmp$55, _tmp$56, _M0FP36vectie14moontown_2dweb6bridge4list([0.019, _p$102])]);
    const _p$103 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$52, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$57, "map", [_p$103]), 24]);
    const _p$104 = "amber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_body, _tmp$58, _p$104, 0, 0, 0]);
    const _tmp$59 = v_pipe.val;
    const _p$105 = "water";
    const _p$106 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _p$107 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge4list([0.43, _p$106, _p$107]);
    const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge4list([0.19, _p$108, _p$109]);
    const _p$110 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_backside, _p$105, 0.025, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$60, _tmp$61, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$110, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.041, 0])])]);
    const _tmp$62 = v_cleaning_stream.val;
    const _p$111 = "Backside rinse tracer";
    const _p$112 = "water";
    const v_underside = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [v_backside, _p$111, 7, _p$112, 0.027]);
    const v_back_origin = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 0, 0]);
    const v_wet_footprint = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 0, 0]);
    const _p$113 = "双流体喷头与背洗";
    const _p$114 = "纯水先润湿片面。纯水与氮气在喷嘴内汇合，摆臂从中心扫向外缘。背洗走独立喷嘴，停液后转盘甩干。";
    const _p$115 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$115, 1.52, 0.3]);
    const _p$116 = (v_phase, v_active, v_selected, v_gap) => {
      const v_sweep = _M0FP36vectie14moontown_2dweb6bridge3add(0.56, _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "userData"), "sweepError"), () => 0));
      const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [v_parked, v_aligned, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.02, 0.13])]);
      const _p$117 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sweep) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.24, 0.57]));
      const v_swing = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$64, _p$117);
      const v_operating = _M0FP36vectie14moontown_2dweb6bridge5truth(v_selected) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [v_swing, v_parked, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.58, 0.76])]) : v_parked;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation"), "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [v_operating, v_aligned, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_gap, 0, 0.21])]));
      const v_front_rinse = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$118 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.13, ">=");
        return _p$118;
      }), () => {
        const _p$118 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.231, "<");
        return _p$118;
      });
      const v_mixed = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$118 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.24, ">=");
        return _p$118;
      }), () => {
        const _p$118 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.578, "<");
        return _p$118;
      });
      const v_impact = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_front_spray, [v_phase, v_front_rinse, v_mixed, v_sample, v_gap]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wet_film, "visible", v_mixed);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_mixed)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_sample, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_impact, "getWorldPosition", [v_wet_footprint])]);
        const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [0.76, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_footprint, "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_footprint, "z")]), 0.058)]));
        const v_diameter = _p$118;
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_film, "scale"), "x", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_film, "scale"), "z", v_diameter));
      } else {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_film, "scale"), "x", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wet_film, "scale"), "z", 0.12));
      }
      const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4call(v_backside, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sample, "getWorldPosition", [v_back_origin])]), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.016);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_underside_hit, "y", _p$118);
      const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$119 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.613, ">=");
        return _p$119;
      }), () => {
        const _p$119 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.803, "<");
        return _p$119;
      });
      const _p$119 = (v_t, v_out) => _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "lerpVectors", [v_outlet, v_underside_hit, v_t]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_underside, [v_phase, _tmp$65, _p$119]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _tmp$66 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spindle, "rotation");
        const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
        const _p$120 = _M0FP36vectie14moontown_2dweb6bridge6number(1.45) * _M0FP36vectie14moontown_2dweb6bridge6number(v_phase);
        const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(9.5) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.2, 0.61]));
        const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$120, _p$121);
        const _p$122 = _M0FP36vectie14moontown_2dweb6bridge6number(1.52) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.8, 0.97]));
        const _p$123 = _tmp$67 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$68, _p$122));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$66, "y", _p$123);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_spray_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$113, _p$114, _tmp$63, _p$116, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.75, 1.66, 4.61])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_spray_assembly, [v_arm, 0, 0.37, 0.19]);
    const _tmp$64 = v_group.val;
    const _p$117 = "Cleaner supply";
    const _p$118 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.44);
    const v_supply = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [v_root, _p$117, _p$118, 1.33, 0.2]);
    const group_36377 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_diaphragm_valve.val, [v_supply]);
    const v_valve = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_36377, "valve");
    const v_bonnet = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_36377, "bonnet");
    const v_run = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_36377, "run");
    const _p$119 = "气控隔膜阀与供液";
    const _p$120 = "气压抬起活塞，压缩弹簧并带动隔膜离开阀座，液体才流到出口。卸压后弹簧压回隔膜。";
    const _p$121 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.44);
    const v_supply_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$119, _p$120, _M0FP36vectie14moontown_2dweb6bridge4list([_p$121, 1.65, 0.23]), v_run, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.42, 0.58, 2.98])]);
    const _p$122 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_supply_assembly, [v_bonnet, 0, 0.57, _p$122]);
    const _p$123 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_supply_assembly, [v_valve, _p$123, 0, 0.2]);
    const _p$124 = "回液与气液分离";
    const _p$125 = "蓝色废液落入外槽，金色气流绕过挡板进入独立排气口。停液后，晶圆继续甩干并排气。";
    const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge4list([0.59, 1.05, 0.47]);
    const _p$126 = (v_phase, v_active, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_recovery, "run", [v_phase, v_active]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_chuck_rim, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_selected) ? v_section_rim : _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "steel"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _tmp$66 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spindle, "rotation");
        const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
        const _p$127 = _M0FP36vectie14moontown_2dweb6bridge6number(2.15) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.06, 0.68]));
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge6number(1.1) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.65, 0.94]));
        const _p$129 = _tmp$67 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$127, _p$128));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$66, "y", _p$129);
        const _tmp$68 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation");
        const _tmp$69 = v_lerp.val;
        const _p$130 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.02, 0.08])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.6, 0.68]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$68, "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [v_parked, v_aligned, _p$130]));
        const _p$131 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.09, ">");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_front_spray, [v_phase, _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$131, () => {
          const _p$132 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.6, "<");
          return _p$132;
        }), false, v_sample, 0]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_drain_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$124, _p$125, _tmp$65, _p$126, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.94, 1.26, 4.88])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drain_assembly, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_recovery, "outer"), 0.12, 0.69, 0]);
    const _tmp$66 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_recovery, "inner");
    const _p$127 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drain_assembly, [_tmp$66, _p$127, 0.38, 0.06]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drain_assembly, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_recovery, "weir"), 0, 0.13, 0]);
    const _tmp$67 = v_group.val;
    const _p$128 = "Cleaner wafer loader guide";
    const _p$129 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    const v_load_rails = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [v_pedestal, _p$128, 0, _p$129, 0]);
    const v_loader_unit = 0.0055;
    const _tmp$68 = v_group.val;
    const _p$130 = "Cleaner transfer bridge";
    const v_bridge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$68, [v_load_rails, _p$130]);
    const _p$131 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$131, 0.48]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$69 = 0;
    while (true) {
      const _ = _tmp$69;
      if (_ < _bind$5) {
        const item_37592 = _bind$6[_];
        const _tmp$70 = v_box.val;
        const _p$132 = "frame";
        const _p$133 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.052);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [v_load_rails, _p$132, item_37592, _p$133, 1.98, 0.13, 0.104, 1.5]);
        const _tmp$71 = v_box.val;
        const _p$134 = "steel";
        const _p$135 = _M0FP36vectie14moontown_2dweb6bridge6number(6.25) * _M0FP36vectie14moontown_2dweb6bridge6number(v_loader_unit);
        const _p$136 = _M0FP36vectie14moontown_2dweb6bridge6number(15) * _M0FP36vectie14moontown_2dweb6bridge6number(v_loader_unit);
        const _p$137 = _M0FP36vectie14moontown_2dweb6bridge6number(12.5) * _M0FP36vectie14moontown_2dweb6bridge6number(v_loader_unit);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [v_load_rails, _p$134, item_37592, _p$135, 1.98, _p$136, _p$137, 1.5]);
        const _tmp$72 = v_rail_slider.val;
        const _p$138 = "Cleaner transfer recirculating carriage";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$72, [v_bridge, _p$138, item_37592, 0, 0, v_loader_unit]);
        _tmp$69 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$70 = v_box.val;
    const _p$132 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [v_bridge, _p$132, 0, 0.167, 0, 1.14, 0.071, 0.19]);
    const _tmp$71 = v_group.val;
    const _p$133 = "Cleaner fork lift cylinder";
    const v_fork_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [v_bridge, _p$133]);
    const _tmp$72 = v_disc.val;
    const _p$134 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$72, [v_fork_lift, _p$134, 0, 0.3, 0, 0.15, 0.23]);
    const _tmp$73 = v_disc.val;
    const _p$135 = "steel";
    const v_fork_lift_rod = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [v_fork_lift, _p$135, 0, 0, 0, 0.062, 1]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork_lift_rod, "userData"), "moving", true);
    const _tmp$74 = v_group.val;
    const _p$136 = "Cleaner second-stage transfer slides";
    const v_fork_telescope = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$74, [v_pedestal, _p$136]);
    const _p$137 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$137, 0.45]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$75 = 0;
    while (true) {
      const _ = _tmp$75;
      if (_ < _bind$8) {
        const item_38181 = _bind$9[_];
        const _tmp$76 = v_box.val;
        const _p$138 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [v_fork_telescope, _p$138, item_38181, 0, 0, 0.057, 0.041, 1]);
        _tmp$75 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$76 = v_group.val;
    const _p$138 = "Cleaner wafer delivery fork";
    const v_load_fork = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [v_pedestal, _p$138, 0, 0.585, 2.04]);
    const _tmp$77 = v_box.val;
    const _p$139 = "frame";
    const _p$140 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.065);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [v_load_fork, _p$139, 0, _p$140, 0.53, 1.14, 0.125, 0.22]);
    const _tmp$78 = v_box.val;
    const _p$141 = "steel";
    const _p$142 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.195);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [v_load_fork, _p$141, 0, _p$142, 0.54, 0.31, 0.23, 0.18]);
    const _p$143 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$143, 0.42]), "entries", []));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$79 = 0;
    while (true) {
      const _ = _tmp$79;
      if (_ < _bind$11) {
        const item_38435 = _bind$12[_];
        const v_index$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_38435, "0");
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_38435, "1");
        const _tmp$80 = v_box.val;
        const _p$144 = "steel";
        const _p$145 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [v_load_fork, _p$144, v_x, _p$145, 0.076, 0.115, 0.038, 0.91]);
        const _tmp$81 = v_box.val;
        const _p$146 = "gold";
        const _p$147 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.01);
        const _p$148 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const v_support = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [v_load_fork, _p$146, v_x, _p$147, _p$148, 0.096, 0.02, 0.112]);
        const _p$149 = `Cleaner transfer fork contact ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index$2, 1))}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_support, "name", _p$149);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_support, "userData"), "moving", true);
        _tmp$79 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$144 = "送料叉与卡盘交接";
    const _p$145 = "两只滑块沿固定导轨前进，伸缩叉把晶圆送过杯沿。升降缸随叉降到卡盘，再退出。";
    const _p$146 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$146, 1.37, 1.3]);
    const _p$147 = (v_phase, v_active) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const v_approach = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.14, 0.49]);
        const v_seat = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.49, 0.61]);
        const v_lower = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.61, 0.7]);
        const v_retract = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.7, 0.93]);
        const _tmp$81 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_fork, "position");
        const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [0.585, 0.371, v_seat]));
        const _p$148 = _M0FP36vectie14moontown_2dweb6bridge6number(0.083) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lower);
        const _p$149 = _tmp$82 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$148);
        const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge6number(2.04);
        const _p$150 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_approach);
        const _p$151 = _tmp$83 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$150, v_retract));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$81, "set", [0, _p$149, _p$151]);
      }
      const _tmp$81 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position");
      const _tmp$82 = v_lerp.val;
      const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$148 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_fork, "position"), "z")) / _M0FP36vectie14moontown_2dweb6bridge6number(2.04);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$81, "z", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [1.45, 2.43, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$83, "min", [1, _p$148])]));
      const _p$149 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_fork, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      const _p$150 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$149) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_rails, "position"), "y"));
      const v_lift_y = _p$150;
      const _tmp$84 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork_lift_rod, "scale");
      const _p$151 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lift_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$84, "y", _p$151);
      const _tmp$85 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork_lift_rod, "position");
      const _p$152 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.34, v_lift_y)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$85, "y", _p$152);
      const v_fork_end = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_fork, "position"), "z"), 0.53);
      const v_carriage_end = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_rails, "position"), "z"));
      const _tmp$86 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork_telescope, "position");
      const _tmp$87 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_fork, "position"), "x");
      const _p$153 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_fork, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      const _p$154 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_fork_end, v_carriage_end)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$86, "set", [_tmp$87, _p$153, _p$154]);
      const _tmp$88 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork_telescope, "scale");
      const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$155 = _M0FP36vectie14moontown_2dweb6bridge6number(v_fork_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_carriage_end);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$88, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "abs", [_p$155]), 0.12));
      const _p$156 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$156)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pivots);
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$90 = 0;
      while (true) {
        const _ = _tmp$90;
        if (_ < _bind$14) {
          const item_39690 = _bind$15[_];
          const _tmp$91 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_39690, "rotation");
          const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge6number(0.92);
          const _p$157 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.59, 0.65]));
          const _p$158 = _tmp$92 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$157);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$91, "y", _p$158);
          _tmp$90 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$157 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.61, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$157)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_load_fork, "add", [v_sample]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "position"), "set", [0, 0.016, 0]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_loader_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$144, _p$145, _tmp$80, _p$147, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.65, 2.7, 5.73])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_loader_assembly, [v_load_rails, 0, 0.28, 0.23]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_loader_assembly, [v_load_fork, 0.24, 0.36, 0.16]);
    const v_separation = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cleaner_liquid_separation.val, [v_pedestal]);
    const _p$148 = "分类回收与排液";
    const _p$149 = "提升导流杯切换集液槽。蓝色冲洗液和金色回收液依次进入各自的出口。";
    const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge4list([0.24, 1.13, 0.5]);
    const _p$150 = (v_phase, v_active, v_selected, v_exploded) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_separation, "animate", [v_phase, v_active, v_selected, v_exploded]);
      const _p$151 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_cup, "visible", _p$151);
      const _p$152 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_load_rails, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_load_fork, "visible", _p$152));
      const _p$153 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_cup_lift, "visible", _p$153);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _tmp$82 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spindle, "rotation");
        const _p$154 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$155 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$154) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.1, 0.9]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$82, "y", _p$155);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$148, _p$149, _tmp$81, _p$150, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [1.58, 1.44, 4.51])]);
    const _p$151 = (v_index$2, v_mode, v_phase) => {
      const _p$152 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index$2, 4);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$152, () => {
        const _p$153 = "run";
        const _p$154 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$153);
        return _p$154;
      }))) {
        const _p$153 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.06, 0.14])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.92, 0.99]));
        const v_retract = _p$153;
        const _tmp$82 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_recovery, "outer"), "position");
        const _p$154 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.145);
        const _p$155 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$154) * _M0FP36vectie14moontown_2dweb6bridge6number(v_retract);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$82, "y", _p$155);
      }
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_cup_rods);
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$82 = 0;
      while (true) {
        const _ = _tmp$82;
        if (_ < _bind$14) {
          const item_40634 = _bind$15[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_40634, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(0.278, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cup, "position"), "y")), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_recovery, "outer"), "position"), "y")));
          _tmp$82 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "result", [_p$151]);
  };
  v_build_cleaner.val = _p$27;
  const _p$28 = (v_parent, v_width, v_depth, arg_3) => {
    const v_sectioned = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => false);
    let v_frame_depth;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sectioned)) {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
      v_frame_depth = _p$29;
    } else {
      v_frame_depth = v_depth;
    }
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_frame_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_frame_z = _p$30;
    const _tmp = v_box.val;
    const _p$31 = "frame";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$31, 0, _p$32, v_frame_z, v_width, 0.34, v_frame_depth]);
    const _tmp$2 = v_box.val;
    const _p$33 = "steel";
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.065);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_frame_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.065);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$33, 0, 0, v_frame_z, _p$34, 0.07, _p$35]);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sectioned)) {
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, 0.06);
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) - _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _p$39]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$2) {
          const item_41053 = _bind$3[_];
          const _tmp$5 = v_box.val;
          const _p$40 = "steel";
          const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, _p$40, item_41053, _p$41, _p$42, 0.1, 0.09, _p$43]);
          const _tmp$6 = v_box.val;
          const _p$44 = "frame";
          const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
          const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_parent, _p$44, item_41053, _p$45, _p$46, 0.1, 0.32, 0.12]);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, 0.13);
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) - _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _p$39]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_41230 = _bind$3[_];
        const _tmp$5 = v_box.val;
        const _p$40 = "panel";
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, _p$40, item_41230, 0.22, _p$41, 0.1, 0.45, _p$42]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = v_hardware.val;
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_frame_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, 0, 0.045, v_frame_z, _p$40, _p$41]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_module_frame.val = _p$28;
  const _p$29 = (v_parent, v_x, v_y, v_z, arg_4) => {
    const v_scale = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 1);
    const _tmp = v_group.val;
    const _p$30 = "Stacked hotplate module";
    const v_base = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$30, v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_base, "scale"), "setScalar", [v_scale]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_module_frame.val, [v_base, 1.45, 1.55]);
    const _tmp$2 = v_ring.val;
    const _p$31 = "gasket";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_base, _p$31, 0, 0.106, 0, 0.595, 0.044]);
    const _tmp$3 = v_ring.val;
    const _p$32 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_base, _p$32, 0, 0.034, 0, 0.595, 0.055]);
    const v_plate_y = 0.199;
    const v_plate_thickness = 0.056;
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "absarc", [0, 0, 0.58, 0, v__t_a_u.val, false]);
    const _tmp$4 = v_group.val;
    const _p$33 = "Three hotplate lift pins";
    const v_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_base, _p$33, 0, 0.187, 0]);
    const _tmp$5 = v_group.val;
    const _p$34 = "Hotplate wafer";
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_base, _p$34, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_plate_y, 0.016), 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_sample, 0, 0.51]);
    let v_i = 0;
    let first_41954 = true;
    while (true) {
      if (first_41954) {
        first_41954 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        break;
      }
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_a = _p$37;
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(0.32) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_a]));
      const v_px = _p$38;
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(0.32) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_a]));
      const v_pz = _p$39;
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "holes");
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_pz);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "absarc", [v_px, _p$40, 0.026, 0, v__t_a_u.val, true])]);
      const _tmp$8 = v_disc.val;
      const _p$41 = "steel";
      const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_lift, _p$41, v_px, _p$42, v_pz, 0.025, 0.305]);
      const _tmp$9 = v_disc.val;
      const _p$43 = "light";
      const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      const v_tip = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_lift, _p$43, v_px, _p$44, v_pz, 0.032, 0.04]);
      const _p$45 = `Hotplate lift pin seat ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1))}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_tip, "name", _p$45);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tip, "userData"), "moving", true);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.106, 0.127]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$10 = 0;
      while (true) {
        const _ = _tmp$10;
        if (_ < _bind$2) {
          const item_42302 = _bind$3[_];
          const _tmp$11 = v_ring.val;
          const _p$46 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_base, _p$46, v_px, item_42302, v_pz, 0.025, 0.007]);
          _tmp$10 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    const _tmp$6 = v_disc.val;
    const _p$35 = "steel";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.334);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_lift, _p$35, 0, _p$36, 0, 0.773, 0.032]);
    const _tmp$7 = v_disc.val;
    const _p$37 = "gold";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.406);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_lift, _p$37, 0, _p$38, 0, 0.14, 0.12]);
    const _tmp$8 = v_motor.val;
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_base, _p$39, 0.14, 0.24]);
    const _tmp$9 = v_part.val;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_plate, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: v_plate_thickness }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 12 }], 3))]);
    const _p$40 = "copper";
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_plate_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_plate_thickness);
    const v_plate_mesh = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_base, _tmp$10, _p$40, 0, _p$41, 0]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate_mesh, "rotation");
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$42) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "x", _p$43);
    const _p$44 = "Hotplate with lift-pin bores";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_plate_mesh, "name", _p$44);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.15, 0.29, 0.43]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$2) {
        const item_42730 = _bind$3[_];
        const _tmp$13 = v_ring.val;
        const _p$45 = "gold";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_base, _p$45, 0, 0.127, 0, item_42730, 0.016]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$13 = v_group.val;
    const _p$45 = "Driven hotplate cover";
    const v_lid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_base, _p$45, 0, 0.66, 0]);
    const _tmp$14 = v_disc.val;
    const _p$46 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_lid, _p$46, 0, 0.055, 0, 1.24, 0.17]);
    const _tmp$15 = v_disc.val;
    const _p$47 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_lid, _p$47, 0, 0.2, 0, 0.47, 0.16]);
    const _tmp$16 = v_fastener_ring.val;
    const _p$48 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_lid, _p$48, 0.153, 0.46, 6]);
    const _tmp$17 = v_pipe.val;
    const _p$49 = "amber";
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _p$51, 0]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, 0.25, _p$53]);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_base, _p$49, 0.032, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.26, _p$54])])]);
    const _tmp$20 = v_pipe.val;
    const _p$55 = "teal";
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([0.25, 0.1, _p$56]);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([0.3, 0.16, _p$57]);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_lid, _p$55, 0.043, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$21, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge4list([0.63, 0.16, _p$58])])]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "base", _1: v_base }, { _0: "lid", _1: v_lid }, { _0: "lift", _1: v_lift }, { _0: "sample", _1: v_sample }, { _0: "plateY", _1: v_plate_y }], 5));
  };
  v_bake_station.val = _p$29;
  const _p$30 = (v_parent, v_x, v_z, v_accent, v_label, arg_5) => {
    const v_sectioned = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => false);
    const v_base = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_parent, v_label, v_x, 0.94, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_module_frame.val, [v_base, 1.65, 1.77, v_sectioned]);
    const _tmp = v_group.val;
    const _p$31 = "Cup with front inspection opening";
    const v_bowl = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_base, _p$31, 0, 0.045, 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_spin_bowl.val, [v_bowl, 0.69, v_accent]);
    const _tmp$2 = v_group.val;
    const _p$32 = "Wafer and spindle";
    const v_rotor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_base, _p$32]);
    const _tmp$3 = v_disc.val;
    const _p$33 = "gasket";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_rotor, _p$33, 0, 0.16, 0, 1.1, 0.18]);
    const _tmp$4 = v_disc.val;
    const _p$34 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_rotor, _p$34, 0, 0.264, 0, 1.04, 0.02]);
    const _tmp$5 = v_group.val;
    const _p$35 = "Track process wafer";
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_rotor, _p$35, 0, 0.29, 0]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_sample, 0, 0.56]);
    const _tmp$6 = v_disc.val;
    const _p$36 = "resist";
    const v_coating = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_rotor, _p$36, 0, 0.31, 0, 1.05, 0.012]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coating, "userData"), "moving", true);
    const _tmp$7 = v_group.val;
    const _p$37 = "Metered nozzle assembly";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const v_tower = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_base, _p$37, 0.59, 0.47, _p$38]);
    const _tmp$8 = v_box.val;
    const _p$39 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_tower, _p$39, 0, 0.06, 0.3, 0.15, 0.13, 0.67]);
    const _tmp$9 = v_disc.val;
    const _p$40 = "steel";
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.048);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_tower, _p$40, 0, _p$41, 0.61, 0.12, 0.16]);
    const _tmp$10 = v_pipe.val;
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_tower, v_accent, 0.027, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.16, _p$42]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.16, 0.57]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.01, 0.61])])]);
    const v_supply = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_jets.val, [v_tower, 6, v_accent]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "base", _1: v_base }, { _0: "bowl", _1: v_bowl }, { _0: "rotor", _1: v_rotor }, { _0: "tower", _1: v_tower }, { _0: "sample", _1: v_sample }, { _0: "coating", _1: v_coating }, { _0: "supply", _1: v_supply }], 7));
  };
  v_track_spin.val = _p$30;
  const _p$31 = (v_parent, v_x, v_y, v_z) => {
    const _tmp = v_group.val;
    const _p$32 = "Pro Z alkali-develop backside rinse";
    const v_station = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$32, v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_module_frame.val, [v_station, 1.65, 1.77, true]);
    const _tmp$2 = v_group.val;
    const _p$33 = "Direct-drain developer cup";
    const v_basin = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_station, _p$33]);
    const v_floor = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "absarc", [0, 0, 0.76, 0, v__t_a_u.val]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_floor, "holes");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "absarc", [0.48, _p$34, 0.039, 0, v__t_a_u.val, true])]);
    const _tmp$5 = v_part.val;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_floor, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.035 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 24 }], 3))]);
    const _p$35 = "steel";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.066);
    const v_tray = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_basin, _tmp$6, _p$35, 0, _p$36, 0]);
    const _p$37 = "Developer cup with direct outlet bore";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tray, "name", _p$37);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tray, "rotation");
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "x", _p$39);
    const _tmp$8 = v_curved_wall.val;
    const _p$40 = "teal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_basin, _p$40, 0, 0.11, 0, 0.739, 0.29]);
    const _tmp$9 = v_ring.val;
    const _p$41 = "steel";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
    const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$42) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$44 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$43);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_basin, _p$41, 0, 0.258, 0, 0.739, 0.018, _p$44]), "rotation");
    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(5) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$45) / _M0FP36vectie14moontown_2dweb6bridge6number(6);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "z", _p$46);
    const _tmp$12 = v_pipe.val;
    const _p$47 = "waste";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.068);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.48, _p$48, 0.45]);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.48, _p$49, 0.45]);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.52, _p$50, 0.73]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    const v_drain = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_station, _p$47, 0.044, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$13, _tmp$14, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([0.71, _p$51, 0.91])])]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_station, "children");
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_drain_mesh = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "at", [_p$52]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_drain_mesh, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "waste"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drain_mesh, "material"), "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drain_mesh, "material"), "opacity", 0.55);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drain_mesh, "material"), "depthWrite", false);
    const _tmp$17 = v_cleaning_stream.val;
    const _p$53 = "Developer direct drain tracer";
    const _p$54 = "water";
    const v_drain_flow = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_station, _p$53, 8, _p$54, 0.038]);
    const _tmp$18 = v_group.val;
    const _p$55 = "Back-rinse wafer and chuck";
    const v_rotor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_station, _p$55]);
    const _tmp$19 = v_disc.val;
    const _p$56 = "gasket";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_rotor, _p$56, 0, 0.08, 0, 0.33, 0.19]);
    const _tmp$20 = v_disc.val;
    const _p$57 = "rail";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_rotor, _p$57, 0, 0.216, 0, 0.53, 0.108]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_rotor, 0.286, 0.56]);
    const _tmp$21 = v_group.val;
    const _p$58 = "Fixed dual rinse manifold";
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.066);
    const v_support = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_station, _p$58, 0, _p$59, 0.43]);
    const _tmp$22 = v_box.val;
    const _p$60 = "frame";
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_support, _p$60, 0, _p$61, 0, 0.66, 0.1, 0.19]);
    const _tmp$23 = v_box.val;
    const _p$62 = "teal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_support, _p$62, 0, 0.042, 0, 0.64, 0.089, 0.11]);
    const _tmp$24 = v_pipe.val;
    const _p$63 = "water";
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.041, 0.055]);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.041, 0.29]);
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_support, _p$63, 0.03, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _tmp$26, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$64, 0.5])])]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, 1]);
    const _p$66 = (v_side, v_index) => {
      const _tmp$28 = v__v.val;
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      const v_outlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$67, 0.179, 0.225]);
      const _tmp$29 = v__v.val;
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.315);
      const v_hit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_p$68, 0.27, 0.19]);
      const _tmp$30 = v_group.val;
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([v_station]);
      const _p$69 = "Fixed backside nozzle ";
      const v_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_p$69, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1))]), _M0FP36vectie14moontown_2dweb6bridge4call(v_outlet, "toArray", [])]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mount, "quaternion"), "setFromUnitVectors", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 1, 0]), _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_hit, "clone", []), "sub", [v_outlet]), "normalize", [])]);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
      const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.101);
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([0.017, _p$70]);
      const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.101);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([0.046, _p$71]);
      const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0.046, _p$72]);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([0.032, 0]);
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([0.017, 0]);
      const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.101);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$33, _tmp$34, _tmp$35, _tmp$36, _tmp$37, _M0FP36vectie14moontown_2dweb6bridge4list([0.017, _p$73])]);
      const _p$74 = (arg_0) => {
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y$2]);
      };
      const v_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$32, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "map", [_p$74]), 24]);
      const _tmp$39 = v_part.val;
      const _p$75 = "steel";
      const v_nipple = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_mount, v_body, _p$75, 0, 0, 0]);
      const _p$76 = "Through-bore backside nozzle tip";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_nipple, "name", _p$76);
      const _tmp$40 = v__v.val;
      const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
      const v_tail = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [0, _p$77, 0]), "applyQuaternion", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mount, "quaternion")]), "add", [v_outlet]);
      const _tmp$41 = v_pipe.val;
      const _p$78 = "teal";
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
      const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.024);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$79, _p$80, 0.43]);
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.024);
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$81, _p$82, 0.43]);
      const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.45);
      const v_supply = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_station, _p$78, 0.028, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$42, _tmp$43, _M0FP36vectie14moontown_2dweb6bridge4list([_p$83, 0.049, 0.33]), _M0FP36vectie14moontown_2dweb6bridge4call(v_tail, "toArray", [])])]);
      const _tmp$44 = v_cleaning_stream.val;
      const _p$84 = "Developer backside spray ";
      const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$84, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1));
      const _p$85 = "water";
      const v_jets$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_station, _tmp$45, 6, _p$85, 0.034]);
      const _tmp$46 = v_cleaning_stream.val;
      const _p$86 = "Backside nozzle feed ";
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$86, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1));
      const _p$87 = "water";
      const v_feed = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_station, _tmp$47, 4, _p$87, 0.033]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "outlet", _1: v_outlet }, { _0: "hit", _1: v_hit }, { _0: "mount", _1: v_mount }, { _0: "supply", _1: v_supply }, { _0: "jets", _1: v_jets$2 }, { _0: "feed", _1: v_feed }], 6));
    };
    const v_nozzles = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "map", [_p$66]);
    const _p$67 = (v_phase, v_active, v_selected, v_exploded) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_station, "visible", v_selected);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rotor, "rotation");
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$68) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.11, 0.94]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "y", _p$69);
      const v_wet = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.18, ">");
        return _p$70;
      }), () => {
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.72, "<");
        return _p$70;
      });
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.24, ">");
        return _p$70;
      }), () => {
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.89, "<");
        return _p$70;
      });
      const _p$70 = (v_p, v_out) => _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(v_drain, "getPoint", [v_p])]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_drain_flow, [v_phase, _tmp$29, _p$70]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_nozzles, "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$30 = 0;
      while (true) {
        const _ = _tmp$30;
        if (_ < _bind$2) {
          const item_46926 = _bind$3[_];
          const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_46926, "0");
          const group_46940 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_46926, "1");
          const v_outlet = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_46940, "outlet");
          const v_hit = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_46940, "hit");
          const v_mount = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_46940, "mount");
          const v_supply = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_46940, "supply");
          const v_jets$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_46940, "jets");
          const v_feed = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_46940, "feed");
          const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mount, "position");
          const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_outlet, "x");
          let _tmp$33;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
            _tmp$33 = 0.17;
          } else {
            const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
            _tmp$33 = _p$71;
          }
          const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$33) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
          const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$32, _p$71);
          const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_outlet, "y");
          const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(0.13) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
          const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$35, _p$72);
          const _tmp$37 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_outlet, "z");
          const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(0.17) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "set", [_tmp$34, _tmp$36, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$37, _p$73)]);
          const _p$74 = (v_p, v_out) => _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "lerpVectors", [v_outlet, v_hit, v_p]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_jets$2, [v_phase, v_wet, _p$74]);
          const _p$75 = (v_p, v_out) => _M0FP36vectie14moontown_2dweb6bridge4call(v_out, "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(v_supply, "getPoint", [v_p])]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_feed, [v_phase, v_wet, _p$75]);
          _tmp$30 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$67;
  };
  v_track_back_rinse.val = _p$31;
  const _p$32 = (v_coat) => {
    const _tmp = v_group.val;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "bowl");
    const _p$33 = "Coat cup drain and exhaust section";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_tmp$2, _p$33]);
    const _p$34 = (v_color, v_coordinates) => {
      const _tmp$3 = v_part.val;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
      const _p$35 = (arg_0) => {
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
      };
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(v_coordinates, "map", [_p$35]);
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _p$39 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$38);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$4, _tmp$5, 36, _p$36, _p$39]), v_color, 0, 0, 0]);
    };
    const v_profile = _p$34;
    const _p$35 = "steel";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([0.29, 0.12]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.4, 0.15]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0.57, 0.075]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.6, 0.035]);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_profile, [_p$35, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([0.6, _p$36])])]);
    const _p$37 = "copper";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.48, _p$38]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.48, _p$39]);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.72, _p$40]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_profile, [_p$37, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _tmp$8, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([0.72, _p$41])])]);
    const _p$42 = "panel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_profile, [_p$42, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.68, 0.23]), _M0FP36vectie14moontown_2dweb6bridge4list([0.63, 0.27]), _M0FP36vectie14moontown_2dweb6bridge4list([0.59, 0.26])])]);
    let v_i = 0;
    let first_47790 = true;
    while (true) {
      if (first_47790) {
        first_47790 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 12, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
        break;
      }
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 0.5));
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$45) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _p$47 = _tmp$11 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$46);
      const _p$48 = _tmp$10 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$47);
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) / _M0FP36vectie14moontown_2dweb6bridge6number(12);
      const v_angle = _M0FP36vectie14moontown_2dweb6bridge3add(_p$44, _p$49);
      const _tmp$12 = v_box.val;
      const _p$50 = "steel";
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle]));
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle]));
      const v_bridge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$50, _p$51, 0.081, _p$52, 0.057, 0.029, 0.105]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "rotation"), "y", v_angle);
      continue;
    }
    const _tmp$10 = v_group.val;
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "base");
    const _p$43 = "Sight sections for coat recovery";
    const v_lines = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$43]);
    const _tmp$12 = v_pipe.val;
    const _p$44 = "violet";
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.47, _p$45, 0.4]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.52, _p$46, 0.5]);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.52, _p$47, 0.69]);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const v_drain = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_lines, _p$44, 0.043, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$13, _tmp$14, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([0.69, _p$48, 0.91])])]);
    const _tmp$16 = v_pipe.val;
    const _p$49 = "teal";
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, 0.11, 0.41]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$51, 0.03, 0.5]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53, 0.65]);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const v_exhaust = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_lines, _p$49, 0.071, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$17, _tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55, 0.96])])]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lines, "children"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$20 = 0;
    while (true) {
      const _ = _tmp$20;
      if (_ < _bind$2) {
        const item_48269 = _bind$3[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(item_48269, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_48269, "material"), "clone", []));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_48269, "material"), "transparent", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_48269, "material"), "opacity", 0.53);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_48269, "material"), "depthWrite", false);
        _tmp$20 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$21 = v_group.val;
    const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "base");
    const _p$56 = "Separate liquid and exhaust bulkheads";
    const v_connections = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$22, _p$56]);
    const _tmp$23 = v_box.val;
    const _p$57 = "frame";
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_connections, _p$57, 0, _p$58, 1.05, 1.64, 0.39, 0.073]);
    const _tmp$24 = v_pipe.val;
    const _p$59 = "violet";
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0.69, _p$60, 0.91]);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_connections, _p$59, 0.043, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([0.69, _p$61, 1.095])])]);
    const _tmp$26 = v_pipe.val;
    const _p$62 = "teal";
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, _p$64, 0.96]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_connections, _p$62, 0.071, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _p$66, 1.095])])]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([0.69, _p$67, 0.157]);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$28, _M0FP36vectie14moontown_2dweb6bridge4list([_p$68, _p$69, 0.205])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$29 = 0;
    while (true) {
      const _ = _tmp$29;
      if (_ < _bind$5) {
        const item_48814 = _bind$6[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_48814, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_48814, "1");
        const v_diameter = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_48814, "2");
        const _tmp$30 = v_disc.val;
        const _p$70 = "steel";
        const _p$71 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_connections, _p$70, v_x, v_y, 1.095, v_diameter, 0.048, _p$71]);
        const _tmp$31 = v_disc.val;
        const _p$72 = "gasket";
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        const _p$74 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_connections, _p$72, v_x, v_y, 1.126, _p$73, 0.022, _p$74]);
        _tmp$29 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([v_drain, v_exhaust]);
    const _p$70 = (v_route, v_lane) => {
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
      const _p$71 = () => {
        const _tmp$33 = v_sphere.val;
        const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "base");
        let _tmp$35;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_lane)) {
          const _p$72 = "water";
          _tmp$35 = _p$72;
        } else {
          const _p$72 = "gold";
          _tmp$35 = _p$72;
        }
        const v_marker = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_tmp$34, _tmp$35, 0, 0, 0, 0.048]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_marker, "userData"), "moving", true);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "route", _1: v_route }, { _0: "marker", _1: v_marker }], 2));
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "from", [_tmp$32, _p$71]);
    };
    const v_drops = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "map", [_p$70]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "tower"), "position");
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.52);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "set", [0.62, 0.47, _p$71]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "tower"), "scale");
    const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [0.62, 0.52])) / _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "z", _p$72);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
    const v_center_angle = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "atan2", [_p$73, 0.52]);
    const _tmp$34 = v__v.val;
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.128);
    const v_tip = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [0, _p$74, 0.61]);
    const _tmp$35 = v_group.val;
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "tower")]);
    const _p$75 = "Coater nozzle outlet datum";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$36, _M0FP36vectie14moontown_2dweb6bridge4list([_p$75]), _M0FP36vectie14moontown_2dweb6bridge4call(v_tip, "toArray", [])]));
    const _tmp$37 = v__v.val;
    const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "tower"), "position"), "y"));
    const v_wafer_surface = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [0, _p$76, 0.61]);
    const _p$77 = (v_phase, v_active) => {
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.04, 0.21])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.49, 0.67]));
      const v_approach = _p$78;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "tower"), "rotation"), "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [0.39, v_center_angle, v_approach]));
      const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "rotor"), "rotation");
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2.8);
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$79) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.37, 0.99]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "y", _p$80);
      const v_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [0.012, 1.08, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.26, 0.74])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "coating"), "scale"), "set", [v_film, 0.012, v_film]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_coat, "supply", [v_phase, _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$81 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.23, ">");
        return _p$81;
      }), () => {
        const _p$81 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.45, "<");
        return _p$81;
      }), v_tip, v_wafer_surface]);
      const _p$81 = (v_lane, v_index) => {
        const _p$82 = (arg_0, v_i$2) => {
          const v_route = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "route");
          const v_marker = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "marker");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_marker, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
            const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, _M0FP36vectie14moontown_2dweb6bridge5truth(v_index) ? 0.25 : 0.53, ">");
            return _p$83;
          }), () => {
            const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.96, "<");
            return _p$83;
          }));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_marker, "visible"))) {
            const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
            const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lane, "length"));
            const _p$85 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$83, _p$84)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
            _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(v_route, "getPointAt", [_p$85, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_marker, "position")]);
          } else {
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_marker, "position"), "set", [0, 0, 0]);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_lane, "forEach", [_p$82]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_drops, "forEach", [_p$81]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$77;
  };
  v_coat_recovery.val = _p$32;
  const _p$33 = (v_parent, v_name, v_color, v_radius, v_height) => {
    const v_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferGeometry"), []);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferAttribute");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Float32Array");
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(33) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const v_positions = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$35]), 3]);
    const v_normals = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Float32Array"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_positions, "array"), "length")]);
    let v_i = 1;
    let first_50640 = true;
    while (true) {
      if (first_50640) {
        first_50640 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 3);
        v_i;
      }
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_normals, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
        break;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_normals, _M0FP36vectie14moontown_2dweb6bridge4text(v_i), 1);
      continue;
    }
    const _p$36 = "normal";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_geometry, "setAttribute", [_p$36, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferAttribute"), [v_normals, 3])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_positions, "setUsage", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DynamicDrawUsage")]);
    const _p$37 = "position";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_geometry, "setAttribute", [_p$37, v_positions]);
    const v_indices = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_i$2 = 0;
    let first_50878 = true;
    while (true) {
      if (first_50878) {
        first_50878 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 32, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
        break;
      }
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
      const v_a = _p$39;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_indices, "push", [v_a, _M0FP36vectie14moontown_2dweb6bridge3add(v_a, 2), _M0FP36vectie14moontown_2dweb6bridge3add(v_a, 1), _M0FP36vectie14moontown_2dweb6bridge3add(v_a, 1), _M0FP36vectie14moontown_2dweb6bridge3add(v_a, 2), _M0FP36vectie14moontown_2dweb6bridge3add(v_a, 3)]);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_geometry, "setIndex", [v_indices]);
    const v_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part.val, [v_parent, v_geometry, v_color, 0, v_height, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color)), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "material"), "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "frustumCulled", false);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "userData"), "moving", true);
    const _p$38 = (v_start, v_end, v_visible) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_visible, () => {
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_start);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$39, 0.0001, ">");
        return _p$40;
      }));
      const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "visible"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_start) / _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const v_first = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "acos", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [_p$40, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "min", [1, _p$41])])]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end) / _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const v_last = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "acos", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "max", [_p$42, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "min", [1, _p$43])])]);
      let v_i$3 = 0;
      let first_51462 = true;
      while (true) {
        if (first_51462) {
          first_51462 = false;
        } else {
          v_i$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$3, 1);
          v_i$3;
        }
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$3, 32, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
          break;
        }
        const _tmp$9 = v_lerp.val;
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) / _M0FP36vectie14moontown_2dweb6bridge6number(32);
        const v_angle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_first, v_last, _p$45]);
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle]));
        const v_x = _p$46;
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle]));
        const v_z = _p$47;
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_positions, "setXYZ", [_p$48, v_x, 0, v_z]);
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$49, 1);
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_positions, "setXYZ", [_tmp$10, v_x, 0, _p$50]);
        continue;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_positions, "needsUpdate", true);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$38;
  };
  v_liquid_band.val = _p$33;
}
function _M0FP36vectie14moontown_2dweb27equipment__cutaway__wet__js10initialize(bindings) {
  const v__p_i = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cos = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__t_a_u = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_smoothstep = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lerp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v__v = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_box_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cylinder_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_particle_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_group = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_part = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rail_slider = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_disc = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sphere = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_curved_wall = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pipe = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_hardware = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fastener_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_motor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wafer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_jets = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_batch_rigid_parts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_casework = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mechanical_rig = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wet_load_port = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_spin_bowl = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_diaphragm_valve = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cleaning_stream = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cleaner_nozzles = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cleaner_recovery = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cleaner_liquid_separation = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cleaner_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_cleaner = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_module_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bake_station = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_track_spin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_track_back_rinse = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_coat_recovery = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_liquid_band = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_develop_scan = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_track_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_track = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_brush_roller = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_brush_edge_clamp = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cmp_conditioner = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cmp_slurry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cmp_retaining_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_polisher_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cmp_optical_window = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_polisher = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_cutaway = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  _M0FP36vectie14moontown_2dweb27equipment__cutaway__wet__js19install__wet__parts(bindings, v__p_i, v_sin, v_cos, v__t_a_u, v_smoothstep, v_lerp, v__v, v_box_geometry, v_cylinder_geometry, v_particle_geometry, v_paint, v_group, v_part, v_box, v_rail_slider, v_disc, v_sphere, v_ring, v_curved_wall, v_pipe, v_hardware, v_fastener_ring, v_motor, v_wafer, v_jets, v_batch_rigid_parts, v_casework, v_mechanical_rig, v_wet_load_port, v_spin_bowl, v_diaphragm_valve, v_cleaning_stream, v_cleaner_nozzles, v_cleaner_recovery, v_cleaner_liquid_separation, v_cleaner_cover, v_build_cleaner, v_module_frame, v_bake_station, v_track_spin, v_track_back_rinse, v_coat_recovery, v_liquid_band);
  const _p$2 = (v_develop) => {
    const v_curtain = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "tower"), "visible", false);
    const _tmp = v_group.val;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "base");
    const _p$3 = "Slit scan rail and separate supplies";
    const v_scanning = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_tmp$2, _p$3]);
    const v_radius = 0.552;
    const v_surface = 0.319;
    const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.95);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$4, _p$5]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_51900 = _bind$3[_];
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.49, 0.595]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$5) {
            const item_51935 = _bind$6[_$2];
            const _tmp$5 = v_box.val;
            const _p$6 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_scanning, _p$6, 0, item_51935, item_51900, 1.71, 0.05, 0.065]);
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, 0.83]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$8) {
            const item_52011 = _bind$9[_$2];
            const _tmp$6 = v_box.val;
            const _p$7 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_scanning, _p$7, item_52011, 0.29, item_51900, 0.07, 0.59, 0.12]);
            _tmp$5 = _$2 + 1 | 0;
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
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 81 }], 1));
    const _p$6 = (_v__, v_i) => {
      const _tmp$7 = v__v.val;
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(1.8);
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(80);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) - _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$9 = _tmp$8 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$8);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(0.012);
      const _tmp$10 = v_cos.val;
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
      const _p$12 = _tmp$9 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_p$11]));
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(0.012);
      const _tmp$12 = v_sin.val;
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
      const _p$15 = _tmp$11 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_p$14]));
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_p$9, _p$12, _p$15]);
    };
    const v_thread = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "from", [_tmp$6, _p$6])]);
    const v_screw_thread = _M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry"), [v_thread, 80, 0.004, 4, false]);
    const _p$7 = (v_name, v_color, v_rail_z) => {
      const v_slide = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_scanning, v_name, 0, 0, 0]);
      const _tmp$7 = v_box.val;
      const _p$8 = "dark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_slide, _p$8, 0, 0.545, v_rail_z, 0.145, 0.179, 0.14]);
      const _tmp$8 = v_group.val;
      const _p$9 = `${_M0FP36vectie14moontown_2dweb6bridge4text(v_name)} traverse screw`;
      const v_screw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_scanning, _p$9, 0, 0.655, v_rail_z]);
      const _tmp$9 = v_disc.val;
      const _p$10 = "steel";
      const _p$11 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_screw, _p$10, 0, 0, 0, 0.024, 1.86, _p$11]);
      const _tmp$10 = v_part.val;
      const _p$12 = "gasket";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_screw, v_screw_thread, _p$12, 0, 0, 0]);
      const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.895);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 0.895]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$5) {
          const item_52683 = _bind$6[_];
          const _tmp$12 = v_disc.val;
          const _p$14 = "frame";
          const _p$15 = "x";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_scanning, _p$14, item_52683, 0.655, v_rail_z, 0.067, 0.046, _p$15]);
          _tmp$11 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$12 = v_disc.val;
      const _p$14 = "dark";
      const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
      const _p$16 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_scanning, _p$14, _p$15, 0.655, v_rail_z, 0.091, 0.12, _p$16]);
      const _tmp$13 = v_disc.val;
      const _p$17 = "rail";
      const _p$18 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_slide, _p$17, 0, 0.655, v_rail_z, 0.062, 0.106, _p$18]);
      const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 0.046]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$14 = 0;
      while (true) {
        const _ = _tmp$14;
        if (_ < _bind$8) {
          const item_52876 = _bind$9[_];
          const _tmp$15 = v_disc.val;
          const _p$20 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_slide, _p$20, item_52876, 0.648, _M0FP36vectie14moontown_2dweb6bridge3add(v_rail_z, 0.094), 0.023, 0.51]);
          _tmp$14 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$15 = v_group.val;
      const _p$20 = "Slit height carriage";
      const v_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_slide, _p$20]);
      const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 0.046]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$16 = 0;
      while (true) {
        const _ = _tmp$16;
        if (_ < _bind$11) {
          const item_53011 = _bind$12[_];
          const _tmp$17 = v_disc.val;
          const _p$22 = "frame";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_arm, _p$22, item_53011, 0.562, _M0FP36vectie14moontown_2dweb6bridge3add(v_rail_z, 0.094), 0.043, 0.093]);
          _tmp$16 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$17 = v_box.val;
      const _p$22 = "steel";
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_rail_z, 0.68)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(1.36) - _M0FP36vectie14moontown_2dweb6bridge6number(v_rail_z);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) - _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_arm, _p$22, 0, 0.558, _p$23, 0.126, 0.093, _p$25]);
      const _tmp$18 = v_group.val;
      const _p$26 = "Sectioned slit outlet";
      const v_neck = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_arm, _p$26, 0, 0.467, 0]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_neck, v_color, 0, 0.06, 0, 0.087, 0.105, 1.24]);
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.034);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.034]));
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$19 = 0;
      while (true) {
        const _ = _tmp$19;
        if (_ < _bind$14) {
          const item_53266 = _bind$15[_];
          const _tmp$20 = v_box.val;
          const _p$28 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_neck, _p$28, item_53266, 0, 0, 0.026, 0.038, 1.24]);
          _tmp$19 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$20 = v_pipe.val;
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.55, v_rail_z]);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.7, _M0FP36vectie14moontown_2dweb6bridge3add(v_rail_z, 0.14)]);
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_arm, v_color, 0.026, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$21, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.7, _p$28]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.63, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.51, 0])])]);
      const v_curtain$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_box.val, [v_slide, v_color, 0, 0.39, 0, 0.013, 1, 1]);
      const _p$29 = " curtain";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_curtain$2, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$29));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_curtain$2, "userData"), "moving", true);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "slide", _1: v_slide }, { _0: "arm", _1: v_arm }, { _0: "neck", _1: v_neck }, { _0: "curtain", _1: v_curtain$2 }, { _0: "screw", _1: v_screw }], 5));
    };
    const v_nozzle = _p$7;
    const _p$8 = "Developer slit carriage";
    const _p$9 = "violet";
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    const v_developer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_nozzle, [_p$8, _p$9, _p$10]);
    const _p$11 = "Rinse slit carriage";
    const _p$12 = "water";
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.95);
    const v_rinse = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_nozzle, [_p$11, _p$12, _p$13]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rinse, "neck"), "rotation");
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "z", _p$14);
    const _tmp$8 = v_liquid_band.val;
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "base");
    const _p$15 = "Developer puddle";
    const _p$16 = "resist";
    const v_developing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _p$15, _p$16, v_radius, _M0FP36vectie14moontown_2dweb6bridge3add(v_surface, 0.009)]);
    const _tmp$10 = v_liquid_band.val;
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "base");
    const _p$17 = "Rinsed area";
    const _p$18 = "water";
    const v_rinsing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$17, _p$18, v_radius, _M0FP36vectie14moontown_2dweb6bridge3add(v_surface, 0.013)]);
    const _p$19 = (arg_0, v_at, v_t, arg_3) => {
      const v_curtain$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "curtain");
      const v_reverse = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_at) * _M0FP36vectie14moontown_2dweb6bridge6number(v_at);
      const _p$22 = _tmp$14 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
      const v_half_width = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "sqrt", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "max", [0, _p$22])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_curtain$2, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_t, () => {
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_half_width, 0.009, ">");
        return _p$23;
      }));
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_curtain$2, "position");
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reverse) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_surface, 0.45)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "set", [_p$23, _p$24, 0]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_curtain$2, "rotation");
      let _tmp$17;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_reverse)) {
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        _tmp$17 = _p$25;
      } else {
        _tmp$17 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "z", _tmp$17);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_curtain$2, "scale");
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(0.45) - _M0FP36vectie14moontown_2dweb6bridge6number(v_surface);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "hypot", [_p$25, v_reverse]);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_half_width) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "set", [0.012, _tmp$20, _p$26]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_curtain.val = _p$19;
    const _tmp$12 = v_group.val;
    const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "rotor");
    const _p$20 = "Developed test pattern";
    const v_pattern = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _p$20, 0, 0.324, 0]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    let v_row = _p$21;
    let first_54441 = true;
    while (true) {
      if (first_54441) {
        first_54441 = false;
      } else {
        v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_row, 1);
        v_row;
      }
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row, 2, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
        break;
      }
      const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
      let v_col = _p$23;
      let first_54471 = true;
      while (true) {
        if (first_54471) {
          first_54471 = false;
        } else {
          v_col = _M0FP36vectie14moontown_2dweb6bridge3add(v_col, 1);
          v_col;
        }
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_col, 2, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
          break;
        }
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_row, v_col]), 2.8, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
          const _tmp$14 = v_box.val;
          const _p$26 = "violet";
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_col) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_pattern, _p$26, _p$27, 0, _p$28, 0.095, 0.007, 0.08]);
        }
        continue;
      }
      continue;
    }
    const _p$22 = (v_phase, v_active) => {
      const _tmp$14 = v_lerp.val;
      const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
      const v_dev_x = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_p$23, 0.64, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.13, 0.4])]);
      const _tmp$15 = v_lerp.val;
      const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
      const v_rinse_x = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_p$24, 0.64, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.56, 0.82])]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_developer, "slide"), "position");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(0.17) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.405, 0.44]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "x", _M0FP36vectie14moontown_2dweb6bridge3add(v_dev_x, _p$25));
      const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_developer, "arm"), "position");
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.06, 0.13]));
      const _p$27 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$26, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.4, 0.45])));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "y", _p$27);
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rinse, "slide"), "position");
      let _tmp$20;
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.56, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        const _tmp$21 = v_lerp.val;
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
        _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [0.79, _p$29, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.44, 0.51])]);
      } else {
        _tmp$20 = v_rinse_x;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "x", _tmp$20);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_developer, v_rinse]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$21 = 0;
      while (true) {
        const _ = _tmp$21;
        if (_ < _bind$5) {
          const item_55003 = _bind$6[_];
          const v_slide = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_55003, "slide");
          const v_screw = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_55003, "screw");
          const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_screw, "rotation");
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_slide, "position"), "x"));
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(0.225);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "x", _p$30);
          _tmp$21 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rinse, "arm"), "position");
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.51, 0.56]));
      const _p$30 = _tmp$23 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$29, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.82, 0.87])));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "y", _p$30);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_curtain.val, [v_developer, v_dev_x, _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.13, ">");
        return _p$31;
      }), () => {
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.4, "<");
        return _p$31;
      })]);
      const _tmp$24 = v_curtain.val;
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_rinse_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.053);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.56, ">");
        return _p$32;
      }), () => {
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.82, "<");
        return _p$32;
      });
      const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.053);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_rinse, _p$31, _tmp$25, _p$32]);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_rinse_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.053);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_developing, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "max", [_p$33, _p$34]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_radius, v_dev_x]), _M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.82, "<");
        return _p$35;
      })]);
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_rinse_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.053);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rinsing, [_p$35, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "min", [v_radius, _p$36]), _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.56, ">=");
        return _p$37;
      }), () => {
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.9, "<");
        return _p$37;
      })]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "coating");
      const _p$37 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$37, () => {
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.56, "<");
        return _p$38;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pattern, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.56, ">=");
        return _p$38;
      }));
      const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "rotor"), "rotation");
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) * _M0FP36vectie14moontown_2dweb6bridge6number(1.3);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.87, 1]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "y", _p$39);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$22;
  };
  v_develop_scan.val = _p$2;
  const _p$3 = (v_shell, v_frame, v_top) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "userData");
    const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "inspectionDirection", _M0FP36vectie14moontown_2dweb6bridge4list([_p$4, 0.22, 1]));
    const v_low_roof = 2.92;
    const v_front = 1.76;
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.32);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$5, v_low_roof]);
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.51);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4list([_p$6, v_top]), _M0FP36vectie14moontown_2dweb6bridge4list([3.32, v_top])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_55801 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_55801, "0");
        const v_height = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_55801, "1");
        const _tmp$4 = v_box.val;
        const _p$7 = "frame";
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$8, 0.14);
        const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.7);
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_frame, _p$7, v_x, _tmp$5, _p$9, 0.115, _p$10, 0.115]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_box.val;
    const _p$7 = "panel";
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.43);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_low_roof) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$9, 0.14);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.72);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_low_roof) - _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_frame, _p$7, _p$8, _tmp$5, _p$10, 1.86, _p$11, 0.09]);
    const _tmp$6 = v_box.val;
    const _p$12 = "panel";
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$13, 0.14);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.72);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_frame, _p$12, 0.94, _tmp$7, _p$14, 4.86, _p$15, 0.09]);
    const _tmp$8 = v_group.val;
    const _p$16 = "LITHIUS-style stepped loader housing";
    const v_loader = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shell, _p$16]);
    const _tmp$9 = v_box.val;
    const _p$17 = "light";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.45);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_loader, _p$17, _p$18, v_low_roof, 0.03, 1.93, 0.11, 3.55]);
    const _tmp$10 = v_box.val;
    const _p$19 = "light";
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.38);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_loader, _p$19, _p$20, 1.6, 0, 0.1, 2.58, 3.53]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 0.76]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$5) {
        const item_56449 = _bind$6[_];
        const _tmp$12 = v_box.val;
        const _p$22 = "black";
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.44);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_loader, _p$22, _p$23, 1.54, item_56449, 0.028, 1.02, 1.37]);
        const _tmp$13 = v_box.val;
        const _p$24 = "gasket";
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.46);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_loader, _p$24, _p$25, 1.54, item_56449, 0.014, 0.91, 1.27]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.98);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.3);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _p$23]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$8) {
        const item_56606 = _bind$9[_];
        const _tmp$13 = v_box.val;
        const _p$24 = "light";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_loader, _p$24, item_56606, 1.81, v_front, 0.655, 2.11, 0.09]);
        const _tmp$14 = v_box.val;
        const _p$25 = "light";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_loader, _p$25, item_56606, 0.55, v_front, 0.655, 0.38, 0.09]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$13 = v_box.val;
    const _p$24 = "light";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.742);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_loader, _p$24, _p$25, 1.6, v_front, 0.427, 2.54, 0.09]);
    let v_row = 0;
    let first_56824 = true;
    while (true) {
      if (first_56824) {
        first_56824 = false;
      } else {
        v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_row, 1);
        v_row;
      }
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        break;
      }
      const _tmp$14 = v_box.val;
      const _p$27 = "black";
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.74);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(2.68);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(0.275) * _M0FP36vectie14moontown_2dweb6bridge6number(v_row);
      const _p$30 = _tmp$15 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_loader, _p$27, _p$28, _p$30, 1.816, 0.32, 0.15, 0.023]);
      continue;
    }
    const _tmp$14 = v_group.val;
    const _p$26 = "Raised process enclosure";
    const v_housing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, _p$26]);
    const _tmp$15 = v_box.val;
    const _p$27 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_housing, _p$27, 0.93, _M0FP36vectie14moontown_2dweb6bridge3add(v_top, 0.035), 0, 4.91, 0.12, 3.58]);
    const _tmp$16 = v_box.val;
    const _p$28 = "light";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.51);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_top, v_low_roof)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(v_low_roof);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_housing, _p$28, _p$29, _p$30, 0, 0.09, _p$31, 3.54]);
    const _tmp$17 = v_box.val;
    const _p$32 = "light";
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, 0.13);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_housing, _p$32, 3.36, _tmp$18, 0, 0.1, _p$34, 3.52]);
    const _tmp$19 = v_box.val;
    const _p$35 = "light";
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_housing, _p$35, 0.92, _p$36, v_front, 4.86, 0.47, 0.09]);
    const _tmp$20 = v_box.val;
    const _p$37 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_housing, _p$37, 0.92, 0.54, v_front, 4.86, 0.42, 0.09]);
    const _tmp$21 = v_group.val;
    const _p$38 = "Twin six-tier process service doors";
    const v_service = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_shell, _p$38]);
    const _tmp$22 = v_box.val;
    const _p$39 = "black";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_service, _p$39, 1.25, 1.875, v_front, 2.34, 2.27, 0.083]);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.68, 1.82]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$11) {
        const item_57474 = _bind$12[_];
        let v_row$2 = 0;
        let first_57509 = true;
        while (true) {
          if (first_57509) {
            first_57509 = false;
          } else {
            v_row$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_row$2, 1);
            v_row$2;
          }
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row$2, 6, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
            break;
          }
          const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6number(2.79);
          const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(0.365) * _M0FP36vectie14moontown_2dweb6bridge6number(v_row$2);
          const _p$42 = _tmp$24 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
          const v_y = _p$42;
          const _tmp$25 = v_box.val;
          const _p$43 = "gasket";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_service, _p$43, item_57474, v_y, 1.807, 1.074, 0.215, 0.036]);
          const _tmp$26 = v_box.val;
          const _p$44 = "black";
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(item_57474) - _M0FP36vectie14moontown_2dweb6bridge6number(0.475);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_service, _p$44, _p$45, v_y, 1.835, 0.093, 0.193, 0.014]);
          const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.068);
          const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.023);
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, _p$47, 0.023, 0.068]));
          const _bind$14 = _bind$13.len;
          const _bind$15 = _bind$13.buf;
          let _tmp$27 = 0;
          while (true) {
            const _$2 = _tmp$27;
            if (_$2 < _bind$14) {
              const item_57715 = _bind$15[_$2];
              const _tmp$28 = v_box.val;
              const _p$48 = "steel";
              const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(item_57474) - _M0FP36vectie14moontown_2dweb6bridge6number(0.475);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_service, _p$48, _p$49, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, item_57715), 1.848, 0.029, 0.013, 0.012]);
              _tmp$27 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          continue;
        }
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$24 = v_group.val;
    const _p$40 = "Operator console and end access panels";
    const v_console = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_shell, _p$40]);
    const _tmp$25 = v_box.val;
    const _p$41 = "light";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.716);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_console, _p$41, _p$42, 1.875, v_front, 1.59, 2.27, 0.09]);
    const _tmp$26 = v_box.val;
    const _p$43 = "black";
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.75);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_console, _p$43, _p$44, 1.4, 1.825, 0.55, 0.46, 0.048]);
    const _tmp$27 = v_box.val;
    const _p$45 = "gasket";
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.75);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_console, _p$45, _p$46, 1.4, 1.853, 0.47, 0.38, 0.012]);
    const _tmp$28 = v_disc.val;
    const _p$47 = "gold";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.55);
    const _p$49 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_console, _p$47, _p$48, 1.79, 1.823, 0.113, 0.039, _p$49]);
    const _tmp$29 = v_disc.val;
    const _p$50 = "stop";
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.55);
    const _p$52 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_console, _p$50, _p$51, 1.79, 1.848, 0.07, 0.032, _p$52]);
    const _tmp$30 = v_box.val;
    const _p$53 = "black";
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.751);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_console, _p$53, _p$54, 1.94, 1.817, 0.38, 0.061, 0.018]);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.006);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.92);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.651);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$55, _p$56, _p$57]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$31 = 0;
    while (true) {
      const _ = _tmp$31;
      if (_ < _bind$14) {
        const item_58297 = _bind$15[_];
        const _tmp$32 = v_box.val;
        const _p$58 = "gasket";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_console, _p$58, item_58297, 1.691, 1.825, 0.046, 0.034, 0.021]);
        _tmp$31 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$32 = v_box.val;
    const _p$58 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_console, _p$58, 2.91, 1.875, v_front, 0.95, 2.27, 0.09]);
    let v_row$2 = 0;
    let first_58450 = true;
    while (true) {
      if (first_58450) {
        first_58450 = false;
      } else {
        v_row$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_row$2, 1);
        v_row$2;
      }
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row$2, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
        break;
      }
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6number(2.75);
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(0.34) * _M0FP36vectie14moontown_2dweb6bridge6number(v_row$2);
      const _p$61 = _tmp$33 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$60);
      const v_y = _p$61;
      const _tmp$34 = v_box.val;
      const _p$62 = "black";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_console, _p$62, 2.91, v_y, 1.819, 0.61, 0.228, 0.026]);
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([2.72, 2.91, 3.1]));
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$35 = 0;
      while (true) {
        const _ = _tmp$35;
        if (_ < _bind$17) {
          const item_58582 = _bind$18[_];
          const _tmp$36 = v_box.val;
          const _p$63 = "panel";
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.039);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_console, _p$63, item_58582, _p$64, 1.835, 0.15, 0.106, 0.014]);
          _tmp$35 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_track_cover.val = _p$3;
  const _p$4 = () => {
    const v_fork = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_saddle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fork_drive = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_follow_fork = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cooling = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_exposure = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$5 = () => {
      const v_endpoint = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork.val, "position"), "z"), 0.13);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_saddle.val, "position");
      const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork.val, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.01);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "y", _p$6);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork_drive.val, "position");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork.val, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_endpoint, 0.14)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [0, _p$7, _p$8]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork_drive.val, "scale");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_endpoint) - _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "abs", [_p$9]), 0.1));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_follow_fork.val = _p$5;
    const _tmp = v_mechanical_rig.val;
    const _p$6 = "CT-08 Coat and develop track";
    const v_rig = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$6, 3.45, v_track_cover.val]);
    const v_root = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rig, "root");
    const _tmp$2 = v_group.val;
    const _p$7 = "Transfer guideway";
    const v_guideway = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$7]);
    const v_rail_unit = 0.0039;
    const v_rail_base = 0.631;
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.58, 0.91]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_58931 = _bind$3[_];
        const _tmp$4 = v_box.val;
        const _p$8 = "dark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_guideway, _p$8, 0, 0.56, item_58931, 6.53, 0.17, 0.12]);
        const _tmp$5 = v_box.val;
        const _p$9 = "steel";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(6.25) * _M0FP36vectie14moontown_2dweb6bridge6number(v_rail_unit);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_rail_base, _p$10);
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(12.5) * _M0FP36vectie14moontown_2dweb6bridge6number(v_rail_unit);
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(15) * _M0FP36vectie14moontown_2dweb6bridge6number(v_rail_unit);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_guideway, _p$9, 0, _tmp$6, item_58931, 6.48, _p$11, _p$12]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.65);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.53);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _p$9, _p$10, 0.67, 1.77, 2.88]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$5) {
        const item_59113 = _bind$6[_];
        const _tmp$5 = v_box.val;
        const _p$11 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_root, _p$11, item_59113, 0.46, 0.745, 0.11, 0.34, 0.57]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = v_group.val;
    const _p$11 = "Horizontal transfer carriage";
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.58);
    const v_shuttle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_root, _p$11, _p$12, 0.71, 0.76]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 0.15]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$8) {
        const item_59309 = _bind$9[_];
        const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, 0.19]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$7 = 0;
        while (true) {
          const _$2 = _tmp$7;
          if (_$2 < _bind$11) {
            const item_59343 = _bind$12[_$2];
            const _tmp$8 = v_rail_slider.val;
            const _p$15 = "Track rail shoe";
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_rail_base) - _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shuttle, _p$15, item_59343, _p$16, item_59309, v_rail_unit]), "rotation");
            const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "y", _p$17);
            _tmp$7 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$7 = v_box.val;
    const _p$14 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shuttle, _p$14, 0, 0.096, 0, 0.68, 0.163, 0.63]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hardware.val, [v_shuttle, 0, 0.196, 0, 0.51, 0.45]);
    const _tmp$8 = v_box.val;
    const _p$15 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shuttle, _p$15, 0, 0.86, 0.28, 0.29, 1.41, 0.14]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.102);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 0.102]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$11) {
        const item_59624 = _bind$12[_];
        const _tmp$10 = v_box.val;
        const _p$17 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_shuttle, _p$17, item_59624, 0.855, 0.193, 0.042, 1.4, 0.04]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = v_group.val;
    const _p$17 = "Vertical fork";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
    v_fork.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_shuttle, _p$17, 0, 0.42, _p$18]);
    const _tmp$11 = v_group.val;
    const _p$19 = "Track vertical runner";
    v_saddle.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_shuttle, _p$19]);
    const _tmp$12 = v_box.val;
    const _tmp$13 = v_saddle.val;
    const _p$20 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _p$20, 0, 0, 0.144, 0.289, 0.219, 0.081]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.102);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 0.102]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$14) {
        const item_59952 = _bind$15[_];
        const _tmp$15 = v_box.val;
        const _tmp$16 = v_saddle.val;
        const _p$22 = "rail";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _p$22, item_59952, 0, 0.172, 0.057, 0.179, 0.031]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$15 = v_group.val;
    const _p$22 = "Track fork extension guides";
    v_fork_drive.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_shuttle, _p$22]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.194);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 0.194]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$17) {
        const item_60094 = _bind$18[_];
        const _tmp$17 = v_box.val;
        const _tmp$18 = v_fork_drive.val;
        const _p$24 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_tmp$18, _p$24, item_60094, 0, 0, 0.057, 0.043, 1]);
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$17 = v_box.val;
    const _tmp$18 = v_fork.val;
    const _p$24 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_tmp$18, _p$24, 0, 0, 0.03, 0.64, 0.09, 0.23]);
    const _tmp$19 = v_box.val;
    const _tmp$20 = v_fork.val;
    const _p$25 = "steel";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.023);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _p$25, 0, _p$26, 0.15, 0.21, 0.042, 0.49]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.24]));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$20) {
        const item_60506 = _bind$21[_];
        const _tmp$22 = v_box.val;
        const _tmp$23 = v_fork.val;
        const _p$28 = "steel";
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _p$28, item_60506, 0.045, _p$29, 0.12, 0.05, 0.54]);
        _tmp$21 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$22 = v_group.val;
    const _tmp$23 = v_fork.val;
    const _p$28 = "Transferred wafer";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const v_transfer_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _p$28, 0, 0.045, _p$29]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_transfer_wafer, 0.053, 0.53]);
    const _tmp$24 = v_group.val;
    const _p$30 = "Track wafer through all stations";
    const v_tracked_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_root, _p$30]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_tracked_wafer, 0, 0.53]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tracked_wafer, "visible", false);
    const _tmp$25 = v_group.val;
    const _p$31 = "Load cassette";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.57);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    const v_cassette = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_root, _p$31, _p$32, 1.05, _p$33]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_module_frame.val, [v_cassette, 1.33, 1.34]);
    let v_level = 0;
    let first_60932 = true;
    while (true) {
      if (first_60932) {
        first_60932 = false;
      } else {
        v_level = _M0FP36vectie14moontown_2dweb6bridge3add(v_level, 1);
        v_level;
      }
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_level, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        break;
      }
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
      const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 0.48]));
      const _bind$23 = _bind$22.len;
      const _bind$24 = _bind$22.buf;
      let _tmp$26 = 0;
      while (true) {
        const _ = _tmp$26;
        if (_ < _bind$23) {
          const item_60978 = _bind$24[_];
          const _tmp$27 = v_box.val;
          const _p$36 = "teal";
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(0.15) * _M0FP36vectie14moontown_2dweb6bridge6number(v_level);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_cassette, _p$36, item_60978, _M0FP36vectie14moontown_2dweb6bridge3add(0.29, _p$37), 0, 0.14, 0.055, 1.02]);
          _tmp$26 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    const _tmp$26 = v_box.val;
    const _p$34 = "panel";
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_cassette, _p$34, 0, 1.2, _p$35, 1.2, 0.1, 1.21]);
    const _p$36 = "横向搬送与升降叉";
    const _p$37 = "四只滑块沿双轨运行。立柱滑座升降，托叉独立伸出，把同一片晶圆送到各站。";
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([0.19, 1.67, 0.21]);
    const _p$38 = (_v__phase, _v__operating, _v__selected, v_exploded) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_transfer_wafer, "visible", true);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shuttle, "position");
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.58);
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(0.26) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$39, _p$40);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(0.34) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "set", [_tmp$29, _M0FP36vectie14moontown_2dweb6bridge3add(0.71, _p$41), 0.76]);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork.val, "position");
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(0.22) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3add(0.42, _p$42);
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(0.49) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "set", [0, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge3add(_p$43, _p$44)]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_transfer_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$36, _p$37, _tmp$27, _p$38, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.41, 3.85, 9.53])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_transfer_assembly, [v_guideway, 0, 0.08, 0.43]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_transfer_assembly, [v_transfer_wafer, 0, 0.43, 0.19]);
    const _tmp$28 = v_track_spin.val;
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.52);
    const _p$41 = "violet";
    const _p$42 = "Spin coater";
    const v_coat = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_root, _p$39, _p$40, _p$41, _p$42, true]);
    const _tmp$29 = v_group.val;
    const _p$43 = "Upper coat shelf";
    const v_coat_shelf = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_root, _p$43]);
    const _tmp$30 = v_box.val;
    const _p$44 = "frame";
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_coat_shelf, _p$44, _p$45, 1.88, _p$46, 1.72, 0.11, 1.48]);
    const _tmp$31 = v_track_spin.val;
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _p$49 = "violet";
    const _p$50 = "Upper coat chamber";
    const v_upper_coat = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_root, _p$47, _p$48, _p$49, _p$50]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_coat, "base"), "position"), "y", 2.11);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_coat, "base"), "scale"), "setScalar", [0.85]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_coat, "coating"), "scale"), "set", [0.78, 0.012, 0.78]);
    const v_run_coat = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_coat_recovery.val, [v_coat]);
    const _p$51 = "旋涂杯与气液分路";
    const _p$52 = "喷嘴先对准片心。旋转后，残胶沿导流环进入集液槽，排气则从另一条管路离开。";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, 1.17, _p$54]);
    const _p$55 = (v_phase, v_operating) => {
      const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_coat, "base");
      const _p$56 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_operating);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_coat_shelf, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "visible", _p$56));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_run_coat, [v_phase, v_operating]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$33 = v__v.val;
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    const v_coat_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$51, _p$52, _tmp$32, _p$55, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$56, 1.4, 3.7])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_coat_assembly, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "bowl"), 0, 0.69, 0.26]);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_coat, "base");
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_coat_assembly, [_tmp$34, _p$57, 0.46, _p$58]);
    const _tmp$35 = v_bake_station.val;
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const v_bake = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_root, 0.81, 1.03, _p$59]);
    const _tmp$36 = v_bake_station.val;
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const v_upper_bake = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_root, 0.81, 2.31, _p$60, 0.79]);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "base");
    const _p$61 = "Lower track hotplate module";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "name", _p$61);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_bake, "base");
    const _p$62 = "Upper track hotplate module";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "name", _p$62);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "sample");
    const _p$63 = "Tracked bake wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "name", _p$63);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_bake, "sample"), "visible", false);
    const _tmp$40 = v_group.val;
    const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "sample");
    const _p$64 = "Hotplate survey wafer";
    const v_survey = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_tmp$41, _p$64]);
    const v_lid_face = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "lid"), "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_lid_face, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid_face, "material"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid_face, "material"), "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid_face, "material"), "depthWrite", false);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0]);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([0.34, 0]);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.34]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, 0]);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$42, _tmp$43, _tmp$44, _tmp$45, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$66])]);
    const _p$67 = (arg_0, v_index) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _tmp$47 = v_pipe.val;
        const _p$68 = "copper";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_survey, _p$68, 0.008, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.023, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.023, v_z])])]);
      }
      const _tmp$47 = v_disc.val;
      const _p$68 = "steel";
      const v_sensor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_survey, _p$68, v_x, 0.028, v_z, 0.084, 0.024]);
      const _p$69 = `Hotplate survey point ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1))}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sensor, "name", _p$69);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sensor, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "steel"), "clone", []));
      return v_sensor;
    };
    const v_thermal_points = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "map", [_p$67]);
    const v_cold = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "teal"), "color");
    const v_warm = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "amber"), "color");
    const _tmp$47 = v_box.val;
    const _p$68 = "frame";
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_root, _p$68, 0.81, 1.99, _p$69, 1.53, 0.15, 1.42]);
    const _p$70 = "热板、顶针与交接叉";
    const _p$71 = "托叉把晶圆送入，三根顶针接住同一片晶圆。托叉退出后才落片合盖，开盖后原路取回。";
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([0.81, 1.36, _p$72]);
    const _p$73 = (v_phase, v_active, _v__selected, v_exploded) => {
      const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.03, 0.14])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.24, 0.32]));
      const v_load = _p$74;
      const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.82, 0.88])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.94, 1]));
      const v_pick = _p$75;
      const v_extended = _M0FP36vectie14moontown_2dweb6bridge3add(v_load, v_pick);
      const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.15, 0.23])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.33, 0.41]));
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$76, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.75, 0.81]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.89, 0.93]));
      const v_rise = _p$77;
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.43, 0.52])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.65, 0.74]));
      const v_closed = _p$78;
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "lift"), "position");
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_rise);
      const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.187, _p$79));
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(0.15) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      const _p$81 = _tmp$50 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$80);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "y", _p$81);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "lid"), "position");
      const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(0.378) * _M0FP36vectie14moontown_2dweb6bridge6number(v_closed);
      const _p$83 = _tmp$52 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$82);
      const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$83, _p$84));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "sample"), "position"), "set", [0, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "plateY"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "lift"), "position"), "y")]), 0.016), 0]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_survey, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$85 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.41, ">=");
        return _p$85;
      }), () => {
        const _p$85 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.73, "<=");
        return _p$85;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid_face, "material"), "opacity", _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_survey, "visible")) ? 0.38 : 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_survey, "visible"))) {
        const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
        const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$85);
        const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) - _M0FP36vectie14moontown_2dweb6bridge6number(0.664);
        const _p$87 = _tmp$54 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "max", [0, _p$86]));
        const v_cooling$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "exp", [_p$87]);
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_thermal_points, "entries", []));
        const _bind$23 = _bind$22.len;
        const _bind$24 = _bind$22.buf;
        let _tmp$56 = 0;
        while (true) {
          const _ = _tmp$56;
          if (_ < _bind$23) {
            const item_64297 = _bind$24[_];
            const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_64297, "0");
            const v_sensor = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_64297, "1");
            const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(42);
            const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$88);
            const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) - _M0FP36vectie14moontown_2dweb6bridge6number(0.41);
            const _p$90 = _tmp$59 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$89);
            const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$90);
            const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(0.06) * _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
            const _p$92 = _tmp$60 / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(1, _p$91));
            const _p$93 = _tmp$57 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "exp", [_p$92]));
            const v_heating = _p$93;
            const _tmp$61 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "userData");
            const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_heating) * _M0FP36vectie14moontown_2dweb6bridge6number(v_cooling$2);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$61, "response", _M0FP36vectie14moontown_2dweb6bridge3add(_p$94, _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "userData"), "offset"), () => 0)));
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "material"), "color"), "copy", [v_cold]), "lerp", [v_warm, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "clamp", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "userData"), "response"), 0, 1])]);
            _tmp$56 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shuttle, "position"), "x", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "base"), "position"), "x"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork.val, "position"), "y", 0.604);
        const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork.val, "position");
        const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
        const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$85);
        const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(0.73) * _M0FP36vectie14moontown_2dweb6bridge6number(v_extended);
        const _p$87 = _tmp$54 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$86);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$53, "z", _p$87);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_transfer_wafer, "visible", false);
        const _p$88 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.23, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$88, () => {
          const _p$89 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.88, ">");
          return _p$89;
        }))) {
          const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "sample"), "position");
          const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "sample"), "position"), "y");
          const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shuttle, "position"), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork.val, "position"), "y")), 0.086)) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "base"), "position"), "y"));
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$55, "y", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$56, "max", [_tmp$57, _p$89]));
          const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "sample"), "position");
          const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shuttle, "position"), "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork.val, "position"), "z"))) - _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
          const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$90) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "base"), "position"), "z"));
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "z", _p$91);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$49 = v__v.val;
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    const v_upper_bake_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$70, _p$71, _tmp$48, _p$73, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$74, 1.18, 3.68])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_upper_bake_assembly, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "base"), 0.21, 0.32, 0.51]);
    const _tmp$50 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_bake, "base");
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_upper_bake_assembly, [_tmp$50, _p$75, 0.59, 0.17]);
    const _tmp$51 = v_track_spin.val;
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const _p$77 = "teal";
    const _p$78 = "Developer and rinse bowl";
    const v_develop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_root, 2.49, _p$76, _p$77, _p$78]);
    const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "sample");
    const _p$79 = "Develop chuck wafer datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$52, "name", _p$79);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "coating"), "scale"), "set", [1.06, 0.012, 1.06]);
    const v_run_develop = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_develop_scan.val, [v_develop]);
    const _tmp$53 = v_group.val;
    const _p$80 = "Separate developer drain";
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    const v_develop_waste = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [v_root, _p$80, 2.52, 0.47, _p$81]);
    const _tmp$54 = v_box.val;
    const _p$82 = "gasket";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_develop_waste, _p$82, 0, 0.06, 0, 1.43, 0.18, 0.77]);
    const _tmp$55 = v_pipe.val;
    const _p$83 = "waste";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [v_develop_waste, _p$83, 0.06, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.42, 0.48, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0.42, 0.14, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0.42, 0.14, 0.42]), _M0FP36vectie14moontown_2dweb6bridge4list([0.74, 0.1, 0.47])])]);
    const _tmp$56 = v_group.val;
    const _p$84 = "Isolated developer waste union";
    const v_union = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [v_develop_waste, _p$84, 0.74, 0.1, 0.47]);
    const _tmp$57 = v_box.val;
    const _p$85 = "frame";
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.098);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [v_union, _p$85, 0, _p$86, 0, 0.36, 0.22, 0.31]);
    const _tmp$58 = v_disc.val;
    const _p$87 = "steel";
    const _p$88 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [v_union, _p$87, 0, 0, 0, 0.191, 0.051, _p$88]);
    const _tmp$59 = v_disc.val;
    const _p$89 = "gasket";
    const _p$90 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_union, _p$89, 0.035, 0, 0, 0.137, 0.038, _p$90]);
    const _tmp$60 = v_group.val;
    const _p$91 = "Upper develop shelf";
    const v_develop_shelf = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [v_root, _p$91]);
    const _tmp$61 = v_box.val;
    const _p$92 = "frame";
    const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.52);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [v_develop_shelf, _p$92, 2.49, 1.95, _p$93, 1.56, 0.14, 1.33]);
    const _tmp$62 = v_track_spin.val;
    const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _p$95 = "teal";
    const _p$96 = "Upper develop module";
    const v_second_develop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [v_root, 2.49, _p$94, _p$95, _p$96]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_second_develop, "base"), "position"), "y", 2.12);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_second_develop, "base"), "scale"), "setScalar", [0.78]);
    const _p$97 = "狭缝显影与逆向冲洗";
    const _p$98 = "两台电机分别驱动显影与冲洗狭缝。滑块沿丝杆平移，喷头沿短导轴升降。";
    const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge4list([2.49, 1.36, _p$99]);
    const _p$100 = (v_phase, v_operating) => {
      const _tmp$64 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_second_develop, "base");
      const _p$101 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_operating);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_develop_shelf, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$64, "visible", _p$101));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_run_develop, [v_phase, v_operating]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_develop_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$97, _p$98, _tmp$63, _p$100, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.36, 4.24, 1.38])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_develop_assembly, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "bowl"), 0, 0.64, 0.2]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_develop_assembly, [v_develop_waste, 0.29, 0.19, 0.49]);
    const _tmp$64 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_second_develop, "base");
    const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_develop_assembly, [_tmp$64, 0.14, 0.45, _p$101]);
    const v_rinse_back = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_track_back_rinse.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_root]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "base"), "position"), "toArray", [])]));
    const _p$102 = "显影杯双喷嘴背洗";
    const _p$103 = "两只固定喷嘴冲洗旋转晶圆的背面。液体落入显影杯，经底部独立出口直接排走。";
    const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge4list([2.49, 1.08, _p$104]);
    const _p$105 = (v_phase, v_active, v_selected, v_gap) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rinse_back, [v_phase, v_active, v_selected, v_gap]);
      const _tmp$66 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "base");
      const _p$106 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$66, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_develop_waste, "visible", _p$106));
      const _tmp$67 = v_exposure.val;
      const _p$107 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$67, "visible", _p$107);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_develop_shelf, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_second_develop, "base"), "visible", false));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$102, _p$103, _tmp$65, _p$105, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.45, 0.79, 3.52])]);
    const _tmp$66 = v_group.val;
    const _p$106 = "Track chill plate";
    v_cooling.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [v_root, _p$106, 0.8, 2.06, 0.43]);
    const _tmp$67 = v_box.val;
    const _tmp$68 = v_cooling.val;
    const _p$107 = "frame";
    const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [_tmp$68, _p$107, 0, _p$108, 0.02, 1.1, 0.15, 1.09]);
    const _tmp$69 = v_disc.val;
    const _tmp$70 = v_cooling.val;
    const _p$109 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [_tmp$70, _p$109, 0, 0.012, 0, 1.1, 0.044]);
    const _tmp$71 = v_pipe.val;
    const _tmp$72 = v_cooling.val;
    const _p$110 = "water";
    const _p$111 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    const _p$112 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _p$113 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$111, _p$112, _p$113]);
    const _p$114 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    const _p$115 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _p$116 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$114, _p$115, _p$116]);
    const _p$117 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _p$118 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    const _p$119 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [_tmp$72, _p$110, 0.027, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$73, _tmp$74, _M0FP36vectie14moontown_2dweb6bridge4list([_p$117, _p$118, _p$119])])]);
    const _tmp$75 = v_group.val;
    const _p$120 = "External exposure interface";
    v_exposure.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$75, [v_root, _p$120, 2.92, 1.58, 0.45]);
    const _tmp$76 = v_group.val;
    const _tmp$77 = v_exposure.val;
    const _p$121 = "Exposure interface wafer datum";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [_tmp$77, _p$121, 0, 0.044, 0]);
    const _tmp$78 = v_box.val;
    const _tmp$79 = v_exposure.val;
    const _p$122 = "frame";
    const _p$123 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [_tmp$79, _p$122, 0, _p$123, 0, 1.13, 0.22, 1.04]);
    const _p$124 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$124, 0.37]));
    const _bind$23 = _bind$22.len;
    const _bind$24 = _bind$22.buf;
    let _tmp$80 = 0;
    while (true) {
      const _ = _tmp$80;
      if (_ < _bind$23) {
        const item_67478 = _bind$24[_];
        const _tmp$81 = v_box.val;
        const _tmp$82 = v_exposure.val;
        const _p$125 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [_tmp$82, _p$125, item_67478, 0.003, 0, 0.13, 0.05, 0.87]);
        _tmp$80 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$125 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.585);
    const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$125, 0.585]));
    const _bind$26 = _bind$25.len;
    const _bind$27 = _bind$25.buf;
    let _tmp$81 = 0;
    while (true) {
      const _ = _tmp$81;
      if (_ < _bind$26) {
        const item_67552 = _bind$27[_];
        const _tmp$82 = v_box.val;
        const _tmp$83 = v_exposure.val;
        const _p$126 = "teal";
        const _p$127 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [_tmp$83, _p$126, item_67552, 0.12, _p$127, 0.1, 0.3, 0.12]);
        _tmp$81 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$82 = v_box.val;
    const _tmp$83 = v_exposure.val;
    const _p$126 = "teal";
    const _p$127 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [_tmp$83, _p$126, 0, 0.282, _p$127, 1.27, 0.084, 0.12]);
    const _tmp$84 = v_box.val;
    const _tmp$85 = v_exposure.val;
    const _p$128 = "violet";
    const _p$129 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const v_exposure_lamp = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$84, [_tmp$85, _p$128, 0, 0.23, _p$129, 0.36, 0.028, 0.05]);
    const _tmp$86 = v_group.val;
    const _tmp$87 = v_exposure.val;
    const _p$130 = "Exposure receiver fork";
    const v_receiver = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [_tmp$87, _p$130, 0, 0.008, 0]);
    const _tmp$88 = v_group.val;
    const _p$131 = "Exposure moving wafer seat";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [v_receiver, _p$131, 0, 0.016, 0]);
    const _p$132 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$132, 0.31]));
    const _bind$29 = _bind$28.len;
    const _bind$30 = _bind$28.buf;
    let _tmp$89 = 0;
    while (true) {
      const _ = _tmp$89;
      if (_ < _bind$29) {
        const item_67877 = _bind$30[_];
        const _tmp$90 = v_box.val;
        const _p$133 = "steel";
        const _p$134 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [v_receiver, _p$133, item_67877, _p$134, 0, 0.105, 0.036, 0.68]);
        const _tmp$91 = v_box.val;
        const _p$135 = "gold";
        const _p$136 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.006);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$91, [v_receiver, _p$135, item_67877, _p$136, 0.16, 0.085, 0.012, 0.09]);
        _tmp$89 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$90 = v_box.val;
    const _p$133 = "frame";
    const _p$134 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.048);
    const _p$135 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [v_receiver, _p$133, 0, _p$134, _p$135, 0.79, 0.085, 0.12]);
    const _tmp$91 = v__v.val;
    const _p$136 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.57);
    const _p$137 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$91, [_p$136, 1.384, _p$137]);
    const _tmp$93 = v__v.val;
    const _p$138 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$139 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.52);
    const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$93, [_p$138, 1.23, _p$139]);
    const _tmp$95 = v__v.val;
    const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "base"), "position"), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "plateY")), 0.016);
    const _p$140 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$95, [0.81, _tmp$96, _p$140]);
    const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.8, 2.11, 0.43]);
    const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [2.92, 1.624, 0.45]);
    const _tmp$100 = v__v.val;
    const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "base"), "position"), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "plateY")), 0.016);
    const _p$141 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$100, [0.81, _tmp$101, _p$141]);
    const _tmp$103 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.8, 2.11, 0.43]);
    const _tmp$104 = v__v.val;
    const _p$142 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const v_stops = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$92, _tmp$94, _tmp$97, _tmp$98, _tmp$99, _tmp$102, _tmp$103, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [2.49, 1.23, _p$142])]);
    const _tmp$105 = v_disc.val;
    const _p$143 = "resist";
    const v_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$105, [v_tracked_wafer, _p$143, 0, 0.016, 0, 1.05, 0.011]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "userData"), "moving", true);
    const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0]);
    const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge4list([0.34, 0]);
    const _tmp$108 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.34]);
    const _p$144 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$144, 0]);
    const _p$145 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$106, _tmp$107, _tmp$108, _tmp$109, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$145])]);
    const _p$146 = (arg_0, v_index) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const _tmp$111 = v_disc.val;
      const _p$147 = "resist";
      const v_point = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$111, [v_tracked_wafer, _p$147, v_x, 0.016, v_z, 0.111, 0.006]);
      const _p$148 = `Track resist profile point ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1))}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_point, "name", _p$148);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_point, "userData"), "moving", true);
      return v_point;
    };
    const v_resist_points = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$110, "map", [_p$146]);
    const _p$147 = (v_index, v_mode, v_phase) => {
      const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$148 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      const v_following = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$148, () => {
        const _p$149 = "run";
        const _p$150 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$149);
        return _p$150;
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(v_tracked_wafer, "visible", v_following);
      const v_others = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "sample"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_coat, "sample"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "sample"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_second_develop, "sample"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "sample")]);
      const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_others);
      const _bind$32 = _bind$31.len;
      const _bind$33 = _bind$31.buf;
      let _tmp$111 = 0;
      while (true) {
        const _ = _tmp$111;
        if (_ < _bind$32) {
          const item_68902 = _bind$33[_];
          const _p$149 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_following);
          _M0FP36vectie14moontown_2dweb6bridge3put(item_68902, "visible", _p$149);
          _tmp$111 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$112 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_coat, "coating");
      const _tmp$113 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_second_develop, "coating");
      const _p$149 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_following);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$112, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$113, "visible", _p$149));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_exposure_lamp, "visible", false);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_receiver, "position"), "set", [0, 0.008, 0]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "scale"), "set", [1.05, 0.011, 1.05]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "rotation"), "y", 0);
      const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_resist_points);
      const _bind$35 = _bind$34.len;
      const _bind$36 = _bind$34.buf;
      let _tmp$114 = 0;
      while (true) {
        const _ = _tmp$114;
        if (_ < _bind$35) {
          const item_69180 = _bind$36[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(item_69180, "visible", false);
          _tmp$114 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$150 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_following);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$150)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_follow_fork.val, []);
        const _p$151 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "parent"), v_root);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$151)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "add", [v_tracked_wafer]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "position"), "set", [0, 0, 0]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_transfer_wafer, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "coating"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "coating"), "visible", false)));
      const _tmp$115 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase);
      const _p$151 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$152 = _tmp$115 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$151);
      const v_time = _p$152;
      const _tmp$116 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$153 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_leg = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$116, "min", [_p$153, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_time])]);
      const _p$154 = _M0FP36vectie14moontown_2dweb6bridge6number(v_time) - _M0FP36vectie14moontown_2dweb6bridge6number(v_leg);
      const v_p = _p$154;
      let v_holder;
      const _p$155 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_leg, 3);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$155, () => {
        const _p$156 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.765, ">=");
        return _p$156;
      }), () => {
        const _p$156 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.906, "<=");
        return _p$156;
      }))) {
        v_holder = v_receiver;
      } else {
        v_holder = v_root;
      }
      const _p$156 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "parent"), v_holder);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$156)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_holder, "add", [v_tracked_wafer]);
      }
      const v_from = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, _M0FP36vectie14moontown_2dweb6bridge4text(v_leg));
      const v_to = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_leg, 1)));
      const v_lane = 0.49;
      const v_reach = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [v_lane, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, "z"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0, 0.13])]), v_lane, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.22, 0.33])]);
      const _p$157 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.48, 0.61])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.69, 0.79]));
      const v_approach = _p$157;
      const v_carry_y = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_to, "y")]), 0.121);
      v_x.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_to, "x"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.32, 0.48])]);
      v_y.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, "y"), v_carry_y, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.13, 0.22])]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_to, "y"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.6, 0.69])]);
      v_z.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [v_reach, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_to, "z"), v_approach]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shuttle, "position"), "x", v_x.val);
      const _tmp$117 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork.val, "position");
      const _p$158 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
      const _p$159 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$158) - _M0FP36vectie14moontown_2dweb6bridge6number(0.086);
      const _tmp$118 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$159);
      const _tmp$119 = _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
      const _p$160 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.07, 0.13]));
      const _p$161 = _tmp$119 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$160, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.69, 0.76])));
      const _p$162 = _tmp$118 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$161);
      const _p$163 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.76);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$117, "set", [0, _p$162, _M0FP36vectie14moontown_2dweb6bridge3add(_p$163, 0.4)]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_follow_fork.val, []);
      const _p$164 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.13, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$164)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "position"), "copy", [v_from]);
      } else {
        const _p$165 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.69, ">=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$165)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "position"), "copy", [v_to]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "position"), "set", [v_x.val, v_y.val, v_z.val]);
        }
      }
      const v_dwell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.78, 0.999]);
      const _p$165 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.78, ">=");
      const v_process = _p$165;
      const _p$166 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_leg, 0, ">");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$166, () => {
        const _p$167 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_leg, 0);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$167, () => v_process);
      }));
      let v_resist;
      const _p$167 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_leg, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$167)) {
        v_resist = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [0.03, 1.05, v_dwell]);
      } else {
        v_resist = 1.05;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "scale"), "set", [v_resist, 0.011, v_resist]);
      const _p$168 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_leg, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$168, () => v_process))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_run_coat, [v_dwell, true]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coat, "rotor"), "rotation"), "y"));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_process, () => {
        const _p$169 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_leg, 1);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$169, () => {
          const _p$170 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_leg, 4);
          return _p$170;
        });
      }))) {
        const _p$169 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_dwell, 0.05, 0.25])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_dwell, 0.72, 0.98]));
        const v_closed = _p$169;
        const _tmp$120 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bake, "lid"), "position");
        const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        const _p$170 = _M0FP36vectie14moontown_2dweb6bridge6number(0.378) * _M0FP36vectie14moontown_2dweb6bridge6number(v_closed);
        const _p$171 = _tmp$121 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$170);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$120, "y", _p$171);
      }
      const _p$169 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_leg, 3);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$169)) {
        const _p$170 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.772, 0.83])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.847, 0.9]));
        const v_shuttle_travel = _p$170;
        const _p$171 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.735, 0.765])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_p, 0.906, 0.935]));
        const v_transfer_height = _p$171;
        const _tmp$120 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_receiver, "position");
        const _p$172 = _M0FP36vectie14moontown_2dweb6bridge6number(0.02) * _M0FP36vectie14moontown_2dweb6bridge6number(v_transfer_height);
        const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge3add(0.008, _p$172);
        const _p$173 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.305);
        const _p$174 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$173) * _M0FP36vectie14moontown_2dweb6bridge6number(v_shuttle_travel);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$120, "set", [0, _tmp$121, _p$174]);
        const _p$175 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_holder, v_receiver);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$175)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "position"), "set", [0, 0.016, 0]);
        }
        const _p$176 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_shuttle_travel, 0.98, ">");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_exposure_lamp, "visible", _p$176);
      }
      const _p$170 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_leg, 6);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$170, () => v_process))) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_run_develop, [v_dwell, true]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "coating"), "visible", false);
        const _p$171 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_dwell, 0.56, "<");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "visible", _p$171);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracked_wafer, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_develop, "rotor"), "rotation"), "y"));
      }
      let v_deposition;
      const _p$171 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_leg, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$171)) {
        v_deposition = v_dwell;
      } else {
        v_deposition = 1;
      }
      const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_resist_points, "entries", []));
      const _bind$38 = _bind$37.len;
      const _bind$39 = _bind$37.buf;
      let _tmp$120 = 0;
      while (true) {
        const _ = _tmp$120;
        if (_ < _bind$38) {
          const item_71616 = _bind$39[_];
          const v_index$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_71616, "0");
          const v_point = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_71616, "1");
          const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deposition);
          const _tmp$122 = _M0FP36vectie14moontown_2dweb6bridge6number(0.0004);
          const _tmp$123 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$172 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index$2) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$173 = _tmp$122 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$123, "sin", [_p$172]));
          const _p$174 = _tmp$121 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(0.008, _p$173), _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_point, "userData"), "filmBias"), () => 0)));
          const v_thickness = _p$174;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_point, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "visible"), () => {
            const _p$175 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "scale"), "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
            const _p$176 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$175, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_point, "position"), "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_point, "position"), "z")]), 0.05), ">=");
            return _p$176;
          }));
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_point, "scale"), "y", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0.0001, v_thickness]));
          const _tmp$124 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_point, "position");
          const _p$175 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_point, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$124, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.016, _p$175));
          _tmp$120 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "result", [_p$147]);
  };
  v_build_track.val = _p$4;
  const _p$5 = (v_parent, v_y, v_name) => {
    const _tmp = v_group.val;
    const _p$6 = " carriage";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$6);
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    const v_holder = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _tmp$2, 0, v_y, _p$7]);
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$8, 0.65]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_72087 = _bind$3[_];
        const _tmp$4 = v_box.val;
        const _p$9 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_holder, _p$9, item_72087, 0, 0.069, 0.141, 0.24, 0.29]);
        const _tmp$5 = v_disc.val;
        const _p$10 = "frame";
        const _p$11 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_holder, _p$10, item_72087, 0, 0, 0.18, 0.09, _p$11]);
        const _tmp$6 = v_box.val;
        const _p$12 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_holder, _p$12, item_72087, 0, 0.192, 0.16, 0.31, 0.092]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_roller = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_holder, v_name]);
    const _tmp$4 = v_disc.val;
    const _p$9 = "brush";
    const _p$10 = "x";
    const v_skin = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_roller, _p$9, 0, 0, 0, 0.288, 1.14, _p$10]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_skin, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "brush"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_skin, "material"), "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_skin, "material"), "opacity", 0.72);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_skin, "material"), "depthWrite", false);
    const v_sleeve = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [0.069, 0.069, 1.49, 28, 1, true]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "teal")]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sleeve, "rotation");
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "z", _p$11);
    const _p$12 = "Hollow axial brush core";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sleeve, "name", _p$12);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sleeve, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "teal"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sleeve, "material"), "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sleeve, "material"), "opacity", 0.55);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sleeve, "material"), "depthWrite", false);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_roller, "add", [v_sleeve]);
    const v_nodules = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [v_particle_geometry.val, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "light"), 130]);
    const _p$13 = " nodules";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_nodules, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$13));
    const v_pose = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Object3D"), []);
    let v_index = 0;
    let v_row = 0;
    let first_73014 = true;
    while (true) {
      if (first_73014) {
        first_73014 = false;
      } else {
        v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_row, 1);
        v_row;
      }
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row, 10, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
        break;
      }
      let v_ring$2 = 0;
      let first_73049 = true;
      while (true) {
        if (first_73049) {
          first_73049 = false;
        } else {
          v_ring$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_ring$2, 1);
          v_ring$2;
        }
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_ring$2, 13, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
          break;
        }
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
        const _tmp$7 = v_ring$2;
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        const _p$16 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_row), _M0FP36vectie14moontown_2dweb6bridge6number(2));
        const _p$17 = _tmp$8 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
        const _p$18 = _tmp$6 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$17));
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) / _M0FP36vectie14moontown_2dweb6bridge6number(13);
        const v_angle = _p$19;
        const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "position");
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(0.113) * _M0FP36vectie14moontown_2dweb6bridge6number(v_row);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$20, _p$21);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(0.146) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle]));
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.146) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle]));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "set", [_tmp$10, _p$22, _p$23]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "scale"), "set", [0.054, 0.058, 0.058]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_pose, "updateMatrix", []);
        const prior = v_index;
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_nodules, "setMatrixAt", [prior, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "matrix")]);
        continue;
      }
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_roller, "add", [v_nodules]);
    const _tmp$6 = v_group.val;
    const _p$14 = " fixed rotary union";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$14);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.755);
    const v_union = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_holder, _tmp$7, _p$15, 0, 0]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_union, "rotation");
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "z", _p$17);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.113);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.04, _p$18]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.113);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.097, _p$19]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.097, 0.018]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([0.075, 0.068]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.043, 0.068]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.052);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.043, _p$20]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.052);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.04, _p$21]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.113);
    const v_profile = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$10, _tmp$11, _tmp$12, _tmp$13, _tmp$14, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([0.04, _p$22])]);
    const _tmp$16 = v_part.val;
    const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$23 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y$2]);
    };
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$23]);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(1.42);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$17, _tmp$18, 24, _p$24, _p$25]);
    const _p$26 = "steel";
    const v_housing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_union, _tmp$19, _p$26, 0, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_housing, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "steel"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_housing, "material"), "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const _tmp$20 = v_ring.val;
    const _p$27 = "gasket";
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_union, _p$27, 0, _p$28, 0, 0.06, 0.011]);
    const _tmp$21 = v_ring.val;
    const _p$29 = "gold";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_union, _p$29, 0, 0.02, 0, 0.06, 0.013]);
    const _tmp$22 = v_group.val;
    const _p$30 = " hollow drive extension";
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$30);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.718);
    const v_shaft = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_roller, _tmp$23, _p$31, 0, 0]);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shaft, "rotation");
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "z", _p$33);
    const _tmp$25 = v_part.val;
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [0.041, 0.041, 0.238, 20, 1, true]);
    const _p$34 = "teal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_shaft, _tmp$26, _p$34, 0, 0, 0]);
    const _tmp$27 = v_ring.val;
    const _p$35 = "steel";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.104);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_shaft, _p$35, 0, _p$36, 0, 0.041, 0.008]);
    const _tmp$28 = v_box.val;
    const _p$37 = "amber";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.722);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_roller, _p$37, _p$38, 0.051, 0, 0.089, 0.024, 0.028]);
    const _tmp$29 = v_disc.val;
    const _p$39 = "steel";
    const _p$40 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_holder, _p$39, 0.755, 0, 0, 0.145, 0.042, _p$40]);
    const _tmp$30 = v_pipe.val;
    const _p$41 = "water";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 0, 0]);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 0, 0]);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 0.15, _p$45]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_holder, _p$41, 0.025, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$31, _tmp$32, _tmp$33, _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 0.15, _p$47])])]);
    const _tmp$34 = v_sphere.val;
    const _p$48 = "water";
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const v_tracer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_holder, _p$48, _p$49, 0, 0, 0.038]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracer, "userData"), "moving", true);
    const _p$50 = " water supply witness";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tracer, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$50));
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "holder", _1: v_holder }, { _0: "roller", _1: v_roller }, { _0: "tracer", _1: v_tracer }], 3));
  };
  v_brush_roller.val = _p$5;
  const _p$6 = (v_parent, v_x, v_z, v_travel) => {
    const v_side = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [v_travel]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_travel);
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(0.174) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const v_back = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp, _p$7);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(0.102) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const _p$9 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$8);
    const v_rod_guide = _p$9;
    const _tmp$3 = v_group.val;
    const _p$10 = "Brush edge pneumatic actuator";
    const v_cylinder = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$10, v_back, 0.145, v_z]);
    const _tmp$4 = v_disc.val;
    const _p$11 = "frame";
    const _p$12 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_cylinder, _p$11, 0, 0, 0, 0.122, 0.186, _p$12]);
    const _tmp$5 = v_disc.val;
    const _p$13 = "rail";
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.076);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const _p$16 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_cylinder, _p$13, _p$15, 0, 0, 0.129, 0.046, _p$16]);
    const _tmp$6 = v_pipe.val;
    const _p$17 = "amber";
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(0.067) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, 0.038, 0]);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(0.095) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 0.103, 0]);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(0.095) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.207);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_cylinder, _p$17, 0.013, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 0.103, _p$21])])]);
    const _tmp$9 = v_box.val;
    const _p$22 = "steel";
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.5) * _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_parent, _p$22, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$23), 0.102, v_z, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_travel]), 0.235), 0.078, 0.188]);
    const _tmp$10 = v_group.val;
    const _p$24 = "Brush edge linear runner";
    const v_runner = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_parent, _p$24, v_x, 0.161, v_z]);
    const _tmp$11 = v_box.val;
    const _p$25 = "rail";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_runner, _p$25, 0, 0, 0, 0.176, 0.074, 0.197]);
    const _tmp$12 = v_disc.val;
    const _p$26 = "steel";
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.059) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
    const _p$29 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_runner, _p$26, _p$27, _p$28, 0, 0.064, 0.08, _p$29]);
    const _tmp$13 = v_disc.val;
    const _p$30 = "steel";
    const _p$31 = "x";
    const v_rod = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_parent, _p$30, 0, 0.145, v_z, 0.04, 1, _p$31]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rod, "userData"), "moving", true);
    const _p$32 = (v_current) => {
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(0.071) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
      const v_head = _M0FP36vectie14moontown_2dweb6bridge3add(v_current, _p$33);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_runner, "position"), "x", v_current);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rod, "position");
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_head, v_rod_guide)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "x", _p$34);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rod, "scale");
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_head) - _M0FP36vectie14moontown_2dweb6bridge6number(v_rod_guide);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "abs", [_p$35]), 0.018));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$32;
  };
  v_brush_edge_clamp.val = _p$6;
  const _p$7 = (v_root, v_pad_y) => {
    const _tmp = v_group.val;
    const _p$8 = "Conditioner pivot post";
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.49);
    const v_pivot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$8, _p$9, 0.98, 0.71]);
    const _tmp$2 = v_box.val;
    const _p$10 = "frame";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_pivot, _p$10, 0, _p$11, 0, 0.5, 0.53, 0.51]);
    const _tmp$3 = v_hardware.val;
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.015);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_pivot, 0, _p$12, 0, 0.41, 0.38]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_motor.val, [v_pivot, 0.35, 0.17, 0.54]);
    const _tmp$4 = v_disc.val;
    const _p$13 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_pivot, _p$13, 0, 0.725, 0, 0.42, 0.09]);
    const _tmp$5 = v_group.val;
    const _p$14 = "Conditioner swing arm";
    const v_sweep = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_pivot, _p$14, 0, 0.78, 0]);
    const v_reach = 1.44;
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    const v_park = _p$15;
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    const v_edge = _p$16;
    const v_inward = 0.42;
    const _tmp$6 = v_box.val;
    const _p$17 = "frame";
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reach) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_sweep, _p$17, _p$18, 0.032, 0, v_reach, 0.118, 0.216]);
    const _tmp$7 = v_box.val;
    const _p$19 = "steel";
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reach) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reach) - _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_sweep, _p$19, _p$20, 0.11, 0, _p$21, 0.055, 0.19]);
    const _tmp$8 = v_hardware.val;
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reach) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reach) - _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_sweep, _p$22, 0.15, 0, _p$23, 0.14]);
    const _tmp$9 = v_group.val;
    const _p$24 = "Conditioner lift actuator";
    const v_actuator = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_sweep, _p$24, v_reach, 0, 0]);
    const _tmp$10 = v_curved_wall.val;
    const _p$25 = "frame";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.114);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_actuator, _p$25, 0, _p$26, 0, 0.121, 0.31]);
    const _tmp$11 = v_disc.val;
    const _p$27 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_actuator, _p$27, 0, 0.051, 0, 0.28, 0.054]);
    const _tmp$12 = v_disc.val;
    const _p$28 = "steel";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.277);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_actuator, _p$28, 0, _p$29, 0, 0.27, 0.053]);
    const _tmp$13 = v_disc.val;
    const _p$30 = "amber";
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
    const _p$32 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_actuator, _p$30, 0, _p$31, 0.088, 0.082, 0.081, _p$32]);
    const _tmp$14 = v_pipe.val;
    const _p$33 = "amber";
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.062);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.09, 0.2, _p$34]);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reach) - _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.062);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 0.2, _p$36]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([v_reach, 0.11, _p$37]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_sweep, _p$33, 0.025, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _tmp$16, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([v_reach, 0.01, _p$38])])]);
    const _tmp$18 = v_group.val;
    const _p$39 = "Conditioner vertical ram";
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const v_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_actuator, _p$39, 0, _p$40, 0]);
    const _tmp$19 = v_disc.val;
    const _p$41 = "steel";
    const v_shaft = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_lift, _p$41, 0, 0, 0, 0.101, 0.3]);
    const _tmp$20 = v_group.val;
    const _p$42 = "Conditioner drive spindle";
    const v_rotor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_lift, _p$42]);
    const _tmp$21 = v_disc.val;
    const _p$43 = "dark";
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.057);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_rotor, _p$43, 0, _p$44, 0, 0.158, 0.088]);
    const _tmp$22 = v_group.val;
    const _p$45 = "Spherical conditioner seat";
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.204);
    const v_hinge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_rotor, _p$45, 0, _p$46, 0]);
    const _tmp$23 = v_sphere.val;
    const _p$47 = "gold";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_hinge, _p$47, 0, 0, 0, 0.119]);
    const _tmp$24 = v_ring.val;
    const _p$48 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_hinge, _p$48, 0, 0.043, 0, 0.05, 0.013]);
    const _tmp$25 = v_group.val;
    const _p$49 = "Conditioner tilting flange";
    const v_tilt = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_hinge, _p$49]);
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "absarc", [0, 0, 0.222, 0, v__t_a_u.val, false]);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 3 }], 1));
    const _p$50 = (_v__, v_i) => {
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$51) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_a = _p$52;
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.157) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_a]));
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(0.157) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, _p$54]);
    };
    const v_pins = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "from", [_tmp$27, _p$50]);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 3 }], 1));
    const _p$51 = (_v__, v_i) => {
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 0.5)) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_a = _p$53;
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(0.161) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_a]));
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.161) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55]);
    };
    const v_springs = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "from", [_tmp$29, _p$51]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "holes"), "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []), "absarc", [0, 0, 0.052, 0, v__t_a_u.val, true])]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_pins]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_springs])])));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$30 = 0;
    while (true) {
      const _ = _tmp$30;
      if (_ < _bind$2) {
        const item_77236 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_77236, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_77236, "1");
        const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "holes");
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "absarc", [v_x, _p$52, 0.03, 0, v__t_a_u.val, true])]);
        _tmp$30 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$31 = v_part.val;
    const _tmp$32 = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_plate, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.051 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 14 }], 3))]);
    const _p$52 = "steel";
    const v_top = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_hinge, _tmp$32, _p$52, 0, 0.058, 0]);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_top, "rotation");
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$53) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "x", _p$54);
    const _p$55 = "Conditioner upper flange with pin bores";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_top, "name", _p$55);
    const _tmp$34 = v_disc.val;
    const _p$56 = "frame";
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_tilt, _p$56, 0, _p$57, 0, 0.436, 0.053]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pins);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$35 = 0;
    while (true) {
      const _ = _tmp$35;
      if (_ < _bind$5) {
        const item_77612 = _bind$6[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_77612, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_77612, "1");
        const _tmp$36 = v_disc.val;
        const _p$58 = "gold";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_tilt, _p$58, v_x, 0.016, v_z, 0.033, 0.122]);
        const _tmp$37 = v_sphere.val;
        const _p$59 = "gold";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_tilt, _p$59, v_x, 0.087, v_z, 0.043]);
        _tmp$35 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 33 }], 1));
    const _p$58 = (_v__, v_i) => {
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(32);
      const v_t = _p$59;
      const _tmp$39 = v__v.val;
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6number(0.022);
      const _tmp$41 = v_cos.val;
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$60) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _p$62 = _tmp$40 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$61]));
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(0.074) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6number(0.022);
      const _tmp$43 = v_sin.val;
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$64) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _p$66 = _tmp$42 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$65]));
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$62, _p$63, _p$66]);
    };
    const v_wire = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$36, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$37, "from", [_tmp$38, _p$58])]);
    const v_spring_geometry = _M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry"), [v_wire, 32, 0.0055, 6, false]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_springs);
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$39 = 0;
    while (true) {
      const _ = _tmp$39;
      if (_ < _bind$8) {
        const item_77954 = _bind$9[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_77954, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_77954, "1");
        const _tmp$40 = v_disc.val;
        const _p$59 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_tilt, _p$59, v_x, 0.046, v_z, 0.024, 0.231]);
        const _tmp$41 = v_disc.val;
        const _p$60 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_tilt, _p$60, v_x, 0.17, v_z, 0.074, 0.023]);
        const _tmp$42 = v_part.val;
        const _p$61 = "copper";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_tilt, v_spring_geometry, _p$61, v_x, 0.092, v_z]);
        _tmp$39 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$40 = v_group.val;
    const _p$59 = "CMP diamond abrasive disk";
    const v_disk = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_tilt, _p$59]);
    const _tmp$41 = v_disc.val;
    const _p$60 = "dark";
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.137);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_disk, _p$60, 0, _p$61, 0, 0.446, 0.062]);
    const _tmp$42 = v_disc.val;
    const _p$62 = "steel";
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.166);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_disk, _p$62, 0, _p$63, 0, 0.405, 0.01]);
    const _tmp$43 = v_fastener_ring.val;
    const _p$64 = "gold";
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.101);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_disk, _p$64, _p$65, 0.183, 6]);
    const _tmp$44 = v_group.val;
    const _p$66 = "Diamond grit working face";
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.176);
    const v_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_disk, _p$66, 0, _p$67, 0]);
    const v_grit_positions = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(10);
    let v_x = _p$68;
    let first_78402 = true;
    while (true) {
      if (first_78402) {
        first_78402 = false;
      } else {
        v_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 1);
        v_x;
      }
      const _p$69 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 10, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$69)) {
        break;
      }
      const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(10);
      let v_z = _p$70;
      let first_78428 = true;
      while (true) {
        if (first_78428) {
          first_78428 = false;
        } else {
          v_z = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 1);
          v_z;
        }
        const _p$71 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 10, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$71)) {
          break;
        }
        const v_r = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_x, v_z]);
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_r, 3.2, ">=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$72, () => {
          const _p$73 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_r, 9.6, "<=");
          return _p$73;
        }))) {
          const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(0.019);
          const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.019);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_grit_positions, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_p$73, _p$74])]);
        }
        continue;
      }
      continue;
    }
    const v_grit_radius = 0.008;
    const v_grit = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes10octahedron, [_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), v_grit_radius]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "light"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_grit_positions, "length")]);
    const _p$69 = "Conditioner grit contact face";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_grit, "name", _p$69);
    const v_pose = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Matrix4"), []);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_grit_positions, "entries", []));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$45 = 0;
    while (true) {
      const _ = _tmp$45;
      if (_ < _bind$11) {
        const item_78770 = _bind$12[_];
        const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_78770, "0");
        const group_78784 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_78770, "1");
        const v_x$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_78784, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_78784, "1");
        _M0FP36vectie14moontown_2dweb6bridge4call(v_grit, "setMatrixAt", [v_i, _M0FP36vectie14moontown_2dweb6bridge4call(v_pose, "makeTranslation", [v_x$2, 0, v_z])]);
        _tmp$45 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_face, "add", [v_grit]);
    const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_face, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_grit_radius);
    const v_work_y = _p$70;
    const _tmp$46 = v_group.val;
    const _p$71 = "Conditioner rinse cup";
    const _tmp$47 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pivot, "position"), "x");
    const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reach) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_park]));
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$47, _p$72);
    const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.125);
    const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pivot, "position"), "z"));
    const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_reach) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_park]));
    const _p$75 = _tmp$49 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$74);
    const v_cup = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_root, _p$71, _tmp$48, _p$73, _p$75]);
    const _tmp$50 = v_disc.val;
    const _p$76 = "frame";
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_cup, _p$76, 0, _p$77, 0, 0.59, 0.13]);
    const _tmp$51 = v_curved_wall.val;
    const _p$78 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_cup, _p$78, 0, 0.1, 0, 0.264, 0.22]);
    const _tmp$52 = v_disc.val;
    const _p$79 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_cup, _p$79, 0, 0.002, 0, 0.51, 0.018]);
    const _tmp$53 = v_disc.val;
    const _p$80 = "water";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [v_cup, _p$80, 0, 0.028, 0, 0.094, 0.058]);
    const _tmp$54 = v_disc.val;
    const _p$81 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_cup, _p$81, 0, 0.064, 0, 0.054, 0.018]);
    const _tmp$55 = v_pipe.val;
    const _p$82 = "waste";
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge4list([0.19, 0.006, 0.04]);
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge4list([0.28, _p$83, 0.07]);
    const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge4list([0.28, _p$84, 0.15]);
    const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [v_cup, _p$82, 0.034, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$56, _tmp$57, _tmp$58, _M0FP36vectie14moontown_2dweb6bridge4list([0.38, _p$85, 0.15])])]);
    const _tmp$59 = v_jets.val;
    const _tmp$60 = v_group.val;
    const _p$86 = "Dresser cup spray";
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [v_cup, _p$86]);
    const _p$87 = "water";
    const v_spray = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [_tmp$61, 6, _p$87]);
    const v_free_y = 0.02;
    const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pivot, "position"), "y"));
    const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$88) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sweep, "position"), "y"));
    const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$89) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_hinge, "position"), "y"));
    const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$90) - _M0FP36vectie14moontown_2dweb6bridge6number(v_work_y);
    const v_contact_y = _p$91;
    const _tmp$62 = { _0: "sweep", _1: v_sweep };
    const _tmp$63 = { _0: "disk", _1: v_disk };
    const _tmp$64 = { _0: "actuator", _1: v_actuator };
    const _p$92 = (v_phase, v_active) => {
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.03, 0.19])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.73, 0.86]));
      const v_crossing = _p$93;
      const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.19, 0.32])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.64, 0.73]));
      const v_press = _p$94;
      const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.32, 0.45])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.51, 0.64]));
      const v_travel = _p$95;
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.86, 0.9])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.97, 1]));
      const v_washing = _p$96;
      const _tmp$65 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sweep, "rotation");
      const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [v_park, v_edge, v_crossing]);
      const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(v_inward) - _M0FP36vectie14moontown_2dweb6bridge6number(v_edge);
      const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$97) * _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$65, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$66, _p$98));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lift, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [v_free_y, v_contact_y, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_press, v_washing])]));
      const _tmp$67 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shaft, "scale");
      const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(0.029) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lift, "position"), "y"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$67, "y", _p$99);
      const _tmp$68 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shaft, "position");
      const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shaft, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$100) - _M0FP36vectie14moontown_2dweb6bridge6number(0.014);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$68, "y", _p$101);
      const _tmp$69 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tilt, "rotation");
      const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge6number(0.041);
      const _tmp$71 = v_sin.val;
      const _p$102 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.19, 0.32]));
      const _p$103 = _tmp$70 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [_p$102]));
      const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$103);
      const _p$104 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_press);
      const _p$105 = _tmp$72 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$104);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$69, "z", _p$105);
      const _tmp$73 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rotor, "rotation");
      const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$106 = _M0FP36vectie14moontown_2dweb6bridge6number(2.6) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.17, 0.73]));
      const _p$107 = _M0FP36vectie14moontown_2dweb6bridge6number(0.55) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.88, 0.98]));
      const _p$108 = _tmp$74 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$106, _p$107));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$73, "y", _p$108);
      const _tmp$75 = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$109 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_washing, 0.96, ">");
        return _p$109;
      });
      const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 0.075, 0]);
      const _tmp$77 = v__v.val;
      const _p$109 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cup, "position"), "y"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_spray, [v_phase, _tmp$75, _tmp$76, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [0.12, _p$109, 0])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$62, _tmp$63, _tmp$64, { _0: "run", _1: _p$92 }], 4));
  };
  v_cmp_conditioner.val = _p$7;
  const _p$8 = (v_root, v_platen, v_pad_y) => {
    const _tmp = v_group.val;
    const _p$9 = "CMP distributed slurry arm";
    const v_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$9, 0.52, _M0FP36vectie14moontown_2dweb6bridge3add(v_pad_y, 0.44), 0.52]);
    const _tmp$2 = v_box.val;
    const _p$10 = "frame";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_arm, _p$10, 0.14, _p$11, 0.13, 0.33, 0.78, 0.35]);
    const _tmp$3 = v_disc.val;
    const _p$12 = "steel";
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_arm, _p$12, 0.02, _p$13, 0, 0.212, 0.18]);
    const _tmp$4 = v_box.val;
    const _p$14 = "steel";
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_arm, _p$14, _p$15, 0.028, 0, 1.32, 0.085, 0.3]);
    const _tmp$5 = v_box.val;
    const _p$16 = "dark";
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.113);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_arm, _p$16, _p$17, 0.075, _p$18, 0.93, 0.035, 0.052]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 0.14]);
    const _p$20 = (v_side, v_index) => {
      let v_supply;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$21 = "waste";
        v_supply = _p$21;
      } else {
        const _p$21 = "amber";
        v_supply = _p$21;
      }
      let v_stations;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.875);
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.25);
        v_stations = _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _p$22, _p$23]);
      } else {
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.75);
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.185);
        v_stations = _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _p$22, _p$23]);
      }
      const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_last = _M0FP36vectie14moontown_2dweb6bridge4call(v_stations, "at", [_p$21]);
      const _tmp$7 = v_pipe.val;
      const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.19, _p$22, 0.17]);
      const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.21, _p$23, 0.14]);
      const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.039);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.1, _p$24, v_side]);
      const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.039);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_arm, v_supply, 0.025, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _tmp$9, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([v_last, _p$25, v_side])])]);
      const _tmp$11 = v_group.val;
      let _tmp$12;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$26 = "Rinse manifold";
        _tmp$12 = _p$26;
      } else {
        const _p$26 = "Slurry manifold";
        _tmp$12 = _p$26;
      }
      const v_manifold = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_arm, _tmp$12, 0, 0, v_side]);
      const _tmp$13 = v_box.val;
      const _p$26 = "gasket";
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.672);
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.048);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_manifold, _p$26, _p$27, _p$28, 0, 1.11, 0.066, 0.082]);
      const _p$29 = (v_x) => {
        const _tmp$14 = v_disc.val;
        const _p$30 = "light";
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.091);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_manifold, _p$30, v_x, _p$31, 0, 0.065, 0.076]);
        const _tmp$15 = v_group.val;
        const _p$32 = "Radial fluid nozzle";
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.124);
        const v_nozzle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_manifold, _p$32, v_x, _p$33, 0]);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "rotation");
        let _tmp$17;
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_x, v_last);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
          const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
          _tmp$17 = _p$35;
        } else {
          _tmp$17 = 0;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "z", _tmp$17);
        const _tmp$18 = v_disc.val;
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.028);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_nozzle, v_supply, 0, _p$35, 0, 0.041, 0.06]);
        const _tmp$19 = v__v.val;
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(0.058) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "rotation"), "z")]));
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$36);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.124);
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37);
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(0.058) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "rotation"), "z")]));
        const _p$39 = _tmp$21 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$38);
        const v_a = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _p$39, v_side]);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
        const v_bottom = _M0FP36vectie14moontown_2dweb6bridge3add(_p$40, 0.012);
        const _tmp$22 = v__v.val;
        const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_a, "x");
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "tan", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "rotation"), "z")]));
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_a, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_bottom);
        const _p$42 = _tmp$24 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
        const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$23, _p$42), v_bottom, v_side]);
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 5 }], 1));
        const _p$43 = () => {
          const _tmp$27 = v_sphere.val;
          const _p$44 = "gold";
          const v_drop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_arm, _p$44, 0, 0, 0, 0.031]);
          let _tmp$28;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
            const _p$45 = "CMP rinse drop";
            _tmp$28 = _p$45;
          } else {
            const _p$45 = "CMP slurry drop";
            _tmp$28 = _p$45;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "name", _tmp$28);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "userData"), "moving", true);
          return v_drop;
        };
        const v_drops = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "from", [_tmp$26, _p$43]);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "a", _1: v_a }, { _0: "b", _1: v_b }, { _0: "drops", _1: v_drops }], 3));
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_stations, "map", [_p$29]);
    };
    const v_paths = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$20]);
    const _tmp$7 = v_disc.val;
    const _p$21 = "gold";
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const v_slurry_inlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_arm, _p$21, 0.1, 0.11, _p$22, 0.102, 0.06]);
    const _tmp$8 = v_disc.val;
    const _p$23 = "water";
    const v_rinse_inlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_arm, _p$23, 0.1, 0.11, 0.11, 0.102, 0.06]);
    const _tmp$9 = { _0: "arm", _1: v_arm };
    const _p$24 = (v_phase, v_active) => {
      const v_coat = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.09, ">");
        return _p$25;
      }), () => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.55, "<");
        return _p$25;
      });
      const v_rinsing = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.64, ">");
        return _p$25;
      }), () => {
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.94, "<");
        return _p$25;
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(v_slurry_inlet, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_coat) ? _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "gold") : _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "gasket"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rinse_inlet, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_rinsing) ? _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "water") : _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "gasket"));
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_paths, "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$10 = 0;
      while (true) {
        const _ = _tmp$10;
        if (_ < _bind$2) {
          const item_82200 = _bind$3[_];
          const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_82200, "0");
          const v_line = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_82200, "1");
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_line);
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$11 = 0;
          while (true) {
            const _$2 = _tmp$11;
            if (_$2 < _bind$5) {
              const item_82244 = _bind$6[_$2];
              const v_a = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_82244, "a");
              const v_b = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_82244, "b");
              const v_drops = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_82244, "drops");
              const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_drops, "entries", []));
              const _bind$8 = _bind$7.len;
              const _bind$9 = _bind$7.buf;
              let _tmp$12 = 0;
              while (true) {
                const _$3 = _tmp$12;
                if (_$3 < _bind$8) {
                  const item_82284 = _bind$9[_$3];
                  const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_82284, "0");
                  const v_drop = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_82284, "1");
                  _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "visible", _M0FP36vectie14moontown_2dweb6bridge5truth(v_index) ? v_rinsing : _M0FP36vectie14moontown_2dweb6bridge11alternative(v_coat, () => v_rinsing));
                  const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), "copy", [v_a]);
                  const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(7);
                  const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drops, "length"));
                  const _p$27 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _p$26)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
                  _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "lerp", [v_b, _p$27]);
                  _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_rinsing) ? _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "water") : _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "gold"));
                  _tmp$12 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$11 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$10 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_platen, "rotation");
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) * _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.06, 0.98]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "y", _p$27);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$9, { _0: "run", _1: _p$24 }], 2));
  };
  v_cmp_slurry.val = _p$8;
  const _p$9 = (v_head, v_bottom) => {
    const v_outer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pitch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_annulus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_layer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_slot_point = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_circle_edge = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_vertices = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_quad = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$10 = (v_radius, v_aperture) => {
      const v_profile = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "absarc", [0, 0, v_radius, 0, v__t_a_u.val]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profile, "holes"), "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []), "absarc", [0, 0, v_aperture, 0, v__t_a_u.val, true])]);
      return v_profile;
    };
    v_annulus.val = _p$10;
    const _p$11 = (v_parent, v_name, v_shape, v_color, v_y, v_height) => {
      const v_object = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part.val, [v_parent, _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: v_height }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 24 }], 3))]), v_color, 0, v_y, 0]);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_object, "rotation");
      const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$13);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_object, "name", v_name);
      return v_object;
    };
    v_layer.val = _p$11;
    const _p$12 = (v_index, v_offset, v_radius, v_height) => {
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch.val);
      const v_angle = _p$13;
      const v_radial = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle]), 0, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle])]);
      const _tmp = v__v.val;
      const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle]));
      const v_tangent = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$14, 0, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle])]);
      const v_slope = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "SQRT1_2");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_radial, "clone", []);
      const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_slope);
      const v_direction = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_tmp$2, "multiplyScalar", [_p$15]), "addScaledVector", [v_tangent, v_slope]);
      const v_normal = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_radial, "clone", []), "add", [v_tangent]), "multiplyScalar", [v_slope]);
      const v_start = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(v_radial, "multiplyScalar", [v_outer.val]), "addScaledVector", [v_normal, v_offset]);
      const v_projection = _M0FP36vectie14moontown_2dweb6bridge4call(v_start, "dot", [v_direction]);
      const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_projection);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_projection, 2]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_radius, 2]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_start, "lengthSq", []));
      const _p$18 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "sqrt", [_p$17]));
      const v_distance = _p$18;
      return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_start, "addScaledVector", [v_direction, v_distance]), "setY", [v_height]);
    };
    v_slot_point.val = _p$12;
    const _p$13 = (v_shape, v_radius, v_from, v_to, v_forward) => {
      const v_start = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, "x")]);
      const v_end = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_to, "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_to, "x")]);
      let v_sweep;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_forward)) {
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_start);
        const _p$15 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$14, v__t_a_u.val)), _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val));
        v_sweep = _p$15;
      } else {
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_start) - _M0FP36vectie14moontown_2dweb6bridge6number(v_end);
        const _p$15 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$14, v__t_a_u.val)), _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val));
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
        v_sweep = _p$16;
      }
      let v_i = 1;
      let first_85416 = true;
      while (true) {
        if (first_85416) {
          first_85416 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 9, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
          break;
        }
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sweep) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) / _M0FP36vectie14moontown_2dweb6bridge6number(9);
        const v_angle = _M0FP36vectie14moontown_2dweb6bridge3add(v_start, _p$16);
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle]));
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle]));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_shape, "lineTo", [_p$17, _p$19]);
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_circle_edge.val = _p$13;
    const _p$14 = (v_a, v_b, v_c, v_d) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_vertices.val, "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(v_a, "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4call(v_b, "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4call(v_a, "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4call(v_c, "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4call(v_d, "toArray", [])]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_quad.val = _p$14;
    const _tmp = v_group.val;
    const _p$15 = "CMP retaining ring";
    const v_carrier = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_head, _p$15]);
    const _tmp$2 = v_group.val;
    const _p$16 = "CMP removable polymer ring";
    const v_wear = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_carrier, _p$16, 0, v_bottom, 0]);
    const v_inner = 0.521;
    v_outer.val = 0.626;
    const v_count = 12;
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
    v_pitch.val = _p$17;
    const v_half = 0.021;
    const v_wall = 0.021;
    const v_crown = 0.043;
    const v_polymer = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "enamel");
    const v_translucent = _M0FP36vectie14moontown_2dweb6bridge4call(v_polymer, "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_translucent, "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_translucent, "depthWrite", false);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_translucent, "opacity", 0.43);
    const v_slot_parts = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _tmp$3 = v_group.val;
    const _p$18 = "CMP steel ring backer";
    const v_metal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_carrier, _p$18, 0, v_bottom, 0]);
    const v_metals = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_annulus.val, [0.641, v_inner]);
    const _tmp$4 = v_group.val;
    const _p$19 = "CMP retaining ring fasteners";
    const v_bolts = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_metal, _p$19]);
    let v_i = 0;
    let first_83761 = true;
    while (true) {
      if (first_83761) {
        first_83761 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_count, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        break;
      }
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 0.5)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch.val);
      const v_angle = _p$21;
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(0.585) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle]));
      const v_x = _p$22;
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.585) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle]));
      const v_z = _p$23;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_metals, "holes");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
      const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "absarc", [v_x, _p$24, 0.013, 0, v__t_a_u.val, true])]);
      const _tmp$7 = v_disc.val;
      const _p$25 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_bolts, _p$25, v_x, 0.13, v_z, 0.019, 0.078]);
      const _tmp$8 = v_disc.val;
      const _p$26 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_bolts, _p$26, v_x, 0.163, v_z, 0.033, 0.014]);
      const _tmp$9 = v_box.val;
      const _p$27 = "black";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_bolts, _p$27, v_x, 0.171, v_z, 0.014, 0.004, 0.007]);
      continue;
    }
    const _tmp$5 = v_layer.val;
    const _p$20 = "CMP steel backer with mounting bores";
    const _p$21 = "steel";
    const v_backer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_metal, _p$20, v_metals, _p$21, 0.104, 0.051]);
    const _tmp$6 = v_layer.val;
    const _p$22 = "CMP bonded ring interface";
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_annulus.val, [0.637, v_inner]);
    const _p$23 = "gasket";
    const v_bond = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_wear, _p$22, _tmp$7, _p$23, 0.098, 0.006]);
    const _tmp$8 = v_layer.val;
    const _p$24 = "CMP continuous polymer band";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_annulus.val, [0.637, v_inner]);
    const _p$25 = "enamel";
    const v_roof = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_wear, _p$24, _tmp$9, _p$25, v_crown, 0.055]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_slot_parts, "push", [v_roof, v_bond]);
    const v_pale_backing = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_backer, "material"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pale_backing, "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pale_backing, "depthWrite", false);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pale_backing, "opacity", 0.37);
    v_vertices.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_slots = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_i$2 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    let first_85672 = true;
    while (true) {
      if (first_85672) {
        first_85672 = false;
      } else {
        v_i$2.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2.val, 1);
        v_i$2.val;
      }
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2.val, v_count, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        break;
      }
      const v_a = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_slot_point.val, [v_i$2.val, v_half, v_outer.val, 0]);
      const _tmp$10 = v_slot_point.val;
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2.val, 1);
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half);
      const v_b = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$27, v_outer.val, 0]);
      const _tmp$12 = v_slot_point.val;
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2.val, 1);
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half);
      const v_c = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _p$28, v_inner, 0]);
      const v_d = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_slot_point.val, [v_i$2.val, v_half, v_inner, 0]);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_a, "x");
      const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_a, "z"));
      const v_land = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "moveTo", [_tmp$15, _p$29]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_circle_edge.val, [v_land, v_outer.val, v_a, v_b, true]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_c, "x");
      const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_c, "z"));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_land, "lineTo", [_tmp$16, _p$30]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_circle_edge.val, [v_land, v_inner, v_c, v_d, false]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_land, "closePath", []);
      const _tmp$17 = v_layer.val;
      const _p$31 = "CMP ring contact land";
      const _p$32 = "enamel";
      _M0FP36vectie14moontown_2dweb6bridge4call(v_slot_parts, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_wear, _p$31, v_land, _p$32, 0, v_crown])]);
      let v_step = 0;
      let first_86129 = true;
      while (true) {
        if (first_86129) {
          first_86129 = false;
        } else {
          v_step = _M0FP36vectie14moontown_2dweb6bridge3add(v_step, 1);
          v_step;
        }
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_step, 12, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
          break;
        }
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34);
        const _tmp$19 = v_cos.val;
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step);
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) / _M0FP36vectie14moontown_2dweb6bridge6number(12);
        const _p$37 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$36]));
        const v_u = _p$37;
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38);
        const _tmp$21 = v_cos.val;
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_step, 1));
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) / _M0FP36vectie14moontown_2dweb6bridge6number(12);
        const _p$41 = _tmp$20 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$40]));
        const v_v = _p$41;
        const _p$42 = (v_offset) => {
          const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_half, 2])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_offset, 2]));
          return _M0FP36vectie14moontown_2dweb6bridge3add(v_wall, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "sqrt", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "max", [0, _p$43])]));
        };
        const v_rising = _p$42;
        const _p$43 = (v_offset, v_radius) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_slot_point.val, [v_i$2.val, v_offset, v_radius, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rising, [v_offset])]);
        const v_at = _p$43;
        const group_86400 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_u, v_inner]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_u, v_outer.val]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_v, v_inner]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_at, [v_v, v_outer.val])]);
        const v_inside_a = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_86400, "0");
        const v_outside_a = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_86400, "1");
        const v_inside_b = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_86400, "2");
        const v_outside_b = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_86400, "3");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_quad.val, [v_inside_a, v_outside_a, v_outside_b, v_inside_b]);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_inside_a, v_inside_b]), _M0FP36vectie14moontown_2dweb6bridge4list([v_outside_b, v_outside_a])]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$22 = 0;
        while (true) {
          const _ = _tmp$22;
          if (_ < _bind$2) {
            const item_86559 = _bind$3[_];
            const v_start = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_86559, "0");
            const v_end = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_86559, "1");
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_quad.val, [v_start, v_end, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_end, "clone", []), "setY", [v_crown]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_start, "clone", []), "setY", [v_crown])]);
            _tmp$22 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      const v_from = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_slot_point.val, [v_i$2.val, 0, 0.684, 0.012]);
      const v_to = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_slot_point.val, [v_i$2.val, 0, 0.517, 0.012]);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1, 2]);
      const _p$33 = () => {
        const _tmp$19 = v_sphere.val;
        const _p$34 = "gold";
        const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_carrier, _p$34, 0, 0, 0, 0.02]);
        const _p$35 = "CMP slurry through ring groove";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", _p$35);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "userData"), "moving", true);
        return v_dot;
      };
      const v_dots = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "map", [_p$33]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_slots, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dots", _1: v_dots }, { _0: "from", _1: v_from }, { _0: "to", _1: v_to }], 3))]);
      continue;
    }
    const v_rounded = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferGeometry"), []);
    const _p$26 = "position";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rounded, "setAttribute", [_p$26, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Float32BufferAttribute"), [v_vertices.val, 3])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rounded, "computeVertexNormals", []);
    const _tmp$10 = v_part.val;
    const _p$27 = "enamel";
    const v_tunnel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_wear, v_rounded, _p$27, 0, 0, 0]);
    const _p$28 = "CMP arched slurry groove ceilings";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tunnel, "name", _p$28);
    const v_opaque_tunnel = _M0FP36vectie14moontown_2dweb6bridge4call(v_polymer, "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_opaque_tunnel, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const v_clear_tunnel = _M0FP36vectie14moontown_2dweb6bridge4call(v_translucent, "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_clear_tunnel, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const v_slurry = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16764515 }], 1))]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_slots);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_87525 = _bind$3[_];
        const v_dots = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_87525, "dots");
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_dots);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$12 = 0;
        while (true) {
          const _$2 = _tmp$12;
          if (_$2 < _bind$5) {
            const item_87553 = _bind$6[_$2];
            _M0FP36vectie14moontown_2dweb6bridge3put(item_87553, "material", v_slurry);
            _tmp$12 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = { _0: "carrier", _1: v_carrier };
    const _p$29 = (v_phase, v_flow, v_exploded) => {
      const v_clear = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_exploded, 0, 0.57]);
      const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wear, "position");
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(0.74) * _M0FP36vectie14moontown_2dweb6bridge6number(v_clear);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(0.41) * _M0FP36vectie14moontown_2dweb6bridge6number(v_clear);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(v_bottom, _p$31);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(1.13) * _M0FP36vectie14moontown_2dweb6bridge6number(v_clear);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "set", [_p$30, _tmp$14, _p$32]);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wear, "rotation");
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.87);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_exploded, 0.6, 0.98]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "x", _p$34);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bolts, "position");
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "y", _p$35);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_backer, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_flow) ? v_pale_backing : _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "steel"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_tunnel, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_flow) ? v_clear_tunnel : v_opaque_tunnel);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_slot_parts);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$17 = 0;
      while (true) {
        const _ = _tmp$17;
        if (_ < _bind$5) {
          const item_87989 = _bind$6[_];
          let _tmp$18;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_flow)) {
            _tmp$18 = v_translucent;
          } else {
            const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_87989, v_bond);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
              _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "gasket");
            } else {
              _tmp$18 = v_polymer;
            }
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(item_87989, "material", _tmp$18);
          _tmp$17 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$36 = (arg_0, v_i$3) => {
        const v_dots = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "dots");
        const v_from = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "from");
        const v_to = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "to");
        const _p$37 = (v_dot, v_j) => {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", v_flow);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_flow)) {
            const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "copy", [v_from]);
            const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(3.5);
            const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
            const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$3, _p$39)) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
            const _p$41 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$38, _p$40)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "lerp", [v_to, _p$41]);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "y"), v_bottom));
          } else {
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_dots, "forEach", [_p$37]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_slots, "forEach", [_p$36]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, { _0: "show", _1: _p$29 }], 2));
  };
  v_cmp_retaining_ring.val = _p$9;
  const _p$10 = (v_shell, v_frame, v_top) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "userData");
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "inspectionDirection", _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, 0.22, 1]));
    const _tmp$2 = v_group.val;
    const _p$12 = "Opta Quad enclosure and overhead header";
    const v_outer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_shell, _p$12]);
    const _tmp$3 = v_box.val;
    const _p$13 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_outer, _p$13, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_top, 0.045), 0, 6.84, 0.1, 3.54]);
    const _tmp$4 = v_box.val;
    const _p$14 = "light";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$15, 0.16);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_outer, _p$14, 0, _tmp$5, 1.684, 6.77, _p$16, 0.08]);
    const _tmp$6 = v_box.val;
    const _p$17 = "header";
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_outer, _p$17, 0.26, _p$18, 1.76, 6.24, 0.36, 0.096]);
    const _tmp$7 = v_box.val;
    const _p$19 = "light";
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_outer, _p$19, 0, _p$20, 1.75, 6.76, 0.74, 0.092]);
    const _tmp$8 = v_box.val;
    const _p$21 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_outer, _p$21, 0, 1.77, 1.75, 6.76, 0.42, 0.092]);
    const _tmp$9 = v_box.val;
    const _p$22 = "light";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_outer, _p$22, 0, 0.61, 1.69, 6.77, 0.63, 0.1]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.65);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1.65]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$2) {
        const item_89081 = _bind$3[_];
        const _tmp$11 = v_box.val;
        const _p$24 = "enamel";
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_outer, _p$24, item_89081, _p$25, 1.802, 3.19, 0.4, 0.017]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$11 = v_box.val;
    const _p$24 = "light";
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, 0.16);
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_outer, _p$24, 3.38, _tmp$12, 0, 0.09, _p$26, 3.54]);
    const _tmp$13 = v_box.val;
    const _p$27 = "light";
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$28, 0.16);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.73);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_outer, _p$27, 0, _tmp$14, _p$29, 6.73, _p$30, 0.09]);
    const _tmp$15 = v_box.val;
    const _p$31 = "steel";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_frame, _p$31, 0, 0.44, _p$32, 6.64, 0.16, 0.15]);
    const _tmp$16 = v_group.val;
    const _p$33 = "Opta Quad front wafer-carrier docks";
    const v_dock = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_shell, _p$33]);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.46);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35, 0.82, 2.46]), "entries", []));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$5) {
        const item_89425 = _bind$6[_];
        const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_89425, "0");
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_89425, "1");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wet_load_port.val, [v_dock, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1), v_x, 1.76, true]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$18 = v_group.val;
    const _p$36 = "Opta Quad paired maintenance panels";
    const v_panels = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_shell, _p$36]);
    const _tmp$19 = v_box.val;
    const _p$37 = "gasket";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.36);
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$39, 0.16);
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_panels, _p$37, _p$38, _tmp$20, 0, 0.08, _p$40, 3.55]);
    const _tmp$21 = v_box.val;
    const _p$41 = "header";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.405);
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_panels, _p$41, _p$42, _p$43, _p$44, 0.065, 0.64, 2.82]);
    const _tmp$22 = v_box.val;
    const _p$45 = "light";
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.42);
    const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$47, 0.16);
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_panels, _p$45, _p$46, _tmp$23, 1.41, 0.112, _p$48, 0.7]);
    let v_rung = 0;
    let first_89823 = true;
    while (true) {
      if (first_89823) {
        first_89823 = false;
      } else {
        v_rung = _M0FP36vectie14moontown_2dweb6bridge3add(v_rung, 1);
        v_rung;
      }
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_rung, 9, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
        break;
      }
      const _tmp$24 = v_box.val;
      const _p$50 = "steel";
      const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.484);
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.081) * _M0FP36vectie14moontown_2dweb6bridge6number(v_rung);
      const _p$54 = _tmp$25 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$53);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_panels, _p$50, _p$51, _p$54, 1.42, 0.028, 0.019, 0.49]);
      continue;
    }
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.32);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 0.78]);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _M0FP36vectie14moontown_2dweb6bridge4list([_p$50, 0.88]), _M0FP36vectie14moontown_2dweb6bridge4list([0.52, 1.04])]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$25 = 0;
    while (true) {
      const _ = _tmp$25;
      if (_ < _bind$8) {
        const item_89948 = _bind$9[_];
        const v_center = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_89948, "0");
        const v_width = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_89948, "1");
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.68, 0.64]), _M0FP36vectie14moontown_2dweb6bridge4list([1.61, 1.02])]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$26 = 0;
        while (true) {
          const _$2 = _tmp$26;
          if (_$2 < _bind$11) {
            const item_90021 = _bind$12[_$2];
            const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_90021, "0");
            const v_height = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_90021, "1");
            const _tmp$27 = v_group.val;
            const _p$51 = "Hinged Opta service door";
            const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.42);
            const v_door = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_panels, _p$51, _p$52, v_y, v_center]);
            const _tmp$28 = v_box.val;
            const _p$53 = "light";
            const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_door, _p$53, 0, 0, 0, 0.081, v_height, _p$54]);
            const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
            const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$55, 0.32]);
            const _p$56 = (v_fraction) => {
              const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction) * _M0FP36vectie14moontown_2dweb6bridge6number(v_height);
              return _p$57;
            };
            const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "map", [_p$56]));
            const _bind$14 = _bind$13.len;
            const _bind$15 = _bind$13.buf;
            let _tmp$30 = 0;
            while (true) {
              const _$3 = _tmp$30;
              if (_$3 < _bind$14) {
                const item_90210 = _bind$15[_$3];
                const _tmp$31 = v_box.val;
                const _p$57 = "steel";
                const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
                const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
                const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$59) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_door, _p$57, _p$58, item_90210, _M0FP36vectie14moontown_2dweb6bridge3add(_p$60, 0.055), 0.029, 0.068, 0.042]);
                _tmp$30 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57) - _M0FP36vectie14moontown_2dweb6bridge6number(0.141);
            const v_handle = _p$58;
            const _tmp$31 = v_pipe.val;
            const _p$59 = "black";
            const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
            const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
            const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$60, _p$61, v_handle]);
            const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.126);
            const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
            const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$62, _p$63, v_handle]);
            const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.126);
            const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$64, 0.16, v_handle]);
            const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_door, _p$59, 0.032, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$32, _tmp$33, _tmp$34, _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, 0.16, v_handle])])]);
            const _tmp$35 = v_disc.val;
            const _p$66 = "gasket";
            const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.047);
            const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$68) - _M0FP36vectie14moontown_2dweb6bridge6number(0.102);
            const _p$70 = "x";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_door, _p$66, _p$67, _p$69, v_handle, 0.047, 0.019, _p$70]);
            _tmp$26 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$25 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$26 = v_group.val;
    const _p$51 = "Opta Quad vent housing and inspection cap";
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.03);
    const v_vent = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_shell, _p$51, _p$52, v_top, 1.34]);
    const _tmp$27 = v_box.val;
    const _p$53 = "gasket";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_vent, _p$53, 0, 0.15, 0, 0.52, 0.33, 0.53]);
    let v_rung$2 = 0;
    let first_90720 = true;
    while (true) {
      if (first_90720) {
        first_90720 = false;
      } else {
        v_rung$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_rung$2, 1);
        v_rung$2;
      }
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_rung$2, 5, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
        break;
      }
      const _tmp$28 = v_box.val;
      const _p$55 = "black";
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(0.043) * _M0FP36vectie14moontown_2dweb6bridge6number(v_rung$2);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_vent, _p$55, _p$56, _M0FP36vectie14moontown_2dweb6bridge3add(0.052, _p$57), 0, 0.025, 0.011, 0.37]);
      continue;
    }
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.3);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$28 = 0;
    while (true) {
      const _ = _tmp$28;
      if (_ < _bind$11) {
        const item_90833 = _bind$12[_];
        const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.84);
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.48);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$56, _p$57]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$29 = 0;
        while (true) {
          const _$2 = _tmp$29;
          if (_$2 < _bind$14) {
            const item_90869 = _bind$15[_$2];
            const _tmp$30 = v_disc.val;
            const _p$58 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_outer, _p$58, item_90869, _M0FP36vectie14moontown_2dweb6bridge3add(v_top, 0.139), item_90833, 0.04, 0.19]);
            _tmp$29 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$30 = v_disc.val;
        const _p$58 = "steel";
        const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.66);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_outer, _p$58, _p$59, _M0FP36vectie14moontown_2dweb6bridge3add(v_top, 0.216), item_90833, 0.47, 0.044]);
        _tmp$28 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$29 = v_group.val;
    const _p$56 = "Opta Quad end status column";
    const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    const v_status = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_shell, _p$56, 3.3, _p$57, 1.844]);
    const _tmp$30 = v_disc.val;
    const _p$58 = "steel";
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_status, _p$58, 0, _p$59, 0, 0.11, 0.23]);
    const _tmp$31 = v_disc.val;
    const _p$60 = "stop";
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.259);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_status, _p$60, 0, _p$61, 0, 0.105, 0.12]);
    const _tmp$32 = v_disc.val;
    const _p$62 = "light";
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.017);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_status, _p$62, 0, _p$63, 0, 0.105, 0.37]);
    const _tmp$33 = v_disc.val;
    const _p$64 = "gasket";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_status, _p$64, 0, 0.18, 0, 0.114, 0.041]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_polisher_cover.val = _p$10;
  const _p$11 = (v_basin, v_pad, v_platen_mount, v_pad_top) => {
    const v_radius = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_opening = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_plate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$12 = (v_parent, v_color, v_outer, v_inner, v_y, v_height, v_name) => {
      const v_face = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "absarc", [0, 0, v_outer, 0, v__t_a_u.val]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inner)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_face, "holes"), "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []), "absarc", [0, 0, v_inner, 0, v__t_a_u.val, true])]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_face, "holes"), "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []), "absarc", [v_radius.val, 0, v_opening.val, 0, v__t_a_u.val, true])]);
      const v_mesh = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_part.val, [v_parent, _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_face, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: v_height }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 32 }], 3))]), v_color, 0, v_y, 0]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_mesh, "name", v_name);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mesh, "rotation");
      const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$14);
      return v_mesh;
    };
    v_plate.val = _p$12;
    v_radius.val = 0.622;
    v_opening.val = 0.067;
    const v_band = _M0FP36vectie14moontown_2dweb6bridge4list([0.552, 0.694]);
    const _tmp = v_plate.val;
    const _p$13 = "steel";
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.085);
    const _p$15 = "CMP platen with optical bore";
    const v_backing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_platen_mount, _p$13, 1.41, 0, _p$14, 0.19, _p$15]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_backing, "rotation");
    const _p$16 = "YXZ";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "order", _p$16);
    const _tmp$3 = v_plate.val;
    const _p$17 = "pad";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_band, _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_band, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.0945);
    const _p$19 = "CMP pad band with optical bore";
    const v_insert_band = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_pad, _p$17, _tmp$4, _tmp$5, 0.0945, _p$18, _p$19]);
    const _tmp$6 = v_disc.val;
    const _p$20 = "water";
    const _tmp$7 = v_radius.val;
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_pad_top, 0.0945)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_opening.val);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.0945);
    const v_window = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_pad, _p$20, _tmp$7, _p$21, 0, _p$22, _p$23]);
    const _p$24 = "CMP rotating flush optical window";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_window, "name", _p$24);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_window, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "water"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_window, "material"), "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_window, "material"), "opacity", 0.54);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_window, "material"), "depthWrite", false);
    const _tmp$8 = v_box.val;
    const _p$25 = "gold";
    const v_indicator = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_pad, _p$25, v_radius.val, 0.209, 0.092, 0.08, 0.018, 0.025]);
    const _p$26 = "Optical window timing fiducial";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_indicator, "name", _p$26);
    const _tmp$9 = v_group.val;
    const _p$27 = "Stationary CMP source and detector";
    const _tmp$10 = v_radius.val;
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.119);
    const v_sensor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_basin, _p$27, _tmp$10, _p$28, 0]);
    const _tmp$11 = v_box.val;
    const _p$29 = "frame";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_sensor, _p$29, 0.135, _p$30, 0, 0.48, 0.056, 0.215]);
    const _tmp$12 = v_box.val;
    const _p$31 = "gasket";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_sensor, _p$31, 0, 0.026, 0, 0.143, 0.064, 0.142]);
    const _tmp$13 = v_box.val;
    const _p$32 = "light";
    const v_splitter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_sensor, _p$32, 0, 0.037, 0, 0.068, 0.058, 0.066]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_splitter, "rotation");
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "z", _p$33);
    const _tmp$15 = v_box.val;
    const _p$34 = "teal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_sensor, _p$34, 0.206, 0.028, 0, 0.119, 0.065, 0.1]);
    const _tmp$16 = v_box.val;
    const _p$35 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_sensor, _p$35, 0, 0.012, 0.126, 0.11, 0.068, 0.092]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.036, 0.104, 0.18]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$2) {
        const item_92883 = _bind$3[_];
        const _tmp$18 = v_disc.val;
        const _p$36 = "steel";
        const _p$37 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_sensor, _p$36, item_92883, 0.028, 0, 0.05, 0.048, _p$37]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$18 = v_pipe.val;
    const _p$36 = "gold";
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([0.25, 0.021, 0]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([0.34, 0.021, 0]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([0.37, _p$37, 0.2]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_sensor, _p$36, 0.014, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$19, _tmp$20, _tmp$21, _M0FP36vectie14moontown_2dweb6bridge4list([0.41, _p$38, 0.27])])]);
    const _tmp$22 = v_group.val;
    const _p$39 = "CMP gated incidence and reflectance";
    const v_ray = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_sensor, _p$39]);
    const _tmp$23 = v_disc.val;
    const _p$40 = "gold";
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.01);
    const v_incoming = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_ray, _p$40, _p$41, 0.181, 0, 0.018, 0.278]);
    const _tmp$24 = v_disc.val;
    const _p$42 = "water";
    const v_reflected = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_ray, _p$42, 0.01, 0.181, 0, 0.017, 0.278]);
    const _tmp$25 = v_disc.val;
    const _p$43 = "water";
    const _p$44 = "z";
    const v_branch = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_ray, _p$43, 0.001, 0.041, 0.073, 0.016, 0.121, _p$44]);
    const _tmp$26 = v_disc.val;
    const _p$45 = "gold";
    const v_spot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_ray, _p$45, 0, 0.319, 0, 0.064, 0.008]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_incoming, v_reflected, v_branch, v_spot]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$27 = 0;
    while (true) {
      const _ = _tmp$27;
      if (_ < _bind$5) {
        const item_93351 = _bind$6[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(item_93351, "material", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_93351, "material"), "color") }], 1))]));
        _tmp$27 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$28 = { _0: "backing", _1: v_backing };
    const _tmp$29 = { _0: "band", _1: v_band };
    const _tmp$30 = { _0: "insertBand", _1: v_insert_band };
    const _p$46 = (v_active, v_selected, v_contact) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sensor, "visible", v_selected);
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius.val);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$33 = v_sin.val;
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pad, "rotation"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$49 = _tmp$31 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "abs", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_p$48])]));
      const v_separation = _p$49;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_ray, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => v_contact), () => {
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_opening.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_separation, _p$50, "<");
        return _p$51;
      }));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$28, _tmp$29, _tmp$30, { _0: "animate", _1: _p$46 }], 4));
  };
  v_cmp_optical_window.val = _p$11;
  const _p$12 = () => {
    const v_platen = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pad_top = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_grooved_pad = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pad_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_bridge = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_head_lift = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_head = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_zones = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ring_bottom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_retaining_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_wafer_bottom = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sample = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_profile = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_initial = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_finished = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_film_zones = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_update_film = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_run_head = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$13 = (v_inner, v_outer, v_radii) => {
      const v_profile$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [v_inner, 0.0945, 0]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [v_outer, 0.0945, 0]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [v_outer, v_pad_top.val, 0])]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_radii);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_94524 = _bind$3[_];
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [_M0FP36vectie14moontown_2dweb6bridge3add(item_94524, 0.012), v_pad_top.val, 0]);
          const _tmp$3 = v__v.val;
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(item_94524, 0.01);
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_top.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.013);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$14, 0]);
          const _tmp$6 = v__v.val;
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(item_94524) - _M0FP36vectie14moontown_2dweb6bridge6number(0.01);
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_top.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.013);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$15, _p$16, 0]);
          const _tmp$8 = v__v.val;
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(item_94524) - _M0FP36vectie14moontown_2dweb6bridge6number(0.012);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_profile$2, "push", [_tmp$2, _tmp$5, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$17, v_pad_top.val, 0])]);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_profile$2, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [v_inner, v_pad_top.val, 0]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [v_inner, 0.0945, 0])]);
      const _tmp$2 = v_part.val;
      const _tmp$3 = v_platen.val;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), v_profile$2, 64]);
      const _p$14 = "pad";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _tmp$4, _p$14, 0, 0, 0]);
    };
    v_grooved_pad.val = _p$13;
    const _p$14 = (v_progress, v_show) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_profile.val, "visible", v_show);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_film_zones.val, "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_98702 = _bind$3[_];
          const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_98702, "0");
          const group_98720 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_98702, "1");
          const v_layer = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_98720, "layer");
          const v_height = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_98720, "height");
          const v_before = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_initial.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_layer, "userData"), "baselineDrift"), () => 0));
          const v_after = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_finished.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_layer, "userData"), "polishDrift"), () => 0));
          const v_thickness = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0.0001, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [v_before, v_after, v_progress])]);
          const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_layer, "scale");
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_thickness) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample.val, "scale"), "y"));
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "y", _p$15);
          const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_layer, "position");
          const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_layer, "scale"), "y")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _p$18 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _p$18);
          const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_height, "scale");
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(32) * _M0FP36vectie14moontown_2dweb6bridge6number(v_thickness);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "y", _p$19);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_height, "position");
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_height, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "y", _p$20);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_update_film.val = _p$14;
    const _p$15 = (v_phase, v_active, arg_2) => {
      const v_platen_until = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0.81);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge.val, "rotation"), "y", 0);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge.val, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$16, v_wafer_bottom.val)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_y.val);
      const v_stroke = _p$17;
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.07, 0.36])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.81, 0.99]));
      const v_approach = _p$18;
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head_lift.val, "position");
      const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke) * _M0FP36vectie14moontown_2dweb6bridge6number(v_approach);
      const _p$21 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$20);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "y", _p$21);
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.07, 0.27])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.83, 0.98]));
      const v_preload = _p$22;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_retaining_ring.val, "position");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.074);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) * _M0FP36vectie14moontown_2dweb6bridge6number(v_preload);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge.val, "position"), "y"));
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_head_lift.val, "position"), "y"));
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) - _M0FP36vectie14moontown_2dweb6bridge6number(v_ring_bottom.val);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [_p$24, _p$27]));
      }
      const v_turn = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.36, 0.81]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head.val, "rotation");
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) * _M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _p$24);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_zones.val, "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$2) {
          const item_99950 = _bind$3[_];
          const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_99950, "0");
          const group_99964 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_99950, "1");
          const v_pocket = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_99964, "pocket");
          const v_volume = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_99964, "volume");
          const _tmp$5 = v_smoothstep.val;
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.015);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(0.28, _p$25);
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.02);
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_phase, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge3add(0.4, _p$26)])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.79, 0.91]));
          const v_pressure = _p$27;
          const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pocket, "scale");
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(0.26) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pressure);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.74, _p$28));
          const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_volume, "material");
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(0.36) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pressure);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "opacity", _M0FP36vectie14moontown_2dweb6bridge3add(0.25, _p$29));
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_film.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.4, 0.79]), v_active]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_platen.val, "rotation");
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) * _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.36, v_platen_until]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "y", _p$27);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_run_head.val = _p$15;
    const _tmp = v_mechanical_rig.val;
    const _p$16 = "CP-10 CMP and brush clean";
    const v_rig = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$16, 3.15, v_polisher_cover.val]);
    const v_root = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rig, "root");
    const _tmp$2 = v_group.val;
    const _p$17 = "Platen and spindle frame";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.93);
    const v_basin = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$17, _p$18, 0.97, 0.02]);
    const _tmp$3 = v_box.val;
    const _p$19 = "frame";
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.41);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_basin, _p$19, 0, _p$20, 0, 3.51, 0.54, 2.98]);
    const _tmp$4 = v_hardware.val;
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_basin, 0, _p$21, 0, 3.24, 2.76]);
    const _tmp$5 = v_motor.val;
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_basin, _p$22, 0.42, 0.43]);
    const _tmp$6 = v_group.val;
    const _p$23 = "Platen bearing cartridge";
    const v_platen_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_basin, _p$23]);
    const _tmp$7 = v_fastener_ring.val;
    const _p$24 = "gold";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_platen_mount, _p$24, 0.129, 1.32, 14]);
    const _tmp$8 = v_group.val;
    const _p$25 = "Grooved polishing pad";
    v_platen.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_platen_mount, _p$25]);
    v_pad_top.val = 0.1995;
    const v_optics = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cmp_optical_window.val, [v_basin, v_platen.val, v_platen_mount, v_pad_top.val]);
    const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_grooved_pad.val, [0, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_optics, "band"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge4list([0.53, 0.37, 0.21])]);
    const _p$26 = "CMP pad contact surface";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pad, "name", _p$26);
    const v_outer_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_grooved_pad.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_optics, "band"), _M0FP36vectie14moontown_2dweb6bridge4text(1)), 1.255, _M0FP36vectie14moontown_2dweb6bridge4list([1.2, 1.06, 0.89, 0.71])]);
    v_pad_y.val = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_basin, "position"), "y"), v_pad_top.val);
    let v_index = 0;
    let first_94992 = true;
    while (true) {
      if (first_94992) {
        first_94992 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 12, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        break;
      }
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) / _M0FP36vectie14moontown_2dweb6bridge6number(12);
      const v_angle = _p$29;
      const _tmp$9 = v_box.val;
      const _tmp$10 = v_platen.val;
      let _tmp$11;
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
        const _p$31 = "gold";
        _tmp$11 = _p$31;
      } else {
        const _p$31 = "groove";
        _tmp$11 = _p$31;
      }
      const _tmp$12 = _tmp$11;
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(1.225);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(1.225);
      const v_mark = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _tmp$12, _p$31, 0.211, _p$32, 0.047, 0.018, 0.034]);
      const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mark, "rotation");
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_angle);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "y", _p$33);
      continue;
    }
    const _p$27 = "抛光盘与主轴";
    const _p$28 = "抛光垫装在独立主轴上，环槽帮助浆料分布。外缘标记可看出转盘与载头的相对旋转。";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.94);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 1.18, 0.02]);
    const _p$30 = (v_phase) => {
      const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_platen.val, "rotation");
      const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_phase);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) * _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "y", _p$33);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_platen_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$27, _p$28, _tmp$9, _p$30]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_platen_assembly, [v_platen.val, 0, 0.52, 0.45]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_platen_assembly, [v_platen_mount, _p$31, 0.27, 0]);
    const _tmp$10 = v_group.val;
    const _p$32 = "Carrier head swing bridge";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.08);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.93);
    v_bridge.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_root, _p$32, _p$33, 2.36, _p$34]);
    const _tmp$11 = v_box.val;
    const _tmp$12 = v_bridge.val;
    const _p$35 = "panel";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _p$35, 0, _p$36, 0, 0.36, 1.55, 0.36]);
    const _tmp$13 = v_box.val;
    const _tmp$14 = v_bridge.val;
    const _p$37 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$37, 0.38, 0.1, 0.42, 1.46, 0.25, 1.1]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hardware.val, [v_bridge.val, 0.38, 0.247, 0.42, 1.25, 0.84]);
    const _tmp$15 = v_disc.val;
    const _tmp$16 = v_bridge.val;
    const _p$38 = "frame";
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _p$38, 0.46, _p$39, 0.85, 0.4, 0.47]);
    const _tmp$17 = v_group.val;
    const _tmp$18 = v_bridge.val;
    const _p$40 = "Carrier head Z actuator";
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    v_head_lift.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_tmp$18, _p$40, 0.46, _p$41, 0.85]);
    const _tmp$19 = v_disc.val;
    const _tmp$20 = v_head_lift.val;
    const _p$42 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _p$42, 0, 0.06, 0, 0.27, 0.55]);
    const _tmp$21 = v_group.val;
    const _tmp$22 = v_head_lift.val;
    const _p$43 = "Rotating pressure zones";
    v_head.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$22, _p$43]);
    const _p$44 = (v_parent, v_color, v_profile$2, arg_3, arg_4) => {
      const v_start = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => {
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        return _p$45;
      });
      const v_sweep = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => v__p_i.val);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(30) * _M0FP36vectie14moontown_2dweb6bridge6number(v_sweep);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$45) / _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const v_segments = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "max", [3, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "ceil", [_p$46])]);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
      const _p$47 = (arg_0) => {
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
      };
      const v_geometry = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$25, _M0FP36vectie14moontown_2dweb6bridge4call(v_profile$2, "map", [_p$47]), v_segments, v_start, v_sweep]);
      const v_material = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color)), "clone", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
      const v_surface = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_geometry, v_material]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_surface]);
      return v_surface;
    };
    const v_section = _p$44;
    const _tmp$23 = v_disc.val;
    const _tmp$24 = v_head.val;
    const _p$45 = "steel";
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.135);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$45, 0, _p$46, 0, 0.85, 0.09]);
    const _tmp$25 = v_head.val;
    const _p$47 = "copper";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.178);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([0.1, _p$48]);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.178);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([0.59, _p$49]);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.325);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([0.595, _p$50]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.325);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([0.51, _p$51]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.235);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([0.1, _p$52]);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.178);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section, [_tmp$25, _p$47, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$26, _tmp$27, _tmp$28, _tmp$29, _tmp$30, _M0FP36vectie14moontown_2dweb6bridge4list([0.1, _p$53])])]);
    const _tmp$31 = v_group.val;
    const _tmp$32 = v_head.val;
    const _p$54 = "Substrate backing membrane";
    const v_backing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_tmp$32, _p$54]);
    const _tmp$33 = v_disc.val;
    const _p$55 = "violet";
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.474);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_backing, _p$55, 0, _p$56, 0, 1.036, 0.032]);
    const _p$57 = "amber";
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([0.025, 0.167, _p$57]);
    const _p$58 = "teal";
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0.188, 0.333, _p$58]);
    const _p$59 = "gold";
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$34, _tmp$35, _M0FP36vectie14moontown_2dweb6bridge4list([0.354, 0.509, _p$59])]);
    const _p$60 = (arg_0, v_i) => {
      const v_inner = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_outer = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "2");
      const _tmp$37 = v_group.val;
      const _p$61 = "CMP pressure chamber";
      const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.457);
      const v_pocket = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_backing, _p$61, 0, _p$62, 0]);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_inner, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([v_inner, 0.105]), _M0FP36vectie14moontown_2dweb6bridge4list([v_outer, 0.105]), _M0FP36vectie14moontown_2dweb6bridge4list([v_outer, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([v_inner, 0])]);
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(0.55) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(0.9) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const v_volume = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section, [v_pocket, v_color, _tmp$38, _p$63, _p$64]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_volume, "material"), "transparent", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_volume, "material"), "depthWrite", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_volume, "material"), "opacity", 0.38);
      const _p$65 = "violet";
      const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.468);
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([v_outer, _p$66]);
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v_outer) - _M0FP36vectie14moontown_2dweb6bridge6number(0.013);
      const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, _p$68]);
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3add(v_outer, 0.006);
      const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.351);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$41, _p$69]);
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3add(v_outer, 0.017);
      const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.355);
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$43, _p$70]);
      const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3add(v_outer, 0.009);
      const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.468);
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$39, _tmp$40, _tmp$42, _tmp$44, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$45, _p$71])]);
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(0.51) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(0.98) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section, [v_backing, _p$65, _tmp$46, _p$72, _p$73]);
      const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_inner, v_outer)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_feed_radius = _p$74;
      const _tmp$47 = v_disc.val;
      const _tmp$48 = v_head.val;
      const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.319);
      const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_feed_radius);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_tmp$48, v_color, 0, _p$75, _p$76, 0.045, 0.15]);
      const _tmp$49 = v_pipe.val;
      const _tmp$50 = v_head.val;
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(0.08) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3add(0.14, _p$77);
      const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.117);
      const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$51, _p$78, _p$79]);
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(0.08) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge3add(0.14, _p$80);
      const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
      const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$53, _p$81, _p$82]);
      const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_feed_radius);
      const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$83, _p$84]);
      const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.335);
      const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_feed_radius);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_tmp$50, v_color, 0.017, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$52, _tmp$54, _tmp$55, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$85, _p$86])])]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pocket", _1: v_pocket }, { _0: "volume", _1: v_volume }], 2));
    };
    v_zones.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "map", [_p$60]);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.497);
    v_ring_bottom.val = _p$61;
    const v_ring_detail = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cmp_retaining_ring.val, [v_head.val, v_ring_bottom.val]);
    v_retaining_ring.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_ring_detail, "carrier");
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5195);
    v_wafer_bottom.val = _p$62;
    const _tmp$37 = v_disc.val;
    const _p$63 = "wafer";
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.505);
    v_sample.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_backing, _p$63, 0, _p$64, 0, 1.03, 0.029]);
    const _tmp$38 = v_sample.val;
    const _p$65 = "CMP face-down wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "name", _p$65);
    const _tmp$39 = v_group.val;
    const _p$66 = "CMP film profile station";
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.89);
    v_profile.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_root, _p$66, _p$67, 0.85, 1.64]);
    const _tmp$40 = v_box.val;
    const _tmp$41 = v_profile.val;
    const _p$68 = "frame";
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_tmp$41, _p$68, 0, _p$69, 0, 1.57, 0.22, 0.32]);
    const _tmp$42 = v_box.val;
    const _tmp$43 = v_profile.val;
    const _p$70 = "steel";
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.017);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_tmp$43, _p$70, 0, _p$71, 0, 1.61, 0.034, 0.36]);
    v_initial.val = _M0FP36vectie14moontown_2dweb6bridge4list([0.008, 0.0097, 0.0075, 0.0089, 0.0064]);
    v_finished.val = _M0FP36vectie14moontown_2dweb6bridge4list([0.0022, 0.0023, 0.0021, 0.0022, 0.0024]);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0]);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([0.33, 0]);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.33]);
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$72, 0]);
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$44, _tmp$45, _tmp$46, _tmp$47, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$73])]);
    const _p$74 = (arg_0, v_index$2) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const _tmp$49 = v_disc.val;
      const _tmp$50 = v_sample.val;
      const _p$75 = "teal";
      const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const v_layer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_tmp$50, _p$75, v_x, _p$76, v_z, 0.22, 0.2]);
      const _p$77 = `CMP process film zone ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index$2, 1))}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_layer, "name", _p$77);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_layer, "userData"), "moving", true);
      const _tmp$51 = v_box.val;
      const _tmp$52 = v_profile.val;
      const _p$78 = "light";
      const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(0.3) * _M0FP36vectie14moontown_2dweb6bridge6number(v_index$2);
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$79, _p$80);
      const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.091);
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_initial.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index$2))) * _M0FP36vectie14moontown_2dweb6bridge6number(32);
      const v_before = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_tmp$52, _p$78, _tmp$53, 0, _p$81, 0.119, _p$82, 0.094]);
      const _p$83 = `CMP before profile reference ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index$2, 1))}`;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_before, "name", _p$83);
      const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_before, "position");
      const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_before, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$54, "y", _p$84);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_before, "userData"), "moving", true);
      const _tmp$55 = v_box.val;
      const _tmp$56 = v_profile.val;
      const _p$85 = "teal";
      const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
      const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(0.3) * _M0FP36vectie14moontown_2dweb6bridge6number(v_index$2);
      const v_height = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_tmp$56, _p$85, _M0FP36vectie14moontown_2dweb6bridge3add(_p$86, _p$87), 0, 0.074, 0.119, 0.21, 0.094]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_height, "userData"), "moving", true);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "layer", _1: v_layer }, { _0: "height", _1: v_height }], 2));
    };
    v_film_zones.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "map", [_p$74]);
    const v_inspecting_head = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _tmp$49 = v_fastener_ring.val;
    const _tmp$50 = v_head.val;
    const _p$75 = "steel";
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.107);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_tmp$50, _p$75, _p$76, 0.45, 8]);
    const _tmp$51 = v_box.val;
    const _tmp$52 = v_head.val;
    const _p$77 = "amber";
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_tmp$52, _p$77, 0.48, _p$78, 0.21, 0.13, 0.13, 0.1]);
    const _tmp$53 = v_pipe.val;
    const _tmp$54 = v_bridge.val;
    const _p$79 = "amber";
    const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 0.28, _p$81]);
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_tmp$54, _p$79, 0.033, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$55, _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, 0.28, 0.85]), _M0FP36vectie14moontown_2dweb6bridge4list([0.46, 0.21, 0.85])])]);
    const _p$83 = "载头与下压机构";
    const _p$84 = "限位环先压住抛光垫，随后三个背压区通过同一张柔性膜压住晶圆。贴合后，载头和抛光盘各自旋转。";
    const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$85, 1.39, 0.2]);
    const _p$86 = (v_phase, v_active, v_selected) => {
      v_inspecting_head.val = v_selected;
      v_inspecting_head.val;
      _M0FP36vectie14moontown_2dweb6bridge4call(v_backing, "add", [v_sample.val]);
      const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample.val, "position");
      const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.505);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$57, "set", [0, _p$87, 0]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_run_head.val, [v_phase, v_active]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_head_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$83, _p$84, _tmp$56, _p$86, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.34, 0.76, 3.82])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_head_assembly, [v_head.val, 0.28, 0.52, 0.38]);
    const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_head_assembly, [v_backing, 0, _p$87, 0.39]);
    const _tmp$57 = v_retaining_ring.val;
    const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_head_assembly, [_tmp$57, _p$88, _p$89, 0.17]);
    const v_conditioner = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cmp_conditioner.val, [v_root, v_pad_y.val]);
    const _p$90 = "金刚石修整盘与冲洗杯";
    const _p$91 = "球面支承承受下压力，传扭销带动修整盘转动。磨粒贴垫扫掠后抬起，再回杯冲洗。";
    const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.44);
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$92, 1.29, 0.94]);
    const _p$93 = (v_phase, v_active, v_selected, v_exploded) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge.val, "rotation"), "y", 1.18);
      }
      const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_conditioner, "disk"), "rotation");
      const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.32);
      const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$94) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "x", _p$95);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_conditioner, "run", [v_phase, v_active]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _tmp$60 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_platen.val, "rotation");
        const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$96) * _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
        const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$97) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.11, 0.75]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$60, "y", _p$98);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_conditioner_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$90, _p$91, _tmp$58, _p$93, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.66, 0.76, 3.16])]);
    const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_conditioner, "sweep");
    const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_conditioner_assembly, [_tmp$59, _p$94, 0.48, 0.19]);
    const _tmp$60 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_conditioner, "disk");
    const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_conditioner_assembly, [_tmp$60, 0, _p$95, 0.13]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_conditioner_assembly, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_conditioner, "actuator"), 0.21, 0.14, 0]);
    const _tmp$61 = v_group.val;
    const _p$96 = "Separate brush scrub bay";
    const v_scrub = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [v_root, _p$96, 2.19, 1.11, 0.33]);
    const _tmp$62 = v_box.val;
    const _p$97 = "frame";
    const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [v_scrub, _p$97, 0, _p$98, 0, 1.84, 0.47, 2.34]);
    const _tmp$63 = v_box.val;
    const _p$99 = "steel";
    const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.218);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [v_scrub, _p$99, 0, _p$100, 0, 1.71, 0.054, 2.2]);
    const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$101, 0.84]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$64 = 0;
    while (true) {
      const _ = _tmp$64;
      if (_ < _bind$2) {
        const item_101556 = _bind$3[_];
        const _tmp$65 = v_box.val;
        const _p$102 = "steel";
        const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [v_scrub, _p$102, item_101556, _p$103, 0, 0.1, 0.245, 2.2]);
        _tmp$64 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$65 = v_box.val;
    const _p$102 = "steel";
    const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.124);
    const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [v_scrub, _p$102, 0, _p$103, _p$104, 1.68, 0.183, 0.1]);
    const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$105, 0.58]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$66 = 0;
    while (true) {
      const _ = _tmp$66;
      if (_ < _bind$5) {
        const item_101680 = _bind$6[_];
        const _tmp$67 = v_box.val;
        const _p$106 = "gasket";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [v_scrub, _p$106, item_101680, 0.17, 0, 0.14, 0.13, 1.91]);
        _tmp$66 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$106 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$106, 0.65]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$67 = 0;
    while (true) {
      const _ = _tmp$67;
      if (_ < _bind$8) {
        const item_101760 = _bind$9[_];
        const _p$107 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.322);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$107, 0.055]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$68 = 0;
        while (true) {
          const _$2 = _tmp$68;
          if (_$2 < _bind$11) {
            const item_101794 = _bind$12[_$2];
            const _tmp$69 = v_disc.val;
            const _p$108 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [v_scrub, _p$108, item_101760, 0.39, item_101794, 0.043, 0.75]);
            _tmp$68 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$67 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$68 = v_brush_roller.val;
    const _p$107 = "Upper PVA brush";
    const v_top = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$68, [v_scrub, 0.65, _p$107]);
    const _tmp$69 = v_brush_roller.val;
    const _p$108 = "Lower PVA brush";
    const v_bottom = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [v_scrub, 0.025, _p$108]);
    const _tmp$70 = v_group.val;
    const _p$109 = "Post-polish wafer";
    const v_wash_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [v_scrub, _p$109, 0, 0.29, 0.65]);
    const _tmp$71 = v_group.val;
    const _p$110 = "CMP polish-to-brush fork";
    const v_handoff = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [v_root, _p$110]);
    const _p$111 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$111, 0.33]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$72 = 0;
    while (true) {
      const _ = _tmp$72;
      if (_ < _bind$11) {
        const item_102110 = _bind$12[_];
        const _tmp$73 = v_box.val;
        const _p$112 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [v_handoff, _p$112, item_102110, 0, 0, 0.105, 0.024, 0.65]);
        _tmp$72 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$73 = v_box.val;
    const _p$112 = "frame";
    const _p$113 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.054);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [v_handoff, _p$112, 0, _p$113, 0.36, 0.84, 0.09, 0.15]);
    const _tmp$74 = v_box.val;
    const _p$114 = "steel";
    const v_wash_guide = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$74, [v_root, _p$114, 0.77, 1.18, 1.44, 3.42, 0.075, 0.13]);
    const v_pickup = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 0, 0]);
    const v_brush_seat = _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0, 0, 0]);
    const v_wafer_radius = 0.515;
    const _tmp$75 = v_group.val;
    const _p$115 = "Brush bay edge drive assembly";
    const v_edge_drives = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$75, [v_scrub, _p$115]);
    const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    const _p$117 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val) * _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
    const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$116, _p$117, _p$118]);
    const _p$119 = (v_angle, v_index$2) => {
      const v_radius = _M0FP36vectie14moontown_2dweb6bridge3add(v_wafer_radius, 0.099);
      const _tmp$77 = v_group.val;
      const _p$120 = "Brush bay edge drive";
      const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_cos.val, [v_angle]));
      const _p$122 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
      const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sin.val, [v_angle]));
      const v_wheel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [v_edge_drives, _p$120, _p$121, 0.29, _M0FP36vectie14moontown_2dweb6bridge3add(_p$122, _p$123)]);
      const _tmp$78 = v_disc.val;
      const _p$124 = "gasket";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [v_wheel, _p$124, 0, 0, 0, 0.197, 0.065]);
      const _tmp$79 = v_disc.val;
      const _p$125 = "steel";
      const _p$126 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [v_wheel, _p$125, 0, _p$126, 0, 0.22, 0.033]);
      const _tmp$80 = v_disc.val;
      const _p$127 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [v_wheel, _p$127, 0, 0.054, 0, 0.21, 0.027]);
      const _tmp$81 = v_disc.val;
      const _p$128 = "gold";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [v_wheel, _p$128, 0.056, 0.078, 0, 0.039, 0.015]);
      const _tmp$82 = v_disc.val;
      const _p$129 = "frame";
      const _p$130 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.079);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [v_wheel, _p$129, 0, _p$130, 0, 0.069, 0.16]);
      let v_travel;
      const _p$131 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index$2, 2, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$131)) {
        const _p$132 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wheel, "position"), "x")])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.255);
        v_travel = _p$132;
      } else {
        v_travel = 0;
      }
      const v_seat = _M0FP36vectie14moontown_2dweb6bridge5truth(v_travel) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_brush_edge_clamp.val, [v_edge_drives, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wheel, "position"), "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wheel, "position"), "z"), v_travel]) : _M0FP36vectie14moontown_2dweb6bridge11null__value;
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "wheel", _1: v_wheel }, { _0: "x", _1: _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wheel, "position"), "x") }, { _0: "travel", _1: v_travel }, { _0: "seat", _1: v_seat }], 4));
    };
    const v_edge_rollers = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$76, "map", [_p$119]);
    const _tmp$77 = v_pipe.val;
    const _p$120 = "water";
    const _p$121 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    const _p$122 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$121, 0.02, _p$122]);
    const _p$123 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    const _p$124 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$123, 0.58, _p$124]);
    const _p$125 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [v_scrub, _p$120, 0.038, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$78, _tmp$79, _M0FP36vectie14moontown_2dweb6bridge4list([0.63, 0.58, _p$125])])]);
    const _p$126 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$126, 0, 0.42]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$80 = 0;
    while (true) {
      const _ = _tmp$80;
      if (_ < _bind$14) {
        const item_103194 = _bind$15[_];
        const _tmp$81 = v_disc.val;
        const _p$127 = "steel";
        const _p$128 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [v_scrub, _p$127, item_103194, 0.51, _p$128, 0.1, 0.12]);
        const _tmp$82 = v_disc.val;
        const _p$129 = "water";
        const _p$130 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.78);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [v_scrub, _p$129, item_103194, 0.435, _p$130, 0.065, 0.03]);
        _tmp$80 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$127 = "双面刷洗与边轮";
    const _p$128 = "旋转接头向刷辊空心轴供液。气缸推动两个滑座夹住晶圆，上下刷辊贴合后，边轮驱动转动。";
    const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge4list([1.95, 1.43, 0.38]);
    const _p$129 = (v_phase, v_active) => {
      const v_travel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$130 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.2, 0.28])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.82, 0.99]));
      const v_load = _p$130;
      const _p$131 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.31, 0.42])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.71, 0.81]));
      const v_clamp = _p$131;
      const v_spin = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.42, 0.7]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_top, "holder"), "position"), "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [0.65, 0.4795, v_clamp]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bottom, "holder"), "position"), "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [0.025, 0.1005, v_clamp]));
      const _tmp$82 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_top, "roller"), "rotation");
      const _p$132 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _p$133 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$132) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$82, "x", _p$133);
      const _tmp$83 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bottom, "roller"), "rotation");
      const _p$134 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
      const _p$135 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$134) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _p$136 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$135) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$83, "x", _p$136);
      const _tmp$84 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wash_wafer, "position");
      const _tmp$85 = v_lerp.val;
      const _p$137 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$84, "z", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [0.65, _p$137, v_load]));
      const _tmp$86 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wash_wafer, "rotation");
      const _p$138 = _M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spin);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$86, "y", _p$138);
      const _p$139 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.286, 0.39])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.72, 0.82]));
      const v_engage = _p$139;
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_edge_rollers);
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$87 = 0;
      while (true) {
        const _ = _tmp$87;
        if (_ < _bind$17) {
          const item_104026 = _bind$18[_];
          const v_wheel = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_104026, "wheel");
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_104026, "x");
          const v_travel$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_104026, "travel");
          const v_seat = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_104026, "seat");
          const _tmp$88 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wheel, "position");
          const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_travel$2);
          const _p$140 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_engage);
          const _p$141 = _tmp$89 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$140);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$88, "x", _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$141));
          const _tmp$90 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wheel, "rotation");
          const _p$142 = -_M0FP36vectie14moontown_2dweb6bridge6number(v__t_a_u.val);
          const _p$143 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$142) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spin);
          const _p$144 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$143) * _M0FP36vectie14moontown_2dweb6bridge6number(v_wafer_radius);
          const _p$145 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$144) / _M0FP36vectie14moontown_2dweb6bridge6number(0.099);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$90, "y", _p$145);
          _M0FP36vectie14moontown_2dweb6bridge10invoke__if(v_seat, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wheel, "position"), "x")]);
          _tmp$87 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_top, v_bottom]));
      const _bind$20 = _bind$19.len;
      const _bind$21 = _bind$19.buf;
      let _tmp$88 = 0;
      while (true) {
        const _ = _tmp$88;
        if (_ < _bind$20) {
          const item_104228 = _bind$21[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_104228, "tracer"), "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
            const _p$140 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_clamp, 0.98, ">");
            return _p$140;
          }));
          const _tmp$89 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_104228, "tracer"), "position");
          const _p$140 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.89);
          const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge6number(1.54);
          const _p$141 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
          const _p$142 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_p$141), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          const _p$143 = _tmp$90 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$142);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$89, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_p$140, _p$143));
          _tmp$88 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_handoff, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$140 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.285, "<");
        return _p$140;
      }));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_handoff, "position"), "set", [0, 0, 0]);
      const _p$140 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$140)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_update_film.val, [1, false]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sample.val, "getWorldPosition", [v_pickup])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_scrub, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_brush_seat, "set", [0, 0.29, 0.65])])]);
      v_travel.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.064, 0.172]);
      const _tmp$89 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_handoff, "position");
      const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_brush_seat, "x"), v_travel.val]);
      const _p$141 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_brush_seat, "y"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.16, 0.2])])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.0265);
      const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$141);
      const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge6number(0.07);
      const _p$142 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0, 0.024]));
      const _p$143 = _tmp$92 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$142);
      const _p$144 = _tmp$91 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$143);
      const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_brush_seat, "z"), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.025, 0.08])]);
      const _p$145 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_smoothstep.val, [v_phase, 0.201, 0.268]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "set", [_tmp$90, _p$144, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$93, _p$145)]);
      const _p$146 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.2, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$146)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_wash_wafer, "add", [v_sample.val]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample.val, "position"), "set", [0, 0, 0]);
      } else {
        const _p$147 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.024, ">=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$147)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_handoff, "add", [v_sample.val]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample.val, "position"), "set", [0, 0.0265, 0]);
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$82 = v__v.val;
    const _p$130 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    const v_wash_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$127, _p$128, _tmp$81, _p$129, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [_p$130, 1.48, 4.68])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wash_assembly, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_top, "roller"), 0.2, 0.39, 0.27]);
    const _tmp$83 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bottom, "roller");
    const _p$131 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    const _p$132 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wash_assembly, [_tmp$83, _p$131, _p$132, 0.36]);
    const v_slurry = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cmp_slurry.val, [v_root, v_platen.val, v_pad_y.val]);
    const _p$133 = "分段供浆与冲洗";
    const _p$134 = "多只喷嘴覆盖抛光垫的不同半径，末端斜喷补到内圈。换水后，第二路冲垫，同时冲洗供浆通道。";
    const _p$135 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$135, 1.39, 0.43]);
    const _p$136 = (v_phase, v_active, v_selected) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge.val, "rotation"), "y", 1.18);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_slurry, "run", [v_phase, v_active]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_slurry_assembly = _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$133, _p$134, _tmp$84, _p$136, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.4, 1.84, 3.45])]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_slurry_assembly, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_slurry, "arm"), 0.18, 0.44, 0.29]);
    const _p$137 = "限位环与导浆槽";
    const _p$138 = "磨耗环移出后翻转，可见底部十二道斜槽。限位环贴垫时，浆料从槽口进入晶圆边缘。";
    const _p$139 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$139, 1.73, 0.46]);
    const _p$140 = (v_phase, v_active, v_selected, v_exploded) => {
      const _tmp$86 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_slurry, "arm"), "rotation");
      let _tmp$87;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_selected, () => v_inspecting_head.val))) {
        const _p$141 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
        _tmp$87 = _p$141;
      } else {
        _tmp$87 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$86, "y", _tmp$87);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_run_head.val, [v_phase, v_active]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ring_detail, "show", [v_phase, _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$141 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.36, ">=");
        return _p$141;
      }), () => {
        const _p$141 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.81, "<=");
        return _p$141;
      }), v_exploded]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$137, _p$138, _tmp$85, _p$140, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [0.74, 0.84, 4.1])]);
    const v_wafer_opaque = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample.val, "material");
    const v_wafer_section = _M0FP36vectie14moontown_2dweb6bridge4call(v_wafer_opaque, "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer_section, "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer_section, "opacity", 0.51);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer_section, "depthWrite", false);
    const _tmp$86 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_optics, "backing"), v_pad, v_outer_pad, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_optics, "insertBand")]);
    const _p$141 = (v_part$2) => {
      const v_solid = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_part$2, "material");
      const v_section$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_solid, "clone", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_section$2, "transparent", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_section$2, "opacity", 0.3);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_section$2, "depthWrite", false);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "part", _1: v_part$2 }, { _0: "solid", _1: v_solid }, { _0: "section", _1: v_section$2 }], 3));
    };
    const v_section_materials = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$86, "map", [_p$141]);
    const _p$142 = "抛光窗与在位量测";
    const _p$143 = "透光窗随抛光盘转动。晶圆贴垫且窗口经过固定光头时，入射光与回光穿过同一窗口。";
    const _p$144 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
    const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$144, 1.11, 0.15]);
    const _p$145 = (v_phase, v_active, v_selected, v_exploded) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sample.val, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_selected) ? v_wafer_section : v_wafer_opaque);
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_section_materials);
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$88 = 0;
      while (true) {
        const _ = _tmp$88;
        if (_ < _bind$17) {
          const item_106606 = _bind$18[_];
          const v_part$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_106606, "part");
          const v_solid = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_106606, "solid");
          const v_section$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_106606, "section");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_part$2, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_selected) ? v_section$2 : v_solid);
          _tmp$88 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$146 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wash_guide, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_scrub, "visible", _p$146));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        const _tmp$89 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_slurry, "arm"), "rotation");
        const _p$147 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$89, "y", _p$147);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_run_head.val, [v_phase, v_active, 0.816]);
        const _tmp$90 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_platen.val, "position");
        const _p$148 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$90, "y", _p$148);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_profile.val, "visible", false);
      }
      const _p$147 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.36, ">=");
      _M0FP36vectie14moontown_2dweb6bridge4call(v_optics, "animate", [v_active, v_selected, _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$147, () => {
        const _p$148 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.81, "<=");
        return _p$148;
      })]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "add", [_p$142, _p$143, _tmp$87, _p$145, _M0FP36vectie14moontown_2dweb6bridge6invoke(v__v.val, [1.33, 1.35, 3.15])]);
    const _p$146 = () => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_optics, "backing"), "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_platen.val, "rotation"), "y"));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_rig, "result", [_p$146]);
  };
  v_build_polisher.val = _p$12;
  const _p$13 = (v_id) => {
    const _p$14 = "WC-07";
    if (_M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$14)) {
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_cleaner.val, []);
    } else {
      const _p$15 = "CT-08";
      if (_M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$15)) {
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_track.val, []);
      } else {
        const _p$16 = "CP-10";
        if (_M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$16)) {
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_polisher.val, []);
        } else {
          const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$17 = "Unknown wet process station: ";
          return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$17, v_id)]));
        }
      }
    }
  };
  v_build_cutaway.val = _p$13;
  const group_56 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
  v__p_i.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_56, "PI");
  v_sin.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_56, "sin");
  v_cos.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_56, "cos");
  const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v__p_i.val);
  v__t_a_u.val = _p$14;
  const group_107 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
  v_smoothstep.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_107, "smoothstep");
  v_lerp.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_107, "lerp");
  const _p$15 = (v_x, v_y, v_z) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [v_x, v_y, v_z]);
  v__v.val = _p$15;
  v_box_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BoxGeometry"), []);
  v_cylinder_geometry.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [0.5, 0.5, 1, 32]);
  v_particle_geometry.val = _M0FP36vectie14moontown_2dweb17equipment__shapes6sphere(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "SphereGeometry"), [0.5, 8, 6]);
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "enamel", _1: 15460565 }, { _0: "panel", _1: 11388094 }, { _0: "light", _1: 15002855 }, { _0: "steel", _1: 8493470 }, { _0: "dark", _1: 2704970 }, { _0: "frame", _1: 4745324 }, { _0: "rail", _1: 6520454 }, { _0: "black", _1: 2568504 }, { _0: "gasket", _1: 3557968 }, { _0: "teal", _1: 4430476 }, { _0: "water", _1: 5819872 }, { _0: "waste", _1: 5276320 }, { _0: "amber", _1: 14326084 }, { _0: "gold", _1: 16370547 }, { _0: "copper", _1: 13207130 }, { _0: "violet", _1: 8415650 }, { _0: "resist", _1: 12555217 }, { _0: "wafer", _1: 12507111 }, { _0: "pad", _1: 7890528 }, { _0: "groove", _1: 4799040 }, { _0: "brush", _1: 10271695 }, { _0: "fascia", _1: 7896751 }, { _0: "header", _1: 6397132 }, { _0: "carrier", _1: 11102265 }, { _0: "stop", _1: 12539198 }], 25))]);
  const _p$16 = (arg_0) => {
    const v_key = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
    const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshStandardMaterial");
    const _tmp$4 = { _0: "color", _1: v_color };
    let _tmp$5;
    const _p$17 = "steel";
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$17);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$18, () => {
      const _p$19 = "wafer";
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$19);
      return _p$20;
    }))) {
      _tmp$5 = 0.36;
    } else {
      _tmp$5 = 0.68;
    }
    const _tmp$6 = { _0: "roughness", _1: _tmp$5 };
    let _tmp$7;
    const _p$19 = "steel";
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$19);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
      _tmp$7 = 0.28;
    } else {
      _tmp$7 = 0.06;
    }
    return _M0FP36vectie14moontown_2dweb6bridge4list([v_key, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$6, { _0: "metalness", _1: _tmp$7 }], 3))])]);
  };
  v_paint.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$16])]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildCutaway", _1: v_build_cutaway.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb27equipment__cutaway__wet__js10initialize({"Rend": townImport0});
export const buildCutaway = townModule["buildCutaway"];
