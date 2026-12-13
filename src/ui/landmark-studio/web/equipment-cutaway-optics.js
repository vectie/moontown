// Generated from src/ui/town-web/equipment_cutaway_optics_js/module.mbt by scripts/build-web.mbtx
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__addN7combineS312(_env, k) {
  const factor = _env._3;
  const a = _env._2;
  const b = _env._1;
  const key = _env._0;
  const base = _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(a, k);
  const delta = key === "lerp" || key === "lerpVectors" ? _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, k) - base : _M0FP36vectie14moontown_2dweb17equipment__shapes5coord(b, k);
  const _p$2 = base + delta * factor;
  return _p$2;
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
  const _p$2 = Math.sqrt(_M0FP36vectie14moontown_2dweb17equipment__shapes4norm(item, item));
  return _p$2;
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
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS353(_env, key, data, width) {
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
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS353(_env, "position", self.positions, 3);
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS353(_env, "uv", self.uv, 2);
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
function _M0FP36vectie14moontown_2dweb18equipment__support8required(target, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key);
}
function _M0FP36vectie14moontown_2dweb30equipment__cutaway__optics__js22install__optics__parts(bindings, v_vector, v_shapes, v_materials, v_group, v_mesh, v_box, v_disc, v_sphere, v_span, v_line, v_fasten, v_guide, v_flange, v_cabinet, v_platform, v_panel, v_stack_light, v_stop_button, v_display, v_shell_load_port, v_scanner_cover, v_metrology_cover, v_prober_cover, v_wafer, v_unit, v_stage, v_encoder_scale, v_scanner_wafer_diameter, v_scanner_field, v_field_outline, v_euv_wafer_table, v_collector_mirror, v_lithography, v_wafer_prealigner, v_inspection_guide, v_inspection_isolator, v_inspection_height_stage, v_inspection_autofocus) {
  const _p$2 = (v_parent, arg_1, arg_2, arg_3) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => 0);
    const v_y = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    const v_z = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0);
    const v_result = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_result, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_result]);
    return v_result;
  };
  v_group.val = _p$2;
  const _p$3 = (v_parent, v_shape, v_paint, v_x, v_y, v_z, v_w, v_h, v_d) => {
    const v_item = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shapes.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_shape)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_paint))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_item, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_item, "scale"), "set", [v_w, v_h, v_d]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_item]);
    return v_item;
  };
  v_mesh.val = _p$3;
  const _p$4 = (v_parent, v_color, v_x, v_y, v_z, v_w, v_h, v_d) => {
    const _tmp = v_mesh.val;
    const _p$5 = "box";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$5, v_color, v_x, v_y, v_z, v_w, v_h, v_d]);
  };
  v_box.val = _p$4;
  const _p$5 = (v_parent, v_color, v_x, v_y, v_z, v_diameter, v_height, arg_7) => {
    const v_axis = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => {
      const _p$6 = "y";
      return _p$6;
    });
    const _tmp = v_mesh.val;
    const _p$6 = "cylinder";
    const v_item = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$6, v_color, v_x, v_y, v_z, v_diameter, v_height, v_diameter]);
    const _p$7 = "x";
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$7);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$8)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_item, "rotation");
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "z", _p$9);
    }
    const _p$9 = "z";
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$9);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_item, "rotation");
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "x", _p$11);
    }
    return v_item;
  };
  v_disc.val = _p$5;
  const _p$6 = (v_parent, v_color, v_x, v_y, v_z, v_diameter) => {
    const _tmp = v_mesh.val;
    const _p$7 = "sphere";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$7, v_color, v_x, v_y, v_z, v_diameter, v_diameter, v_diameter]);
  };
  v_sphere.val = _p$6;
  const _p$7 = (v_parent, v_color, v_from, v_to, v_diameter) => {
    const v_start = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_from])]));
    const v_end = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_to])]));
    const v_direction = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_end, "clone", []), "sub", [v_start]);
    const v_center = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_start, "clone", []), "lerp", [v_end, 0.5]);
    const v_rod = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disc.val, [v_parent, v_color, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_center, "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_center, "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_center, "z"), v_diameter, _M0FP36vectie14moontown_2dweb6bridge4call(v_direction, "length", [])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rod, "quaternion"), "setFromUnitVectors", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 1, 0]), _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(v_direction, "normalize", [])]);
    return v_rod;
  };
  v_span.val = _p$7;
  const _p$8 = (v_parent, v_color, v_corners, arg_3) => {
    const v_diameter = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0.047);
    let v_i = 1;
    let first_2411 = true;
    while (true) {
      if (first_2411) {
        first_2411 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_corners, "length"), "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        break;
      }
      const _tmp = v_span.val;
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, v_color, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_corners, _M0FP36vectie14moontown_2dweb6bridge4text(_p$10)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_corners, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), v_diameter]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_line.val = _p$8;
  const _p$9 = (v_parent, v_x, v_y, v_z, v_width, v_depth, arg_6) => {
    const v_size = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => 0.085);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$10, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_2578 = _bind$3[_];
        const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$11, 1]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_2612 = _bind$6[_$2];
            const _tmp$3 = v_disc.val;
            const _p$12 = "steel";
            const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2578) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
            const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$14);
            const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2612) * _M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$12, _tmp$4, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$16), v_size, 0.065]);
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
  v_fasten.val = _p$9;
  const _p$10 = (v_parent, v_x, v_y, v_z, v_length, arg_5) => {
    const v_cross = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => false);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$11, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_2788 = _bind$3[_];
        let _tmp$2;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_cross)) {
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2788) * _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
          _tmp$2 = _p$12;
        } else {
          _tmp$2 = 0;
        }
        const v_px = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _tmp$2);
        let _tmp$3;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_cross)) {
          _tmp$3 = 0;
        } else {
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2788) * _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
          _tmp$3 = _p$12;
        }
        const v_pz = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _tmp$3);
        const _tmp$4 = v_box.val;
        const _p$12 = "dark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$12, v_px, v_y, v_pz, _M0FP36vectie14moontown_2dweb6bridge5truth(v_cross) ? 0.17 : v_length, 0.1, _M0FP36vectie14moontown_2dweb6bridge5truth(v_cross) ? v_length : 0.17]);
        const _tmp$5 = v_box.val;
        const _p$13 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, _p$13, v_px, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.067), v_pz, _M0FP36vectie14moontown_2dweb6bridge5truth(v_cross) ? 0.11 : v_length, 0.048, _M0FP36vectie14moontown_2dweb6bridge5truth(v_cross) ? v_length : 0.11]);
        const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        let v_i = _p$14;
        let first_3091 = true;
        while (true) {
          if (first_3091) {
            first_3091 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 0.2);
            v_i;
          }
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 0.41, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
            break;
          }
          const _tmp$6 = v_disc.val;
          const _p$16 = "frame";
          let _tmp$7;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_cross)) {
            _tmp$7 = 0;
          } else {
            const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
            _tmp$7 = _p$17;
          }
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_px, _tmp$7);
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.102);
          let _tmp$10;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_cross)) {
            const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
            _tmp$10 = _p$17;
          } else {
            _tmp$10 = 0;
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_parent, _p$16, _tmp$8, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge3add(v_pz, _tmp$10), 0.055, 0.033]);
          continue;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_guide.val = _p$10;
  const _p$11 = (v_parent, v_x, v_y, v_z, v_diameter, v_axis) => {
    const _tmp = v_disc.val;
    const _p$12 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$12, v_x, v_y, v_z, v_diameter, 0.12, v_axis]);
    const _tmp$2 = v_disc.val;
    const _p$13 = "steel";
    let _tmp$3;
    const _p$14 = "z";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$14);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
      _tmp$3 = 0.08;
    } else {
      _tmp$3 = 0;
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _tmp$3);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.83);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$13, v_x, v_y, _tmp$4, _p$16, 0.13, v_axis]);
    let v_i = 0;
    let first_3451 = true;
    while (true) {
      if (first_3451) {
        first_3451 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 8, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        break;
      }
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const v_a = _p$19;
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      const v_r = _p$20;
      const _tmp$5 = v_disc.val;
      const _p$21 = "frame";
      let _tmp$6;
      const _p$22 = "x";
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$22);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        _tmp$6 = 0.08;
      } else {
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
        _tmp$6 = _p$24;
      }
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _tmp$6);
      let _tmp$8;
      const _p$24 = "y";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$24);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
        _tmp$8 = 0.08;
      } else {
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
        _tmp$8 = _p$26;
      }
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _tmp$8);
      let _tmp$10;
      const _p$26 = "z";
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$26);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        _tmp$10 = 0.08;
      } else {
        const _p$28 = "y";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$28);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
          _tmp$10 = _p$30;
        } else {
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
          _tmp$10 = _p$30;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, _p$21, _tmp$7, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _tmp$10), 0.068, 0.076, v_axis]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_flange.val = _p$11;
  const _p$12 = (v_parent, v_x, v_y, v_z, v_w, v_h, v_d, v_hue) => {
    const _tmp = v_box.val;
    const _p$13 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$13, v_x, v_y, v_z, v_w, v_h, v_d]);
    const _tmp$2 = v_box.val;
    const _p$14 = "frame";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$14, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$15), v_z, _M0FP36vectie14moontown_2dweb6bridge3add(v_w, 0.03), 0.08, _M0FP36vectie14moontown_2dweb6bridge3add(v_d, 0.03)]);
    let v_i = 0;
    let first_3936 = true;
    while (true) {
      if (first_3936) {
        first_3936 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        break;
      }
      const _tmp$3 = v_box.val;
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _p$18 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$18, _p$20);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$21);
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.81);
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, v_hue, v_x, _tmp$5, _tmp$6, _p$22, _p$23, 0.05]);
      const _tmp$7 = v_box.val;
      const _p$24 = "read";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$25);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _p$27 = _tmp$9 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$26);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, _p$29);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) * _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_parent, _p$24, _tmp$8, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$30), 0.035, 0.028, 0.025]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_cabinet.val = _p$12;
  const _p$13 = (v_root, v_width, v_depth, v_height) => {
    const _tmp = v_box.val;
    const _p$14 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$14, 0, 0.15, 0, v_width, 0.25, v_depth]);
    const _tmp$2 = v_box.val;
    const _p$15 = "floor";
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$15, 0, 0.3, 0, _p$16, 0.13, _p$17]);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) * _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, _p$20]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_4321 = _bind$3[_];
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) * _M0FP36vectie14moontown_2dweb6bridge6number(0.41);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.41);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _p$23]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$5) {
            const item_4372 = _bind$6[_$2];
            const _tmp$5 = v_disc.val;
            const _p$24 = "dark";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_root, _p$24, item_4321, 0.075, item_4372, 0.32, 0.11]);
            const _tmp$6 = v_disc.val;
            const _p$25 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_root, _p$25, item_4321, 0.15, item_4372, 0.14, 0.15]);
            const _tmp$7 = v_box.val;
            const _p$26 = "frame";
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_height, 0.4)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_root, _p$26, item_4321, _p$27, item_4372, 0.14, _p$28, 0.14]);
            _tmp$4 = _$2 + 1 | 0;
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
    const _tmp$4 = v_box.val;
    const _p$21 = "frame";
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) * _M0FP36vectie14moontown_2dweb6bridge6number(0.41);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.95);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_root, _p$21, 0, v_height, _p$23, _p$24, 0.14, 0.15]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_platform.val = _p$13;
  const _p$14 = (v_parent, v_color, v_x, v_z, v_width, v_low, v_high) => {
    const _tmp = v_box.val;
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_low, v_high)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_high) - _M0FP36vectie14moontown_2dweb6bridge6number(v_low);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, v_color, v_x, _p$15, v_z, v_width, _p$16, 0.092]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_panel.val = _p$14;
  const _p$15 = (v_parent, v_x, v_y, v_z) => {
    const _tmp = v_box.val;
    const _p$16 = "steel";
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.026);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$16, v_x, _p$17, v_z, 0.1, 0.08, 0.09]);
    const _p$18 = "green";
    const _p$19 = "warm";
    const _p$20 = "copper";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19, _p$20]), "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_4876 = _bind$3[_];
        const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_4876, "0");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_4876, "1");
        const _tmp$3 = v_disc.val;
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.036);
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.074);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, v_color, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$21), v_z, 0.086, 0.068]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = v_disc.val;
    const _p$21 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$21, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.262), v_z, 0.085, 0.04]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_stack_light.val = _p$15;
  const _p$16 = (v_parent, v_x, v_y, v_z) => {
    const _tmp = v_disc.val;
    const _p$17 = "warm";
    const _p$18 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$17, v_x, v_y, v_z, 0.153, 0.042, _p$18]);
    const _tmp$2 = v_disc.val;
    const _p$19 = "copper";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.027);
    const _p$20 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$19, v_x, v_y, _tmp$3, 0.087, 0.035, _p$20]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_stop_button.val = _p$16;
  const _p$17 = (v_parent, v_x, v_y, v_z, v_width, v_height) => {
    const _tmp = v_box.val;
    const _p$18 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$18, v_x, v_y, v_z, v_width, v_height, 0.075]);
    const _tmp$2 = v_box.val;
    const _p$19 = "black";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.041);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.044);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$19, v_x, v_y, _tmp$3, _p$20, _p$21, 0.018]);
    const _tmp$4 = v_box.val;
    const _p$22 = "glass";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.053);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.096);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.088);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$22, v_x, v_y, _tmp$5, _p$23, _p$24, 0.011]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_display.val = _p$17;
  const _p$18 = (v_parent, v_x, v_y, v_z, arg_4) => {
    const v_occupied = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => false);
    const v_port = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_parent, v_x, v_y, v_z]);
    const _p$19 = "Wafer pod docking plate";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_port, "name", _p$19);
    const _tmp = v_box.val;
    const _p$20 = "steel";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_port, _p$20, 0, 0.43, _p$21, 0.78, 0.88, 0.095]);
    const _tmp$2 = v_box.val;
    const _p$22 = "black";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_port, _p$22, 0, 0.794, 0.032, 0.69, 0.155, 0.039]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_5635 = _bind$3[_];
        const _tmp$4 = v_box.val;
        const _p$24 = "frame";
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(item_5635) * _M0FP36vectie14moontown_2dweb6bridge6number(0.153);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_port, _p$24, _p$25, 0.43, 0.038, 0.066, 0.132, 0.037]);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0.026]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$5) {
            const item_5725 = _bind$6[_$2];
            const _tmp$6 = v_box.val;
            const _p$27 = "warm";
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(item_5635) * _M0FP36vectie14moontown_2dweb6bridge6number(0.139);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_port, _p$27, _p$28, _M0FP36vectie14moontown_2dweb6bridge3add(0.8, item_5725), 0.054, 0.029, 0.017, 0.012]);
            const _tmp$7 = v_box.val;
            const _p$29 = "read";
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(item_5635) * _M0FP36vectie14moontown_2dweb6bridge6number(0.052);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_port, _p$29, _p$30, _M0FP36vectie14moontown_2dweb6bridge3add(0.8, item_5725), 0.054, 0.028, 0.017, 0.012]);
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
    const _tmp$4 = v_box.val;
    const _p$24 = "black";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_port, _p$24, 0, 0.036, 0.54, 1.102, 0.105, 1.03]);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 0.13]), _M0FP36vectie14moontown_2dweb6bridge4list([0.22, 0.13]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.48])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$5) {
        const item_5938 = _bind$6[_];
        const v_px = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_5938, "0");
        const v_pz = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_5938, "1");
        const _tmp$6 = v_disc.val;
        const _p$26 = "steel";
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_port, _p$26, v_px, 0.113, v_pz, 0.074, 0.067]);
        const _p$27 = "YieldStar pod seating pin";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "name", _p$27);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_occupied)) {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([416, 333, 335]);
      const _p$26 = (v_mm) => {
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.92) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) / _M0FP36vectie14moontown_2dweb6bridge6number(300);
        return _p$28;
      };
      const group_6192 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$26]);
      const v_width = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_6192, "0");
      const v_depth = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_6192, "1");
      const v_height = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_6192, "2");
      const v_pod = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_port, 0, 0.1465, 0.535]);
      const _p$27 = "YieldStar compatible dimensioned FOUP";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pod, "name", _p$27);
      const _tmp$7 = v_box.val;
      const _p$28 = "warm";
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.95);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.83);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_pod, _p$28, 0, _p$29, _p$30, _p$31, _p$32, _p$33]);
      const _tmp$8 = v_box.val;
      const _p$34 = "black";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_pod, _p$34, 0, 0.041, 0, v_width, 0.082, v_depth]);
      const _tmp$9 = v_box.val;
      const _p$35 = "steel";
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.033);
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.41);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_pod, _p$35, 0, _p$36, _p$37, _p$38, 0.066, 0.28]);
      const _tmp$10 = v_box.val;
      const _p$39 = "warm";
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) - _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.88);
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.76);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_pod, _p$39, 0, _p$40, _p$42, _p$43, _p$44, 0.047]);
      const _tmp$11 = v_disc.val;
      const _p$45 = "dark";
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) - _M0FP36vectie14moontown_2dweb6bridge6number(0.015);
      const _p$49 = "z";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_pod, _p$45, 0, _p$46, _p$48, 0.215, 0.018, _p$49]);
      const _tmp$12 = v_box.val;
      const _p$50 = "warm";
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) * _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) - _M0FP36vectie14moontown_2dweb6bridge6number(0.006);
      const v_handle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_pod, _p$50, 0, _p$51, _p$53, 0.13, 0.048, 0.01]);
      const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_handle, "rotation");
      const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "z", _p$54);
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_shell_load_port.val = _p$18;
  const _p$19 = (v_root, v_width, v_depth, v_height) => {
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_root]);
    const _p$20 = "NXE-style segmented enclosure";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_shell, "name", _p$20);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "userData");
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "inspectionDirection", _M0FP36vectie14moontown_2dweb6bridge4list([0.38, 0.22, _p$21]));
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_front = _p$22;
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.402);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.223);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.157);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.089);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, _p$25, _p$26, _p$27, 0.021, 0.115, 0.207, 0.295, 0.383, 0.5]);
    const _p$28 = (v_x) => {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
      return _p$29;
    };
    const v_edges = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$28]);
    const v_seam = 1.99;
    const _tmp$3 = v_box.val;
    const _p$29 = "shell";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(2));
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$30)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(2)));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _p$29, _p$31, v_height, 0, _p$33, 0.14, v_depth]);
    const _tmp$5 = v_box.val;
    const _p$34 = "shell";
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(1)))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(1))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_shell, _p$34, _p$35, v_height, 0, _p$36, 0.14, v_depth]);
    const _tmp$6 = v_box.val;
    const _p$37 = "shell";
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(2)))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(2))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
    const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$37, _p$38, _p$39, _p$40, _p$41, 0.14, _p$42]);
    const _tmp$7 = v_box.val;
    const _p$43 = "shell";
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_height, 0.35)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_front);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$45, 0.03);
    const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$43, 0, _p$44, _tmp$8, _p$46, _p$47, 0.1]);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$48, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$2) {
        const item_7626 = _bind$3[_];
        const _tmp$10 = v_box.val;
        const _p$49 = "shell";
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7626);
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$50) - _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
        const _p$52 = _tmp$11 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$51);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_height, v_seam)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(v_seam);
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$54) - _M0FP36vectie14moontown_2dweb6bridge6number(0.025);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_shell, _p$49, _p$52, _p$53, 0, 0.094, _p$55, v_depth]);
        const _tmp$12 = v_box.val;
        const _p$56 = "shell";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7626);
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57) - _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
        const _p$59 = _tmp$13 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$58);
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_seam, 0.35)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seam) - _M0FP36vectie14moontown_2dweb6bridge6number(0.39);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$56, _p$59, _p$60, 0, 0.094, _p$61, v_depth]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = v_box.val;
    const _p$49 = "black";
    const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.019);
    const v_front_seam = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_shell, _p$49, 0, v_seam, _p$50, v_width, 0.041, 0.036]);
    const _p$51 = "Scanner continuous horizontal service seam";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_front_seam, "name", _p$51);
    let v_i = 0;
    let first_7969 = true;
    while (true) {
      if (first_7969) {
        first_7969 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _tmp$11 = v_i;
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$11, _p$52, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
        break;
      }
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1))))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_x = _p$54;
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)));
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$55) - _M0FP36vectie14moontown_2dweb6bridge6number(0.024);
      const v_w = _p$56;
      const _tmp$12 = v_i;
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$12, _p$57);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
        const _tmp$13 = v_panel.val;
        const _p$59 = "shell";
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.025);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_shell, _p$59, v_x, v_front, v_w, 2.955, _p$60]);
        const _tmp$14 = v_panel.val;
        const _p$61 = "shell";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, _p$61, v_x, v_front, v_w, _M0FP36vectie14moontown_2dweb6bridge3add(v_seam, 0.017), 2.925]);
      } else {
        const _p$59 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
          const _tmp$13 = v_panel.val;
          const _p$60 = "shell";
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(v_seam, 0.017);
          const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.025);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_shell, _p$60, v_x, v_front, v_w, _tmp$14, _p$61]);
        }
      }
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 4);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
        const _tmp$13 = v_panel.val;
        const _p$60 = "shell";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_shell, _p$60, v_x, v_front, v_w, 0.35, 1.39]);
        const _tmp$14 = v_panel.val;
        const _p$61 = "shell";
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seam) - _M0FP36vectie14moontown_2dweb6bridge6number(0.014);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, _p$61, v_x, v_front, v_w, 1.84, _p$62]);
        const _tmp$15 = v_panel.val;
        const _p$63 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_shell, _p$63, v_x, v_front, v_w, 1.415, 1.818]);
        const _tmp$16 = v_display.val;
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.06);
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_shell, v_x, 1.62, _tmp$17, _p$64, 0.31]);
      } else {
        const _tmp$13 = v_panel.val;
        const _p$60 = "shell";
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seam) - _M0FP36vectie14moontown_2dweb6bridge6number(0.014);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_shell, _p$60, v_x, v_front, v_w, 0.35, _p$61]);
        const _tmp$14 = v_box.val;
        const _p$62 = "frame";
        const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)))) - _M0FP36vectie14moontown_2dweb6bridge6number(0.084);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, _p$62, _p$63, 1.31, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.056), 0.035, 0.058, 0.016]);
      }
      continue;
    }
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_edges, "slice", [1, _p$52]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$5) {
        const item_8681 = _bind$6[_];
        const _tmp$12 = v_box.val;
        const _p$53 = "dark";
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_height, 0.35)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.024);
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$53, item_8681, _p$54, _p$55, 0.025, _p$56, 0.035]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(2)))) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_loader_x = _p$53;
    const v_loader = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_shell, v_loader_x, 0, 0]);
    const _p$54 = "Scanner recessed dual wafer load shelves";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_loader, "name", _p$54);
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(2))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edges, _M0FP36vectie14moontown_2dweb6bridge4text(1)));
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$55) - _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    const v_recess_width = _p$56;
    const _tmp$12 = v_panel.val;
    const _p$57 = "steel";
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(v_seam, 0.09);
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_loader, _p$57, 0, _p$58, v_recess_width, _tmp$13, _p$59]);
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_recess_width);
    const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$60) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_recess_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$61, _p$62]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$8) {
        const item_9042 = _bind$9[_];
        const _tmp$15 = v_box.val;
        const _p$63 = "steel";
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_seam, v_height)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
        const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(v_seam);
        const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$66) - _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_loader, _p$63, item_9042, _p$64, _p$65, 0.043, _p$67, 0.39]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$15 = v_box.val;
    const _p$63 = "shell";
    const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_loader, _p$63, 0, _p$64, _p$65, v_recess_width, 0.21, 0.44]);
    const _tmp$16 = v_box.val;
    const _p$66 = "black";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(v_seam, 0.055);
    const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_loader, _p$66, 0, _tmp$17, _p$67, v_recess_width, 0.11, 0.45]);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$68, 1]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$18 = 0;
    while (true) {
      const _ = _tmp$18;
      if (_ < _bind$11) {
        const item_9309 = _bind$12[_];
        const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(item_9309) * _M0FP36vectie14moontown_2dweb6bridge6number(v_recess_width);
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$69) * _M0FP36vectie14moontown_2dweb6bridge6number(0.237);
        const v_x = _p$70;
        const _tmp$19 = v_box.val;
        const _p$71 = "steel";
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_seam, 0.111);
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.134);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_loader, _p$71, v_x, _tmp$20, _p$72, 0.37, 0.072, 0.39]);
        const _tmp$21 = v_disc.val;
        const _p$73 = "frame";
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3add(v_seam, 0.161);
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.102);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_loader, _p$73, v_x, _tmp$22, _p$74, 0.21, 0.052]);
        const _tmp$23 = v_box.val;
        const _p$75 = "frame";
        const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seam) - _M0FP36vectie14moontown_2dweb6bridge6number(0.073);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_loader, _p$75, v_x, _p$76, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.059), 0.33, 0.086, 0.027]);
        let v_j = 0;
        let first_9560 = true;
        while (true) {
          if (first_9560) {
            first_9560 = false;
          } else {
            v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
            v_j;
          }
          const _p$77 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, 3, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$77)) {
            break;
          }
          const _tmp$24 = v_box.val;
          let _tmp$25;
          const _p$78 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_j, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$78)) {
            const _p$79 = "warm";
            _tmp$25 = _p$79;
          } else {
            const _p$79 = "read";
            _tmp$25 = _p$79;
          }
          const _tmp$26 = _tmp$25;
          const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$79) * _M0FP36vectie14moontown_2dweb6bridge6number(0.083);
          const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$80);
          const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seam) - _M0FP36vectie14moontown_2dweb6bridge6number(0.073);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_loader, _tmp$26, _tmp$27, _p$81, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.08), 0.028, 0.024, 0.014]);
          continue;
        }
        _tmp$18 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$19 = v_stack_light.val;
    const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(0.035) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_shell, _p$69, _p$70, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.1)]);
    const _tmp$20 = v_stop_button.val;
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.122);
    const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$71) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_shell, _p$72, 1.726, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.069)]);
    const _tmp$21 = v_stop_button.val;
    const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(0.323) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_shell, _p$73, 1.726, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.069)]);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
    const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$74) * _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$75, _p$76]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$14) {
        const item_9821 = _bind$15[_];
        const _tmp$23 = v_box.val;
        const _p$77 = "black";
        const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
        const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$78) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$79) - _M0FP36vectie14moontown_2dweb6bridge6number(0.025);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_shell, _p$77, _p$80, 1.26, item_9821, 0.063, 0.96, 0.58]);
        let v_i$2 = 0;
        let first_9925 = true;
        while (true) {
          if (first_9925) {
            first_9925 = false;
          } else {
            v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
            v_i$2;
          }
          const _p$81 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 5, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$81)) {
            break;
          }
          const _tmp$24 = v_box.val;
          const _p$82 = "frame";
          const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
          const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$83) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$84) - _M0FP36vectie14moontown_2dweb6bridge6number(0.062);
          const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.171);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_shell, _p$82, _p$85, _M0FP36vectie14moontown_2dweb6bridge3add(0.92, _p$86), item_9821, 0.013, 0.059, 0.48]);
          continue;
        }
        _tmp$22 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_shell;
  };
  v_scanner_cover.val = _p$19;
  const _p$20 = (v_root, v_width, v_depth, v_height) => {
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_root]);
    const _p$21 = "YieldStar-style housing and three-port alcove";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_shell, "name", _p$21);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "userData"), "inspectionDirection", _M0FP36vectie14moontown_2dweb6bridge4list([0.4, 0.22, 1]));
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_front = _p$22;
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    const v_header = _p$23;
    const v_bay = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_shell, 0, 0, v_front]);
    const _p$24 = "Three independently seated wafer load ports";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_bay, "name", _p$24);
    const _tmp = v_box.val;
    const _p$25 = "shell";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_header, 0.02);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.01);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_shell, _p$25, 0, _tmp$2, _p$26, v_width, 0.087, _p$27]);
    const _tmp$3 = v_box.val;
    const _p$28 = "shell";
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_header, 0.37)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_front);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, 0.04);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_header) - _M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _p$28, 0, _p$29, _tmp$4, _p$31, _p$32, 0.1]);
    const _tmp$5 = v_box.val;
    const _p$33 = "dark";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.145);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_shell, _p$33, 0, 0.4, _tmp$6, _p$34, 0.13, 0.65]);
    const _tmp$7 = v_panel.val;
    const _p$35 = "shell";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.47);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$35, 0, _tmp$8, _p$36, 0.505, 1.275]);
    const _tmp$9 = v_box.val;
    const _p$37 = "steel";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.37);
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.867);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_shell, _p$37, 0, 1.29, _tmp$10, _p$38, 0.087, 1.06]);
    const _tmp$11 = v_panel.val;
    const _p$39 = "frame";
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.145);
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.87);
    const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_header) - _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_shell, _p$39, 0, _p$40, _p$41, 1.33, _p$42]);
    const _tmp$12 = v_panel.val;
    const _p$43 = "shell";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.013);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.98);
    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_header) - _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$43, 0, _tmp$13, _p$44, _p$45, _M0FP36vectie14moontown_2dweb6bridge3add(v_header, 0.03)]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$2) {
        const item_10908 = _bind$3[_];
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(item_10908);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$49 = _tmp$15 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$48);
        const v_x = _p$49;
        const _tmp$16 = v_panel.val;
        const _p$50 = "shell";
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.022);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_header) - _M0FP36vectie14moontown_2dweb6bridge6number(0.247);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_shell, _p$50, v_x, _tmp$17, 0.38, 0.4, _p$51]);
        const _tmp$18 = v_box.val;
        const _p$52 = "shell";
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(item_10908);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$53) - _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        const _p$55 = _tmp$19 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$54);
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_header, 0.36)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_header) - _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.1);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_shell, _p$52, _p$55, _p$56, _p$57, 0.104, _p$58, _p$59]);
        const _tmp$20 = v_box.val;
        const _p$60 = "frame";
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(item_10908);
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$62 = _tmp$21 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$61, 0.012));
        const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_shell, _p$60, _p$62, 1.74, _p$63, 0.064, 0.152, 0.11]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.3);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 0, 1.3]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$5) {
        const item_11195 = _bind$6[_];
        const _tmp$16 = v_shell_load_port.val;
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.091);
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_11195, 0.5, "<");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_bay, item_11195, 1.35, _p$48, _p$49]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$16 = v_group.val;
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.005);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const v_tower = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_shell, 0.08, _p$48, _p$49]);
    const _p$50 = "Three-piece raised rear shroud";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tower, "name", _p$50);
    const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$51) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const v_pitch = _p$52;
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$53, 0, v_pitch]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$8) {
        const item_11400 = _bind$9[_];
        const _tmp$18 = v_box.val;
        const _p$54 = "shell";
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_height, v_header)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch) - _M0FP36vectie14moontown_2dweb6bridge6number(0.024);
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(v_header);
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_tower, _p$54, item_11400, _p$55, 0, _p$56, _p$57, _p$58]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$18 = v_stack_light.val;
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$54) * _M0FP36vectie14moontown_2dweb6bridge6number(0.445);
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_header) - _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_shell, _p$55, _p$56, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.116)]);
    const _tmp$19 = v_stop_button.val;
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57) * _M0FP36vectie14moontown_2dweb6bridge6number(0.445);
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_header) - _M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_shell, _p$58, _p$59, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.101)]);
    return v_shell;
  };
  v_metrology_cover.val = _p$20;
  const _p$21 = (v_root, v_width, v_depth, v_height) => {
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_root]);
    const _p$22 = "Prexa-style split prober and loader housing";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_shell, "name", _p$22);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "userData");
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "inspectionDirection", _M0FP36vectie14moontown_2dweb6bridge4list([0.38, 0.22, _p$23]));
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_z = _p$24;
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.9);
    const v_body_height = _p$25;
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.326);
    const v_loader_x = _p$26;
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) * _M0FP36vectie14moontown_2dweb6bridge6number(0.172);
    const v_main_x = _p$28;
    const _tmp$2 = v_box.val;
    const _p$29 = "shell";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.013);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_shell, _p$29, v_main_x, v_body_height, _p$30, _p$31, 0.115, v_depth]);
    const _tmp$3 = v_box.val;
    const _p$32 = "shell";
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.35)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$34, 0.03);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _p$32, v_main_x, _p$33, _tmp$4, _p$35, _p$36, 0.1]);
    const _tmp$5 = v_box.val;
    const _p$37 = "dark";
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.35)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$39, 0.03);
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.326);
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_shell, _p$37, v_loader_x, _p$38, _tmp$6, _p$40, _p$41, 0.1]);
    const _tmp$7 = v_box.val;
    const _p$42 = "dark";
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.18);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$42, _p$43, _tmp$8, _p$44, 2.27, 0.36, 1.19]);
    const _p$45 = "Test-head service guard";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "name", _p$45);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.557);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 1.01]);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.533);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 2.98])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_12412 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_12412, "0");
        const v_w = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_12412, "1");
        const _tmp$12 = v_panel.val;
        const _p$48 = "shell";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$48, v_x, v_z, v_w, 0.35, _M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.04)]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.041);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$48, 0.978]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$5) {
        const item_12521 = _bind$6[_];
        const _tmp$13 = v_panel.val;
        const _p$49 = "frame";
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.033);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_shell, _p$49, item_12521, _p$50, 0.06, 0.35, _M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.025)]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.03, 2.19]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$8) {
        const item_12610 = _bind$9[_];
        const _tmp$14 = v_box.val;
        const _p$49 = "steel";
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.033);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, _p$49, _p$50, item_12610, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.072), 0.094, 0.29, 0.08]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = v_box.val;
    const _p$49 = "black";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, _p$49, 0.83, 1.78, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.078), 0.29, 0.097, 0.061]);
    const _tmp$15 = v_box.val;
    const _p$50 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_shell, _p$50, 0.83, 1.8, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.111), 0.2, 0.036, 0.019]);
    const _tmp$16 = v_panel.val;
    const _p$51 = "black";
    const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.326);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_shell, _p$51, v_loader_x, v_z, _p$52, 0.35, _M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.035)]);
    const _tmp$17 = v_panel.val;
    const _p$53 = "frame";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.055);
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.286);
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_shell, _p$53, v_loader_x, _tmp$18, _p$54, _p$55, _p$56]);
    const _tmp$19 = v_box.val;
    const _p$57 = "black";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_loader_x, 0.29);
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.383);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_shell, _p$57, _tmp$20, _p$58, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.082), 0.286, 0.079, 0.031]);
    const v_loader = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_shell, v_loader_x, 0, 0]);
    const _p$59 = "Raised prober wafer loader and docking face";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_loader, "name", _p$59);
    const _tmp$21 = v_box.val;
    const _p$60 = "shell";
    const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, v_height)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height);
    const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.89);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_loader, _p$60, 0, _p$61, _p$62, _p$63, _p$64, _p$65]);
    const _tmp$22 = v_box.val;
    const _p$66 = "black";
    const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, v_height)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height);
    const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$70) - _M0FP36vectie14moontown_2dweb6bridge6number(0.034);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_loader, _p$66, 0, _p$67, _p$68, _p$69, _p$71, 0.14]);
    const _tmp$23 = v_box.val;
    const _p$72 = "steel";
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.344);
    const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.335);
    const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_loader, _p$72, 0, _tmp$24, _p$73, _p$74, 0.653, 0.123]);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$75, 1]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$25 = 0;
    while (true) {
      const _ = _tmp$25;
      if (_ < _bind$11) {
        const item_13365 = _bind$12[_];
        const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$76, 0.19]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$26 = 0;
        while (true) {
          const _$2 = _tmp$26;
          if (_$2 < _bind$14) {
            const item_13392 = _bind$15[_$2];
            const _tmp$27 = v_disc.val;
            const _p$77 = "frame";
            const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(item_13365) * _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
            const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.344), item_13392);
            const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.258);
            const _p$80 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_loader, _p$77, _p$78, _tmp$28, _p$79, 0.104, 0.058, _p$80]);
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
    const _tmp$26 = v_box.val;
    const _p$76 = "black";
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.061);
    const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_loader, _p$76, 0, _tmp$27, _p$77, _p$78, 0.126, 0.65]);
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$79) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$80, 0.046);
    const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$81) - _M0FP36vectie14moontown_2dweb6bridge6number(0.046);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$28, _p$82]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$29 = 0;
    while (true) {
      const _ = _tmp$29;
      if (_ < _bind$14) {
        const item_13570 = _bind$15[_];
        let v_h;
        const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_13570, 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$83)) {
          v_h = v_body_height;
        } else {
          v_h = v_height;
        }
        const _tmp$30 = v_box.val;
        let _tmp$31;
        const _p$84 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_13570, 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$84)) {
          const _p$85 = "shell";
          _tmp$31 = _p$85;
        } else {
          const _p$85 = "dark";
          _tmp$31 = _p$85;
        }
        const _tmp$32 = _tmp$31;
        const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_h, 0.35)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) - _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
        const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_shell, _tmp$32, item_13570, _p$85, 0, 0.1, _p$86, _p$87]);
        _tmp$29 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$83) * _M0FP36vectie14moontown_2dweb6bridge6number(0.408);
    const v_display_x = _p$84;
    const _tmp$30 = v_line.val;
    const _p$85 = "steel";
    const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([v_display_x, v_body_height, _p$86]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.34);
    const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([v_display_x, _tmp$32, _p$87]);
    const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_display_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.52);
    const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_shell, _p$85, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$31, _tmp$33, _M0FP36vectie14moontown_2dweb6bridge4list([_p$88, _tmp$34, _p$89])]), 0.101]);
    const _tmp$35 = v_display.val;
    const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(v_display_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_shell, _p$90, _M0FP36vectie14moontown_2dweb6bridge3add(v_body_height, 0.77), _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.004), 1.06, 0.55]);
    const _tmp$36 = v_stop_button.val;
    const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_display_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.246);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_shell, _p$91, _p$92, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.072)]);
    const _tmp$37 = v_panel.val;
    const _p$93 = "black";
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3add(v_display_x, 0.029);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.061);
    const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_shell, _p$93, _tmp$38, _tmp$39, 0.13, _p$94, _p$95]);
    let v_row = 0;
    let first_14088 = true;
    while (true) {
      if (first_14088) {
        first_14088 = false;
      } else {
        v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_row, 1);
        v_row;
      }
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$96)) {
        break;
      }
      const _tmp$40 = v_box.val;
      let _tmp$41;
      const _p$97 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_row, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$97)) {
        const _p$98 = "read";
        _tmp$41 = _p$98;
      } else {
        const _p$98 = "steel";
        _tmp$41 = _p$98;
      }
      const _tmp$42 = _tmp$41;
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge3add(v_display_x, 0.029);
      const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(v_body_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.27);
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$98);
      const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      const _p$100 = _tmp$44 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$99);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_shell, _tmp$42, _tmp$43, _p$100, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.091), 0.062, 0.057, 0.018]);
      continue;
    }
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.72, 1.06]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$40 = 0;
    while (true) {
      const _ = _tmp$40;
      if (_ < _bind$17) {
        const item_14212 = _bind$18[_];
        const _tmp$41 = v_disc.val;
        const _p$96 = "dark";
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(v_display_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.053);
        const _p$98 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_shell, _p$96, _p$97, item_14212, _tmp$42, 0.14, 0.04, _p$98]);
        _tmp$40 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_shell;
  };
  v_prober_cover.val = _p$21;
  const _p$22 = (v_parent, v_x, v_y, v_z, arg_4) => {
    const v_diameter = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0.72);
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_parent, v_x, v_y, v_z]);
    const _tmp = v_disc.val;
    const _p$23 = "dark";
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_plate, _p$23, 0, _p$24, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_diameter, 0.1), 0.084]);
    const _tmp$2 = v_disc.val;
    const _p$25 = "wafer";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_plate, _p$25, 0, 0.018, 0, v_diameter, 0.043]);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, _p$27, 0.05, 0.15]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_14514 = _bind$3[_];
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29, 0.05, 0.15]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$5) {
            const item_14561 = _bind$6[_$2];
            const _tmp$5 = v_box.val;
            const _p$30 = "chip";
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(item_14514) * _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter);
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) / _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(item_14561) * _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter);
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) / _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_plate, _p$30, _p$32, 0.046, _p$34, 0.073, 0.012, 0.073]);
            _tmp$4 = _$2 + 1 | 0;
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
    return v_plate;
  };
  v_wafer.val = _p$22;
  const _p$23 = (v_width, v_depth, v_height, v_build_cover, arg_4) => {
    const v_frame_height = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => v_height);
    const v_root = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_motions = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_shell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_assembly = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_result = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$24 = (v_name, v_detail, v_center, v_offset, v_build, v_view, arg_6) => {
      const v_focus = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => v_center);
      const v_node = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_root.val]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_center])]));
      const group_15071 = _M0FP36vectie14moontown_2dweb6bridge8or__else(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_build, [v_node]), () => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0)));
      const v_run = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_15071, "run");
      const v_mount = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_15071, "mount");
      _M0FP36vectie14moontown_2dweb6bridge4call(v_motions.val, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name }, { _0: "detail", _1: v_detail }, { _0: "target", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_center])])) }, { _0: "focus", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_focus])])) }, { _0: "node", _1: v_node }, { _0: "offset", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_offset])])) }, { _0: "run", _1: v_run }, { _0: "mount", _1: v_mount }, { _0: "view", _1: v_view }], 9))]);
      return v_node;
    };
    v_assembly.val = _p$24;
    const _p$25 = (v_settle_pose) => {
      const _tmp = v_motions.val;
      const _p$26 = (arg_0) => {
        const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "name");
        const v_detail = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "detail");
        const v_focus = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "focus");
        const v_view = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "view");
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name }, { _0: "detail", _1: v_detail }, { _0: "target", _1: v_focus }, { _0: "view", _1: v_view }], 4));
      };
      const v_assemblies = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$26]);
      const _tmp$2 = { _0: "root", _1: v_root.val };
      const _tmp$3 = { _0: "shell", _1: v_shell.val };
      const _tmp$4 = { _0: "assemblies", _1: v_assemblies };
      const _p$27 = (v_index, v_mode, v_phase) => {
        const v_p = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "clamp", [v_phase, 0, 1]);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_motions.val, "entries", []));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$2) {
            const item_15552 = _bind$3[_];
            const v_current = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_15552, "0");
            const v_motion = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_15552, "1");
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_current, v_index);
            const v_active = _p$28;
            let v_mounted;
            const _p$29 = "assemble";
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$29);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$30, () => v_active))) {
              v_mounted = v_p;
            } else {
              v_mounted = 1;
            }
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_motion, "node"), "position"), "copy", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_motion, "target")]);
            const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_motion, "offset");
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "addScaledVector", [_tmp$7, _p$31]);
            _M0FP36vectie14moontown_2dweb6bridge10method__if(v_motion, "mount", [v_mounted, v_active, v_mode]);
            _M0FP36vectie14moontown_2dweb6bridge10method__if(v_motion, "run", [0]);
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$28 = "run";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$28);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
          _M0FP36vectie14moontown_2dweb6bridge10method__if(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_motions.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), "run", [v_p]);
        }
        _M0FP36vectie14moontown_2dweb6bridge10invoke__if(v_settle_pose, []);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, _tmp$4, { _0: "animate", _1: _p$27 }], 4));
    };
    v_result.val = _p$25;
    v_root.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Group"), []);
    v_motions.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_platform.val, [v_root.val, v_width, v_depth, v_frame_height]);
    v_shell.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_build_cover, [v_root.val, v_width, v_depth, v_height]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "root", _1: v_root.val }, { _0: "assembly", _1: v_assembly.val }, { _0: "result", _1: v_result.val }], 3));
  };
  v_unit.val = _p$23;
  const _p$24 = (v_parent, v_x, v_y, v_z, v_diameter) => {
    const v_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_parent, v_x, v_y, v_z]);
    const _tmp = v_box.val;
    const _p$25 = "dark";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.01);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_mount, _p$25, 0, _p$26, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_diameter, 0.23), 0.25, _M0FP36vectie14moontown_2dweb6bridge3add(v_diameter, 0.23)]);
    const _tmp$2 = v_box.val;
    const _p$27 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_mount, _p$27, 0, 0.14, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_diameter, 0.11), 0.09, _M0FP36vectie14moontown_2dweb6bridge3add(v_diameter, 0.1)]);
    const _tmp$3 = v_fasten.val;
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.87);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.87);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_mount, 0, 0.21, 0, _p$28, _p$29, 0.067]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_mount, 0, 0.245, 0, v_diameter]);
    return v_mount;
  };
  v_stage.val = _p$24;
  const _p$25 = (v_parent, v_x, v_y, v_z, v_length) => {
    const _tmp = v_box.val;
    const _p$26 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$26, v_x, v_y, v_z, v_length, 0.012, 0.067]);
    const v_marks = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shapes.val, "box"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel"), 41]);
    const v_pose = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Object3D"), []);
    let v_i = 0;
    let first_16581 = true;
    while (true) {
      if (first_16581) {
        first_16581 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 41, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        break;
      }
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "position");
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(40);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) - _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) * _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$30), _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.01), v_z]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "scale");
      let _tmp$4;
      const _p$31 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(5));
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$31, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        _tmp$4 = 0.056;
      } else {
        _tmp$4 = 0.033;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "set", [0.012, 0.008, _tmp$4]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pose, "updateMatrix", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_marks, "setMatrixAt", [v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "matrix")]);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_marks]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_encoder_scale.val = _p$25;
  const _p$26 = (v_parent, v_name, v_color, v_size, v_y, v_gauge) => {
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_parent, 0, v_y, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_frame, "name", v_name);
    const v_width = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_size, "0");
    const v_depth = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_size, "1");
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_17134 = _bind$3[_];
        const _tmp$2 = v_box.val;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17134);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(v_gauge);
        const _p$29 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_frame, v_color, _p$30, 0, 0, v_gauge, v_gauge, v_depth]);
        const _tmp$4 = v_box.val;
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17134);
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(v_gauge);
        const _p$32 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gauge);
        const _p$35 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$34);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_frame, v_color, 0, 0, _p$33, _p$35, v_gauge, v_gauge]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_field_outline.val = _p$26;
  const _p$27 = (v_parent, v_x, v_z, v_name) => {
    const v_carrier = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_parent, v_x, 0.08, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_carrier, "name", v_name);
    const _tmp = v_box.val;
    const _p$28 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_carrier, _p$28, 0, 0.01, 0, 0.97, 0.12, 0.84]);
    const _tmp$2 = v_box.val;
    const _p$29 = "copper";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.056);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_carrier, _p$29, 0, _p$30, 0, 0.59, 0.022, 0.152]);
    const v_fine = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_carrier, 0, 0.17, 0]);
    const _p$31 = " short stroke";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_fine, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$31));
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_17583 = _bind$3[_];
        const _tmp$4 = v_box.val;
        const _p$33 = "warm";
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17583) * _M0FP36vectie14moontown_2dweb6bridge6number(0.347);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_carrier, _p$33, 0, 0.082, _p$34, 0.63, 0.054, 0.114]);
        const _tmp$5 = v_box.val;
        const _p$35 = "steel";
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.023);
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17583) * _M0FP36vectie14moontown_2dweb6bridge6number(0.347);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_fine, _p$35, 0, _p$36, _p$37, 0.68, 0.029, 0.13]);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 1]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$5) {
            const item_17727 = _bind$6[_$2];
            const _tmp$7 = v_box.val;
            const _p$39 = "purple";
            const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17727) * _M0FP36vectie14moontown_2dweb6bridge6number(0.216);
            const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.047);
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17583) * _M0FP36vectie14moontown_2dweb6bridge6number(0.347);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_fine, _p$39, _p$40, _p$41, _p$42, 0.155, 0.018, 0.102]);
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$7 = v_box.val;
        const _p$39 = "frame";
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(item_17583) * _M0FP36vectie14moontown_2dweb6bridge6number(0.339);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.008);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_fine, _p$39, _p$40, _p$41, 0, 0.11, 0.09, 0.81]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_box.val;
    const _p$33 = "warm";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_carrier, _p$33, 0.1, 0.014, 0.476, 0.16, 0.064, 0.086]);
    const _tmp$5 = v_box.val;
    const _p$34 = "glass";
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.027);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_carrier, _p$34, 0.1, _p$35, 0.476, 0.037, 0.012, 0.033]);
    const v_seat = 0.095;
    const v_body = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_body, "absarc", [0, 0, 0.385, 0, _p$36]);
    const v_pins = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0, 0.21]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$5) {
        const item_18087 = _bind$6[_];
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.107);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 0.107]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$7 = 0;
        while (true) {
          const _$2 = _tmp$7;
          if (_$2 < _bind$8) {
            const item_18124 = _bind$9[_$2];
            const v_hole = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
            const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(item_18124);
            const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_hole, "absarc", [item_18087, _p$39, 0.029, 0, _p$40, true]);
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body, "holes"), "push", [v_hole]);
            const _tmp$8 = v_disc.val;
            const _p$41 = "frame";
            const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_fine, _p$41, item_18087, _p$42, item_18124, 0.075, 0.13]);
            const _tmp$9 = v_disc.val;
            const _p$43 = "steel";
            const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seat) - _M0FP36vectie14moontown_2dweb6bridge6number(0.118);
            const v_pin = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_fine, _p$43, item_18087, _p$44, item_18124, 0.04, 0.204]);
            const _p$45 = " lift pin ";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_pin, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$45), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pins, "length")));
            _M0FP36vectie14moontown_2dweb6bridge4call(v_pins, "push", [v_pin]);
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
    const v_support_sites = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
    let v_i = _p$38;
    let first_18579 = true;
    while (true) {
      if (first_18579) {
        first_18579 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        break;
      }
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
      let v_j = _p$40;
      let first_18603 = true;
      while (true) {
        if (first_18603) {
          first_18603 = false;
        } else {
          v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
          v_j;
        }
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, 4, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
          break;
        }
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(0.073) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const v_x$2 = _p$42;
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(0.073) * _M0FP36vectie14moontown_2dweb6bridge6number(v_j);
        const v_z$2 = _p$43;
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_x$2, v_z$2]), 0.341, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$44, () => {
          const _p$45 = (v_pin) => {
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x$2) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pin, "position"), "x"));
            const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z$2) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pin, "position"), "z"));
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "hypot", [_p$46, _p$47]), 0.048, ">");
            return _p$48;
          };
          return _M0FP36vectie14moontown_2dweb6bridge4call(v_pins, "every", [_p$45]);
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_support_sites, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([v_x$2, v_z$2])]);
        }
        continue;
      }
      continue;
    }
    const v_burls = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shapes.val, "cylinder"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_support_sites, "length")]);
    const _p$39 = " wafer support burls";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_burls, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$39));
    const v_burl = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Object3D"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_burl, "scale"), "set", [0.032, 0.012, 0.032]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_support_sites, "entries", []));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$8) {
        const item_19019 = _bind$9[_];
        const v_i$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_19019, "0");
        const group_19033 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_19019, "1");
        const v_x$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_19033, "0");
        const v_z$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_19033, "1");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_burl, "position");
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seat) - _M0FP36vectie14moontown_2dweb6bridge6number(0.006);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "set", [v_x$2, _p$40, v_z$2]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_burl, "updateMatrix", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_burls, "setMatrixAt", [v_i$2, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_burl, "matrix")]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_fine, "add", [v_burls]);
    const v_chuck = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_body, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.042 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 24 }], 3))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "shell")]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck, "position");
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seat) - _M0FP36vectie14moontown_2dweb6bridge6number(0.054);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "y", _p$40);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck, "rotation");
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "x", _p$42);
    const _p$43 = " ceramic chuck";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_chuck, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$43));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_fine, "add", [v_chuck]);
    const v_clamp = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "RingGeometry"), [0.366, 0.378, 48]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "read")]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_clamp, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(v_seat, 0.001));
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_clamp, "rotation");
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "x", _p$45);
    const _p$46 = " clamp indicator";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_clamp, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$46));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_fine, "add", [v_clamp]);
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_fine, 0, v_seat, 0]);
    const _p$47 = " wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$47));
    const _tmp$11 = v_disc.val;
    const _p$48 = "wafer";
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_sample, _p$48, 0, 0.01, 0, v_scanner_wafer_diameter.val, 0.02]);
    const _p$49 = "Scanner 300 mm wafer surface";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "name", _p$49);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _p$51, 0.05, 0.15]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$11) {
        const item_19828 = _bind$12[_];
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _p$53, 0.05, 0.15]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$14 = 0;
        while (true) {
          const _$2 = _tmp$14;
          if (_$2 < _bind$14) {
            const item_19872 = _bind$15[_$2];
            const _tmp$15 = v_box.val;
            const _p$54 = "chip";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_sample, _p$54, item_19828, 0.022, item_19872, 0.071, 0.004, 0.071]);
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
    const _tmp$14 = { _0: "carrier", _1: v_carrier };
    const _tmp$15 = { _0: "fine", _1: v_fine };
    const _tmp$16 = { _0: "seat", _1: v_seat };
    const _tmp$17 = { _0: "sample", _1: v_sample };
    const _tmp$18 = { _0: "clamp", _1: v_clamp };
    const _p$52 = (v_height) => {
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pins);
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$19 = 0;
      while (true) {
        const _ = _tmp$19;
        if (_ < _bind$14) {
          const item_20025 = _bind$15[_];
          const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20025, "position");
          const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_seat, v_height)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.102);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "y", _p$53);
          _tmp$19 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, _tmp$17, _tmp$18, { _0: "setPinTop", _1: _p$52 }], 6));
  };
  v_euv_wafer_table.val = _p$27;
  const _p$28 = (v_parent, v_major, v_minor) => {
    const v_mirror = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$29 = (v_r) => {
      const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_major);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) / _M0FP36vectie14moontown_2dweb6bridge6number(v_minor);
      const _p$32 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "pow", [_p$31, 2]));
      const _p$33 = _tmp * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "sqrt", [_p$32]));
      return _p$33;
    };
    const v_axial_point = _p$29;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 20 }], 1));
    const _p$30 = (_v__, v_i) => {
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(0.419) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) / _M0FP36vectie14moontown_2dweb6bridge6number(19);
      const v_radius = _M0FP36vectie14moontown_2dweb6bridge3add(0.081, _p$32);
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_radius, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_axial_point, [v_radius])]);
    };
    const v_profile = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$30]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "slice", []), "reverse", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_20368 = _bind$3[_];
        const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
        const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20368, "x");
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_20368, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "push", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_tmp$5, _p$31])]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "push", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profile, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    v_mirror.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$5, v_profile, 36, _p$31, _p$32]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "mirror")]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mirror.val, "rotation");
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "z", _p$34);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_mirror.val]);
    const v_material = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "mirror"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_mirror.val, "material", v_material);
    const _tmp$7 = v_mirror.val;
    const _p$35 = "EUV ellipsoidal collector";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "name", _p$35);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TorusGeometry");
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    const v_rim_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [0.521, 0.035, 8, 32, _p$36]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rim_geometry, "rotateZ", [_p$38]);
    const v_rim = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_rim_geometry, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel")]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rim, "rotation");
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "y", _p$39);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rim, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_axial_point, [0.5]));
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_rim]);
    let v_i = 0;
    let first_21069 = true;
    while (true) {
      if (first_21069) {
        first_21069 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 5, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
        break;
      }
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.235);
      const _p$42 = _tmp$10 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.53, _p$41));
      const v_a = _p$42;
      const _tmp$11 = v_disc.val;
      const _p$43 = "frame";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rim, "position"), "x"), 0.036);
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(0.54) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(0.54) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$46 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_parent, _p$43, _tmp$12, _p$44, _p$45, 0.062, 0.045, _p$46]);
      continue;
    }
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 1]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$5) {
        const item_21231 = _bind$6[_];
        const _tmp$11 = v_box.val;
        const _p$41 = "frame";
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(item_21231) * _M0FP36vectie14moontown_2dweb6bridge6number(0.37);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_parent, _p$41, _p$42, _p$43, _p$44, 0.76, 0.115, 0.105]);
        const _tmp$12 = v_span.val;
        const _p$45 = "copper";
        const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
        const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(item_21231) * _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, _p$47, _p$48]);
        const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(item_21231) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_parent, _p$45, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_p$49, _p$50, _p$51]), 0.037]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_axial_point;
  };
  v_collector_mirror.val = _p$28;
  const _p$29 = () => {
    const group_21453 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_unit.val, [7.1, 4.1, 3.92, v_scanner_cover.val]);
    const v_root = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_21453, "root");
    const v_assembly = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_21453, "assembly");
    const v_result = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_21453, "result");
    const v_exposure_table = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_exposure_sample = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_measure_table = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fire_source = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_image_sensor = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_projection = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const v_exposure_home = _p$30;
    const _tmp = v_cabinet.val;
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.78);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    const _p$33 = "green";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$31, 1.01, _p$32, 0.78, 1.17, 0.72, _p$33]);
    const _tmp$2 = v_cabinet.val;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.89);
    const _p$35 = "purple";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, 2.89, 1.02, _p$34, 0.64, 1.16, 0.7, _p$35]);
    const _tmp$3 = v_box.val;
    const _p$36 = "steel";
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.37);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_root, _p$36, 0.38, 1.38, _p$37, 3.48, 0.16, 0.35]);
    const _tmp$4 = v_line.val;
    const _p$38 = "cable";
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.9);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.2);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 0.49, _p$40]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.9);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.49, 0.6]);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.21);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 0.49, 0.6]);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.21);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_root, _p$38, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$5, _tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 1.22, 0.6])])]);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.22);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.55);
    const v_source_center = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 2.18, _p$45]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const v_collector_center = _M0FP36vectie14moontown_2dweb6bridge4list([0.51, _p$46, 0.36]);
    const group_21993 = _M0FP36vectie14moontown_2dweb6bridge4list([1.04, 0.6]);
    const v_major = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_21993, "0");
    const v_minor = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_21993, "1");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_major) * _M0FP36vectie14moontown_2dweb6bridge6number(v_major);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47);
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_minor) * _M0FP36vectie14moontown_2dweb6bridge6number(v_minor);
    const _p$49 = _tmp$9 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$48);
    const v_focal_distance = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "sqrt", [_p$49]);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const v_projection_center = _M0FP36vectie14moontown_2dweb6bridge4list([0.22, 2.54, _p$50]);
    const _p$51 = "锡滴光源与集光镜";
    const _p$52 = "预脉冲把锡滴打扁，主脉冲产生等离子体。椭球镜把 EUV 汇到中间焦点，未击中的锡滴落入下方捕集器。";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, 0.4, 0.85]);
    const _p$54 = (v_node) => {
      const _p$55 = "EUV source module assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$55);
      const v_cx = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_collector_center, "0");
      const v_cy = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_collector_center, "1");
      const v_cz = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_collector_center, "2");
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_cx) - _M0FP36vectie14moontown_2dweb6bridge6number(v_focal_distance);
      const v_primary = _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, v_cy, v_cz]);
      const v_intermediate = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_cx, v_focal_distance), v_cy, v_cz]);
      const v_px = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_primary, "0");
      const v_py = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_primary, "1");
      const v_pz = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_primary, "2");
      const _tmp$11 = v_box.val;
      const _p$57 = "dark";
      const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_node, _p$57, 0.03, _p$58, 0.21, 2.65, 0.17, 1.33]);
      const _tmp$12 = v_fasten.val;
      const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_node, 0.03, _p$59, 0.21, 2.44, 1.1]);
      const _tmp$13 = v_box.val;
      const _p$60 = "frame";
      const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_node, _p$60, 0.12, _p$61, _p$62, 2.22, 0.69, 0.1]);
      const v_collector = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, v_cx, v_cy, v_cz]);
      const v_reflect_at = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_collector_mirror.val, [v_collector, v_major, v_minor]);
      const _tmp$14 = v_disc.val;
      const _p$63 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_node, _p$63, v_px, 0.58, v_pz, 0.26, 0.23]);
      const _tmp$15 = v_disc.val;
      const _p$64 = "copper";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_node, _p$64, v_px, 0.412, v_pz, 0.158, 0.19]);
      const _tmp$16 = v_disc.val;
      const _p$65 = "dark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_node, _p$65, v_px, 0.302, v_pz, 0.075, 0.057]);
      const _tmp$17 = v_line.val;
      const _p$66 = "copper";
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([v_px, 0.69, v_pz]);
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([v_px, 0.77, 0.14]);
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v_px) - _M0FP36vectie14moontown_2dweb6bridge6number(0.53);
      const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, 0.77, _p$68]);
      const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(v_px) - _M0FP36vectie14moontown_2dweb6bridge6number(0.53);
      const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
      const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_node, _p$66, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$18, _tmp$19, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge4list([_p$69, _p$70, _p$71])])]);
      const _tmp$21 = v_group.val;
      const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
      const v_catcher = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_node, v_px, _p$72, v_pz]);
      const _p$73 = "Tin droplet catcher";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_catcher, "name", _p$73);
      const _tmp$22 = v_disc.val;
      const _p$74 = "frame";
      const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_catcher, _p$74, 0, _p$75, 0, 0.28, 0.095]);
      const v_cup = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [0.112, 0.105, 0.1, 28, 1, true]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel"), "clone", [])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cup, "material"), "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_catcher, "add", [v_cup]);
      const _tmp$23 = v_line.val;
      const _p$76 = "cable";
      const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([v_px, _p$77, v_pz]);
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_px) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, _p$79, 0.16]);
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_px) - _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_node, _p$76, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, _p$81, _p$82])]), 0.052]);
      const _tmp$26 = v_disc.val;
      const _p$83 = "frame";
      const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.04);
      const _p$85 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_node, _p$83, _p$84, v_py, v_pz, 0.27, 0.35, _p$85]);
      const _tmp$27 = v_disc.val;
      const _p$86 = "glass";
      const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.857);
      const _p$88 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_node, _p$86, _p$87, v_py, v_pz, 0.14, 0.035, _p$88]);
      const v_output = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TorusGeometry"), [0.135, 0.033, 8, 30]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel")]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_output, "rotation");
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "y", _p$89);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_output, "position"), "set", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_intermediate])]));
      const _p$90 = "EUV intermediate focus port";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_output, "name", _p$90);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "add", [v_output]);
      const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$91, 1]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$29 = 0;
      while (true) {
        const _ = _tmp$29;
        if (_ < _bind$2) {
          const item_23656 = _bind$3[_];
          const _tmp$30 = v_box.val;
          const _p$92 = "steel";
          const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_intermediate, _M0FP36vectie14moontown_2dweb6bridge4text(0));
          const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(v_py) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
          const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(item_23656) * _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_node, _p$92, _tmp$31, _p$93, _M0FP36vectie14moontown_2dweb6bridge3add(v_pz, _p$94), 0.13, 0.29, 0.056]);
          _tmp$29 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$30 = v_sphere.val;
      const _p$92 = "steel";
      const v_droplet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_node, _p$92, v_px, 0.28, v_pz, 0.086]);
      const _p$93 = "Tracked target tin droplet";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_droplet, "name", _p$93);
      const _tmp$31 = v_sphere.val;
      const _p$94 = "steel";
      const v_bypass = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_node, _p$94, v_px, 0.28, v_pz, 0.064]);
      const _p$95 = "Unstruck tin droplet";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_bypass, "name", _p$95);
      const _tmp$32 = v_sphere.val;
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([v_node]);
      const _p$96 = "pulse";
      const v_plasma = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$33, _M0FP36vectie14moontown_2dweb6bridge4list([_p$96]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_primary]), _M0FP36vectie14moontown_2dweb6bridge4list([0.119])]));
      const _p$97 = "EUV plasma at primary focus";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_plasma, "name", _p$97);
      const _tmp$34 = v_span.val;
      const _p$98 = "laser";
      const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.845);
      const v_prepulse = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_node, _p$98, _M0FP36vectie14moontown_2dweb6bridge4list([_p$99, _M0FP36vectie14moontown_2dweb6bridge3add(v_py, 0.017), v_pz]), _M0FP36vectie14moontown_2dweb6bridge4list([v_px, _M0FP36vectie14moontown_2dweb6bridge3add(v_py, 0.052), v_pz]), 0.022]);
      const _p$100 = "Tin shaping pre-pulse";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_prepulse, "name", _p$100);
      const _tmp$35 = v_span.val;
      const _p$101 = "laser";
      const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.845);
      const v_main_pulse = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_node, _p$101, _M0FP36vectie14moontown_2dweb6bridge4list([_p$102, v_py, v_pz]), v_primary, 0.039]);
      const _p$103 = "Tin exciting main pulse";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_main_pulse, "name", _p$103);
      const v_rays = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
      const _p$104 = "Collector rays to intermediate focus";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rays, "name", _p$104);
      const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.78);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([0.224, _p$105]);
      const _p$106 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([0.36, _p$106]);
      const _p$107 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.55);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([0.46, _p$107]);
      const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.92);
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([0.375, _p$108]);
      const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$36, _tmp$37, _tmp$38, _tmp$39, _M0FP36vectie14moontown_2dweb6bridge4list([0.28, _p$109])]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$40 = 0;
      while (true) {
        const _ = _tmp$40;
        if (_ < _bind$5) {
          const item_24393 = _bind$6[_];
          const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24393, "0");
          const v_angle = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24393, "1");
          const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3add(v_cx, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reflect_at, [v_radius]));
          const _p$110 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
          const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3add(v_cy, _p$110);
          const _p$111 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
          const v_reflection = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$41, _tmp$42, _M0FP36vectie14moontown_2dweb6bridge3add(v_cz, _p$111)]);
          const _tmp$43 = v_line.val;
          const _p$112 = "light";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_rays, _p$112, _M0FP36vectie14moontown_2dweb6bridge4list([v_primary, v_reflection, v_intermediate]), 0.021]);
          _tmp$40 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$41 = v_sphere.val;
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([v_rays]);
      const _p$110 = "pulse";
      const v_focus_glow = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$42, _M0FP36vectie14moontown_2dweb6bridge4list([_p$110]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_intermediate]), _M0FP36vectie14moontown_2dweb6bridge4list([0.066])]));
      const _p$111 = "EUV at intermediate focus";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_focus_glow, "name", _p$111);
      const _p$112 = (v_p) => {
        const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep");
        const v_flattened = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.29, 0.45]);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3add(v_py, 0.052);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$113 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) / _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
        const v_drop_y = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "lerp", [0.275, _tmp$44, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "min", [1, _p$113])]);
        const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_droplet, "position");
        const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_drop_y);
        const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(0.052) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.31, 0.54]));
        const _p$115 = _tmp$47 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$114);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "y", _p$115);
        const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_droplet, "scale");
        const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6number(0.086);
        const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(0.052) * _M0FP36vectie14moontown_2dweb6bridge6number(v_flattened);
        const _p$117 = _tmp$49 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$116);
        const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(0.096) * _M0FP36vectie14moontown_2dweb6bridge6number(v_flattened);
        const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge3add(0.086, _p$118);
        const _p$119 = _M0FP36vectie14moontown_2dweb6bridge6number(0.096) * _M0FP36vectie14moontown_2dweb6bridge6number(v_flattened);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "set", [_p$117, _tmp$50, _M0FP36vectie14moontown_2dweb6bridge3add(0.086, _p$119)]);
        const _p$120 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.56, "<");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_droplet, "visible", _p$120);
        const _p$121 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.29, ">=");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_prepulse, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$121, () => {
          const _p$122 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.36, "<");
          return _p$122;
        }));
        const _p$122 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.53, ">=");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_main_pulse, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$122, () => {
          const _p$123 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.61, "<");
          return _p$123;
        }));
        const _p$123 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.56, ">=");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_plasma, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$123, () => {
          const _p$124 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.73, "<");
          return _p$124;
        }));
        const _p$124 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.57, ">=");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_rays, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$124, () => {
          const _p$125 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.71, "<");
          return _p$125;
        }));
        const _tmp$51 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plasma, "scale");
        const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
        const _p$125 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.56, 0.63])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.66, 0.73]));
        const _p$126 = _tmp$52 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$125);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "setScalar", [_M0FP36vectie14moontown_2dweb6bridge3add(0.105, _p$126)]);
        const _p$127 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.74, ">=");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_bypass, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$127, () => {
          const _p$128 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 1, "<");
          return _p$128;
        }));
        const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bypass, "position");
        const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$128 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
        const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$129 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) - _M0FP36vectie14moontown_2dweb6bridge6number(0.74);
        const _p$130 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$129) / _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$53, "y", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "lerp", [0.275, _p$128, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "clamp", [_p$130, 0, 1])]));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_fire_source.val = _p$112;
      v_fire_source.val;
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "run", _1: v_fire_source.val }], 1));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$51, _p$52, v_source_center, _tmp$10, _p$54, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.68, 1.13, 5.53])]);
    const _p$55 = "反射掩模与六镜投影";
    const _p$56 = "中间焦点经照明中继到反射掩模，再经六面镜投到晶圆。两台反向扫描，位移比为 4∶1。";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.18, 0.69, 0.9]);
    const _p$57 = (v_node) => {
      const v_relay = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_slit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_beam = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_light_beam = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$58 = (v_enabled) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_beam.val, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_relay.val, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_slit.val, "visible", v_enabled)));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_enabled)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fire_source.val, [0.62]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_light_beam.val = _p$58;
      const _p$59 = "EUV projection optics assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$59);
      const _tmp$12 = v_box.val;
      const _p$60 = "dark";
      const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.04);
      const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_node, _p$60, _p$61, _p$62, _p$63, 2.64, 2.07, 0.1]);
      const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.28);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$64, 1.13]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$13 = 0;
      while (true) {
        const _ = _tmp$13;
        if (_ < _bind$2) {
          const item_25808 = _bind$3[_];
          const _tmp$14 = v_box.val;
          const _p$65 = "frame";
          const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
          const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_node, _p$65, item_25808, _p$66, _p$67, 0.106, 2.13, 0.13]);
          _tmp$13 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$14 = v_box.val;
      const _p$65 = "frame";
      const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_node, _p$65, _p$66, 0.91, _p$67, 2.42, 0.105, 0.46]);
      const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const v_plane_z = _p$68;
      const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
      const v_mask = _M0FP36vectie14moontown_2dweb6bridge4list([_p$69, 0.73, v_plane_z]);
      const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.06);
      const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$70, _p$71, 0.253, 1]);
      const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
      const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$72, 0.015, 0.175, _p$73]);
      const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
      const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0.04, _p$74, 0.185, _p$75]);
      const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([0.85, _p$76, 0.245, 1]);
      const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.06);
      const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([0.5, _p$77, 0.162, _p$78]);
      const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
      const v_mirrors = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _tmp$16, _tmp$17, _tmp$18, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_p$79, _p$80, 0.225, 1])]);
      const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      const v_entrance = _M0FP36vectie14moontown_2dweb6bridge4list([_p$81, 0.31, v_plane_z]);
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
      const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.192);
      const v_image = _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, _p$83, v_plane_z]);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([v_entrance]);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([v_mask]);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$84 = (arg_0) => {
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_y, v_plane_z]);
      };
      const v_stops = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$20, _tmp$21, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_mirrors, "map", [_p$84])]), _M0FP36vectie14moontown_2dweb6bridge4list([v_image])]));
      const v_normal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 1, 0]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_mirrors, "entries", []));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$23 = 0;
      while (true) {
        const _ = _tmp$23;
        if (_ < _bind$5) {
          const item_26381 = _bind$6[_];
          const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26381, "0");
          const group_26399 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26381, "1");
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26399, "0");
          const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26399, "1");
          const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26399, "2");
          const v_curvature = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_26399, "3");
          const v_vertex = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [v_x, v_y, v_plane_z]);
          const v_incoming = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_vertex, "clone", []), "sub", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)))])]))]), "normalize", []);
          const v_outgoing = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 3)))])])), "sub", [v_vertex]), "normalize", []);
          const v_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, v_x, v_y, v_plane_z]);
          const _p$85 = "Projection mirror M";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_mount, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$85, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mount, "quaternion"), "setFromUnitVectors", [v_normal, _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(v_outgoing, "sub", [v_incoming]), "normalize", [])]);
          const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 11 }], 1));
          const _p$86 = (_v__, v_i) => {
            const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
            const v_t = _p$87;
            const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
            const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
            const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_curvature) * _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
            const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$89) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
            const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$90) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
            return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$26, [_p$88, _p$91]);
          };
          const v_profile = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "from", [_tmp$25, _p$86]);
          const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
          const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_curvature) * _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
          const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$87) - _M0FP36vectie14moontown_2dweb6bridge6number(0.037);
          const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$26, [v_radius, _p$88]);
          const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
          const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "push", [_tmp$27, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$28, [0, _p$89])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_mount, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "reverse", []), 32]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "mirror")])]);
          const _tmp$29 = v_disc.val;
          const _p$90 = "steel";
          const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.086);
          const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(1.61);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_mount, _p$90, 0, _p$91, 0, _p$92, 0.088]);
          const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$93, 1]));
          const _bind$8 = _bind$7.len;
          const _bind$9 = _bind$7.buf;
          let _tmp$30 = 0;
          while (true) {
            const _$2 = _tmp$30;
            if (_$2 < _bind$8) {
              const item_27215 = _bind$9[_$2];
              const _tmp$31 = v_box.val;
              const _p$94 = "frame";
              const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(item_27215) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
              const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$95) * _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
              const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_mount, _p$94, _p$96, _p$97, 0, 0.073, 0.087, 0.27]);
              const _tmp$32 = v_disc.val;
              const _p$98 = "steel";
              const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(item_27215) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
              const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$99) * _M0FP36vectie14moontown_2dweb6bridge6number(0.75);
              const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.052);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_mount, _p$98, _p$100, _p$101, 0.109, 0.041, 0.039]);
              _tmp$30 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$31 = v_span.val;
          const _p$94 = "frame";
          const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.592);
          const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_y, _p$95]);
          const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(v_plane_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_node, _p$94, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_y, _p$96]), 0.1]);
          _tmp$23 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_reticle = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_node]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_mask])]));
      const _p$85 = "Reflective reticle stage";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_reticle, "name", _p$85);
      const _tmp$24 = v_box.val;
      const _p$86 = "dark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_reticle, _p$86, 0, 0.103, 0, 0.6, 0.147, 0.41]);
      const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scanner_wafer_diameter.val) * _M0FP36vectie14moontown_2dweb6bridge6number(152.4);
      const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$87) / _M0FP36vectie14moontown_2dweb6bridge6number(300);
      const v_blank = _p$88;
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scanner_wafer_diameter.val) * _M0FP36vectie14moontown_2dweb6bridge6number(6.35);
      const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$89) / _M0FP36vectie14moontown_2dweb6bridge6number(300);
      const v_thickness = _p$90;
      const _tmp$25 = v_box.val;
      const _p$91 = "mirror";
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_thickness) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_reticle, _p$91, 0, _p$92, 0, v_blank, v_thickness, v_blank]);
      const _p$93 = "Scanner six-inch reflective mask blank";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "name", _p$93);
      const _tmp$27 = v_field_outline.val;
      const _p$94 = "Scanner 4× reticle exposure envelope";
      const _p$95 = "steel";
      const _tmp$28 = v_scanner_field.val;
      const _p$96 = (v_size) => {
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(4) * _M0FP36vectie14moontown_2dweb6bridge6number(v_size);
        return _p$97;
      };
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "map", [_p$96]);
      const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.003);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_reticle, _p$94, _p$95, _tmp$29, _p$97, 0.004]);
      const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(3);
      let v_i = _p$98;
      let first_27998 = true;
      while (true) {
        if (first_27998) {
          first_27998 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$99 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$99)) {
          break;
        }
        const _tmp$30 = v_box.val;
        const _p$100 = "purple";
        const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.054);
        const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.003);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_reticle, _p$100, _p$101, _p$102, 0, 0.016, 0.006, 0.21]);
        continue;
      }
      const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$99, 0.074]);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([0.086, 0.063]);
      const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.038);
      const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$30, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_p$100, _p$101])]);
      const _p$102 = (arg_0, v_i$2) => {
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        const _tmp$33 = v_box.val;
        const _p$103 = "warm";
        const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.012);
        let _tmp$34;
        const _p$105 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i$2, 2);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$105)) {
          _tmp$34 = 0.064;
        } else {
          _tmp$34 = 0.027;
        }
        const v_mark = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_reticle, _p$103, v_x, _p$104, v_z, 0.031, 0.011, _tmp$34]);
        const _p$106 = `EUV reticle test mark ${_M0FP36vectie14moontown_2dweb6bridge4text(v_i$2)}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_mark, "name", _p$106);
        return v_mark;
      };
      const v_marks = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "map", [_p$102]);
      const v_illuminator = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TorusGeometry"), [0.064, 0.015, 8, 28]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel")]);
      const _p$103 = "Bored EUV illumination port";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_illuminator, "name", _p$103);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_illuminator, "position"), "set", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_entrance])]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_illuminator, "quaternion"), "setFromUnitVectors", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 1]), _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_mask])])), "sub", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_entrance])]))]), "normalize", [])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "add", [v_illuminator]);
      const v_intermediate = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_source_center])])), "add", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_collector_center])]))]), "add", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [v_focal_distance, 0, 0])]), "sub", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_projection_center])]))]);
      const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4call(v_intermediate, "toArray", []);
      const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
      const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$104, _p$105, 0.13]);
      const _p$106 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
      const v_relay_points = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$33, _tmp$34, _M0FP36vectie14moontown_2dweb6bridge4list([_p$106, 0.32, 0.13]), v_entrance]);
      v_relay.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0, 0, 0]);
      const _tmp$35 = v_relay.val;
      const _p$107 = "Intermediate focus to illuminator";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$35, "name", _p$107);
      const _tmp$36 = v_line.val;
      const _tmp$37 = v_relay.val;
      const _p$108 = "light";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_tmp$37, _p$108, v_relay_points, 0.022]);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1, 2]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$38 = 0;
      while (true) {
        const _ = _tmp$38;
        if (_ < _bind$8) {
          const item_29014 = _bind$9[_];
          const v_focus = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_relay_points, _M0FP36vectie14moontown_2dweb6bridge4text(item_29014))])]));
          const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4call(v_focus, "clone", []);
          const _tmp$40 = v_vector.val;
          const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _p$109 = _M0FP36vectie14moontown_2dweb6bridge6number(item_29014) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const v_incoming = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "sub", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_relay_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$109))])]))]), "normalize", []);
          const v_outgoing = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_relay_points, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(item_29014, 1)))])])), "sub", [v_focus]), "normalize", []);
          const _tmp$42 = v_disc.val;
          const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([v_relay.val]);
          const _p$110 = "mirror";
          const v_reflector = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$43, _M0FP36vectie14moontown_2dweb6bridge4list([_p$110]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_relay_points, _M0FP36vectie14moontown_2dweb6bridge4text(item_29014))]), _M0FP36vectie14moontown_2dweb6bridge4list([0.156]), _M0FP36vectie14moontown_2dweb6bridge4list([0.023])]));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_reflector, "quaternion"), "setFromUnitVectors", [v_normal, _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(v_outgoing, "sub", [v_incoming]), "normalize", [])]);
          _tmp$38 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_input = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_entrance])])), "sub", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_relay_points, _M0FP36vectie14moontown_2dweb6bridge4text(2))])]))]), "normalize", []);
      const v_output = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_mask])])), "sub", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_entrance])]))]), "normalize", []);
      const _tmp$39 = v_disc.val;
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([v_relay.val]);
      const _p$109 = "mirror";
      const v_injection_mirror = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$40, _M0FP36vectie14moontown_2dweb6bridge4list([_p$109]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_entrance]), _M0FP36vectie14moontown_2dweb6bridge4list([0.087]), _M0FP36vectie14moontown_2dweb6bridge4list([0.013])]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_injection_mirror, "quaternion"), "setFromUnitVectors", [v_normal, _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(v_output, "sub", [v_input]), "normalize", [])]);
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$110 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_scanner_field.val, _M0FP36vectie14moontown_2dweb6bridge4text(1))) / _M0FP36vectie14moontown_2dweb6bridge6number(0.612);
      const v_half_arc = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "asin", [_p$110]);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
      const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "RingGeometry");
      const _p$111 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half_arc);
      const _p$112 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_half_arc);
      v_slit.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$42, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$43, [0.294, 0.306, 24, 1, _p$111, _p$112]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "light")]);
      const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_slit.val, "rotation");
      const _p$113 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$113) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "x", _p$114);
      const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_slit.val, "position");
      const _p$115 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_image, _M0FP36vectie14moontown_2dweb6bridge4text(0))) - _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "set", [_p$115, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_image, _M0FP36vectie14moontown_2dweb6bridge4text(1)), 0.001), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_image, _M0FP36vectie14moontown_2dweb6bridge4text(2))]);
      const _tmp$46 = v_slit.val;
      const _p$116 = "Arcuate wafer exposure slit";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "name", _p$116);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "add", [v_slit.val]);
      v_beam.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
      const _tmp$47 = v_beam.val;
      const _p$117 = "Six-mirror exposure path";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$47, "name", _p$117);
      const _tmp$48 = v_line.val;
      const _tmp$49 = v_beam.val;
      const _p$118 = "light";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [_tmp$49, _p$118, v_stops, 0.024]);
      const _tmp$50 = v_sphere.val;
      const _p$119 = "pulse";
      const v_trace = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_node, _p$119, 0, 0, 0, 0.058]);
      v_projection.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "marks", _1: v_marks }, { _0: "beam", _1: v_beam.val }, { _0: "lightBeam", _1: v_light_beam.val }, { _0: "reticle", _1: v_reticle }, { _0: "node", _1: v_node }, { _0: "maskHome", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_mask])])) }], 6));
      v_projection.val;
      const _p$120 = (_v__, v_selected, v_mode) => {
        const _p$121 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_reticle, "parent"), v_node);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$121)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "add", [v_reticle]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_reticle, "position"), "set", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_mask])]));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_image_sensor.val, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
          const _p$122 = "run";
          const _p$123 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$122);
          return _p$123;
        }));
        const _tmp$51 = v_exposure_sample.val;
        const _p$122 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_image_sensor.val, "visible"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "visible", _p$122);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$51 = { _0: "mount", _1: _p$120 };
      const _p$121 = (v_p) => {
        const _p$122 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_scanner_field.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)));
        const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$122);
        const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$124 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$123) * _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
        const _p$125 = _tmp$52 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "sin", [_p$124]));
        const v_scan = _p$125;
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_reticle, "position"), "x", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mask, _M0FP36vectie14moontown_2dweb6bridge4text(0)), v_scan));
        const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure_table.val, "position");
        const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_exposure_home);
        const _p$126 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const _p$127 = _tmp$55 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$126);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$54, "x", _p$127);
        const _tmp$56 = v_light_beam.val;
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.08, ">");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$128, () => {
          const _p$129 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.88, "<");
          return _p$129;
        })]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_trace, "visible", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_beam.val, "visible"));
        const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
        const _p$129 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$130 = _tmp$57 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$129);
        const v_travel = _p$130;
        const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$131 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const v_index = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "min", [_p$131, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_travel])]);
        const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_trace, "position");
        const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, _M0FP36vectie14moontown_2dweb6bridge4text(v_index))])]));
        const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stops, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)))])]));
        const _p$132 = _M0FP36vectie14moontown_2dweb6bridge6number(v_travel) - _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$59, "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$60, "lerp", [_tmp$61, _p$132])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$51, { _0: "run", _1: _p$121 }], 2));
    };
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.23, 1.34, 7.16]);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$55, _p$56, v_projection_center, _tmp$11, _p$57, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([_p$58, 2.12, _p$59])]);
    const _p$60 = "曝光与量测双台";
    const _p$61 = "一台曝光，另一台量测。完成后两台沿不同路径交换工位，上层短行程台负责微调。";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.59, 0.97, 0.07]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0.3, 0, 1.45]);
    const _p$62 = (v_node) => {
      const _p$63 = "EUV dual wafer stage assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$63);
      const _tmp$15 = v_box.val;
      const _p$64 = "frame";
      const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_node, _p$64, 0, _p$65, 0, 3.06, 0.18, 2.53]);
      const _tmp$16 = v_euv_wafer_table.val;
      const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _p$67 = "Projection wafer stage";
      const v_exposure = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_node, v_exposure_home, _p$66, _p$67]);
      v_exposure_table.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure, "carrier");
      v_exposure_table.val;
      v_exposure_sample.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure, "sample");
      v_exposure_sample.val;
      const _tmp$17 = v_euv_wafer_table.val;
      const _p$68 = "Measurement wafer stage";
      v_measure_table.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_node, 0.54, 0.49, _p$68]);
      v_measure_table.val;
      v_image_sensor.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure, "fine"), 0, 0.128, 0]);
      v_image_sensor.val;
      const _tmp$18 = v_image_sensor.val;
      const _p$69 = "EUV transmission image sensor datum";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "name", _p$69);
      const _tmp$19 = v_box.val;
      const _tmp$20 = v_image_sensor.val;
      const _p$70 = "circuit";
      const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _p$70, 0, _p$71, 0, 0.31, 0.038, 0.24]);
      const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.094);
      const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.038);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$72, _p$73, 0.038, 0.094]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$21 = 0;
      while (true) {
        const _ = _tmp$21;
        if (_ < _bind$2) {
          const item_31852 = _bind$3[_];
          const _tmp$22 = v_box.val;
          const _tmp$23 = v_image_sensor.val;
          const _p$74 = "steel";
          const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.006);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _p$74, item_31852, _p$75, 0, 0.042, 0.012, 0.205]);
          _tmp$21 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.105);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$74, 0.105]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$22 = 0;
      while (true) {
        const _ = _tmp$22;
        if (_ < _bind$5) {
          const item_31948 = _bind$6[_];
          const _tmp$23 = v_box.val;
          const _tmp$24 = v_image_sensor.val;
          const _p$75 = "warm";
          const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.006);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$75, 0, _p$76, item_31948, 0.27, 0.012, 0.016]);
          _tmp$22 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$23 = v_disc.val;
      const _tmp$24 = v_image_sensor.val;
      const _p$75 = "glass";
      const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.012);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$75, 0, _p$76, 0, 0.032, 0.022]);
      const v_stator = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shapes.val, "box"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "warm"), 64]);
      const _p$77 = "Fixed long-stroke stator";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_stator, "name", _p$77);
      const v_pose = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Object3D"), []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "scale"), "set", [0.118, 0.025, 0.153]);
      const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.92);
      const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$78, _p$79, 0.31, 0.92]), "entries", []));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$25 = 0;
      while (true) {
        const _ = _tmp$25;
        if (_ < _bind$8) {
          const item_32275 = _bind$9[_];
          const v_lane = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32275, "0");
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32275, "1");
          const _tmp$26 = v_box.val;
          const _p$80 = "dark";
          const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_node, _p$80, 0, _p$81, v_z, 2.79, 0.11, 0.57]);
          let v_i = 0;
          let first_32384 = true;
          while (true) {
            if (first_32384) {
              first_32384 = false;
            } else {
              v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
              v_i;
            }
            const _p$82 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 16, "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$82)) {
              break;
            }
            const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "position");
            const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(7.5);
            const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$83) * _M0FP36vectie14moontown_2dweb6bridge6number(0.164);
            const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "set", [_p$84, _p$85, v_z]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_pose, "updateMatrix", []);
            const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lane) * _M0FP36vectie14moontown_2dweb6bridge6number(16);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_stator, "setMatrixAt", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$86, v_i), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "matrix")]);
            continue;
          }
          _tmp$25 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.19);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 1.19]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$26 = 0;
      while (true) {
        const _ = _tmp$26;
        if (_ < _bind$11) {
          const item_32556 = _bind$12[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_encoder_scale.val, [v_node, 0, 0.025, item_32556, 2.79]);
          _tmp$26 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "add", [v_stator]);
      const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _p$83 = "exposure";
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$81, _p$82, _p$83]);
      const _p$84 = "measurement";
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, _M0FP36vectie14moontown_2dweb6bridge4list([0.54, 0.49, _p$84])]));
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$28 = 0;
      while (true) {
        const _ = _tmp$28;
        if (_ < _bind$14) {
          const item_32646 = _bind$15[_];
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32646, "0");
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32646, "1");
          const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32646, "2");
          const v_home = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, v_x, 0.08, v_z]);
          const _p$85 = "EUV ";
          const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$85, v_name);
          const _p$86 = " home datum";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_home, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$29, _p$86));
          const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
          const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$87, 0.53]));
          const _bind$17 = _bind$16.len;
          const _bind$18 = _bind$16.buf;
          let _tmp$30 = 0;
          while (true) {
            const _$2 = _tmp$30;
            if (_$2 < _bind$17) {
              const item_32814 = _bind$18[_$2];
              const _tmp$31 = v_box.val;
              const _p$88 = "warm";
              const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.038);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_home, _p$88, item_32814, _p$89, 0, 0.047, 0.025, 0.21]);
              _tmp$30 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$28 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$29 = v_box.val;
      const _p$85 = "glass";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_node, _p$85, 0.13, 0.49, 0.16, 0.22, 0.19, 0.2]);
      const _tmp$30 = v_box.val;
      const _p$86 = "frame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_node, _p$86, 0.13, 0.21, 0.13, 0.085, 0.58, 0.1]);
      const _tmp$31 = v_box.val;
      const _p$87 = "warm";
      const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
      const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_node, _p$87, _p$88, 0.76, _p$89, 0.077, 0.06, 0.67]);
      const _p$90 = (v_p) => {
        const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure, "fine"), "position");
        const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_measure_table.val, "fine"), "position");
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
        const _p$92 = _tmp$34 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$91);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "y", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.17, _p$92)));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$32 = { _0: "mount", _1: _p$90 };
      const _p$91 = (v_p) => {
        const group_33193 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_33193, "smoothstep");
        const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.29, 0.39]));
        const v_scanning = _p$92;
        const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scanning);
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$93) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$95 = _tmp$33 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "sin", [_p$94]));
        const v_coarse = _p$95;
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scanning);
        const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$96) * _M0FP36vectie14moontown_2dweb6bridge6number(6);
        const _p$98 = _tmp$35 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "sin", [_p$97]));
        const v_fine = _p$98;
        const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.4, 0.88]));
        const v_angle = _p$99;
        const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
        const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$100) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge6number(0.49) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3add(_p$101, _p$102);
        const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
        const _p$104 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$103) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
        const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$104);
        const _p$105 = _M0FP36vectie14moontown_2dweb6bridge6number(0.49) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
        const _p$106 = _tmp$37 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$105);
        const v_z = _p$106;
        const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure, "carrier"), "position");
        const _p$107 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
        const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$107, v_x);
        const _p$108 = _M0FP36vectie14moontown_2dweb6bridge6number(0.43) * _M0FP36vectie14moontown_2dweb6bridge6number(v_coarse);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "set", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$39, _p$108), 0.08, v_z]);
        const _tmp$40 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_measure_table.val, "carrier"), "position");
        const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
        const _p$110 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$109) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
        const _p$111 = _M0FP36vectie14moontown_2dweb6bridge6number(0.25) * _M0FP36vectie14moontown_2dweb6bridge6number(v_coarse);
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$110, _p$111);
        const _p$112 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "set", [_tmp$41, 0.08, _p$112]);
        const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure, "fine"), "position");
        const _p$113 = _M0FP36vectie14moontown_2dweb6bridge6number(0.04) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fine);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "x", _p$113);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure, "fine"), "rotation");
        const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(0.032) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fine);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "z", _p$114);
        const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_measure_table.val, "fine"), "position");
        const _p$115 = _M0FP36vectie14moontown_2dweb6bridge6number(0.043) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fine);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "z", _p$115);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_measure_table.val, "fine"), "rotation");
        const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(0.032) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fine);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$45, "x", _p$116);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$32, { _0: "run", _1: _p$91 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$60, _p$61, _tmp$13, _tmp$14, _p$62, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.57, 3.27, 5.5]), _M0FP36vectie14moontown_2dweb6bridge4list([0.59, 1.09, 0.08])]);
    const _p$63 = "真空晶圆交接";
    const _p$64 = "外闸关闭后抽空。压差进入量规范围才开内闸，升降销接片，叉臂退出后晶圆落在陶瓷吸盘上。";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([2.43, 1.65, 0.56]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([0.38, 0.46, 0.82]);
    const _p$65 = (v_node) => {
      const _p$66 = "EUV vacuum load-lock assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$66);
      const v_table = v_measure_table.val;
      const v_dock = _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_table, "fine"), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_table, "seat"), 0])])]);
      const group_34217 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
      const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_34217, "smoothstep");
      const v_lerp = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_34217, "lerp");
      const v_carry = 0.095;
      const v_parked = 0.28;
      const _tmp$17 = v_box.val;
      const _p$67 = "dark";
      const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_node, _p$67, 0.18, _p$68, 0, 1.14, 0.14, 1.29]);
      const _tmp$18 = v_box.val;
      const _p$69 = "frame";
      const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_node, _p$69, 0.14, _p$70, _p$71, 1.19, 0.57, 0.12]);
      const _tmp$19 = v_flange.val;
      const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
      const _p$74 = "z";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_node, 0.26, _p$72, _p$73, 0.33, _p$74]);
      const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$75, 1]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$20 = 0;
      while (true) {
        const _ = _tmp$20;
        if (_ < _bind$2) {
          const item_34447 = _bind$3[_];
          const _tmp$21 = v_box.val;
          const _p$76 = "frame";
          const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
          const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.034);
          const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(item_34447) * _M0FP36vectie14moontown_2dweb6bridge6number(0.451);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_node, _p$76, _p$77, _p$78, _p$79, 0.135, 1.02, 0.095]);
          _tmp$20 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$21 = v_box.val;
      const _p$76 = "steel";
      const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.449);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_node, _p$76, _p$77, _p$78, 0, 0.14, 0.095, 0.91]);
      const _tmp$22 = v_box.val;
      const _p$79 = "frame";
      const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_node, _p$79, _p$80, 0.475, 0, 0.12, 0.097, 0.96]);
      const _tmp$23 = v_group.val;
      const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.245);
      const v_gate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_node, _p$81, _p$82, 0]);
      const _p$83 = "EUV wafer transfer slit valve";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_gate, "name", _p$83);
      const _tmp$24 = v_box.val;
      const _p$84 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_gate, _p$84, 0, 0, 0, 0.08, 0.35, 0.83]);
      const _tmp$25 = v_box.val;
      const _p$85 = "dark";
      const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.047);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_gate, _p$85, _p$86, 0, 0, 0.031, 0.3, 0.76]);
      const _tmp$26 = v_group.val;
      const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.245);
      const v_outer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_node, 0.94, _p$87, 0]);
      const _p$88 = "EUV atmospheric slit valve";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_outer, "name", _p$88);
      const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.455);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$89, 0.455]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$27 = 0;
      while (true) {
        const _ = _tmp$27;
        if (_ < _bind$5) {
          const item_34898 = _bind$6[_];
          const _tmp$28 = v_box.val;
          const _p$90 = "frame";
          const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.034);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_node, _p$90, 0.94, _p$91, item_34898, 0.129, 1.02, 0.095]);
          _tmp$27 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$28 = v_box.val;
      const _p$90 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_outer, _p$90, 0, 0, 0, 0.1, 0.35, 0.83]);
      const _tmp$29 = v_box.val;
      const _p$91 = "dark";
      const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.053);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_outer, _p$91, _p$92, 0, 0, 0.021, 0.3, 0.76]);
      const _tmp$30 = v_box.val;
      const _p$93 = "glass";
      const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.623);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_node, _p$93, 0.29, 0.12, _p$94, 1.19, 0.67, 0.036]);
      const _tmp$31 = v_group.val;
      const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.567);
      const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.41);
      const v_manifold = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_node, 0.5, _p$95, _p$96]);
      const _tmp$32 = v_box.val;
      const _p$97 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_manifold, _p$97, 0, 0, 0, 0.36, 0.19, 0.27]);
      const _tmp$33 = v_flange.val;
      const _p$98 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_manifold, 0.18, 0, 0, 0.18, _p$98]);
      const _tmp$34 = v_line.val;
      const _p$99 = "steel";
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0.17, 0, 0]);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([0.4, 0, 0]);
      const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
      const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([0.4, _p$100, _p$101]);
      const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
      const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_manifold, _p$99, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$35, _tmp$36, _tmp$37, _M0FP36vectie14moontown_2dweb6bridge4list([0.16, _p$102, _p$103])]), 0.09]);
      const _tmp$38 = v_disc.val;
      const _p$104 = "dark";
      const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
      const _p$106 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_manifold, _p$104, 0.16, _p$105, _p$106, 0.25, 0.27]);
      const _tmp$39 = v_line.val;
      const _p$107 = "copper";
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.095, 0]);
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.26, 0]);
      const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
      const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_manifold, _p$107, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$40, _tmp$41, _M0FP36vectie14moontown_2dweb6bridge4list([_p$108, 0.29, _p$109])]), 0.041]);
      const _tmp$42 = v_box.val;
      const _p$110 = "circuit";
      const _p$111 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      const v_gauge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_manifold, _p$110, _p$111, 0.23, 0.014, 0.23, 0.16, 0.091]);
      const _p$112 = "EUV load-lock pressure transducer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_gauge, "name", _p$112);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gauge, "userData"), "leak", 0);
      const _tmp$43 = v_box.val;
      const _p$113 = "read";
      const _p$114 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      const v_level = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_manifold, _p$113, _p$114, 0.23, 0.064, 0.145, 0.028, 0.017]);
      const v_fork = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, v_parked, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dock, "y"), v_carry), 0]);
      const _p$115 = "EUV wafer transfer fork";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_fork, "name", _p$115);
      const _p$116 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$116, 1]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$44 = 0;
      while (true) {
        const _ = _tmp$44;
        if (_ < _bind$8) {
          const item_35774 = _bind$9[_];
          const _tmp$45 = v_box.val;
          const _p$117 = "steel";
          const _p$118 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.012);
          const _p$119 = _M0FP36vectie14moontown_2dweb6bridge6number(item_35774) * _M0FP36vectie14moontown_2dweb6bridge6number(0.225);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_fork, _p$117, 0, _p$118, _p$119, 0.66, 0.024, 0.068]);
          _tmp$44 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$45 = v_box.val;
      const _p$117 = "dark";
      const _p$118 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_fork, _p$117, 0.348, _p$118, 0, 0.09, 0.032, 0.5]);
      const _tmp$46 = v_box.val;
      const _p$119 = "steel";
      const _p$120 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.034);
      const v_slide = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_node, _p$119, 0, _p$120, 0, 1, 0.047, 0.122]);
      const _tmp$47 = v_box.val;
      const _p$121 = "dark";
      const _p$122 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.394);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_node, _p$121, 0.75, _p$122, 0, 0.31, 0.33, 0.34]);
      const _tmp$48 = v_disc.val;
      const _p$123 = "frame";
      const _p$124 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.399);
      const _p$125 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_node, _p$123, 0.75, _p$124, 0, 0.145, 0.28, _p$125]);
      const v_transferring = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
      const _p$126 = (_v__, v_active) => {
        v_transferring.val = v_active;
        v_transferring.val;
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$49 = { _0: "mount", _1: _p$126 };
      const _p$127 = (v_p) => {
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.01, 0.041]));
        const v_outer_open = _M0FP36vectie14moontown_2dweb6bridge3add(_p$128, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.993, 1]));
        const v_pump_down = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.042, 0.13]);
        const v_vent = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.98, 1]);
        const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$129 = -_M0FP36vectie14moontown_2dweb6bridge6number(9);
        const _p$130 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$129) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pump_down);
        const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "exp", [_p$130]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gauge, "userData"), "leak")));
        const _p$131 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_vent);
        const _p$132 = _tmp$51 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$131);
        const v_residual = _M0FP36vectie14moontown_2dweb6bridge3add(_p$132, v_vent);
        const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_outer, "position");
        const _p$133 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.245);
        const _p$134 = _M0FP36vectie14moontown_2dweb6bridge6number(0.41) * _M0FP36vectie14moontown_2dweb6bridge6number(v_outer_open);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$52, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$133, _p$134));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gauge, "userData"), "pressureDelta", v_residual);
        const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_level, "scale");
        const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6number(0.145);
        const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$135 = _M0FP36vectie14moontown_2dweb6bridge6number(0.93) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [1, v_residual]));
        const _p$136 = _tmp$55 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$135);
        const _p$137 = _tmp$54 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$136);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$53, "x", _p$137);
        const _p$138 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_outer_open, 0.001, "<");
        const v_vacuum_allowed = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$138, () => {
          const _p$139 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_residual, 0.012, "<");
          return _p$139;
        });
        let v_open;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vacuum_allowed)) {
          const _p$139 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.08, 0.16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.86, 0.98]));
          v_open = _p$139;
        } else {
          v_open = 0;
        }
        let v_extend;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vacuum_allowed)) {
          const _p$139 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.18, 0.38])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.56, 0.73]));
          v_extend = _p$139;
        } else {
          v_extend = 0;
        }
        const v_fork_x = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp, [v_parked, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dock, "x"), v_extend]);
        const v_reached = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.4, 0.53]);
        const v_seated = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.75, 0.86]);
        const _p$139 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
        const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp, [_p$139, _M0FP36vectie14moontown_2dweb6bridge3add(v_carry, 0.035), v_reached]));
        const _p$140 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_seated);
        const _p$141 = _tmp$56 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$140);
        const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$141);
        const _p$142 = _M0FP36vectie14moontown_2dweb6bridge6number(0.016) * _M0FP36vectie14moontown_2dweb6bridge6number(v_seated);
        const _p$143 = _tmp$57 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$142);
        const v_tip = _p$143;
        const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_gate, "position");
        const _p$144 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.245);
        const _p$145 = _M0FP36vectie14moontown_2dweb6bridge6number(0.41) * _M0FP36vectie14moontown_2dweb6bridge6number(v_open);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$144, _p$145));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position"), "x", v_fork_x);
        const v_tail = _M0FP36vectie14moontown_2dweb6bridge3add(v_fork_x, 0.36);
        const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_slide, "scale");
        const _p$146 = _M0FP36vectie14moontown_2dweb6bridge6number(0.78) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tail);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "x", _p$146);
        const _tmp$60 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_slide, "position");
        const _p$147 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.78, v_tail)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$60, "x", _p$147);
        let _tmp$61;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_transferring.val)) {
          _tmp$61 = v_tip;
        } else {
          const _p$148 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
          _tmp$61 = _p$148;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_table, "setPinTop", [_tmp$61]);
        const _tmp$62 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_table, "clamp");
        const _p$148 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_transferring.val);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$62, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$148, () => {
          const _p$149 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.86, ">=");
          return _p$149;
        }));
        const _tmp$63 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_table, "sample"), "position");
        let _tmp$64;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_transferring.val, () => {
          const _p$149 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.53, "<");
          return _p$149;
        }))) {
          const _p$149 = _M0FP36vectie14moontown_2dweb6bridge6number(v_fork_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dock, "x"));
          _tmp$64 = _p$149;
        } else {
          _tmp$64 = 0;
        }
        const _tmp$65 = _tmp$64;
        const _tmp$66 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_table, "seat");
        let _tmp$67;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_transferring.val)) {
          const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          let _tmp$69;
          const _p$149 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.56, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$149)) {
            _tmp$69 = v_carry;
          } else {
            _tmp$69 = 0;
          }
          _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$68, "max", [_tmp$69, v_tip]);
        } else {
          _tmp$67 = 0;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$63, "set", [_tmp$65, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$66, _tmp$67), 0]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$49, { _0: "run", _1: _p$127 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$63, _p$64, _tmp$15, _tmp$16, _p$65, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.34, 1.36, 4.9]), _M0FP36vectie14moontown_2dweb6bridge4list([1.89, 1.4, 0.56])]);
    const _p$66 = "见证片多视场配准";
    const _p$67 = "装入带基准刻线的见证片，扫过四个视场。掩模图形经四分之一比例投影，逐场比较实体标记与印迹。";
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$68, 1.342, _p$69]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.15, 0.25]);
    const _p$70 = () => {
      const v_coupon = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure_sample.val, "parent"), 0, 0.095, 0]);
      const _p$71 = "EUV registration witness wafer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_coupon, "name", _p$71);
      const _tmp$19 = v_disc.val;
      const _p$72 = "wafer";
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_coupon, _p$72, 0, 0.021, 0, v_scanner_wafer_diameter.val, 0.042]);
      const _p$73 = "Scanner 300 mm registration wafer surface";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "name", _p$73);
      const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.205);
      const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.205);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74, _p$75]);
      const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.205);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([0.205, _p$76]);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([0.205, 0.205]);
      const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.205);
      const v_fields = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$21, _tmp$22, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([_p$77, 0.205])]);
      const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0275);
      const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0185);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, _p$79]);
      const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.01575);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0.0215, _p$80]);
      const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0095);
      const v_offsets = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([_p$81, 0.01875])]);
      const _p$82 = (arg_0, v_index) => {
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        const v_datum = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_coupon, v_x, 0.051, v_z]);
        const v_print = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_coupon, v_x, 0.054, v_z]);
        const _p$83 = `EUV witness registration field ${_M0FP36vectie14moontown_2dweb6bridge4text(v_index)}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_datum, "name", _p$83);
        const _p$84 = `EUV exposed witness field ${_M0FP36vectie14moontown_2dweb6bridge4text(v_index)}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_print, "name", _p$84);
        const _tmp$26 = v_field_outline.val;
        const _p$85 = "Scanner 26 × 33 mm wafer field";
        const _p$86 = "steel";
        const _tmp$27 = v_scanner_field.val;
        const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.004);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_datum, _p$85, _p$86, _tmp$27, _p$87, 0.003]);
        const _p$88 = (arg_0$2, v_i) => {
          const v_u = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0$2, "0");
          const v_v = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0$2, "1");
          const _tmp$28 = v_box.val;
          const _p$89 = "dark";
          const v_expected = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_datum, _p$89, v_u, 0, v_v, 0.012, 0.005, 0.012]);
          const _tmp$29 = v_box.val;
          const _p$90 = "purple";
          let _tmp$30;
          const _p$91 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 2);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$91)) {
            _tmp$30 = 0.021;
          } else {
            _tmp$30 = 0.013;
          }
          const v_recorded = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_print, _p$90, 0, 0, 0, 0.013, 0.009, _tmp$30]);
          const _p$92 = `EUV witness field ${_M0FP36vectie14moontown_2dweb6bridge4text(v_index)} reference ${_M0FP36vectie14moontown_2dweb6bridge4text(v_i)}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_expected, "name", _p$92);
          const _p$93 = `EUV witness field ${_M0FP36vectie14moontown_2dweb6bridge4text(v_index)} image ${_M0FP36vectie14moontown_2dweb6bridge4text(v_i)}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_recorded, "name", _p$93);
          return v_recorded;
        };
        const v_surfaces = _M0FP36vectie14moontown_2dweb6bridge4call(v_offsets, "map", [_p$88]);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "print", _1: v_print }, { _0: "surfaces", _1: v_surfaces }], 2));
      };
      const v_samples = _M0FP36vectie14moontown_2dweb6bridge4call(v_fields, "map", [_p$82]);
      const v_image_point = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_active = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$83 = (_v__, v_selected, v_mode) => {
        v_active.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
          const _p$84 = "run";
          const _p$85 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$84);
          return _p$85;
        });
        v_active.val;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_coupon, "visible", v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_exposure_sample.val, "visible", false);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$26 = { _0: "mount", _1: _p$83 };
      const _p$84 = (v_p) => {
        const v_beam = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        const _p$85 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$85)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) - _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
        const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$86) * _M0FP36vectie14moontown_2dweb6bridge6number(4.1);
        const v_scan = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "clamp", [_p$87, 0, 3.25]);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fields, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_index = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "min", [_p$88, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_scan])]);
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fields, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_next = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "min", [_p$89, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)]);
        const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan) - _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
        const v_fraction = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "smoothstep", [_p$90, 0.48, 1]);
        const v_x = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fields, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fields, _M0FP36vectie14moontown_2dweb6bridge4text(v_next)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), v_fraction]);
        const v_z = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fields, _M0FP36vectie14moontown_2dweb6bridge4text(v_index)), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fields, _M0FP36vectie14moontown_2dweb6bridge4text(v_next)), _M0FP36vectie14moontown_2dweb6bridge4text(1)), v_fraction]);
        const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_exposure_table.val, "position");
        const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_exposure_home) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
        const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
        const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$92) - _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "set", [_p$91, 0.08, _p$93]);
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan) - _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$94, 0.08, ">=");
        const v_exposing = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$95, () => {
          const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan) - _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
          const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$96, 0.48, "<=");
          return _p$97;
        });
        _M0FP36vectie14moontown_2dweb6bridge4call(v_projection.val, "lightBeam", [v_exposing]);
        const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_projection.val, "beam"), "children");
        const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_beam.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "at", [_p$96]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_coupon, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_beam.val, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_image_point, "set", [0, 0.5, 0])])]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coupon, "userData"), "activeField", v_index);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_samples, "entries", []));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$33 = 0;
        while (true) {
          const _ = _tmp$33;
          if (_ < _bind$2) {
            const item_39770 = _bind$3[_];
            const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_39770, "0");
            const group_39784 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_39770, "1");
            const v_print = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_39784, "print");
            const v_surfaces = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_39784, "surfaces");
            const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_index, "<");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_print, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$97, () => {
              const _p$98 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, v_index);
              return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$98, () => {
                const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan) - _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
                const _p$100 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$99, 0.22, ">=");
                return _p$100;
              });
            }));
            const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_print, "position");
            const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fields, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_image_point, "x"))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
            const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fields, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_image_point, "z"))) - _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "set", [_p$98, 0.054, _p$99]);
            const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_projection.val, "marks"), "entries", []));
            const _bind$5 = _bind$4.len;
            const _bind$6 = _bind$4.buf;
            let _tmp$35 = 0;
            while (true) {
              const _$2 = _tmp$35;
              if (_$2 < _bind$5) {
                const item_39997 = _bind$6[_$2];
                const v_j = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_39997, "0");
                const v_mark = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_39997, "1");
                const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_surfaces, _M0FP36vectie14moontown_2dweb6bridge4text(v_j)), "position");
                const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mark, "position"), "x")) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
                const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mark, "position"), "z"));
                const _p$102 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$101) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
                _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "set", [_p$100, 0, _p$102]);
                _tmp$35 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$33 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, { _0: "run", _1: _p$84 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$66, _p$67, _tmp$17, _tmp$18, _p$70, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.61, 2.2, 4.3])]);
    const _p$71 = "掩模输送与三点落位";
    const _p$72 = "载盒沿上方导轨送入同一块掩模，升降车对准三点定位面后释放掩模，回到入口。";
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, 3.27, _p$74]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([0.55, 0.26, 0.58]);
    const _p$75 = (v_node) => {
      const _p$76 = "EUV reticle cassette transfer assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$76);
      const group_40367 = v_projection.val;
      const v_reticle = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_40367, "reticle");
      const v_rails = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0, 0.248, 0.52]);
      const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.324);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$77, 0.324]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$21 = 0;
      while (true) {
        const _ = _tmp$21;
        if (_ < _bind$2) {
          const item_40437 = _bind$3[_];
          const _tmp$22 = v_box.val;
          const _p$78 = "frame";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_rails, _p$78, item_40437, 0, 0, 0.113, 0.094, 1.31]);
          const _tmp$23 = v_box.val;
          const _p$79 = "steel";
          const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.062);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_rails, _p$79, item_40437, _p$80, 0, 0.062, 0.042, 1.27]);
          const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$81, 0.05, 0.5]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$24 = 0;
          while (true) {
            const _$2 = _tmp$24;
            if (_$2 < _bind$5) {
              const item_40573 = _bind$6[_$2];
              const _tmp$25 = v_disc.val;
              const _p$82 = "dark";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_rails, _p$82, item_40437, 0.061, item_40573, 0.064, 0.03]);
              _tmp$24 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$21 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_shuttle = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0, 0, 1.01]);
      const _p$78 = "EUV live reticle transport shuttle";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_shuttle, "name", _p$78);
      const _tmp$22 = v_box.val;
      const _p$79 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_shuttle, _p$79, 0, 0.236, 0, 0.8, 0.063, 0.31]);
      const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.339);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 0.339]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$23 = 0;
      while (true) {
        const _ = _tmp$23;
        if (_ < _bind$5) {
          const item_40800 = _bind$6[_];
          const _tmp$24 = v_box.val;
          const _p$81 = "frame";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_shuttle, _p$81, item_40800, 0.09, 0, 0.081, 0.26, 0.3]);
          const _tmp$25 = v_box.val;
          const _p$82 = "warm";
          const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_shuttle, _p$82, item_40800, _p$83, 0, 0.118, 0.032, 0.27]);
          const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$84, 0.11]));
          const _bind$8 = _bind$7.len;
          const _bind$9 = _bind$7.buf;
          let _tmp$26 = 0;
          while (true) {
            const _$2 = _tmp$26;
            if (_$2 < _bind$8) {
              const item_40938 = _bind$9[_$2];
              const _tmp$27 = v_disc.val;
              const _p$85 = "dark";
              const _p$86 = "x";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_shuttle, _p$85, item_40800, 0.169, item_40938, 0.085, 0.039, _p$86]);
              _tmp$26 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$23 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_cradle = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_shuttle]);
      const _p$81 = "EUV shuttle reticle pickup datum";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_cradle, "name", _p$81);
      const v_dock = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
      const _p$82 = "EUV mask stage docking datum";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_dock, "name", _p$82);
      const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.208);
      const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.121);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$83, _p$84]);
      const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.121);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _M0FP36vectie14moontown_2dweb6bridge4list([0.208, _p$85]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.133])]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$25 = 0;
      while (true) {
        const _ = _tmp$25;
        if (_ < _bind$8) {
          const item_41190 = _bind$9[_];
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_41190, "0");
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_41190, "1");
          const _tmp$26 = v_disc.val;
          const _p$86 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_dock, _p$86, v_x, 0.208, v_z, 0.086, 0.062]);
          const _tmp$27 = v_disc.val;
          const _p$87 = "warm";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_dock, _p$87, v_x, 0.175, v_z, 0.042, 0.011]);
          _tmp$25 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.278);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$86, 0.278]);
      const _p$87 = (v_x) => {
        const _tmp$27 = v_box.val;
        const _p$88 = "read";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_dock, _p$88, v_x, 0.243, 0.169, 0.025, 0.029, 0.036]);
      };
      const v_flags = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "map", [_p$87]);
      const group_41440 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
      const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_41440, "smoothstep");
      const v_active = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$88 = (_v__, v_selected, v_mode) => {
        v_active.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
          const _p$89 = "run";
          const _p$90 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$89);
          return _p$90;
        });
        v_active.val;
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$27 = { _0: "mount", _1: _p$88 };
      const _p$89 = (v_p) => {
        let v_traverse;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val)) {
          const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.08, 0.5])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.77, 0.99]));
          v_traverse = _p$90;
        } else {
          v_traverse = 0;
        }
        let v_descend;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val)) {
          const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.52, 0.69])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.72, 0.77]));
          v_descend = _p$90;
        } else {
          v_descend = 0;
        }
        const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shuttle, "position");
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_descend);
        const _p$91 = _tmp$29 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$90);
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6number(1.01);
        const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_traverse);
        const _p$93 = _tmp$30 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$92);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "set", [0, _p$91, _p$93]);
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.71, ">=");
        const v_seated = _p$94;
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_flags);
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$31 = 0;
        while (true) {
          const _ = _tmp$31;
          if (_ < _bind$11) {
            const item_41831 = _bind$12[_];
            const _p$95 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
            _M0FP36vectie14moontown_2dweb6bridge3put(item_41831, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$95, () => v_seated));
            _tmp$31 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$95 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$95)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_seated)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_projection.val, "node"), "add", [v_reticle]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_reticle, "position"), "copy", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_projection.val, "maskHome")]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_cradle, "add", [v_reticle]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_reticle, "position"), "set", [0, 0, 0]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, { _0: "run", _1: _p$89 }], 2));
    };
    const _tmp$21 = v_vector.val;
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$71, _p$72, _tmp$19, _tmp$20, _p$75, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$76, 1.16, 4.22])]);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_result, []);
  };
  v_lithography.val = _p$29;
  const _p$30 = (v_node) => {
    const v_wafer$2 = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_rim = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_edge = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$31 = (v_angle, arg_1, arg_2) => {
      const v_tx = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => 0);
      const v_tz = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
      const v_c = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]);
      const v_s = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]);
      const _tmp = v_rim.val;
      const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      let v_last = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "at", [_p$32]);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_c) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_last, "x"));
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_last, "z"));
      let v_last_x = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_p$33, _p$34), v_tx);
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      let v_reading = _p$35;
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_rim.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$2) {
          const item_44120 = _bind$3[_];
          const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_c) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_44120, "x"));
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_44120, "z"));
          v_x.val = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_p$36, _p$37), v_tx);
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x.val, 0, "<");
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_last_x, 0, "<");
          const _p$40 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_p$38, _p$39);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
            const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_c) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_44120, "z"));
            const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_44120, "x"));
            const _p$43 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$42);
            v_z.val = _p$43;
            const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_c) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_last, "z"));
            const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44);
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_s) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_last, "x"));
            const _p$46 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$45);
            const v_last_z = _p$46;
            const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _tmp$6 = v_reading;
            const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_last_z);
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) * _M0FP36vectie14moontown_2dweb6bridge6number(v_last_x);
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48);
            const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_last_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val);
            const _p$50 = _tmp$7 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$49);
            v_reading = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [_tmp$6, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_last_z, _p$50), v_tz)]);
            v_reading;
          }
          v_last = item_44120;
          v_last;
          v_last_x = v_x.val;
          v_last_x;
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_reading;
    };
    v_edge.val = _p$31;
    const _tmp = v_box.val;
    const _p$32 = "frame";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_node, _p$32, 0, _p$33, 0, 1.28, 0.24, 0.9]);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 0.48]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_42275 = _bind$3[_];
        const _tmp$3 = v_box.val;
        const _p$35 = "dark";
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.683);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_node, _p$35, item_42275, _p$36, 0, 0.21, 0.037, 0.78]);
        const _tmp$4 = v_fasten.val;
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.445);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_node, item_42275, _p$37, 0, 0.11, 0.63, 0.057]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = v_guide.val;
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_node, 0, _p$35, 0, 1.22]);
    const _tmp$4 = v_group.val;
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.295);
    const v_x_stage = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_node, 0, _p$36, 0]);
    const _p$37 = "Prealigner X slide";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_x_stage, "name", _p$37);
    const _tmp$5 = v_box.val;
    const _p$38 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_x_stage, _p$38, 0, 0, 0, 0.75, 0.1, 0.82]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_guide.val, [v_x_stage, 0, 0.055, 0, 0.8, true]);
    const v_z_stage = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_x_stage, 0, 0.15, 0]);
    const _p$39 = "Prealigner Z slide";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_z_stage, "name", _p$39);
    const _tmp$6 = v_box.val;
    const _p$40 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_z_stage, _p$40, 0, 0, 0, 0.69, 0.1, 0.7]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fasten.val, [v_z_stage, 0, 0.046, 0, 0.52, 0.52, 0.052]);
    const _tmp$7 = v_disc.val;
    const _p$41 = "green";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_z_stage, _p$41, 0, 0.145, 0, 0.36, 0.19]);
    const _tmp$8 = v_line.val;
    const _p$42 = "cable";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.14, 0.11, 0.04]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.29, 0.11, 0.06]);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_z_stage, _p$42, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([0.33, 0.09, _p$43])]), 0.031]);
    const v_chuck = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_z_stage, 0, 0.3, 0]);
    const _p$44 = "Prealigner vacuum chuck";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_chuck, "name", _p$44);
    const _tmp$11 = v_disc.val;
    const _p$45 = "black";
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.047);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_chuck, _p$45, 0, _p$46, 0, 0.31, 0.116]);
    const _tmp$12 = v_disc.val;
    const _p$47 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_chuck, _p$47, 0, 0.019, 0, 0.44, 0.027]);
    let v_i = 0;
    let first_43018 = true;
    while (true) {
      if (first_43018) {
        first_43018 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
        break;
      }
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$49) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_a = _p$50;
      const _tmp$13 = v_disc.val;
      const _p$51 = "black";
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_chuck, _p$51, _p$52, 0.033, _p$53, 0.022, 0.006]);
      continue;
    }
    const v_radius = 0.586;
    const v_offset_x = 0.093;
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.073);
    const v_offset_z = _p$48;
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 120 }], 1));
    const _p$49 = (_v__, v_i$2) => {
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$50) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$51) / _M0FP36vectie14moontown_2dweb6bridge6number(120);
      const v_a = _p$52;
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$53) - _M0FP36vectie14moontown_2dweb6bridge6number(v_a);
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "min", [v_a, _p$54])) / _M0FP36vectie14moontown_2dweb6bridge6number(0.157);
      const _p$56 = _tmp$16 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$55);
      const v_notch = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "max", [0, _p$56]);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(0.085) * _M0FP36vectie14moontown_2dweb6bridge6number(v_notch);
      const _p$58 = _tmp$18 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$57);
      const v_r = _p$58;
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$19, [_p$59, _p$60]);
    };
    const v_outline = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "from", [_tmp$14, _p$49]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape");
    const _p$50 = (arg_0) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "x");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "y");
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
      const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_y);
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [v_x, _p$51]);
    };
    const v_section = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$15, [_M0FP36vectie14moontown_2dweb6bridge4call(v_outline, "map", [_p$50])]);
    v_wafer$2.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_section, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.032 }, { _0: "bevelEnabled", _1: false }], 2))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "wafer")]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer$2.val, "rotation");
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$51) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "x", _p$52);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer$2.val, "position"), "set", [v_offset_x, 0.033, v_offset_z]);
    const _tmp$17 = v_wafer$2.val;
    const _p$53 = "Prealigner wafer with cut notch";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "name", _p$53);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_chuck, "add", [v_wafer$2.val]);
    const _p$54 = (arg_0) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "x");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "y");
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_offset_x) }, { _0: "z", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_y, v_offset_z) }], 2));
    };
    v_rim.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_outline, "map", [_p$54]);
    const _tmp$18 = v_edge.val;
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$55) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_left = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_p$56]);
    const _tmp$19 = v_edge.val;
    const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_right = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$57]);
    const v_back = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_edge.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")]);
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_left) - _M0FP36vectie14moontown_2dweb6bridge6number(v_right);
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$58) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_cx = _p$59;
    const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_left) * _M0FP36vectie14moontown_2dweb6bridge6number(v_right);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$60);
    const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_back) * _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
    const _p$62 = _tmp$20 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$61);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$62);
    const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
    const _p$64 = _tmp$21 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$63);
    const v_cz = _p$64;
    let v_notch_angle = 0;
    let v_smallest = _M0FP36vectie14moontown_2dweb6bridge6global("Infinity");
    let v_i$2 = 0;
    let first_44800 = true;
    while (true) {
      if (first_44800) {
        first_44800 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 360, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$65)) {
        break;
      }
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) / _M0FP36vectie14moontown_2dweb6bridge6number(180);
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$66) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$67) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const v_angle = _p$68;
      const v_reading = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_edge.val, [v_angle]);
      const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$69) * _M0FP36vectie14moontown_2dweb6bridge6number(v_reading);
      const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$70) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cx);
      const v_x = _p$71;
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_reading);
      const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$72) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cz);
      const v_z = _p$73;
      const v_residual = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_x, v_z]);
      const _p$74 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_residual, v_smallest, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$74)) {
        v_smallest = v_residual;
        v_smallest;
        const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [v_x, v_z]));
        v_notch_angle = _p$75;
        v_notch_angle;
      }
      continue;
    }
    let v_final_angle;
    const _p$65 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_notch_angle, 0, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$65)) {
      const _tmp$22 = v_notch_angle;
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      v_final_angle = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$22, _p$66);
    } else {
      v_final_angle = v_notch_angle;
    }
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_cx);
    const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$66) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_final_angle]));
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$67);
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_cz) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_final_angle]));
    const _p$69 = _tmp$22 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$68);
    const v_dx = _p$69;
    const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_cx) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_final_angle]));
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$70);
    const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_cz) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_final_angle]));
    const _p$72 = _tmp$23 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$71);
    const v_dz = _p$72;
    const v_surface = 0.22;
    const v_source_y = 0.451;
    const v_sensor_y = 0.064;
    const v_sensor = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0, 0, 0.66]);
    const _p$73 = "Transmissive edge reader";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sensor, "name", _p$73);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.017);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$74, 0.503]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$24 = 0;
    while (true) {
      const _ = _tmp$24;
      if (_ < _bind$5) {
        const item_45467 = _bind$6[_];
        const _tmp$25 = v_box.val;
        const _p$75 = "dark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_sensor, _p$75, 0, item_45467, 0, 0.137, 0.099, 0.55]);
        const _tmp$26 = v_box.val;
        const _p$76 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_sensor, _p$76, 0.13, item_45467, 0.229, 0.32, 0.083, 0.1]);
        _tmp$24 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$25 = v_box.val;
    const _p$75 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_sensor, _p$75, 0.263, 0.245, 0.229, 0.115, 0.62, 0.1]);
    const _tmp$26 = v_box.val;
    const _p$76 = "frame";
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_sensor, _p$76, 0.24, _p$77, 0.205, 0.24, 0.047, 0.18]);
    const _tmp$27 = v_box.val;
    const _p$78 = "glass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_sensor, _p$78, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_source_y, 0.003), 0, 0.058, 0.012, 0.49]);
    const _tmp$28 = v_box.val;
    const _p$79 = "dark";
    const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sensor_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.016);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_sensor, _p$79, 0, _p$80, 0, 0.065, 0.04, 0.48]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fasten.val, [v_sensor, 0, 0.561, 0, 0.09, 0.41, 0.048]);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 17 }], 1));
    const _p$81 = (_v__, v_i$3) => {
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.219);
      const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) * _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
      const v_z = _M0FP36vectie14moontown_2dweb6bridge3add(_p$82, _p$83);
      const _tmp$31 = v_box.val;
      const _p$84 = "light";
      const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_source_y, v_sensor_y)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_source_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_sensor_y);
      const v_beam = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_sensor, _p$84, 0, _p$85, v_z, 0.009, _p$86, 0.009]);
      const _tmp$32 = v_box.val;
      const _p$87 = "read";
      const v_pixel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_sensor, _p$87, 0, v_sensor_y, v_z, 0.044, 0.012, 0.02]);
      const _p$88 = "Prealigner light ray";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_beam, "name", _p$88);
      const _p$89 = "Prealigner receiving pixel";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pixel, "name", _p$89);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "beam", _1: v_beam }, { _0: "pixel", _1: v_pixel }], 2));
    };
    const v_beams = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "from", [_tmp$30, _p$81]);
    const _tmp$31 = v_line.val;
    const _p$82 = "cable";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_sensor, _p$82, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.063, 0.495, 0.24]), _M0FP36vectie14moontown_2dweb6bridge4list([0.34, 0.48, 0.28]), _M0FP36vectie14moontown_2dweb6bridge4list([0.34, 0.16, 0.28]), _M0FP36vectie14moontown_2dweb6bridge4list([0.28, 0.02, 0.28])]), 0.029]);
    const _tmp$32 = v_box.val;
    const _p$83 = "read";
    const v_stop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_sensor, _p$83, 0.263, 0.334, 0.288, 0.065, 0.037, 0.023]);
    const _p$84 = "Prealigner notch verified";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_stop, "name", _p$84);
    const _tmp$33 = v_box.val;
    const _p$85 = "warm";
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_node, _p$85, 0, _p$86, 0.96, 0.044, 0.018, 0.07]);
    const _tmp$34 = { _0: "wafer", _1: v_wafer$2.val };
    const _p$87 = (v_p) => {
      const _p$88 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer$2.val, "parent"), v_chuck);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$88)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_chuck, "add", [v_wafer$2.val]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer$2.val, "position"), "set", [v_offset_x, 0.033, v_offset_z]);
      const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer$2.val, "rotation");
      const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$89) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "set", [_p$90, 0, 0]);
      const v_scan = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_p, 0.07, 0.62]);
      const v_turn = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_p, 0.64, 0.89]);
      const v_align = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_p, 0.7, 0.9]);
      const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$92) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scan);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$91, _p$93);
      const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_final_angle) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$94) * _M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
      const v_angle = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$36, _p$95);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck, "rotation"), "y", v_angle);
      const _tmp$37 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_x_stage, "position");
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dx) * _M0FP36vectie14moontown_2dweb6bridge6number(v_align);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "x", _p$96);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_stage, "position");
      const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dz) * _M0FP36vectie14moontown_2dweb6bridge6number(v_align);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "z", _p$97);
      const v_reading = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_edge.val, [v_angle, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_x_stage, "position"), "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_stage, "position"), "z")]);
      const _p$98 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.07, ">");
      const v_enabled = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$98, () => {
        const _p$99 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.985, "<");
        return _p$99;
      });
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_beams);
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$39 = 0;
      while (true) {
        const _ = _tmp$39;
        if (_ < _bind$8) {
          const item_47037 = _bind$9[_];
          const v_beam = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_47037, "beam");
          const v_pixel = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_47037, "pixel");
          const _p$99 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "position"), "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_beam, "position"), "z")), v_reading, ">");
          const v_clear = _p$99;
          const v_lower = _M0FP36vectie14moontown_2dweb6bridge5truth(v_clear) ? v_sensor_y : v_surface;
          const _tmp$40 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_beam, "position");
          const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_source_y, v_lower)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "y", _p$100);
          const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_beam, "scale");
          const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(v_source_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_lower);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "y", _p$101);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_beam, "visible", v_enabled);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_pixel, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_enabled, () => v_clear));
          _tmp$39 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$99 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.9, ">=");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_stop, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$99, () => {
        const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(0.038);
        const _p$101 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_reading, _p$100, "<");
        return _p$101;
      }));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$34, { _0: "run", _1: _p$87 }], 2));
  };
  v_wafer_prealigner.val = _p$30;
  const _p$31 = (v_parent, v_axis, v_length, v_spacing) => {
    const v_scale = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_bed = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_parent]);
    const _p$32 = "Inspection ";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge3add(_p$32, v_axis);
    const _p$33 = " fixed bed";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_bed, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp, _p$33));
    const _p$34 = "Z";
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$34);
    const v_vertical = _p$35;
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vertical)) {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bed, "rotation");
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "y", _p$37);
    }
    const v_carriage = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_bed, 0, 0.115, 0]);
    const _p$36 = "Inspection ";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$36, v_axis);
    const _p$37 = " carriage";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_carriage, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$37));
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const v_runner = _p$38;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.057);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.039);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "moveTo", [_p$39, _p$40]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.039);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "lineTo", [0.031, _p$41]);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.004);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "lineTo", [_p$42, 0]), "lineTo", [0.031, 0.039]);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.057);
    const v_v_section = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "lineTo", [_p$43, 0.039]), "closePath", []);
    const v_fixed = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_v_section, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: v_length }, { _0: "bevelEnabled", _1: false }], 2))]);
    const v_moving = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_v_section, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: v_runner }, { _0: "bevelEnabled", _1: false }], 2))]);
    const v_cages = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$2) {
        const item_48064 = _bind$3[_];
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(item_48064) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spacing);
        const v_center = _p$45;
        const v_fixed_rail = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_fixed, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel")]);
        const v_moving_rail = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_moving, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "frame")]);
        const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_length);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(item_48064) * _M0FP36vectie14moontown_2dweb6bridge6number(0.056);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([v_fixed_rail, v_bed, _p$47, 0.029, _M0FP36vectie14moontown_2dweb6bridge3add(v_center, _p$48), item_48064]);
        const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_runner);
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$49) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.086);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_center);
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(item_48064) * _M0FP36vectie14moontown_2dweb6bridge6number(0.056);
        const _p$53 = _tmp$9 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$52);
        const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(item_48064);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([v_moving_rail, v_carriage, _p$50, _p$51, _p$53, _p$54])]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$5) {
            const item_48252 = _bind$6[_$2];
            const v_rail = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_48252, "0");
            const v_root = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_48252, "1");
            const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_48252, "2");
            const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_48252, "3");
            const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_48252, "4");
            const v_mirror = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_48252, "5");
            const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rail, "rotation");
            const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "y", _p$55);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rail, "scale"), "x", v_mirror);
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rail, "position"), "set", [v_x, v_y, v_z]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "add", [v_rail]);
            _tmp$10 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const v_cage = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_bed, 0, 0.029, v_center]);
        const _p$55 = "Inspection ";
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$55, v_axis);
        const _p$56 = " cross-roller cage ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_cage, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$11, _p$56), item_48064));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_cages, "push", [v_cage]);
        const _tmp$12 = v_box.val;
        const _p$57 = "warm";
        const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_runner) * _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_cage, _p$57, 0, _p$58, 0, _p$59, 0.012, 0.03]);
        const v_rollers = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shapes.val, "cylinder"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel"), 10]);
        const v_pose = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Object3D"), []);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "scale"), "set", [0.05, 0.054, 0.05]);
        let v_i = 0;
        let first_48893 = true;
        while (true) {
          if (first_48893) {
            first_48893 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$60 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 10, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
            break;
          }
          const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "position");
          const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(4.5);
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$61) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
          const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$62) * _M0FP36vectie14moontown_2dweb6bridge6number(v_runner);
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$63) * _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "x", _p$64);
          const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "rotation");
          let _tmp$15;
          const _p$65 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
          const _p$66 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$65, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$66)) {
            _tmp$15 = 1;
          } else {
            const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            _tmp$15 = _p$67;
          }
          const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$15) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$67) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "x", _p$68);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_pose, "updateMatrix", []);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_rollers, "setMatrixAt", [v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "matrix")]);
          continue;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_cage, "add", [v_rollers]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_stator = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_bed]);
    const _p$45 = "Inspection ";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$45, v_axis);
    const _p$46 = " magnet track";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_stator, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$46));
    const _tmp$9 = v_box.val;
    const _p$47 = "dark";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.034);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_stator, _p$47, 0, _p$48, 0, v_length, 0.042, 0.155]);
    const v_magnets = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shapes.val, "box"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "purple"), 15]);
    const v_magnet = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Object3D"), []);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_magnet, "scale");
    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) / _M0FP36vectie14moontown_2dweb6bridge6number(17);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "set", [_p$49, 0.023, 0.112]);
    let v_i = 0;
    let first_49410 = true;
    while (true) {
      if (first_49410) {
        first_49410 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 15, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
        break;
      }
      const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_magnet, "position");
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(7);
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$51) * _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) / _M0FP36vectie14moontown_2dweb6bridge6number(16);
      const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.004);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "set", [_p$53, _p$54, 0]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_magnet, "updateMatrix", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_magnets, "setMatrixAt", [v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_magnet, "matrix")]);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_stator, "add", [v_magnets]);
    const _tmp$11 = v_box.val;
    const _p$50 = "copper";
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
    const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_runner) * _M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_carriage, _p$50, 0, _p$51, 0, _p$52, 0.039, 0.11]);
    v_scale.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_bed]);
    const _tmp$12 = v_scale.val;
    const _p$53 = "Inspection ";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$53, v_axis);
    const _p$54 = " encoder scale";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$12, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$54));
    const v_scale_z = _M0FP36vectie14moontown_2dweb6bridge3add(v_spacing, 0.147);
    const _tmp$14 = v_encoder_scale.val;
    const _tmp$15 = v_scale.val;
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.014);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$15, 0, _p$55, v_scale_z, v_length]);
    const _tmp$16 = v_box.val;
    const _p$56 = "green";
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.089);
    const v_reader = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_carriage, _p$56, 0, _p$57, v_scale_z, 0.078, 0.04, 0.074]);
    const _p$58 = "Inspection ";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$58, v_axis);
    const _p$59 = " encoder readhead";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_reader, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$59));
    const _tmp$18 = v_box.val;
    const _tmp$19 = v_scale.val;
    const _p$60 = "warm";
    const v_home = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _p$60, 0, 0.017, v_scale_z, 0.018, 0.014, 0.121]);
    const _p$61 = "Inspection ";
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$61, v_axis);
    const _p$62 = " encoder index";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_home, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$20, _p$62));
    const _tmp$21 = { _0: "carriage", _1: v_carriage };
    const _p$63 = (v_distance) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_carriage, "position"), "x", v_distance);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_cages);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$22 = 0;
      while (true) {
        const _ = _tmp$22;
        if (_ < _bind$5) {
          const item_50110 = _bind$6[_];
          const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_50110, "position");
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_distance) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "x", _p$64);
          _tmp$22 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$21, { _0: "move", _1: _p$63 }], 2));
  };
  v_inspection_guide.val = _p$31;
  const _p$32 = (v_base, v_datum, v_x, v_z) => {
    const v_foot = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_base, v_x, 0, v_z]);
    const _p$33 = (v_parent, v_color, v_profile, v_sweep) => {
      const _p$34 = (arg_0) => {
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
      };
      const v_shape = _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$34]);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
      const v_mesh$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$2, v_shape, 28, _p$35, v_sweep]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_mesh$2]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_section = _p$33;
    const _p$34 = "frame";
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.127, 0.025]), _M0FP36vectie14moontown_2dweb6bridge4list([0.161, 0.025]), _M0FP36vectie14moontown_2dweb6bridge4list([0.161, 0.168]), _M0FP36vectie14moontown_2dweb6bridge4list([0.127, 0.168]), _M0FP36vectie14moontown_2dweb6bridge4list([0.127, 0.025])]);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section, [v_foot, _p$34, _tmp, _p$35]);
    const _tmp$2 = v_disc.val;
    const _p$36 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_foot, _p$36, 0, 0.013, 0, 0.355, 0.026]);
    const v_orifice = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.022, 0.07]), _M0FP36vectie14moontown_2dweb6bridge4list([0.124, 0.07]), _M0FP36vectie14moontown_2dweb6bridge4list([0.124, 0.092]), _M0FP36vectie14moontown_2dweb6bridge4list([0.022, 0.092]), _M0FP36vectie14moontown_2dweb6bridge4list([0.022, 0.07])]);
    const _p$37 = "warm";
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section, [v_foot, _p$37, v_orifice, _p$38]);
    const _tmp$3 = v_line.val;
    const _p$39 = "glass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_foot, _p$39, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.041, 0.145]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.041, 0.189]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.105, 0.189])]), 0.021]);
    const v_diaphragm = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_foot, 0, 0.135, 0]);
    const _p$40 = "green";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.088, 0.031]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0.094, 0.01]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.105, 0.001]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.118, 0.01]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.131, 0.033]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.142, 0.033]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.128, 0.007]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.008);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.111, _p$41]);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.002);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([0.091, _p$42]), _M0FP36vectie14moontown_2dweb6bridge4list([0.079, 0.026]), _M0FP36vectie14moontown_2dweb6bridge4list([0.088, 0.031])]);
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section, [v_diaphragm, _p$40, _tmp$12, _p$43]);
    const _tmp$13 = v_group.val;
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.303);
    const v_piston = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_datum, v_x, _p$44, v_z]);
    const _p$45 = "Inspection isolator piston";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_piston, "name", _p$45);
    const _tmp$14 = v_disc.val;
    const _p$46 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_piston, _p$46, 0, 0.084, 0, 0.176, 0.066]);
    const _tmp$15 = v_disc.val;
    const _p$47 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_piston, _p$47, 0, 0.119, 0, 0.266, 0.034]);
    const _p$48 = (v_relative) => {
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_diaphragm, "scale");
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_relative) / _M0FP36vectie14moontown_2dweb6bridge6number(0.085);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "y", _M0FP36vectie14moontown_2dweb6bridge3add(1, _p$49));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$48;
  };
  v_inspection_isolator.val = _p$32;
  const _p$33 = (v_base) => {
    const v_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_base]);
    const _p$34 = "Inspection focus lift platen";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_lift, "name", _p$34);
    const _tmp = v_box.val;
    const _p$35 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_base, _p$35, 0, 0.07, 0, 0.77, 0.026, 0.65]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fasten.val, [v_base, 0, 0.104, 0, 0.68, 0.54, 0.054]);
    const _tmp$2 = v_disc.val;
    const _p$36 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_lift, _p$36, 0, 0.139, 0, 0.63, 0.041]);
    const v_stack = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_base, 0, 0.083, 0]);
    const _p$37 = "Inspection piezo stack";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_stack, "name", _p$37);
    let v_i = 0;
    let first_51609 = true;
    while (true) {
      if (first_51609) {
        first_51609 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 12, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
        break;
      }
      const _tmp$3 = v_box.val;
      let _tmp$4;
      const _p$39 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        const _p$40 = "shell";
        _tmp$4 = _p$40;
      } else {
        const _p$40 = "copper";
        _tmp$4 = _p$40;
      }
      const _tmp$5 = _tmp$4;
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0029);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_stack, _tmp$5, 0, _M0FP36vectie14moontown_2dweb6bridge3add(0.002, _p$40), 0, 0.155, 0.0028, 0.15]);
      continue;
    }
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_51713 = _bind$3[_];
        const _tmp$4 = v_box.val;
        const _p$39 = "frame";
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(item_51713) * _M0FP36vectie14moontown_2dweb6bridge6number(0.37);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_base, _p$39, _p$40, 0.115, 0, 0.073, 0.071, 0.53]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 1]);
    const _p$40 = (v_side) => {
      const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.222);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.222]);
      const _p$42 = (v_z) => {
        const _tmp$6 = v_box.val;
        const _p$43 = "steel";
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.281);
        const v_spring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_base, _p$43, _p$44, 0.118, v_z, 0.178, 0.012, 0.08]);
        const _p$45 = "Inspection focus flexure";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_spring, "name", _p$45);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "side", _1: v_side }, { _0: "spring", _1: v_spring }], 2));
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "map", [_p$42]);
    };
    const v_flexures = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "flatMap", [_p$40]);
    const _tmp$5 = v_box.val;
    const _p$41 = "circuit";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_base, _p$41, 0.202, 0.101, 0.02, 0.11, 0.017, 0.14]);
    const _tmp$6 = v_box.val;
    const _p$42 = "copper";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_lift, _p$42, 0.202, 0.127, 0.02, 0.11, 0.012, 0.14]);
    const _tmp$7 = { _0: "lift", _1: v_lift };
    const _p$43 = (v_stroke) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lift, "position"), "y", v_stroke);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_stack, "scale");
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke) / _M0FP36vectie14moontown_2dweb6bridge6number(0.0355);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "y", _M0FP36vectie14moontown_2dweb6bridge3add(1, _p$44));
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_flexures);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$5) {
          const item_52199 = _bind$6[_];
          const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_52199, "side");
          const v_spring = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_52199, "spring");
          const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spring, "position");
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.118, _p$45));
          const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spring, "rotation");
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_side);
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) * _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "z", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "atan2", [_p$47, 0.178]));
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spring, "scale"), "x", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [0.178, v_stroke]));
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, { _0: "move", _1: _p$43 }], 2));
  };
  v_inspection_height_stage.val = _p$33;
  const _p$34 = (v_node, v_datum, v_stage$2) => {
    const v_target = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_arm = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_source_port = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_receive_port = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_normal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lateral = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_incident = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_reflected = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_read_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_direction = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_up = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_align = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$35 = (v_side) => {
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
      const v_sending = _p$36;
      const _tmp = v_group.val;
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.88);
      const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_node, _p$37, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target.val, "y"), 0.68), 0]);
      let _tmp$2;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sending)) {
        const _p$38 = "Inspection AF transmitter";
        _tmp$2 = _p$38;
      } else {
        const _p$38 = "Inspection AF receiver";
        _tmp$2 = _p$38;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_head, "name", _tmp$2);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "rotation");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.88);
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "atan2", [_p$38, 0.68]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "z", _p$39);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.021);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.224, _p$40]);
      const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.021);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.254, _p$41]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.254, 0.29]);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.224, 0.29]);
      const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.021);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$7, _tmp$8, _tmp$9, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([0.224, _p$42])]);
      const _p$43 = (arg_0) => {
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
      };
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$43]);
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.36);
      const v_body = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$6, _tmp$12, 32, _p$44, _p$45]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "frame"), "clone", [])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_body, "material"), "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_head, "add", [v_body]);
      const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.225);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 0.225]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$13 = 0;
      while (true) {
        const _ = _tmp$13;
        if (_ < _bind$2) {
          const item_53392 = _bind$3[_];
          const _tmp$14 = v_box.val;
          const _p$47 = "dark";
          const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.072);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_head, _p$47, item_53392, 0.14, _p$48, 0.046, 0.35, 0.063]);
          _tmp$13 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_cell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_head]);
      let _tmp$14;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sending)) {
        const _p$47 = "Inspection AF projection lens cell";
        _tmp$14 = _p$47;
      } else {
        const _p$47 = "Inspection AF receiving lens cell";
        _tmp$14 = _p$47;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_cell, "name", _tmp$14);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.142]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$15 = 0;
      while (true) {
        const _ = _tmp$15;
        if (_ < _bind$5) {
          const item_53602 = _bind$6[_];
          const v_retainer = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TorusGeometry"), [0.204, 0.018, 8, 32]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel")]);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_retainer, "rotation");
          const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "x", _p$48);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_retainer, "position"), "y", item_53602);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_cell, "add", [v_retainer]);
          const _tmp$17 = v_disc.val;
          const _p$49 = "glass";
          const v_glass = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_cell, _p$49, 0, item_53602, 0, 0.401, 0.032]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_glass, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "glass"), "clone", []));
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_glass, "material"), "transparent", true);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_glass, "material"), "opacity", 0.29);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_glass, "material"), "depthWrite", false);
          _tmp$15 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_cartridge = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_head, 0, 0.317, 0]);
      let _tmp$16;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sending)) {
        const _p$47 = "Inspection AF slit cartridge";
        _tmp$16 = _p$47;
      } else {
        const _p$47 = "Inspection AF detector cartridge";
        _tmp$16 = _p$47;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_cartridge, "name", _tmp$16);
      const _tmp$17 = v_box.val;
      const _p$47 = "circuit";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_cartridge, _p$47, 0, 0.06, 0, 0.45, 0.039, 0.44]);
      const _tmp$18 = v_box.val;
      const _p$48 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_cartridge, _p$48, 0, 0.093, 0, 0.49, 0.077, 0.47]);
      const _tmp$19 = v_box.val;
      const _p$49 = "dark";
      const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_cartridge, _p$49, 0, 0.141, _p$50, 0.19, 0.045, 0.13]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_fasten.val, [v_cartridge, 0, 0.1, 0, 0.41, 0.37, 0.038]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sending)) {
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "moveTo", [_p$51, _p$52]);
        const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "lineTo", [0.19, _p$53]), "lineTo", [0.19, 0.17]);
        const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "lineTo", [_p$54, 0.17]), "closePath", []);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
        const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
        const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "moveTo", [_p$55, _p$56]);
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "lineTo", [_p$57, 0.095]), "lineTo", [0.018, 0.095]);
        const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
        const v_aperture = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "lineTo", [0.018, _p$58]), "closePath", []);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "holes"), "push", [v_aperture]);
        const v_mask = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_plate, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.018 }, { _0: "bevelEnabled", _1: false }], 2))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "black")]);
        const _p$59 = "Inspection AF slit mask";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_mask, "name", _p$59);
        const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mask, "rotation");
        const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$60) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "x", _p$61);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_cartridge, "add", [v_mask]);
        const _tmp$27 = v_box.val;
        const _p$62 = "pulse";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_cartridge, _p$62, 0, 0.041, 0, 0.047, 0.022, 0.19]);
      } else {
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
        let v_i = _p$51;
        let first_55020 = true;
        while (true) {
          if (first_55020) {
            first_55020 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
            break;
          }
          const _tmp$20 = v_box.val;
          const _p$53 = "black";
          const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.042);
          const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.003);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_cartridge, _p$53, _p$54, _p$55, 0, 0.037, 0.023, 0.185]);
          continue;
        }
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$52, 0.2]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$20 = 0;
        while (true) {
          const _ = _tmp$20;
          if (_ < _bind$8) {
            const item_55104 = _bind$9[_];
            const _tmp$21 = v_box.val;
            const _p$53 = "copper";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_cartridge, _p$53, item_55104, 0.019, 0, 0.023, 0.012, 0.25]);
            _tmp$20 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$21 = v_box.val;
        const _p$53 = "warm";
        const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.017);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_cartridge, _p$53, 0, _p$54, 0.124, 0.012, 0.013, 0.04]);
      }
      const v_a = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position");
      const _tmp$20 = v_line.val;
      const _p$51 = "dark";
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_a, "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.32);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_a, "y"), 0.3);
      const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _tmp$21, _p$53]);
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_a, "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.32);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_a, "y"), 0.3);
      const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _tmp$23, _p$55]);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_a, "x")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.32);
      const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_node, _p$51, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$22, _tmp$24, _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, 0.32, _p$57])]), 0.105]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "head", _1: v_head }, { _0: "cell", _1: v_cell }, { _0: "cartridge", _1: v_cartridge }], 3));
    };
    v_arm.val = _p$35;
    const _p$36 = (v_height) => {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_source_port.val, "clone", []);
      const _tmp$2 = v_incident.val;
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_source_port.val, "y"));
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_incident.val, "y"));
      const v_hit = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "addScaledVector", [_tmp$2, _p$38]);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_receive_port.val, "clone", []), "sub", [v_hit]), "dot", [v_normal.val])) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_reflected.val, "dot", [v_normal.val]));
      const v_distance = _p$39;
      const v_entrance = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_hit, "clone", []), "addScaledVector", [v_reflected.val, v_distance]);
      const v_displacement = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_entrance, "clone", []), "sub", [v_receive_port.val]), "dot", [v_lateral.val]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "hit", _1: v_hit }, { _0: "entrance", _1: v_entrance }, { _0: "displacement", _1: v_displacement }], 3));
    };
    v_read_height.val = _p$36;
    const _p$37 = (v_beam, v_a, v_b) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_direction.val, "subVectors", [v_b, v_a]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_beam, "position"), "copy", [v_a]), "lerp", [v_b, 0.5]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_beam, "scale"), "y", _M0FP36vectie14moontown_2dweb6bridge4call(v_direction.val, "length", []));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_beam, "quaternion"), "setFromUnitVectors", [v_up.val, _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(v_direction.val, "normalize", [])]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_align.val = _p$37;
    v_target.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_datum, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0.5, 0])])]);
    const _tmp = v_box.val;
    const _p$38 = "frame";
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_node, _p$38, 0, 0.34, _p$39, 2.53, 0.17, 0.3]);
    const _tmp$2 = v_fasten.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_node, 0, 0.45, _p$40, 2.34, 0.25]);
    const _tmp$3 = v_group.val;
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.01);
    const v_objective = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_node, 0, _p$41, 0]);
    const _p$42 = "Inspection metrology objective";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_objective, "name", _p$42);
    const _tmp$4 = v_disc.val;
    const _p$43 = "dark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_objective, _p$43, 0, 0.02, 0, 0.49, 0.39]);
    const _tmp$5 = v_disc.val;
    const _p$44 = "steel";
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_objective, _p$44, 0, _p$45, 0, 0.39, 0.14]);
    const _tmp$6 = v_disc.val;
    const _p$46 = "glass";
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_objective, _p$46, 0, _p$47, 0, 0.31, 0.06]);
    const _tmp$7 = v_disc.val;
    const _p$48 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_objective, _p$48, 0, 0.251, 0, 0.56, 0.091]);
    const _tmp$8 = v_arm.val;
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_tx = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_p$49]);
    const v_rx = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_arm.val, [1]);
    v_source_port.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tx, "head"), "position"), "clone", []);
    v_receive_port.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rx, "head"), "position"), "clone", []);
    v_normal.val = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_receive_port.val, "clone", []), "sub", [v_target.val]), "normalize", []);
    const _tmp$9 = v_vector.val;
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_normal.val, "y");
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_normal.val, "x"));
    v_lateral.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$50, 0]);
    v_incident.val = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_target.val, "clone", []), "sub", [v_source_port.val]), "normalize", []);
    v_reflected.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_incident.val, "clone", []);
    const _tmp$11 = v_reflected.val;
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_reflected.val, "y"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "y", _p$51);
    const v_rays = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
    const _p$52 = "Inspection AF visible paths";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_rays, "name", _p$52);
    const _p$53 = (v_name, v_color, v_thickness) => {
      const v_item = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_span.val, [v_rays, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 1, 0]), v_thickness]);
      const _p$54 = "Inspection ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_item, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$54, v_name));
      return v_item;
    };
    const v_take = _p$53;
    const _p$54 = "AF slit illumination";
    const _p$55 = "laser";
    const v_outbound = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_take, [_p$54, _p$55, 0.02]);
    const _p$56 = "AF specular return";
    const _p$57 = "read";
    const v_returning = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_take, [_p$56, _p$57, 0.02]);
    const _p$58 = "AF return through receiver";
    const _p$59 = "read";
    const v_relay = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_take, [_p$58, _p$59, 0.017]);
    const _p$60 = "AF light through slit";
    const _p$61 = "laser";
    const v_illumination = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_take, [_p$60, _p$61, 0.017]);
    const _p$62 = "focus beam";
    const _p$63 = "light";
    const v_measurement = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_take, [_p$62, _p$63, 0.036]);
    const _tmp$12 = v_box.val;
    const _p$64 = "laser";
    const v_slit_image = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_rays, _p$64, 0, 0, 0, 0.022, 0.014, 0.177]);
    const _p$65 = "Inspection wafer slit image";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_slit_image, "name", _p$65);
    const _tmp$13 = v_box.val;
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rx, "head");
    const _p$66 = "read";
    const v_sensor_image = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$66, 0, 0.294, 0, 0.028, 0.013, 0.173]);
    const _p$67 = "Inspection detector slit image";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sensor_image, "name", _p$67);
    const v_detector_reference = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rx, "head"), 0, 0.294, 0]);
    const _p$68 = "Inspection detector center datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_detector_reference, "name", _p$68);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.104);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$69, 0.104]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$2) {
        const item_57074 = _bind$3[_];
        const _tmp$16 = v_box.val;
        const _p$70 = "warm";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_detector_reference, _p$70, 0, 0, item_57074, 0.015, 0.016, 0.037]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$16 = v_box.val;
    const _p$70 = "read";
    const v_status = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_node, _p$70, 0.18, 0.241, 0.263, 0.074, 0.031, 0.014]);
    const _p$71 = "Inspection focus confirmed";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_status, "name", _p$71);
    const v_defocus = 0.102;
    const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_read_height.val, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target.val, "y"), v_defocus)]), "displacement")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_defocus);
    const v_gain = _p$72;
    v_direction.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
    v_up.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 1, 0]);
    const v_inspecting = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const group_57662 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
    const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_57662, "smoothstep");
    const _p$73 = (v_mounted, v_selected) => {
      v_inspecting.val = v_selected;
      v_inspecting.val;
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_tx, v_rx]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$17 = 0;
      while (true) {
        const _ = _tmp$17;
        if (_ < _bind$5) {
          const item_57775 = _bind$6[_];
          const v_cell = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_57775, "cell");
          const v_cartridge = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_57775, "cartridge");
          const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cell, "position");
          const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$74);
          const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted);
          const _p$76 = _tmp$19 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$75);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "y", _p$76);
          const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cartridge, "position");
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
          const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted);
          const _p$78 = _tmp$21 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$77);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.317, _p$78));
          _tmp$17 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$17 = { _0: "mount", _1: _p$73 };
    const _p$74 = (v_p) => {
      const v_displacement = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_enabled = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspecting.val, () => {
        const _p$75 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.12, ">");
        return _p$75;
      }), () => {
        const _p$75 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.95, "<");
        return _p$75;
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rays, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_sensor_image, "visible", v_enabled));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_status, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_measurement, "visible", false));
      const _p$75 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$75)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_stage$2, "move", [0]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_defocus);
      const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.03, 0.16])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.95, 1]));
      const _p$77 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$76);
      const v_input = _p$77;
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_read_height.val, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target.val, "y"), v_input)]), "displacement")) / _M0FP36vectie14moontown_2dweb6bridge6number(v_gain);
      const v_measured = _p$78;
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_input);
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_measured) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.32, 0.68]));
      const _p$80 = _tmp$20 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$79);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_stage$2, "move", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "max", [0, _p$80])]);
      const v_surface = _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_datum, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0.5, 0])])]);
      const group_58433 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_read_height.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_surface, "y")]);
      const v_hit = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58433, "hit");
      const v_entrance = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58433, "entrance");
      v_displacement.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58433, "displacement");
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor_image, "position"), "x", v_displacement.val);
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(v_displacement.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_detector_reference, "position"), "x"));
      const v_residual = _p$81;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_status, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_measurement, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_enabled, () => {
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.55, ">");
        return _p$82;
      }), () => {
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_residual]), 0.01, "<");
        return _p$82;
      })));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_align.val, [v_outbound, v_source_port.val, v_hit]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_align.val, [v_returning, v_hit, v_entrance]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_align.val, [v_relay, v_entrance, _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rx, "head"), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor_image, "position"), "clone", [])])])]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_align.val, [v_illumination, _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tx, "head"), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0.35, 0])])]), v_source_port.val]);
      const _tmp$21 = v_align.val;
      const _tmp$22 = v_vector.val;
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_measurement, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [0, _p$82, 0]), _M0FP36vectie14moontown_2dweb6bridge4call(v_surface, "add", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0.008, 0])])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_slit_image, "position"), "copy", [v_hit]), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_slit_image, "position"), "copy", [v_hit]), "y"), 0.008));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, { _0: "run", _1: _p$74 }], 2));
  };
  v_inspection_autofocus.val = _p$34;
}
function _M0FP36vectie14moontown_2dweb30equipment__cutaway__optics__js10initialize(bindings) {
  const v_vector = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shapes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_materials = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_group = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mesh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_disc = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_sphere = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_span = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_line = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_fasten = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_guide = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_flange = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cabinet = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_platform = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_panel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stack_light = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stop_button = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_display = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shell_load_port = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_scanner_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_metrology_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_prober_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wafer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_unit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_stage = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_encoder_scale = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_scanner_wafer_diameter = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_scanner_field = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_field_outline = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_euv_wafer_table = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_collector_mirror = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_lithography = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wafer_prealigner = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspection_guide = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspection_isolator = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspection_height_stage = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_inspection_autofocus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_optics_sleeve = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_metrology = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_foup_load_port = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_probe_cam_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_test_head_dock = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_probing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_cutaway = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  _M0FP36vectie14moontown_2dweb30equipment__cutaway__optics__js22install__optics__parts(bindings, v_vector, v_shapes, v_materials, v_group, v_mesh, v_box, v_disc, v_sphere, v_span, v_line, v_fasten, v_guide, v_flange, v_cabinet, v_platform, v_panel, v_stack_light, v_stop_button, v_display, v_shell_load_port, v_scanner_cover, v_metrology_cover, v_prober_cover, v_wafer, v_unit, v_stage, v_encoder_scale, v_scanner_wafer_diameter, v_scanner_field, v_field_outline, v_euv_wafer_table, v_collector_mirror, v_lithography, v_wafer_prealigner, v_inspection_guide, v_inspection_isolator, v_inspection_height_stage, v_inspection_autofocus);
  const _p$2 = (v_parent, v_name, v_center, v_axis, v_radius, v_length) => {
    const v_barrel = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_parent]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_center])]));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_barrel, "name", v_name);
    const _p$3 = "x";
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$3);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$4)) {
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_barrel, "rotation");
      const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "z", _p$5);
    }
    const _p$5 = "z";
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_barrel, "rotation");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$7);
    }
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_half = _p$7;
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(0.021);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _p$9]);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([v_radius, _p$10]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([v_radius, v_half]);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(0.021);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$11, v_half]);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(0.021);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half);
    const v_profile = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$2, _tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13])]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$14 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$14]);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.75);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.23);
    const v_housing = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$6, _tmp$7, 24, _p$15, _p$16]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "frame")]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_barrel, "add", [v_housing]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TorusGeometry");
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(0.011);
    const v_collar_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_p$17, 0.019, 6, 28]);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$18, v_half]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$2) {
        const item_59693 = _bind$3[_];
        const v_collar = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_collar_geometry, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel")]);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_collar, "rotation");
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "x", _p$19);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_collar, "position"), "y", item_59693);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_barrel, "add", [v_collar]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_barrel;
  };
  v_optics_sleeve.val = _p$2;
  const _p$3 = () => {
    const group_59932 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_unit.val, [4.9, 3.8, 4.4, v_metrology_cover.val, 3.28]);
    const v_root = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_59932, "root");
    const v_assembly = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_59932, "assembly");
    const v_result = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_59932, "result");
    const v_raster_mark = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_raster_wafer = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_raster_seat = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_focus_stage = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_raster_axes = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_prealigner = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_transfer_fork = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pick_up = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_showing_autofocus = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _tmp = v_box.val;
    const _p$4 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$4, 0.06, 0.422, 0.34, 2.88, 0.143, 1.98]);
    const _tmp$2 = v_box.val;
    const _p$5 = "dark";
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$5, 0.17, 1.18, _p$6, 2.05, 1.08, 0.19]);
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$7, 0.92]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_60269 = _bind$3[_];
        const _tmp$4 = v_box.val;
        const _p$8 = "frame";
        const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_root, _p$8, item_60269, 2.08, _p$9, 0.23, 2.08, 0.23]);
        const _tmp$5 = v_fasten.val;
        const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_root, item_60269, 1.25, _p$10, 0.28, 0.35]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_cabinet.val;
    const _p$8 = "glass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_root, 2.1, 0.92, 0.15, 0.66, 0.93, 0.94, _p$8]);
    const _tmp$5 = v_line.val;
    const _p$9 = "cable";
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([2.06, 1.33, _p$10]);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([2.06, 2.67, _p$11]);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_root, _p$9, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([0.87, 2.67, _p$12]), _M0FP36vectie14moontown_2dweb6bridge4list([0.87, 2.32, 0.18])])]);
    const _tmp$8 = v_line.val;
    const _p$13 = "copper";
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, 0.84, _p$15]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 0.84, 0.63]);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_root, _p$13, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, 0.84, 0.63])])]);
    const _p$18 = "气动隔振与双轴定位";
    const _p$19 = "滚动膜隔开地基振动。两层直驱滑台逐行移动晶圆，交叉滚子随保持架走半程，读头读取固定标尺。";
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 0.92, 0.34]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 0.03, 0.79]);
    const _p$21 = (v_node) => {
      const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$22 = "Metrology isolated motion assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$22);
      const _tmp$13 = v_group.val;
      const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.425);
      const v_floor_motion = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_node, 0, _p$23, 0]);
      const _p$24 = "Inspection isolator input";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_floor_motion, "name", _p$24);
      const v_datum = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
      const _p$25 = "Inspection isolated platen";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_datum, "name", _p$25);
      const _tmp$14 = v_box.val;
      const _p$26 = "dark";
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_datum, _p$26, 0, _p$27, 0, 2.68, 0.138, 1.81]);
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.04);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 1.04]);
      const _p$29 = (v_x$2) => {
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.69]);
        const _p$31 = (v_z$2) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inspection_isolator.val, [v_floor_motion, v_datum, v_x$2, v_z$2]);
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "map", [_p$31]);
      };
      const v_diaphragms = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "flatMap", [_p$29]);
      const _tmp$16 = v_inspection_guide.val;
      const _p$30 = "X";
      v_x.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_datum, _p$30, 2.26, 0.51]);
      const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_x.val, "carriage"), "parent"), "position");
      const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "y", _p$31);
      const _tmp$18 = v_box.val;
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_x.val, "carriage");
      const _p$32 = "frame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _p$32, 0, 0.017, 0, 1.32, 0.12, 1.19]);
      const _tmp$20 = v_inspection_guide.val;
      const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_x.val, "carriage");
      const _p$33 = "Z";
      v_z.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_tmp$21, _p$33, 1.35, 0.355]);
      v_raster_axes.val = _M0FP36vectie14moontown_2dweb6bridge4list([v_x.val, v_z.val]);
      v_raster_axes.val;
      const _tmp$22 = v_box.val;
      const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_z.val, "carriage");
      const _p$34 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _p$34, 0, 0.021, 0, 1.07, 0.076, 0.79]);
      v_focus_stage.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inspection_height_stage.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z.val, "carriage")]);
      v_focus_stage.val;
      const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_focus_stage.val, "lift"), 0, 0.245, 0, 0.92]);
      _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__attach(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_focus_stage.val, "lift"), "attach", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
      v_raster_wafer.val = v_sample;
      v_raster_wafer.val;
      v_raster_seat.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "parent");
      v_raster_seat.val;
      const _p$35 = "Inspection raster wafer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "name", _p$35);
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
      let v_i = _p$36;
      let first_61645 = true;
      while (true) {
        if (first_61645) {
          first_61645 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 2, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
          break;
        }
        const _tmp$24 = v_box.val;
        const _p$38 = "purple";
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.041);
        const v_mark = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_sample, _p$38, _p$39, 0.063, 0, 0.016, 0.022, 0.18]);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$40)) {
          const _p$41 = "Inspection focus datum";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_mark, "name", _p$41);
          v_raster_mark.val = v_mark;
          v_raster_mark.val;
        }
        continue;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z.val, "carriage"), "parent"), "position"), "y", 0.094);
      const group_61899 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
      const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_61899, "smoothstep");
      const v_mounted = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(1);
      const _p$37 = (v_t) => {
        v_mounted.val = v_t;
        v_mounted.val;
        const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_x.val, "carriage"), "position");
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$39 = _tmp$25 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$38);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.115, _p$39));
        const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z.val, "carriage"), "position");
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$41 = _tmp$27 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$40);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.115, _p$41));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$24 = { _0: "mount", _1: _p$37 };
      const _p$38 = (v_p) => {
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) * _M0FP36vectie14moontown_2dweb6bridge6number(12);
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "sin", [_p$40]));
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(6);
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) * _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
        const _p$43 = _tmp$26 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "exp", [_p$42]));
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$43);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.41, 0.66]));
        const _p$45 = _tmp$28 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$44);
        const v_pulse = _p$45;
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(0.032) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pulse);
        const v_base = _p$46;
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(0.007) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pulse);
        const v_payload = _p$47;
        const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_floor_motion, "position");
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.425);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$48, v_base));
        const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_datum, "position");
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6number(0.103);
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted.val);
        const _p$50 = _tmp$31 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$49);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "y", _M0FP36vectie14moontown_2dweb6bridge3add(v_payload, _p$50));
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_diaphragms);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$32 = 0;
        while (true) {
          const _ = _tmp$32;
          if (_ < _bind$5) {
            const item_62383 = _bind$6[_];
            const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_payload) - _M0FP36vectie14moontown_2dweb6bridge6number(v_base);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(item_62383, [_p$51]);
            _tmp$32 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$33 = v_x.val;
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.05, 0.21]));
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.31, 0.53]));
        const _p$52 = _tmp$35 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$51);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.63, 0.83]));
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$52, _p$53)) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.91, 1]));
        const _p$55 = _tmp$34 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$54);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "move", [_p$55]);
        const _tmp$36 = v_z.val;
        const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0, 0.05]));
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_p$56, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.21, 0.31])), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.53, 0.63]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.84, 0.91]));
        const _p$58 = _tmp$37 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$57);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "move", [_p$58]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, { _0: "run", _1: _p$38 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$18, _p$19, _tmp$11, _tmp$12, _p$21, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.98, 1.16, 4.9]), _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 0.94, 0.55])]);
    const _p$22 = "斜入射自动对焦";
    const _p$23 = "狭缝光斜射到晶圆。接收器读出反射像的偏移，压电台校正高度，确认对焦后才启动主量测光。";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 2.58, 0.34]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.28, 0.38]);
    const _p$24 = (v_node) => {
      const _p$25 = "Metrology autofocus head assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$25);
      const v_autofocus = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inspection_autofocus.val, [v_node, v_raster_mark.val, v_focus_stage.val]);
      const _tmp$15 = { _0: "run", _1: _M0FP36vectie14moontown_2dweb18equipment__support8required(v_autofocus, "run") };
      const _p$26 = (v_mounted, v_selected) => {
        v_showing_autofocus.val = v_selected;
        v_showing_autofocus.val;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_autofocus, "mount", [v_mounted, v_selected]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$15, { _0: "mount", _1: _p$26 }], 2));
    };
    const v_focus_tower = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$22, _p$23, _tmp$13, _tmp$14, _p$24, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.83, 1.52, 5.9]), _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 2.11, 0.39])]);
    const _p$25 = "暗场光阑与接收器";
    const _p$26 = "照明经两组中继镜和物镜到达晶圆。回光分成瞳面监测与成像两支，可拆检滤光筒、相机座和读出电路。";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 1.96, 0.34]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([0.12, 0.29, 1.03]);
    const _p$27 = (v_node) => {
      const _p$28 = "Metrology dark-field optics assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$28);
      const _tmp$17 = v_box.val;
      const _p$29 = "frame";
      const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_node, _p$29, 0, 0.49, _p$30, 1.88, 0.09, 0.63]);
      const _tmp$18 = v_group.val;
      const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const v_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_node, 0, _p$31, 0]);
      const _p$32 = "Pupil selector mount";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_mount, "name", _p$32);
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.49]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$19 = 0;
      while (true) {
        const _ = _tmp$19;
        if (_ < _bind$5) {
          const item_63402 = _bind$6[_];
          const _tmp$20 = v_box.val;
          const _p$34 = "steel";
          const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_mount, _p$34, item_63402, _p$35, 0, 0.115, 0.103, 0.87]);
          _tmp$19 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$20 = v_box.val;
      const _p$34 = "frame";
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_mount, _p$34, 0, _p$35, _p$36, 1.05, 0.08, 0.12]);
      const _tmp$21 = v_disc.val;
      const _p$37 = "steel";
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.024);
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_mount, _p$37, _p$38, _p$39, _p$40, 0.18, 0.17]);
      const _tmp$22 = v_disc.val;
      const _p$41 = "dark";
      const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_mount, _p$41, _p$42, 0.068, _p$43, 0.155, 0.072]);
      const _tmp$23 = v_line.val;
      const _p$44 = "cable";
      const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
      const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, 0.08, _p$46]);
      const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
      const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 0.11, _p$48]);
      const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_mount, _p$44, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 0.36, _p$50])]), 0.032]);
      const v_offset = 0.259;
      const v_hole_radius = 0.091;
      const v_selector = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_mount]);
      const _p$51 = "Off-axis pupil selector";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_selector, "name", _p$51);
      const _tmp$26 = v_group.val;
      const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_selector, _p$52, 0, 0]);
      const _p$53 = "Dark-field pupil aperture datum";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "name", _p$53);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_mask = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "absarc", [0, 0, 0.422, 0, _p$54, false]);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mask, "holes");
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
      const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "absarc", [_p$55, 0, v_hole_radius, 0, _p$56, true])]);
      const v_plate = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_mask, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.032 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 20 }], 3))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "dark")]);
      const _p$57 = "Dark-field pupil stop";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_plate, "name", _p$57);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "rotation");
      const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$58) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "x", _p$59);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_selector, "add", [v_plate]);
      const _tmp$32 = v_disc.val;
      const _p$60 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_selector, _p$60, 0, 0.043, 0, 0.1, 0.028]);
      const _tmp$33 = v_box.val;
      const _p$61 = "warm";
      const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.363);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_selector, _p$61, _p$62, 0.039, 0, 0.043, 0.013, 0.055]);
      const v_lens = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0, 0.16, 0]);
      const v_cell = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TorusGeometry"), [0.34, 0.035, 8, 36]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel")]);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cell, "rotation");
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "x", _p$63);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_lens, "add", [v_cell]);
      const _tmp$35 = v_disc.val;
      const _p$64 = "glass";
      const v_lens_glass = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_lens, _p$64, 0, 0, 0, 0.624, 0.042]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_lens_glass, "material", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 9026764 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.22 }, { _0: "depthWrite", _1: false }], 4))]));
      const _tmp$36 = v_optics_sleeve.val;
      const _p$65 = "Dark-field relay lens barrel";
      const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.012, 0]);
      const _p$66 = "y";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_lens, _p$65, _tmp$37, _p$66, 0.357, 0.105]);
      const _tmp$38 = v_box.val;
      const _p$67 = "mirror";
      const v_fold = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_node, _p$67, 0, 0.39, 0, 0.25, 0.036, 0.24]);
      const _tmp$39 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fold, "rotation");
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "z", _p$68);
      const _tmp$40 = v_box.val;
      const _p$69 = "frame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_node, _p$69, 0.02, 0.5, 0, 0.31, 0.072, 0.31]);
      const v_camera = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0.77, 0.39, 0]);
      const _p$70 = "Dark-field imaging camera cartridge";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_camera, "name", _p$70);
      const _tmp$41 = v_disc.val;
      const _p$71 = "steel";
      const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const _p$73 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_camera, _p$71, _p$72, 0, 0, 0.23, 0.13, _p$73]);
      const _tmp$42 = v_disc.val;
      const _p$74 = "black";
      const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.277);
      const _p$76 = "x";
      const v_camera_entrance = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_camera, _p$74, _p$75, 0, 0, 0.165, 0.031, _p$76]);
      const _p$77 = "Dark-field camera entrance";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_camera_entrance, "name", _p$77);
      const v_seats = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0.82, 0.2125, 0]);
      const _p$78 = "Dark-field camera locating rails";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_seats, "name", _p$78);
      const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.135);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$79, 0.135]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$43 = 0;
      while (true) {
        const _ = _tmp$43;
        if (_ < _bind$8) {
          const item_65351 = _bind$9[_];
          const _tmp$44 = v_box.val;
          const _p$80 = "frame";
          const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_seats, _p$80, 0, _p$81, item_65351, 0.65, 0.06, 0.061]);
          const _tmp$45 = v_disc.val;
          const _p$82 = "steel";
          const _p$83 = "x";
          const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_seats, _p$82, 0.012, 0.008, item_65351, 0.028, 0.606, _p$83]);
          const _p$84 = "Dark-field camera fixed guide";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "name", _p$84);
          const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.273);
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$85, 0.284]));
          const _bind$11 = _bind$10.len;
          const _bind$12 = _bind$10.buf;
          let _tmp$47 = 0;
          while (true) {
            const _$2 = _tmp$47;
            if (_$2 < _bind$11) {
              const item_65531 = _bind$12[_$2];
              const _tmp$48 = v_box.val;
              const _p$86 = "steel";
              const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.023);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_seats, _p$86, item_65531, _p$87, item_65351, 0.056, 0.083, 0.067]);
              _tmp$47 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _tmp$48 = v_box.val;
          const _p$86 = "steel";
          const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.142);
          const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_camera, _p$86, 0.02, _p$87, item_65351, 0.24, 0.027, 0.048]);
          const _p$88 = "Dark-field camera guide shoe";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "name", _p$88);
          _tmp$43 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$44 = v_box.val;
      const _p$80 = "dark";
      const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.132);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_camera, _p$80, 0.014, _p$81, 0, 0.354, 0.047, 0.32]);
      const _tmp$45 = v_box.val;
      const _p$82 = "frame";
      const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.147);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_camera, _p$82, 0.087, 0, _p$83, 0.211, 0.26, 0.04]);
      const _tmp$46 = v_box.val;
      const _p$84 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_camera, _p$84, 0.158, 0, 0, 0.06, 0.264, 0.27]);
      const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.116);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$85, 0.116]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$47 = 0;
      while (true) {
        const _ = _tmp$47;
        if (_ < _bind$11) {
          const item_65859 = _bind$12[_];
          const _tmp$48 = v_box.val;
          const _p$86 = "steel";
          const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.078);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_camera, _p$86, _p$87, 0, item_65859, 0.204, 0.029, 0.045]);
          _tmp$47 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$48 = v_box.val;
      const _p$86 = "circuit";
      const v_sensor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_camera, _p$86, 0.028, 0, 0, 0.046, 0.235, 0.225]);
      const _p$87 = "Dark-field imaging sensor board";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sensor, "name", _p$87);
      const _tmp$49 = v_box.val;
      const _p$88 = "chip";
      const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.001);
      const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_camera, _p$88, _p$89, 0, 0, 0.02, 0.104, 0.114]);
      const _p$90 = "Dark-field imaging sensor active surface";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$50, "name", _p$90);
      const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.077);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$91, 0.077]));
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$51 = 0;
      while (true) {
        const _ = _tmp$51;
        if (_ < _bind$14) {
          const item_66157 = _bind$15[_];
          const _tmp$52 = v_box.val;
          const _p$92 = "copper";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_camera, _p$92, 0.003, item_66157, 0.006, 0.026, 0.025, 0.161]);
          _tmp$51 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$52 = v_box.val;
      const _p$92 = "black";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_camera, _p$92, 0.151, 0.023, 0.113, 0.092, 0.089, 0.067]);
      const _tmp$53 = v_fasten.val;
      const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.101);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [v_camera, 0, _p$93, 0, 0.291, 0.24, 0.029]);
      const _tmp$54 = v_box.val;
      const _p$94 = "read";
      const v_readout = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_camera, _p$94, 0.02, 0.027, 0.15, 0.085, 0.041, 0.02]);
      const _p$95 = "Dark-field camera exposure";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_readout, "name", _p$95);
      const _tmp$55 = v_line.val;
      const _p$96 = "cable";
      const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge4list([0.92, 0.41, 0]);
      const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge4list([1.08, 0.45, _p$97]);
      const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [v_node, _p$96, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$56, _tmp$57, _M0FP36vectie14moontown_2dweb6bridge4list([1.08, 0.52, _p$98])]), 0.03]);
      const _tmp$58 = v_box.val;
      const _p$99 = "circuit";
      const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [v_node, _p$99, 1, 0.51, _p$100, 0.37, 0.055, 0.39]);
      let v_i = 0;
      let first_66581 = true;
      while (true) {
        if (first_66581) {
          first_66581 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$101 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$101)) {
          break;
        }
        const _tmp$59 = v_box.val;
        const _p$102 = "copper";
        const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.046);
        const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge3add(0.87, _p$103);
        const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.41);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_node, _p$102, _tmp$60, 0.553, _p$104, 0.02, 0.018, 0.22]);
        continue;
      }
      const _tmp$59 = v_disc.val;
      const _p$101 = "glass";
      const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.313);
      const v_objective = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_node, _p$101, 0, _p$102, 0, 0.46, 0.036]);
      const _p$103 = "Dark-field shared objective";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_objective, "name", _p$103);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_objective, "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lens_glass, "material"));
      const _tmp$60 = v_optics_sleeve.val;
      const _p$104 = "Dark-field objective retaining collar";
      const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.312);
      const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$105, 0]);
      const _p$106 = "y";
      const v_objective_barrel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [v_node, _p$104, _tmp$61, _p$106, 0.268, 0.104]);
      const _tmp$62 = v_box.val;
      const _p$107 = "glass";
      const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.225);
      const v_splitter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [v_node, _p$107, 0, _p$108, 0, 0.22, 0.018, 0.196]);
      const _p$109 = "Dark-field beam splitter";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_splitter, "name", _p$109);
      const _tmp$63 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_splitter, "rotation");
      const _p$110 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$111 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$110) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$63, "z", _p$111);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_splitter, "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lens_glass, "material"));
      const _p$112 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.266);
      const v_monitor_y = _p$112;
      const _tmp$64 = v_box.val;
      const _p$113 = "glass";
      const v_monitor_splitter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [v_node, _p$113, 0, v_monitor_y, 0, 0.52, 0.012, 0.108]);
      const _p$114 = "Pupil image receiver beam splitter";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_monitor_splitter, "name", _p$114);
      const _tmp$65 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_monitor_splitter, "rotation");
      const _p$115 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$65, "x", _p$115);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_monitor_splitter, "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lens_glass, "material"));
      const v_monitor = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0, v_monitor_y, 0.35]);
      const _p$116 = "Pupil image camera and relay";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_monitor, "name", _p$116);
      const _tmp$66 = v_group.val;
      const _p$117 = _M0FP36vectie14moontown_2dweb6bridge6number(v_monitor_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.263);
      const v_receiver_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [v_node, 0, _p$117, 0.477]);
      const _p$118 = "Pupil camera locating rail and end stop";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_receiver_mount, "name", _p$118);
      const _p$119 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.143);
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$119, 0.143]));
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$67 = 0;
      while (true) {
        const _ = _tmp$67;
        if (_ < _bind$17) {
          const item_67707 = _bind$18[_];
          const _tmp$68 = v_box.val;
          const _p$120 = "frame";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$68, [v_receiver_mount, _p$120, item_67707, 0, 0.086, 0.046, 0.033, 0.61]);
          const _tmp$69 = v_disc.val;
          const _p$121 = "steel";
          const _p$122 = "z";
          const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [v_receiver_mount, _p$121, item_67707, 0.021, 0.086, 0.031, 0.59, _p$122]);
          const _p$123 = "Pupil camera fixed guide";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$70, "name", _p$123);
          const _tmp$71 = v_box.val;
          const _p$124 = "steel";
          const _p$125 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2095);
          const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [v_monitor, _p$124, item_67707, _p$125, 0.16, 0.059, 0.034, 0.192]);
          const _p$126 = "Pupil camera guide shoe";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$72, "name", _p$126);
          _tmp$67 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$68 = v_box.val;
      const _p$120 = "dark";
      const _p$121 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0855);
      const _tmp$69 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$68, [v_receiver_mount, _p$120, 0, 0.019, _p$121, 0.335, 0.076, 0.045]);
      const _p$122 = "Pupil camera seated end stop";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$69, "name", _p$122);
      const _tmp$70 = v_optics_sleeve.val;
      const _p$123 = "Pupil image collection lens barrel";
      const _p$124 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.245);
      const _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0, _p$124]);
      const _p$125 = "z";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [v_monitor, _p$123, _tmp$71, _p$125, 0.29, 0.09]);
      const _tmp$72 = v_disc.val;
      const _p$126 = "glass";
      const _p$127 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.245);
      const _p$128 = "z";
      const v_condenser = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$72, [v_monitor, _p$126, 0, 0, _p$127, 0.552, 0.027, _p$128]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_condenser, "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lens_glass, "material"));
      const _tmp$73 = v_optics_sleeve.val;
      const _p$129 = "Pupil image relay barrel";
      const _p$130 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
      const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0, _p$130]);
      const _p$131 = "z";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [v_monitor, _p$129, _tmp$74, _p$131, 0.171, 0.225]);
      const _p$132 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.115);
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$132, 0.039]));
      const _bind$20 = _bind$19.len;
      const _bind$21 = _bind$19.buf;
      let _tmp$75 = 0;
      while (true) {
        const _ = _tmp$75;
        if (_ < _bind$20) {
          const item_68370 = _bind$21[_];
          const _tmp$76 = v_disc.val;
          const _p$133 = "glass";
          const _p$134 = "z";
          const v_glass = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [v_monitor, _p$133, 0, 0, item_68370, 0.282, 0.021, _p$134]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_glass, "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lens_glass, "material"));
          _tmp$75 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$76 = v_box.val;
      const _p$133 = "frame";
      const _p$134 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.193);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [v_monitor, _p$133, 0, _p$134, 0.156, 0.415, 0.067, 0.449]);
      const _tmp$77 = v_box.val;
      const _p$135 = "steel";
      const _p$136 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.127);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [v_monitor, _p$135, 0, _p$136, 0.156, 0.406, 0.087, 0.118]);
      const _tmp$78 = v_box.val;
      const _p$137 = "circuit";
      const v_monitor_sensor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [v_monitor, _p$137, 0, 0, 0.256, 0.311, 0.255, 0.043]);
      const _p$138 = "Pupil image sensor board";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_monitor_sensor, "name", _p$138);
      const _tmp$79 = v_box.val;
      const _p$139 = "chip";
      const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [v_monitor, _p$139, 0, 0, 0.229, 0.164, 0.12, 0.013]);
      const _p$140 = "Pupil image sensor active surface";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$80, "name", _p$140);
      const _p$141 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.139);
      const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$141, 0.139]));
      const _bind$23 = _bind$22.len;
      const _bind$24 = _bind$22.buf;
      let _tmp$81 = 0;
      while (true) {
        const _ = _tmp$81;
        if (_ < _bind$23) {
          const item_68845 = _bind$24[_];
          const _tmp$82 = v_disc.val;
          const _p$142 = "steel";
          const _p$143 = "z";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [v_monitor, _p$142, item_68845, 0.094, 0.224, 0.036, 0.045, _p$143]);
          _tmp$81 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$82 = v_box.val;
      const _p$142 = "black";
      const _p$143 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.068);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [v_monitor, _p$142, 0.117, _p$143, 0.288, 0.09, 0.071, 0.042]);
      const _tmp$83 = v_line.val;
      const _p$144 = "cable";
      const _p$145 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.068);
      const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge4list([0.117, _p$145, 0.305]);
      const _p$146 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.068);
      const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge4list([0.278, _p$146, 0.368]);
      const _p$147 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.201);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [v_monitor, _p$144, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$84, _tmp$85, _M0FP36vectie14moontown_2dweb6bridge4list([0.351, _p$147, 0.363])]), 0.035]);
      const _tmp$86 = v_box.val;
      const _p$148 = "dark";
      const _p$149 = _M0FP36vectie14moontown_2dweb6bridge6number(v_monitor_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.201);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [v_node, _p$148, 0.381, _p$149, 0.713, 0.095, 0.093, 0.115]);
      const _tmp$87 = v_line.val;
      const _p$150 = "cable";
      const _p$151 = _M0FP36vectie14moontown_2dweb6bridge6number(v_monitor_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.201);
      const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge4list([0.422, _p$151, 0.713]);
      const _p$152 = _M0FP36vectie14moontown_2dweb6bridge6number(v_monitor_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.201);
      const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge4list([0.618, _p$152, 0.713]);
      const _tmp$90 = _M0FP36vectie14moontown_2dweb6bridge4list([0.618, 0.3, 0.44]);
      const _p$153 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.216);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$87, [v_node, _p$150, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$88, _tmp$89, _tmp$90, _M0FP36vectie14moontown_2dweb6bridge4list([1.03, 0.51, _p$153])]), 0.037]);
      const v_traces = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
      const v_target = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_raster_mark.val, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0.5, 0])])]), "toArray", []);
      const _p$154 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const v_pupil_y = _p$154;
      const _p$155 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
      const _p$156 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.225);
      const v_source = _M0FP36vectie14moontown_2dweb6bridge4list([_p$155, _p$156, 0]);
      const _tmp$91 = v_span.val;
      const _p$157 = "steel";
      const _p$158 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
      const _p$159 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.225);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$91, [v_node, _p$157, _M0FP36vectie14moontown_2dweb6bridge4list([_p$158, _p$159, 0]), v_source, 0.115]);
      const v_inlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
      const _p$160 = "Metrology illumination relay cartridge";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_inlet, "name", _p$160);
      const _p$161 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.345);
      const _p$162 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.168);
      const v_relay_centers = _M0FP36vectie14moontown_2dweb6bridge4list([_p$161, _p$162]);
      const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_relay_centers, "entries", []));
      const _bind$26 = _bind$25.len;
      const _bind$27 = _bind$25.buf;
      let _tmp$92 = 0;
      while (true) {
        const _ = _tmp$92;
        if (_ < _bind$26) {
          const item_69687 = _bind$27[_];
          const v_i$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_69687, "0");
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_69687, "1");
          const _tmp$93 = v_optics_sleeve.val;
          const _p$163 = `Metrology illumination lens cell ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1))}`;
          const _p$164 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.225);
          const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _p$164, 0]);
          const _p$165 = "x";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$93, [v_inlet, _p$163, _tmp$94, _p$165, 0.084, 0.065]);
          const _tmp$95 = v_disc.val;
          const _p$166 = "glass";
          const _p$167 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.225);
          const _p$168 = "x";
          const v_glass = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$95, [v_inlet, _p$166, v_x, _p$167, 0, 0.143, 0.017, _p$168]);
          const _p$169 = `Metrology illumination relay lens ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1))}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_glass, "name", _p$169);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_glass, "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lens_glass, "material"));
          const _tmp$96 = v_box.val;
          const _p$170 = "steel";
          const _p$171 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.339);
          const _p$172 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.022);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$96, [v_inlet, _p$170, v_x, _p$171, _p$172, 0.084, 0.087, 0.105]);
          _tmp$92 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$93 = v_box.val;
      const _p$163 = "frame";
      const _p$164 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _p$165 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.388);
      const _p$166 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.027);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$93, [v_inlet, _p$163, _p$164, _p$165, _p$166, 0.31, 0.028, 0.122]);
      const v_illumination_rays = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_traces]);
      const _p$167 = "Metrology illumination through both relay lenses";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_illumination_rays, "name", _p$167);
      const _tmp$94 = v_line.val;
      const _p$168 = "laser";
      const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge4list([v_source]);
      const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _p$169 = (v_x) => {
        const _p$170 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.225);
        return _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _p$170, 0]);
      };
      const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$96, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_relay_centers, "map", [_p$169])]);
      const _p$170 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.225);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$94, [v_illumination_rays, _p$168, _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$95, _tmp$97, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, _p$170, 0])])])), 0.022]);
      const _tmp$98 = v_span.val;
      const _p$171 = "laser";
      const _p$172 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.225);
      const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$98, [v_traces, _p$171, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$172, 0]), v_target, 0.022]);
      const _p$173 = "Dark-field incident at wafer";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$99, "name", _p$173);
      const _tmp$100 = v_span.val;
      const _p$174 = "light";
      const v_zero_order = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$100, [v_traces, _p$174, v_target, _M0FP36vectie14moontown_2dweb6bridge4list([0, v_pupil_y, 0]), 0.027]);
      const _p$175 = "Zero-order ray to stop";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_zero_order, "name", _p$175);
      const _p$176 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$176, 1]);
      const _p$177 = (v_side) => {
        const _p$178 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
        const v_entrance = _M0FP36vectie14moontown_2dweb6bridge4list([_p$178, v_pupil_y, 0]);
        const v_incoming = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_traces, 0, 0, 0]);
        const _tmp$102 = v_line.val;
        const _p$179 = "light";
        const _p$180 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.091);
        const _p$181 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.313);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$102, [v_incoming, _p$179, _M0FP36vectie14moontown_2dweb6bridge4list([v_target, _M0FP36vectie14moontown_2dweb6bridge4list([_p$180, _p$181, 0]), v_entrance]), 0.026]);
        const v_outgoing = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_traces, 0, 0, 0]);
        let _tmp$103;
        const _p$182 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$182)) {
          const _p$183 = "Negative order transmitted";
          _tmp$103 = _p$183;
        } else {
          const _p$183 = "Positive order transmitted";
          _tmp$103 = _p$183;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_outgoing, "name", _tmp$103);
        const _tmp$104 = v_line.val;
        const _p$183 = "light";
        const _p$184 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.115);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [v_outgoing, _p$183, _M0FP36vectie14moontown_2dweb6bridge4list([v_entrance, _M0FP36vectie14moontown_2dweb6bridge4list([_p$184, 0.16, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.39, 0])]), 0.026]);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "incoming", _1: v_incoming }, { _0: "outgoing", _1: v_outgoing }], 2));
      };
      const v_signals = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$101, "map", [_p$177]);
      const _tmp$102 = v_span.val;
      const _p$178 = "light";
      const v_camera_ray = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$102, [v_traces, _p$178, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.39, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0.4775, 0.39, 0]), 0.03]);
      const _p$179 = "Selected beam to camera";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_camera_ray, "name", _p$179);
      const v_monitor_rays = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_traces]);
      const _p$180 = "Zero and first orders to pupil image detector";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_monitor_rays, "name", _p$180);
      const _p$181 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset) - _M0FP36vectie14moontown_2dweb6bridge6number(0.091);
      const _p$182 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$181) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_pupil_y, 0.313));
      const v_receive_slope = _p$182;
      const _p$183 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_monitor_y, 0.313)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_receive_slope);
      const v_split_x = _M0FP36vectie14moontown_2dweb6bridge3add(0.091, _p$183);
      const _p$184 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$184, 0, 1]));
      const _bind$29 = _bind$28.len;
      const _bind$30 = _bind$28.buf;
      let _tmp$103 = 0;
      while (true) {
        const _ = _tmp$103;
        if (_ < _bind$29) {
          const item_71346 = _bind$30[_];
          const _tmp$104 = v_line.val;
          let _tmp$105;
          const _p$185 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_71346, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$185)) {
            const _p$186 = "read";
            _tmp$105 = _p$186;
          } else {
            const _p$186 = "light";
            _tmp$105 = _p$186;
          }
          const _tmp$106 = _tmp$105;
          const _p$186 = _M0FP36vectie14moontown_2dweb6bridge6number(item_71346) * _M0FP36vectie14moontown_2dweb6bridge6number(v_split_x);
          const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$186, v_monitor_y, 0]);
          const _tmp$108 = _M0FP36vectie14moontown_2dweb6bridge6number(item_71346);
          const _p$187 = _M0FP36vectie14moontown_2dweb6bridge6number(0.105) * _M0FP36vectie14moontown_2dweb6bridge6number(v_receive_slope);
          const _p$188 = _tmp$108 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_split_x, _p$187));
          const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$188, v_monitor_y, 0.105]);
          const _p$189 = _M0FP36vectie14moontown_2dweb6bridge6number(item_71346) * _M0FP36vectie14moontown_2dweb6bridge6number(0.113);
          const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$189, v_monitor_y, 0.235]);
          const _p$190 = _M0FP36vectie14moontown_2dweb6bridge6number(item_71346) * _M0FP36vectie14moontown_2dweb6bridge6number(0.078);
          const _tmp$111 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$190, v_monitor_y, 0.389]);
          const _p$191 = _M0FP36vectie14moontown_2dweb6bridge6number(item_71346) * _M0FP36vectie14moontown_2dweb6bridge6number(0.048);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [v_monitor_rays, _tmp$106, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$107, _tmp$109, _tmp$110, _tmp$111, _M0FP36vectie14moontown_2dweb6bridge4list([_p$191, v_monitor_y, 0.573])]), 0.017]);
          _tmp$103 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$185 = (v_mounted, v_selected, v_mode) => {
        const _p$186 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_showing_autofocus.val);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "visible", _p$186);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
          const _p$187 = "run";
          const _p$188 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$187);
          return _p$188;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_focus_tower, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_focus_tower, "position"), "y"), 0.47));
        }
        const _tmp$104 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_camera, "position");
        const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const _p$187 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted);
        const _p$188 = _tmp$105 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$187);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$104, "x", _M0FP36vectie14moontown_2dweb6bridge3add(0.77, _p$188));
        const _tmp$106 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_monitor, "position");
        const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
        const _p$189 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted);
        const _p$190 = _tmp$107 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$189);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$106, "z", _M0FP36vectie14moontown_2dweb6bridge3add(0.35, _p$190));
        const _tmp$108 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_objective_barrel, "position");
        const _p$191 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.312);
        const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$191);
        const _tmp$110 = _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _p$192 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted);
        const _p$193 = _tmp$110 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$192);
        const _p$194 = _tmp$109 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$193);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$108, "y", _p$194);
        const _tmp$111 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_inlet, "position");
        const _p$195 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
        const _tmp$112 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$195);
        const _p$196 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted);
        const _p$197 = _tmp$112 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$196);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$111, "x", _p$197);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$104 = { _0: "mount", _1: _p$185 };
      const _p$186 = (v_p) => {
        const _p$187 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.12, ">");
        const v_illuminated = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$187, () => {
          const _p$188 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.94, "<");
          return _p$188;
        });
        _M0FP36vectie14moontown_2dweb6bridge3put(v_traces, "visible", v_illuminated);
        const _tmp$105 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_selector, "rotation");
        const _p$188 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_p, 0.38, 0.65]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$105, "y", _p$188);
        const _p$189 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
        const _p$190 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$189) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_selector, "rotation"), "y")]));
        const v_aperture_x = _p$190;
        const _p$191 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_selector, "rotation"), "y")]));
        const v_aperture_z = _p$191;
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_signals, "entries", []));
        const _bind$32 = _bind$31.len;
        const _bind$33 = _bind$31.buf;
        let _tmp$106 = 0;
        while (true) {
          const _ = _tmp$106;
          if (_ < _bind$32) {
            const item_72270 = _bind$33[_];
            const v_i$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_72270, "0");
            const group_72284 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_72270, "1");
            const v_incoming = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_72284, "incoming");
            const v_outgoing = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_72284, "outgoing");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_incoming, "visible", v_illuminated);
            let v_order_x;
            const _p$192 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i$2, 0);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$192)) {
              const _p$193 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
              v_order_x = _p$193;
            } else {
              v_order_x = v_offset;
            }
            _M0FP36vectie14moontown_2dweb6bridge3put(v_outgoing, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_illuminated, () => {
              const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$193 = _M0FP36vectie14moontown_2dweb6bridge6number(v_order_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_aperture_x);
              const _tmp$108 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$107, "hypot", [_p$193, v_aperture_z]);
              const _p$194 = _M0FP36vectie14moontown_2dweb6bridge6number(v_hole_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(0.016);
              const _p$195 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$108, _p$194, "<");
              return _p$195;
            }));
            _tmp$106 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_zero_order, "visible", v_illuminated);
        const _p$192 = (arg_0) => {
          const v_outgoing = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "outgoing");
          return _M0FP36vectie14moontown_2dweb18equipment__support8required(v_outgoing, "visible");
        };
        _M0FP36vectie14moontown_2dweb6bridge3put(v_camera_ray, "visible", _M0FP36vectie14moontown_2dweb6bridge4call(v_signals, "some", [_p$192]));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_readout, "visible", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_camera_ray, "visible"));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$104, { _0: "run", _1: _p$186 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$25, _p$26, _tmp$15, _tmp$16, _p$27, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [2.8, 2.1, 5])]);
    const _p$28 = "晶圆传片与定位夹";
    const _p$29 = "转臂托着晶圆摆入，伸叉对准量测台，放片后退出。";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.82);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 1.26, 0.58]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.62, 1.03]);
    const _p$32 = (v_node) => {
      const _p$33 = "Metrology transfer arm assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$33);
      const _tmp$19 = v_box.val;
      const _p$34 = "dark";
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.41);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_node, _p$34, 0, _p$35, 0, 0.76, 0.28, 1.13]);
      const _tmp$20 = v_flange.val;
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const _p$37 = "y";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_node, 0, _p$36, 0.18, 0.43, _p$37]);
      const _tmp$21 = v_guide.val;
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.35);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_node, 0, _p$38, _p$39, 0.69, true]);
      const _tmp$22 = v_group.val;
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const v_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_node, 0, _p$40, 0.18]);
      const _tmp$23 = v_disc.val;
      const _p$41 = "green";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_arm, _p$41, 0, 0.07, 0, 0.31, 0.23]);
      const _tmp$24 = v_box.val;
      const _p$42 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_arm, _p$42, 0.37, 0.18, 0, 0.88, 0.1, 0.16]);
      const v_fork = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_arm, 0.82, 0.2, 0]);
      const _p$43 = "Metrology transfer fork";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_fork, "name", _p$43);
      v_transfer_fork.val = v_fork;
      v_transfer_fork.val;
      const _tmp$25 = v_box.val;
      const _p$44 = "frame";
      const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
      const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_fork, _p$44, _p$45, _p$46, 0, 1.08, 0.06, 0.14]);
      const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 0.18]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$26 = 0;
      while (true) {
        const _ = _tmp$26;
        if (_ < _bind$5) {
          const item_73296 = _bind$6[_];
          const _tmp$27 = v_box.val;
          const _p$48 = "steel";
          const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.03);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_fork, _p$48, _p$49, 0, item_73296, 0.46, 0.067, 0.085]);
          _tmp$26 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_local_rotation = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Quaternion"), []);
      const _p$48 = (v_frame, v_point, v_orientation) => {
        const v_local = _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_point, "clone", [])]);
        const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "position");
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_local, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.237);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "y", _p$49);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation");
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_local, "z"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "y", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "atan2", [_p$50, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_local, "x")]));
        const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_local, "x");
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_local, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "x", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "hypot", [_tmp$32, _p$51]));
        const _p$52 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_frame);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame, "parent"), v_fork);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_fork, "add", [v_frame]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame, "position"), "set", [0, 0.037, 0]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame, "quaternion"), "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb17equipment__shapes32dispatch__get__world__quaternion(v_fork, "getWorldQuaternion", [v_local_rotation]), "invert", [])]), "multiply", [v_orientation]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_pick_up.val = _p$48;
      v_pick_up.val;
      const _p$49 = () => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_raster_seat.val, "add", [v_raster_wafer.val]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_raster_wafer.val, "position"), "set", [0, 0.245, 0]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$27 = { _0: "mount", _1: _p$49 };
      const _p$50 = (v_p) => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_raster_seat.val, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_target, "set", [0, 0.245, 0])])]);
        const group_74112 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_74112, "smoothstep");
        const v_lerp = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_74112, "lerp");
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "z"));
        const v_angle = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "atan2", [_p$51, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "x")]);
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.05, 0.2])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.65, 0.74]));
        const v_raised = _p$52;
        const v_arrived = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.2, 0.48]);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.48, 0.63])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.81, 0.99]));
        const v_extend = _p$53;
        const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation");
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_angle) - _M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp, [_p$54, v_angle, v_arrived]));
        const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "position");
        const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.237);
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp, [_p$55, _p$56, v_arrived]);
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(0.12) * _M0FP36vectie14moontown_2dweb6bridge6number(v_raised);
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$31, _p$57));
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(0.065) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.75, 0.81]));
        const _p$59 = _tmp$32 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$58);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "y", _p$59);
        const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "x");
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "x", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp, [0.82, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "hypot", [_tmp$35, _p$60]), v_extend]));
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$61, () => {
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.75, "<");
          return _p$62;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_fork, "add", [v_raster_wafer.val]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_raster_wafer.val, "position"), "set", [0, 0.037, 0]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$27, { _0: "run", _1: _p$50 }], 2));
    };
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.62, 2.13, 5.1]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.91);
    const v_transfer_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$28, _p$29, _tmp$17, _tmp$18, _p$32, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 1.53, 0.48])]);
    const _p$34 = "晶圆预对准与缺口检测";
    const _p$35 = "真空卡盘带着晶圆转一圈。边缘遮光量用于计算圆心和缺口，随后转台与两轴滑台对准取片位置。";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.67);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 1.06, _p$37]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 0.61, 0.61]);
    const _p$39 = (v_node) => {
      const _p$40 = "Metrology wafer prealigner assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$40);
      v_prealigner.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer_prealigner.val, [v_node]);
      v_prealigner.val;
      const object_74966 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_74966, v_prealigner.val]);
      const _p$41 = (_v__, v_selected, v_mode) => {
        const _p$42 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
          const _p$43 = "run";
          const _p$44 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$43);
          return _p$44;
        }));
        _M0FP36vectie14moontown_2dweb6bridge3put(v_transfer_arm, "visible", _p$42);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge3put(object_74966, "mount", _p$41);
      return object_74966;
    };
    const _tmp$22 = v_vector.val;
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.55);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$34, _p$35, _tmp$20, _tmp$21, _p$39, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_p$40, 1.86, 3.48])]);
    const _p$41 = "同片进站与多点套刻核验";
    const _p$42 = "同一缺口参考片经过对准、取片和送台。对每个位置的正负偏置光栅分别读衍射，恢复参考片的套刻偏移。";
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 1.52, 0.34]);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([0.12, 0.36, 0.32]);
    const _p$43 = (v_node) => {
      const v_wafer$2 = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      v_wafer$2.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_prealigner.val, "wafer");
      const v_targets = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_wafer$2.val]);
      const v_seat = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_raster_seat.val, 0, 0.245, 0]);
      const _p$44 = "Metrology post-alignment seating datum";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_seat, "name", _p$44);
      const v_pitch = 0.055;
      const v_bias = 0.0075;
      const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, _p$46, 0.0028]);
      const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.178);
      const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0032);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _M0FP36vectie14moontown_2dweb6bridge4list([0.247, _p$47, _p$48]), _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 0.3, 0.0041])]);
      const _p$49 = (arg_0, v_i) => {
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        const v_certified = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "2");
        const v_site = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_targets, v_x, v_y, 0.036]);
        const _p$50 = `Metrology reference site ${_M0FP36vectie14moontown_2dweb6bridge4text(v_i)}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_site, "name", _p$50);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_site, "userData"), "certified", v_certified);
        const _tmp$27 = v_box.val;
        const _p$51 = "dark";
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.003);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_site, _p$51, 0, 0, _p$52, 0.27, 0.126, 0.006]);
        const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, 1]);
        const _p$54 = (v_order, v_k) => {
          const _tmp$29 = v_group.val;
          const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_order) * _M0FP36vectie14moontown_2dweb6bridge6number(0.066);
          const v_cell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_site, _p$55, 0, 0]);
          const v_lower = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_cell]);
          const _tmp$30 = v_group.val;
          const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_order) * _M0FP36vectie14moontown_2dweb6bridge6number(v_bias);
          const v_upper = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_cell, _M0FP36vectie14moontown_2dweb6bridge3add(v_certified, _p$56), 0, 0]);
          const _p$57 = `Metrology grating ${_M0FP36vectie14moontown_2dweb6bridge4text(v_i)} ${_M0FP36vectie14moontown_2dweb6bridge4text(v_k)}`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_upper, "name", _p$57);
          const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.038);
          const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.011);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$58, _p$59, 0.016, 0.043]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$31 = 0;
          while (true) {
            const _ = _tmp$31;
            if (_ < _bind$5) {
              const item_75956 = _bind$6[_];
              const _tmp$32 = v_box.val;
              const _p$60 = "read";
              const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_lower, _p$60, item_75956, _p$61, 0.001, 0.008, 0.062, 0.006]);
              const _tmp$33 = v_box.val;
              const _p$62 = "warm";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_upper, _p$62, item_75956, 0.016, 0.007, 0.009, 0.061, 0.007]);
              _tmp$31 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "lower", _1: v_lower }, { _0: "upper", _1: v_upper }], 2));
        };
        const v_cells = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "map", [_p$54]);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "site", _1: v_site }, { _0: "cells", _1: v_cells }], 2));
      };
      const v_sites = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "map", [_p$49]);
      const v_detector = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0.765, 0.82, 0.055]);
      const _p$50 = "Metrology reference grating detector";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_detector, "name", _p$50);
      const _tmp$27 = v_box.val;
      const _p$51 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_detector, _p$51, 0, 0, 0, 0.28, 0.16, 0.22]);
      const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$52, 1]);
      const _p$53 = (v_side) => {
        const _tmp$29 = v_box.val;
        let _tmp$30;
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
          const _p$55 = "laser";
          _tmp$30 = _p$55;
        } else {
          const _p$55 = "read";
          _tmp$30 = _p$55;
        }
        const _tmp$31 = _tmp$30;
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.058);
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_detector, _tmp$31, _p$55, 0, 0.118, 0.043, 0.11, 0.012]);
      };
      const v_bars = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "map", [_p$53]);
      const _tmp$29 = v_span.val;
      const _p$54 = "light";
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.5, 0]);
      const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const v_illumination = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_node, _p$54, _tmp$30, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$55, 0]), 0.024]);
      const _p$56 = "Dark-field shared objective";
      const v_objective = _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "getObjectByName", [_p$56]);
      const _tmp$31 = v_group.val;
      const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const v_spot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_node, 0, _p$57, 0]);
      const _p$58 = "Metrology reference exposure spot";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_spot, "name", _p$58);
      const _tmp$32 = v_disc.val;
      const _p$59 = "pulse";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_spot, _p$59, 0, 0, 0, 0.052, 0.01]);
      const v_start = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_end = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_park = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_orientation = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Quaternion"), []);
      const v_local_rotation = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Quaternion"), []);
      const v_matrix_point = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const group_76967 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
      const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_76967, "smoothstep");
      _M0FP36vectie14moontown_2dweb18equipment__support8required(group_76967, "lerp");
      const v_active = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$60 = (_v__, v_selected, v_mode) => {
        v_active.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
          const _p$61 = "run";
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$61);
          return _p$62;
        });
        v_active.val;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_targets, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_detector, "visible", v_active.val));
        const _tmp$33 = v_raster_wafer.val;
        const _p$61 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "visible", _p$61);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$33 = { _0: "mount", _1: _p$60 };
      const _p$61 = (v_p) => {
        const v_site = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_illumination, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_spot, "visible", false));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_illumination, "position"), "y", 0.15);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_illumination, "scale"), "y", 0.7);
        const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spot, "position");
        const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$34, "y", _p$62);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_bars);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$35 = 0;
        while (true) {
          const _ = _tmp$35;
          if (_ < _bind$5) {
            const item_77395 = _bind$6[_];
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_77395, "scale"), "y", 0.11);
            _tmp$35 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_detector, "userData");
        const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$36, "site", _p$63);
        const _p$64 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$64)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_prealigner.val, "run", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0, 0.32])]);
        const _p$65 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.34, ">=");
        const v_arriving = _p$65;
        const _p$66 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.75, ">=");
        const v_seated = _p$66;
        const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.34, 0.47])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.64, 0.75]));
        const _p$68 = _tmp$37 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$67);
        const v_height = _p$68;
        _M0FP36vectie14moontown_2dweb6bridge4call(v_wafer$2.val, "getWorldPosition", [v_start]);
        _M0FP36vectie14moontown_2dweb17equipment__shapes32dispatch__get__world__quaternion(v_wafer$2.val, "getWorldQuaternion", [v_orientation]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_raster_seat.val, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_end, "set", [0, 0.245, 0])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_transfer_fork.val, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_park, "set", [0, 0.037, 0])]);
        const _p$69 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.29, ">=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$69, () => {
          const _p$70 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_arriving);
          return _p$70;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_path, "copy", [v_park]), "lerp", [v_start, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.29, 0.34])]);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pick_up.val, [_M0FP36vectie14moontown_2dweb6bridge11null__value, v_path]);
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_arriving, () => {
          const _p$70 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_seated);
          return _p$70;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_path, "copy", [v_start]), "lerp", [v_end, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.47, 0.64])]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_path, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, "y"), v_height));
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pick_up.val, [v_wafer$2.val, v_path, v_orientation]);
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_seated)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_raster_seat.val, "add", [v_wafer$2.val]);
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer$2.val, "position"), "set", [0, 0.245, 0]);
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer$2.val, "quaternion"), "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb17equipment__shapes32dispatch__get__world__quaternion(v_raster_seat.val, "getWorldQuaternion", [v_local_rotation]), "invert", [])]), "multiply", [v_orientation]);
            const _p$70 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.79, "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$70)) {
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_path, "copy", [v_end]), "lerp", [v_park, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.75, 0.79])]);
              const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, "y"));
              const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
              const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
              const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.75, 0.79]));
              const _p$72 = _tmp$39 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "sin", [_p$71]));
              const _p$73 = _tmp$38 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$72);
              _M0FP36vectie14moontown_2dweb6bridge3put(v_path, "y", _p$73);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pick_up.val, [_M0FP36vectie14moontown_2dweb6bridge11null__value, v_path]);
            }
          }
        }
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.79, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$70)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) - _M0FP36vectie14moontown_2dweb6bridge6number(0.79);
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$71) * _M0FP36vectie14moontown_2dweb6bridge6number(13);
        const v_scan = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "clamp", [_p$72, 0, 2.5]);
        const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_scan]);
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sites, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_i = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "min", [_tmp$40, _p$73]);
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sites, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_next = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sites, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "min", [_tmp$42, _p$74]))), "site");
        const group_78781 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sites, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
        v_site.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_78781, "site");
        const v_cells = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_78781, "cells");
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "copy", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_site.val, "position")]);
        const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_next, "position");
        const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan) - _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "lerp", [_tmp$44, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [_p$75, 0.4, 1])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_wafer$2.val, "localToWorld", [v_path])]);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_raster_axes.val, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(0.06) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, "x"));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "move", [_p$76]);
        const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_raster_axes.val, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(0.34) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, "z"));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "move", [_p$77]);
        const v_target_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_site.val, "getWorldPosition", [v_matrix_point])]), "y");
        const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        const v_emitter_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_objective, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_matrix_point, "set", [0, _p$78, 0])])]), "y");
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spot, "position"), "y", v_target_y);
        const _tmp$47 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_illumination, "scale");
        const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_emitter_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_target_y);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$47, "y", _p$79);
        const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_illumination, "position");
        const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_emitter_y, v_target_y)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "y", _p$80);
        const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan) - _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$81, 0.43, "<");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_spot, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_illumination, "visible", _p$82));
        const _p$83 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spot, "visible"));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$83)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$84 = (arg_0) => {
          const v_lower = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "lower");
          const v_upper = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "upper");
          const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
          const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper, "position"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lower, "position"), "x"));
          const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$85) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$86) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$87) / _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
          const _p$89 = _tmp$49 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "sin", [_p$88]));
          return _p$89;
        };
        const v_readings = _M0FP36vectie14moontown_2dweb6bridge4call(v_cells, "map", [_p$84]);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_bars, "entries", []));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$49 = 0;
        while (true) {
          const _ = _tmp$49;
          if (_ < _bind$8) {
            const item_79550 = _bind$9[_];
            const v_k = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_79550, "0");
            const v_bar = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_79550, "1");
            const _tmp$50 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bar, "scale");
            const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
            const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_readings, _M0FP36vectie14moontown_2dweb6bridge4text(v_k)));
            const _p$86 = _tmp$51 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.55, _p$85));
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$50, "y", _p$86);
            _tmp$49 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_detector, "userData"), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "site", _1: v_i }, { _0: "readings", _1: v_readings }, { _0: "pitch", _1: v_pitch }, { _0: "bias", _1: v_bias }], 4))]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$33, { _0: "run", _1: _p$61 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$41, _p$42, _tmp$23, _tmp$24, _p$43, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [1.7, 1.86, 5.7])]);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_result, []);
  };
  v_metrology.val = _p$3;
  const _p$4 = (v_node) => {
    const group_79803 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
    const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_79803, "smoothstep");
    const v_lerp = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_79803, "lerp");
    const _tmp = v_group.val;
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
    const v_dock = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_node, _p$5, _p$6, 0]);
    const _p$7 = "FOUP docking shuttle";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_dock, "name", _p$7);
    const _tmp$2 = v_guide.val;
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.74);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_node, _p$8, _p$9, 0, 1.38]);
    const _tmp$3 = v_box.val;
    const _p$10 = "frame";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_dock, _p$10, _p$11, 0, 0, 1.28, 0.115, 1.09]);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, 0]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.94);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14]);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.94);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _tmp$5, _M0FP36vectie14moontown_2dweb6bridge4list([_p$15, 0.33])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const item_80001 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_80001, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_80001, "1");
        const _tmp$7 = v_disc.val;
        const _p$16 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_dock, _p$16, v_x, 0.075, v_z, 0.089, 0.051]);
        const _tmp$8 = v_disc.val;
        const _p$17 = "warm";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_dock, _p$17, v_x, 0.103, v_z, 0.063, 0.021]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_pod = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_dock, 0, 0.47, 0]);
    const _p$16 = "Sectioned FOUP carrier";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pod, "name", _p$16);
    const _tmp$7 = v_box.val;
    const _p$17 = "green";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.367);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_pod, _p$17, _p$18, _p$19, 0, 1.16, 0.068, 1.08]);
    const _tmp$8 = v_box.val;
    const _p$20 = "green";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.17);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_pod, _p$20, _p$21, 0.125, 0, 0.082, 1.04, 1.08]);
    const _tmp$9 = v_box.val;
    const _p$22 = "green";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.515);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_pod, _p$22, _p$23, 0.126, _p$24, 1.16, 1.04, 0.084]);
    const _tmp$10 = v_box.val;
    const _p$25 = "green";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_pod, _p$25, _p$26, 0.615, _p$27, 1.19, 0.058, 0.76]);
    const _tmp$11 = v_box.val;
    const _p$28 = "steel";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_pod, _p$28, _p$29, 0.668, _p$30, 0.37, 0.048, 0.34]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.491);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.491]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$5) {
        const item_80467 = _bind$6[_];
        const _tmp$13 = v_box.val;
        const _p$32 = "dark";
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_pod, _p$32, _p$33, 0.132, item_80467, 0.106, 0.996, 0.089]);
        const _tmp$14 = v_box.val;
        const _p$34 = "green";
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.295);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_pod, _p$34, _p$35, _p$36, item_80467, 0.98, 0.094, 0.052]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_slot = 0.167;
    const v_wafer_diameter = 0.862;
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_wafer_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.775);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) / _M0FP36vectie14moontown_2dweb6bridge6number(300);
    const v_wafer_thickness = _p$33;
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.013);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_wafer_thickness) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_wafer_center = _M0FP36vectie14moontown_2dweb6bridge3add(_p$34, _p$35);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.242);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.106);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37, 0.03, v_slot, 0.304, 0.44]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$8) {
        const item_80749 = _bind$9[_];
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.389);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 0.389]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$14 = 0;
        while (true) {
          const _$2 = _tmp$14;
          if (_$2 < _bind$11) {
            const item_80804 = _bind$12[_$2];
            const _tmp$15 = v_box.val;
            const _p$39 = "dark";
            const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(item_80749) - _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_pod, _p$39, _p$40, _p$41, item_80804, 0.93, 0.044, 0.102]);
            _tmp$14 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$39 = !_M0FP36vectie14moontown_2dweb6bridge5equal(item_80749, v_slot);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
          const _tmp$15 = v_disc.val;
          const _p$40 = "wafer";
          const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_pod, _p$40, _p$41, _M0FP36vectie14moontown_2dweb6bridge3add(item_80749, v_wafer_center), 0, v_wafer_diameter, v_wafer_thickness]);
        }
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = v_group.val;
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.94);
    const v_payload = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_node, _p$38, v_slot, 0]);
    const _p$39 = "Tracked FOUP slot wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_payload, "name", _p$39);
    const _tmp$15 = v_disc.val;
    const _p$40 = "wafer";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_payload, _p$40, 0, v_wafer_center, 0, v_wafer_diameter, v_wafer_thickness]);
    const _p$41 = "Prexa 300 mm silicon wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "name", _p$41);
    const _tmp$17 = v_box.val;
    const _p$42 = "chip";
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_wafer_thickness) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_payload, _p$42, _p$43, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_wafer_center, _p$44), 0.004), 0.29, 0.047, 0.008, 0.033]);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.578);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$45, 0.578]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$18 = 0;
    while (true) {
      const _ = _tmp$18;
      if (_ < _bind$11) {
        const item_81247 = _bind$12[_];
        const _tmp$19 = v_box.val;
        const _p$46 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_node, _p$46, 0.145, 0.141, item_81247, 0.18, 1.15, 0.115]);
        const _tmp$20 = v_box.val;
        const _p$47 = "dark";
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_node, _p$47, 0.149, _p$48, item_81247, 0.195, 0.87, 0.1]);
        const _tmp$21 = v_disc.val;
        const _p$49 = "steel";
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_node, _p$49, 0.46, _p$50, item_81247, 0.068, 1.01]);
        _tmp$18 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$19 = v_box.val;
    const _p$46 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_node, _p$46, 0.145, 0.712, 0, 0.187, 0.114, 1.24]);
    const _tmp$20 = v_box.val;
    const _p$47 = "frame";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.428);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_node, _p$47, 0.145, _p$48, 0, 0.18, 0.094, 1.24]);
    const _tmp$21 = v_box.val;
    const _p$49 = "dark";
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.045);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_node, _p$49, 0.46, _p$50, 0, 0.38, 0.14, 1.12]);
    const v_tool = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node, 0.095, 0.132, 0]);
    const _p$51 = "FIMS port door carriage";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tool, "name", _p$51);
    const _tmp$22 = v_box.val;
    const _p$52 = "glass";
    const v_door_window = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_tool, _p$52, 0, 0, 0, 0.082, 0.928, 0.91]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_door_window, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "glass"), "clone", []));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_door_window, "material"), "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_door_window, "material"), "opacity", 0.24);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_door_window, "material"), "depthWrite", false);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.423);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$53, 0.423]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$14) {
        const item_81879 = _bind$15[_];
        const _tmp$24 = v_box.val;
        const _p$54 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_tool, _p$54, 0, item_81879, 0, 0.084, 0.085, 0.91]);
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.422);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$54, 0, 0.422]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$24 = 0;
    while (true) {
      const _ = _tmp$24;
      if (_ < _bind$17) {
        const item_81950 = _bind$18[_];
        const _tmp$25 = v_box.val;
        const _p$55 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_tool, _p$55, 0, 0, item_81950, 0.083, 0.76, 0.065]);
        _tmp$24 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$25 = v_box.val;
    const _p$55 = "dark";
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_tool, _p$55, 0.075, _p$56, 0, 0.128, 0.163, 0.79]);
    const _tmp$26 = v_box.val;
    const _p$57 = "steel";
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_tool, _p$57, 0.16, _p$58, 0, 0.17, 0.092, 0.545]);
    const _tmp$27 = v_group.val;
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const v_door = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_node, _p$59, 0.132, 0]);
    const _p$60 = "Removable FOUP door";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_door, "name", _p$60);
    const _tmp$28 = v_box.val;
    const _p$61 = "green";
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_door, _p$61, _p$62, 0, 0, 0.068, 0.922, 0.905]);
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.449);
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$63, 0.449]));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$29 = 0;
    while (true) {
      const _ = _tmp$29;
      if (_ < _bind$20) {
        const item_82237 = _bind$21[_];
        const _tmp$30 = v_box.val;
        const _p$64 = "dark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_door, _p$64, 0.015, 0, item_82237, 0.04, 0.897, 0.033]);
        _tmp$29 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.449);
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$64, 0.449]));
    const _bind$23 = _bind$22.len;
    const _bind$24 = _bind$22.buf;
    let _tmp$30 = 0;
    while (true) {
      const _ = _tmp$30;
      if (_ < _bind$23) {
        const item_82311 = _bind$24[_];
        const _tmp$31 = v_box.val;
        const _p$65 = "dark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_door, _p$65, 0.015, item_82311, 0, 0.04, 0.033, 0.89]);
        _tmp$30 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_keys = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_cams = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_bolts = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.255);
    const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$65, 0.255]));
    const _bind$26 = _bind$25.len;
    const _bind$27 = _bind$25.buf;
    let _tmp$31 = 0;
    while (true) {
      const _ = _tmp$31;
      if (_ < _bind$26) {
        const item_82426 = _bind$27[_];
        const _tmp$32 = v_group.val;
        const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.054);
        const v_key = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_tool, _p$66, 0, item_82426]);
        const _p$67 = "FIMS latch key";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_key, "name", _p$67);
        const _tmp$33 = v_disc.val;
        const _p$68 = "steel";
        const _p$69 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_key, _p$68, 0.007, 0, 0, 0.09, 0.056, _p$69]);
        const _tmp$34 = v_box.val;
        const _p$70 = "warm";
        const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_key, _p$70, _p$71, 0, 0, 0.033, 0.125, 0.044]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_keys, "push", [v_key]);
        const v_cam = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_door, 0.022, 0, item_82426]);
        const _p$72 = "FOUP door latch cam";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_cam, "name", _p$72);
        const _tmp$35 = v_disc.val;
        const _p$73 = "warm";
        const _p$74 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_cam, _p$73, 0, 0, 0, 0.17, 0.036, _p$74]);
        const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.065);
        const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$75, 0.065]));
        const _bind$29 = _bind$28.len;
        const _bind$30 = _bind$28.buf;
        let _tmp$36 = 0;
        while (true) {
          const _$2 = _tmp$36;
          if (_$2 < _bind$29) {
            const item_82763 = _bind$30[_$2];
            const _tmp$37 = v_disc.val;
            const _p$76 = "steel";
            const _p$77 = "x";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_cam, _p$76, 0.022, item_82763, 0, 0.042, 0.024, _p$77]);
            _tmp$36 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_cams, "push", [v_cam]);
        const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$76, 1]));
        const _bind$32 = _bind$31.len;
        const _bind$33 = _bind$31.buf;
        let _tmp$37 = 0;
        while (true) {
          const _$2 = _tmp$37;
          if (_$2 < _bind$32) {
            const item_82859 = _bind$33[_$2];
            const _tmp$38 = v_box.val;
            const _p$77 = "frame";
            const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(item_82859) * _M0FP36vectie14moontown_2dweb6bridge6number(0.27);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_door, _p$77, 0.022, _p$78, item_82426, 0.061, 0.08, 0.102]);
            const v_bolt = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_door, 0.031, 0, item_82426]);
            const _p$79 = "FOUP sliding latch bolt";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_bolt, "name", _p$79);
            const _tmp$39 = v_box.val;
            const _p$80 = "steel";
            const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(item_82859) * _M0FP36vectie14moontown_2dweb6bridge6number(0.244);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_bolt, _p$80, 0, _p$81, 0, 0.052, 0.404, 0.042]);
            const _tmp$40 = v_box.val;
            const _p$82 = "warm";
            const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(item_82859) * _M0FP36vectie14moontown_2dweb6bridge6number(0.457);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_bolt, _p$82, 0, _p$83, 0, 0.053, 0.1, 0.08]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_bolts, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "bolt", _1: v_bolt }, { _0: "sign", _1: item_82859 }], 2))]);
            _tmp$37 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$31 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([0.31, _p$66]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, 0.32])]));
    const _bind$29 = _bind$28.len;
    const _bind$30 = _bind$28.buf;
    let _tmp$33 = 0;
    while (true) {
      const _ = _tmp$33;
      if (_ < _bind$29) {
        const item_83177 = _bind$30[_];
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_83177, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_83177, "1");
        const _tmp$34 = v_disc.val;
        const _p$68 = "black";
        const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.056);
        const _p$70 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_tool, _p$68, _p$69, v_y, v_z, 0.104, 0.045, _p$70]);
        _tmp$33 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_fork_home_x = 1.08;
    const _tmp$34 = v_group.val;
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot) - _M0FP36vectie14moontown_2dweb6bridge6number(0.091);
    const v_fork = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_node, v_fork_home_x, _p$68, 0]);
    const _p$69 = "Prober wafer transfer fork";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_fork, "name", _p$69);
    const _tmp$35 = v_box.val;
    const _p$70 = "frame";
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_fork, _p$70, 0.47, _p$71, 0, 0.26, 0.11, 0.34]);
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.218);
    const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$72, 0.218]));
    const _bind$32 = _bind$31.len;
    const _bind$33 = _bind$31.buf;
    let _tmp$36 = 0;
    while (true) {
      const _ = _tmp$36;
      if (_ < _bind$32) {
        const item_83433 = _bind$33[_];
        const _tmp$37 = v_box.val;
        const _p$73 = "steel";
        const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.023);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_fork, _p$73, 0.02, _p$74, item_83433, 0.91, 0.046, 0.082]);
        const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$75, 0.27]));
        const _bind$35 = _bind$34.len;
        const _bind$36 = _bind$34.buf;
        let _tmp$38 = 0;
        while (true) {
          const _$2 = _tmp$38;
          if (_$2 < _bind$35) {
            const item_83518 = _bind$36[_$2];
            const _tmp$39 = v_disc.val;
            const _p$76 = "warm";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_fork, _p$76, item_83518, 0, item_83433, 0.041, 0.013]);
            _tmp$38 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$36 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$37 = v_disc.val;
    const _p$73 = "dark";
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_fork, _p$73, 0.64, _p$74, 0, 0.235, 0.17]);
    const _tmp$38 = { _0: "fork", _1: v_fork };
    const _tmp$39 = { _0: "payload", _1: v_payload };
    const _p$75 = (v_p) => {
      const v_docked = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.028, 0.19]);
      const v_unlocked = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.22, 0.35]);
      const v_retract = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.37, 0.47]);
      const v_lower = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.49, 0.64]);
      const v_extend = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.65, 0.775]);
      const v_raised = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.778, 0.834]);
      const v_withdraw = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.84, 0.927]);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dock, "position");
      const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$76);
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_docked);
      const _p$78 = _tmp$41 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$77);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "x", _p$78);
      const _p$79 = (v_key) => {
        const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_key, "rotation");
        const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$80) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unlocked);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "x", _p$81);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_keys, "forEach", [_p$79]);
      const _p$80 = (v_cam) => {
        const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cam, "rotation");
        const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$81) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unlocked);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "x", _p$82);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_cams, "forEach", [_p$80]);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6number(0.092);
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$81) * _M0FP36vectie14moontown_2dweb6bridge6number(v_unlocked);
      const _p$83 = _tmp$43 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "cos", [_p$82]));
      const _p$84 = _tmp$42 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$83);
      const v_stroke = _p$84;
      const _p$85 = (arg_0) => {
        const v_bolt = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "bolt");
        const v_sign = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "sign");
        const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bolt, "position");
        const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_sign);
        const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$86) * _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$45, "y", _p$87);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_bolts, "forEach", [_p$85]);
      const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tool, "position");
      const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(0.34) * _M0FP36vectie14moontown_2dweb6bridge6number(v_retract);
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3add(0.095, _p$86);
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6number(0.132);
      const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(1.11) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lower);
      const _p$88 = _tmp$47 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$87);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "set", [_tmp$46, _p$88, 0]);
      const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_door, "position");
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dock, "position"), "x");
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(0.34) * _M0FP36vectie14moontown_2dweb6bridge6number(v_retract);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "set", [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$49, _p$89), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tool, "position"), "y"), 0]);
      const _tmp$50 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
      const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_extend) - _M0FP36vectie14moontown_2dweb6bridge6number(v_withdraw);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lerp, [v_fork_home_x, _p$90, _p$91]);
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot) - _M0FP36vectie14moontown_2dweb6bridge6number(0.091);
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(0.139) * _M0FP36vectie14moontown_2dweb6bridge6number(v_raised);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "set", [_tmp$51, _M0FP36vectie14moontown_2dweb6bridge3add(_p$92, _p$93), 0]);
      const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_payload, "position");
      let _tmp$53;
      const _p$94 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.778, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$94)) {
        const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
        _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$95, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dock, "position"), "x"));
      } else {
        _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position"), "x");
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "set", [_tmp$53, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_slot, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position"), "y"), 0.0195)]), 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$38, _tmp$39, { _0: "run", _1: _p$75 }], 3));
  };
  v_foup_load_port.val = _p$4;
  const _p$5 = (v_radius, v_travel, v_turn) => {
    const v_plate_radius = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clip = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$6 = (v_edge) => {
      const _p$7 = (v_vertex) => {
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__length(v_vertex, "length", []), v_plate_radius.val, "<=");
        return _p$8;
      };
      const v_inside = _M0FP36vectie14moontown_2dweb6bridge4call(v_edge, "findIndex", [_p$7]);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(v_inside) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_a = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edge, _M0FP36vectie14moontown_2dweb6bridge4text(_p$8));
      const v_b = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edge, _M0FP36vectie14moontown_2dweb6bridge4text(v_inside));
      const v_point = _M0FP36vectie14moontown_2dweb6bridge4call(v_a, "clone", []);
      let v_lower = 0;
      let v_upper = 1;
      let v_i = 0;
      let first_85327 = true;
      while (true) {
        if (first_85327) {
          first_85327 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 20, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
          break;
        }
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_lower, v_upper)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const v_mid = _p$10;
        const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__length(_M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(v_point, "lerpVectors", [v_a, v_b, v_mid]), "length", []), v_plate_radius.val, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
          v_lower = v_mid;
          v_lower;
        } else {
          v_upper = v_mid;
          v_upper;
        }
        continue;
      }
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_lower, v_upper)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      return _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(v_point, "lerpVectors", [v_a, v_b, _p$9])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_edge, "slice", [v_inside])])]));
    };
    v_clip.val = _p$6;
    const v_slot = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_width = 0.035;
    v_plate_radius.val = 0.164;
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) / _M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
    const v_slope = _p$8;
    let v_i = 0;
    let first_84705 = true;
    while (true) {
      if (first_84705) {
        first_84705 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 30, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        break;
      }
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_turn) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) / _M0FP36vectie14moontown_2dweb6bridge6number(30);
      const v_a = _p$11;
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_travel) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) / _M0FP36vectie14moontown_2dweb6bridge6number(30);
      const _p$14 = _tmp - _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
      const v_r = _p$14;
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
      const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_r);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_r);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const v_center = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p$16, _p$18]);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slope) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$21 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$20);
      const v_nx = _p$21;
      const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_slope);
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _p$25 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
      const v_ny = _p$25;
      const v_normal = _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_nx, v_ny]), "normalize", []), "multiplyScalar", [v_width]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_slot, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(_M0FP36vectie14moontown_2dweb6bridge4call(v_center, "clone", []), "add", [v_normal]), _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(_M0FP36vectie14moontown_2dweb6bridge4call(v_center, "clone", []), "sub", [v_normal])])]);
      continue;
    }
    const _tmp = v_clip.val;
    const _p$9 = (v_pair) => _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pair, _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const v_left_edge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge4call(v_slot, "map", [_p$9])]);
    const _tmp$2 = v_clip.val;
    const _p$10 = (v_pair) => _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pair, _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const v_right_edge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(v_slot, "map", [_p$10])]);
    const v_first = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_right_edge, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_right_edge, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "x")]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_left_edge, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_left_edge, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "x")]);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_last = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$11);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 59 }], 1));
    const _p$12 = (_v__, v_i$2) => {
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) / _M0FP36vectie14moontown_2dweb6bridge6number(58);
      const v_a = _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(_tmp$6, "lerp", [v_first, v_last, _p$13]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_plate_radius.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_plate_radius.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_p$14, _p$15]);
    };
    const v_perimeter = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "from", [_tmp$5, _p$12]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const group_85990 = _M0FP36vectie14moontown_2dweb6bridge4call(v_slot, "at", [_p$13]);
    const v_left = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_85990, "0");
    const v_right = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_85990, "1");
    const v_end = _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(_M0FP36vectie14moontown_2dweb6bridge4call(v_left, "clone", []), "lerp", [v_right, 0.5]);
    const v_perpendicular = _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(_M0FP36vectie14moontown_2dweb6bridge4call(v_left, "clone", []), "sub", [v_end]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_perpendicular, "y");
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_perpendicular, "x"));
    const v_tangent = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_tmp$7, _p$14]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 8 }], 1));
    const _p$15 = (_v__, v_i$2) => {
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) / _M0FP36vectie14moontown_2dweb6bridge6number(9);
      const v_a = _p$17;
      return _M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(_M0FP36vectie14moontown_2dweb17equipment__shapes13dispatch__add(_M0FP36vectie14moontown_2dweb6bridge4call(v_end, "clone", []), "addScaledVector", [v_perpendicular, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a])]), "addScaledVector", [v_tangent, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a])]);
    };
    const v_round_end = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "from", [_tmp$9, _p$15]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_perimeter]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_left_edge, "slice", [1])]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_round_end]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4call(v_right_edge, "reverse", []);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_opening = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "slice", [0, _p$16])])]));
    return _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), [v_opening]), _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.043 }, { _0: "bevelEnabled", _1: false }], 2))]);
  };
  v_probe_cam_geometry.val = _p$5;
  const _p$6 = (v_node, v_pogo_sites, v_pad_top, v_tip_at_wafer, v_park_probes, v_card_gap, v_inspect) => {
    const _p$7 = "Prober ATE docking assembly";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$7);
    const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep");
    const v_pad_plane = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_pad_top, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0.5, 0])])]), "y");
    const v_dolly = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
    const _p$8 = "Movable wafer test head";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_dolly, "name", _p$8);
    const _tmp = v_box.val;
    const _p$9 = "frame";
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_dolly, _p$9, 0, 0.432, _p$10, 1.66, 0.1, 1.02]);
    const _tmp$2 = v_box.val;
    const _p$11 = "dark";
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_dolly, _p$11, 0, 0.21, _p$12, 1.59, 0.36, 0.16]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 0.76]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_86982 = _bind$3[_];
        const _tmp$4 = v_box.val;
        const _p$14 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_dolly, _p$14, item_86982, 0.2, 0, 0.12, 0.4, 0.91]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_electronics = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_dolly]);
    const _p$14 = "Pin electronics and load board";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_electronics, "name", _p$14);
    const _tmp$4 = v_box.val;
    const _p$15 = "circuit";
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.024);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_electronics, _p$15, 0, _p$16, 0, 1.35, 0.067, 0.85]);
    let v_i = 0;
    let first_87197 = true;
    while (true) {
      if (first_87197) {
        first_87197 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        break;
      }
      const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.535);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.214);
      const v_x = _M0FP36vectie14moontown_2dweb6bridge3add(_p$18, _p$19);
      const _tmp$5 = v_box.val;
      const _p$20 = "circuit";
      const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_electronics, _p$20, v_x, 0.147, _p$21, 0.074, 0.276, 0.62]);
      const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
      const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _p$23, 0.094]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$5) {
          const item_87312 = _bind$6[_];
          const _tmp$7 = v_box.val;
          const _p$24 = "black";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_electronics, _p$24, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.042), 0.174, item_87312, 0.033, 0.123, 0.109]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$7 = v_box.val;
      const _p$24 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_electronics, _p$24, v_x, 0.274, 0.199, 0.092, 0.042, 0.141]);
      continue;
    }
    const v_tower = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_dolly]);
    const _p$17 = "Spring contact tower";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tower, "name", _p$17);
    const _tmp$5 = v_box.val;
    const _p$18 = "dark";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.127);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_tower, _p$18, 0, _p$19, 0, 1.05, 0.091, 0.69]);
    const v_card_foot = 0.044;
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_pad_plane, 0.013)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_card_foot);
    const v_free_tip = _p$20;
    const v_contacts = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_springs = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 37 }], 1));
    const _p$21 = (_v__, v_i$2) => {
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_a = _p$23;
      const _tmp$9 = v_vector.val;
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.019);
      const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.161);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) / _M0FP36vectie14moontown_2dweb6bridge6number(36);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.019);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_p$24, _p$27, _p$28]);
    };
    const v_coil = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "from", [_tmp$8, _p$21])]);
    const v_spiral = _M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry"), [v_coil, 48, 0.0036, 5, false]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_pogo_sites, "entries", []));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$5) {
        const item_87926 = _bind$6[_];
        const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_87926, "0");
        const group_87944 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_87926, "1");
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_87944, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_87944, "1");
        const _tmp$10 = v_disc.val;
        const _p$22 = "steel";
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.209);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_tower, _p$22, v_x, _p$23, v_z, 0.054, 0.081]);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z, 0.1, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
          const v_spring = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_spiral, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "copper")]);
          const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spring, "position");
          const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.247);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "set", [v_x, _p$25, v_z]);
          const _p$26 = "Docking witness spring";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_spring, "name", _p$26);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_tower, "add", [v_spring]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_springs, "push", [v_spring]);
        } else {
          const _tmp$11 = v_disc.val;
          const _p$25 = "frame";
          const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.308);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_tower, _p$25, v_x, _p$26, v_z, 0.049, 0.157]);
        }
        const v_tip = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_tower, v_x, v_free_tip, v_z]);
        const _p$25 = "Docking contact ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_tip, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, v_index));
        const _tmp$11 = v_disc.val;
        const _p$26 = "warm";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_tip, _p$26, 0, 0.062, 0, 0.03, 0.13]);
        const _tmp$12 = v_sphere.val;
        const _p$27 = "warm";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_tip, _p$27, 0, 0, 0, 0.026]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_contacts, "push", [v_tip]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_radius = 0.202;
    const v_draw = 0.112;
    const v_turn = 1.17;
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.436);
    const v_follower_y = _p$22;
    const v_cam_solid = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_probe_cam_geometry.val, [v_radius, v_draw, v_turn]);
    const v_cams = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$8) {
        const item_88643 = _bind$9[_];
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(item_88643) * _M0FP36vectie14moontown_2dweb6bridge6number(0.74);
        const v_x = _p$24;
        const _tmp$11 = v_group.val;
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.489);
        const v_rail = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_node, v_x, _p$25, 0]);
        const _p$26 = "Fixed tester docking bar";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_rail, "name", _p$26);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.117);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.409);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "moveTo", [_p$27, _p$28]);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.409);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "lineTo", [0.117, _p$29]), "lineTo", [0.117, 0.409]);
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.117);
        const v_form = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "lineTo", [_p$30, 0.409]), "closePath", []);
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.23]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$15 = 0;
        while (true) {
          const _$2 = _tmp$15;
          if (_$2 < _bind$11) {
            const item_88915 = _bind$12[_$2];
            const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_form, "holes");
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
            const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(item_88915);
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "absarc", [0, _p$32, 0.05, 0, _p$33, true])]);
            const _tmp$18 = v_disc.val;
            const _p$34 = "steel";
            const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.441);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_dolly, _p$34, v_x, _p$35, item_88915, 0.079, 0.267]);
            const _tmp$19 = v_disc.val;
            const _p$36 = "frame";
            const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_dolly, _p$36, v_x, _p$37, item_88915, 0.121, 0.071]);
            _tmp$15 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const v_bar = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_form, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.103 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 12 }], 3))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "frame")]);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bar, "rotation");
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "x", _p$33);
        const _p$34 = "Bored tester docking bar";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_bar, "name", _p$34);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_rail, "add", [v_bar]);
        const _tmp$17 = v_box.val;
        const _p$35 = "dark";
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(item_88643) * _M0FP36vectie14moontown_2dweb6bridge6number(0.067);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.082);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_rail, _p$35, _p$36, _p$37, _p$38, 0.19, 0.155, 0.22]);
        const _tmp$18 = v_group.val;
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(item_88643) * _M0FP36vectie14moontown_2dweb6bridge6number(0.923);
        const v_pedestal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_node, _p$39, v_follower_y, 0.275]);
        const _p$40 = "Stationary cam follower ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_pedestal, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$40, item_88643));
        const _tmp$19 = v_disc.val;
        const _p$41 = "steel";
        const _p$42 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_pedestal, _p$41, 0, 0, 0, 0.054, 0.082, _p$42]);
        const _tmp$20 = v_box.val;
        const _p$43 = "frame";
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(item_88643) * _M0FP36vectie14moontown_2dweb6bridge6number(0.84);
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_node, _p$43, _p$44, _p$45, 0.28, 0.14, 0.119, 0.108]);
        const _tmp$21 = v_group.val;
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(item_88643) * _M0FP36vectie14moontown_2dweb6bridge6number(0.923);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_follower_y, v_radius)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_draw);
        const v_cam = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_dolly, _p$46, _p$47, 0.275]);
        const _p$48 = "Rotary docking cam ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_cam, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$48, item_88643));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_cams, "push", [v_cam]);
        const v_profile = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_cam_solid, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "warm")]);
        const _p$49 = "Cam slotted plate";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_profile, "name", _p$49);
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_profile, "rotation");
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "y", _p$50);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_profile, "position");
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0215);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "x", _p$51);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_cam, "add", [v_profile]);
        const _tmp$24 = v_disc.val;
        const _p$52 = "steel";
        const _p$53 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_cam, _p$52, 0, 0, 0, 0.07, 0.073, _p$53]);
        const _tmp$25 = v_box.val;
        const _p$54 = "dark";
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(item_88643) * _M0FP36vectie14moontown_2dweb6bridge6number(0.96);
        const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.096);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_dolly, _p$54, _p$55, _p$56, 0.27, 0.15, 0.19, 0.18]);
        const _tmp$26 = v_box.val;
        const _p$57 = "frame";
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(item_88643) * _M0FP36vectie14moontown_2dweb6bridge6number(1.006);
        const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.238);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_dolly, _p$57, _p$58, _p$59, 0.275, 0.068, 0.241, 0.141]);
        const _tmp$27 = v_disc.val;
        const _p$60 = "steel";
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(item_88643) * _M0FP36vectie14moontown_2dweb6bridge6number(0.975);
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_follower_y, v_radius)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_draw);
        const _p$63 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_dolly, _p$60, _p$61, _p$62, 0.275, 0.103, 0.09, _p$63]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$11 = v_sphere.val;
    const _p$24 = "pulse";
    const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_node, _p$24, 0, 0, 0, 0.055]);
    const _p$25 = "Docked probe test signal";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", _p$25);
    const v_signal_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pogo_sites, _M0FP36vectie14moontown_2dweb6bridge4text(7)), _M0FP36vectie14moontown_2dweb6bridge4text(0));
    const v_signal_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pogo_sites, _M0FP36vectie14moontown_2dweb6bridge4text(7)), _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [v_signal_x, 0.079, v_signal_z]);
    const _tmp$13 = v_vector.val;
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.127);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_signal_x, _p$26, v_signal_z]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [v_signal_x, v_pad_plane, v_signal_z]);
    const _tmp$16 = v_vector.val;
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const v_route = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _tmp$14, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [0.046, _p$27, 0]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0])]);
    const v_operating = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const v_mounted = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(1);
    const _p$28 = (v_p, v_selected, v_mode) => {
      v_operating.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
        const _p$29 = "run";
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$29);
        return _p$30;
      });
      v_operating.val;
      v_mounted.val = v_p;
      v_mounted.val;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_inspect, [_M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
        const _p$29 = "shell";
        const _p$30 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$29);
        return _p$30;
      })]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$17 = { _0: "mount", _1: _p$28 };
    const _p$29 = (v_p) => {
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.03, 0.24])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.88, 0.985]));
      const v_approach = _p$30;
      let v_lock;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_operating.val)) {
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.24, 0.445])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.746, 0.88]));
        v_lock = _p$31;
      } else {
        v_lock = 1;
      }
      let v_clearance;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_operating.val)) {
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_approach);
        const _p$32 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
        v_clearance = _p$32;
      } else {
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted.val);
        const _p$32 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
        v_clearance = _M0FP36vectie14moontown_2dweb6bridge3add(_p$32, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_card_gap, []));
      }
      const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dolly, "position");
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_draw);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_lock);
      const _p$32 = _tmp$19 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "y", _M0FP36vectie14moontown_2dweb6bridge3add(v_clearance, _p$32));
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_electronics, "position");
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted.val);
      const _p$34 = _tmp$21 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$33);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "y", _p$34);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tower, "position");
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35);
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_mounted.val);
      const _p$37 = _tmp$23 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$36);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "y", _p$37);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_cams);
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$24 = 0;
      while (true) {
        const _ = _tmp$24;
        if (_ < _bind$11) {
          const item_91040 = _bind$12[_];
          const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_91040, "rotation");
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_turn) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lock);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "x", _p$38);
          _tmp$24 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_card_foot) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dolly, "position"), "y"));
      const v_compression = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "max", [0, _p$38]);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_contacts);
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$26 = 0;
      while (true) {
        const _ = _tmp$26;
        if (_ < _bind$14) {
          const item_91163 = _bind$15[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_91163, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(v_free_tip, v_compression));
          _tmp$26 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_springs);
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$27 = 0;
      while (true) {
        const _ = _tmp$27;
        if (_ < _bind$17) {
          const item_91235 = _bind$18[_];
          const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_91235, "scale");
          const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_compression) / _M0FP36vectie14moontown_2dweb6bridge6number(0.161);
          const _p$40 = _tmp$29 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$39);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "y", _p$40);
          _tmp$27 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_operating.val)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_park_probes, [v_p]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_operating.val, () => {
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.582, ">");
        return _p$39;
      }), () => {
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.674, "<");
        return _p$39;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "visible"))) {
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_tip_at_wafer, [_M0FP36vectie14moontown_2dweb6bridge4call(v_route, "at", [_p$39])])]);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) - _M0FP36vectie14moontown_2dweb6bridge6number(0.582);
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) / _M0FP36vectie14moontown_2dweb6bridge6number(0.092);
        const v_transit = _p$41;
        let _tmp$28;
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_transit, 0.5, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
          _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "pulse");
        } else {
          _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "read");
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "material", _tmp$28);
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_transit);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$43) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$45 = _tmp$29 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "abs", [_p$44]));
        const v_progress = _p$45;
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_route, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_route, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$48 = _tmp$33 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$47);
        const v_i$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "min", [_p$46, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "floor", [_p$48])]);
        const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position");
        const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_route, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$2));
        const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_route, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1)));
        const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress);
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_route, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$50 = _tmp$37 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$49);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$50) - _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "lerpVectors", [_tmp$35, _tmp$36, _p$51]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$17, { _0: "run", _1: _p$29 }], 2));
  };
  v_test_head_dock.val = _p$6;
  const _p$7 = () => {
    const group_91897 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_unit.val, [6.15, 4.05, 3.68, v_prober_cover.val, 2.77]);
    const v_root = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_91897, "root");
    const v_assembly = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_91897, "assembly");
    const v_result = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_91897, "result");
    const v_x_slide = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_y_slide = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_z_slide = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_flex_probes = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_card_contact = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_wafer_contact = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_calibration_tip = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_height_rig = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_test_die = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_feed_port = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lift_screws = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_lift_pitch = 0.08;
    const v_settle_cooling = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_card_gap = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const v_showing_dock = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.138);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
    const v_xs = _M0FP36vectie14moontown_2dweb6bridge4list([_p$8, _p$9, 0.046, 0.138]);
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.108);
    const v_zs = _M0FP36vectie14moontown_2dweb6bridge4list([_p$10, 0, 0.108]);
    const _p$11 = (v_x) => {
      const _p$12 = (v_z) => _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_z]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_zs, "map", [_p$12]);
    };
    const v_locations = _M0FP36vectie14moontown_2dweb6bridge4call(v_xs, "flatMap", [_p$11]);
    const v_tips = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$12 = (arg_0) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(2.7);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(2.14);
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$13, _p$14]);
    };
    const v_pogo_sites = _M0FP36vectie14moontown_2dweb6bridge4call(v_locations, "map", [_p$12]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const v_tip_y = _p$13;
    const v_pad_y = 0.372;
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(1.91, v_tip_y)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.89);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_y);
    const v_first_contact = _p$15;
    const v_step = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep");
    const _p$16 = (v_p) => {
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_first_contact) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.18, 0.43])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.81, 0.98]));
      const _p$19 = _tmp * _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(0.19, _p$19);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(0.055);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.47, 0.62])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.66, 0.81]));
      const _p$21 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$20);
      return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$21);
    };
    const v_z_contact = _p$16;
    const _tmp = v_cabinet.val;
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    const _p$18 = "green";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, 2.24, 0.96, _p$17, 0.96, 1.13, 1.06, _p$18]);
    const _tmp$2 = v_cabinet.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.18);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _p$21 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$19, 0.91, _p$20, 0.97, 1.03, 0.71, _p$21]);
    const _tmp$3 = v_box.val;
    const _p$22 = "frame";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_root, _p$22, 0.23, 1.66, _p$23, 2.28, 0.13, 0.26]);
    const _tmp$4 = v_box.val;
    const _p$24 = "dark";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_root, _p$24, 0.25, 1.17, _p$25, 1.81, 0.91, 0.18]);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 1.28]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_92931 = _bind$3[_];
        const _tmp$6 = v_box.val;
        const _p$27 = "frame";
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_root, _p$27, item_92931, 1.37, _p$28, 0.16, 1.93, 0.19]);
        const _tmp$7 = v_fasten.val;
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_root, item_92931, 0.49, _p$29, 0.26, 0.41]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$27 = "对位滑台与 Z 轴吸盘";
    const _p$28 = "两层正交导轨各有固定标尺和随动读头。滑台先对准芯粒，随后从三个支点抬升温控吸盘。";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 0.89, 0.43]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 0.21, 1.03]);
    const _p$29 = (v_node) => {
      const _p$30 = "Prober positioning table assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$30);
      const _tmp$8 = v_box.val;
      const _p$31 = "dark";
      const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_node, _p$31, 0, _p$32, 0, 2.57, 0.18, 1.62]);
      const _tmp$9 = v_guide.val;
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_node, 0, _p$33, 0, 2.32]);
      v_x_slide.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
      v_x_slide.val;
      const _tmp$10 = v_x_slide.val;
      const _p$34 = "Probe X carriage";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "name", _p$34);
      const _tmp$11 = v_box.val;
      const _tmp$12 = v_x_slide.val;
      const _p$35 = "steel";
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _p$35, 0, _p$36, 0, 1.14, 0.2, 1.1]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_guide.val, [v_x_slide.val, 0, 0.1, 0, 0.93, true]);
      v_y_slide.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_x_slide.val]);
      v_y_slide.val;
      const _tmp$13 = v_y_slide.val;
      const _p$37 = "Probe Y carriage";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "name", _p$37);
      const _tmp$14 = v_box.val;
      const _tmp$15 = v_y_slide.val;
      const _p$38 = "frame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _p$38, 0, 0.07, 0.015, 1.52, 0.062, 1.56]);
      const _p$39 = "X";
      const _tmp$16 = v_x_slide.val;
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.121);
      const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, v_node, _tmp$16, 0, _p$40, _p$41, 2.14, false]);
      const _p$42 = "Y";
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([_p$42, v_x_slide.val, v_y_slide.val, 0.45, 0.126, 0, 0.92, true])]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$18 = 0;
      while (true) {
        const _ = _tmp$18;
        if (_ < _bind$5) {
          const item_93649 = _bind$6[_];
          const v_axis = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_93649, "0");
          const v_base = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_93649, "1");
          const v_slide = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_93649, "2");
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_93649, "3");
          const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_93649, "4");
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_93649, "5");
          const v_length = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_93649, "6");
          const v_cross = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_93649, "7");
          const v_scale = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_base, v_x, v_y, v_z]);
          const _p$43 = `Probe ${_M0FP36vectie14moontown_2dweb6bridge4text(v_axis)} fixed linear scale`;
          _M0FP36vectie14moontown_2dweb6bridge3put(v_scale, "name", _p$43);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_cross)) {
            const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_scale, "rotation");
            const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "y", _p$45);
          }
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_encoder_scale.val, [v_scale, 0, 0, 0, v_length]);
          const _tmp$19 = v_box.val;
          const _p$44 = "steel";
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_slide, _p$44, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.029), v_z, 0.112, 0.026, 0.085]);
          const _p$45 = `Probe ${_M0FP36vectie14moontown_2dweb6bridge4text(v_axis)} travelling encoder head`;
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "name", _p$45);
          _tmp$18 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      v_z_slide.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_y_slide.val, 0, 0.19, 0]);
      v_z_slide.val;
      const _tmp$19 = v_z_slide.val;
      const _p$43 = "Probe wafer Z carriage";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "name", _p$43);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
      const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "moveTo", [_p$44, 0.43]), "lineTo", [0.66, 0.43]);
      const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "lineTo", [0.104, _p$45]);
      const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.104);
      const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      const v_shape = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "lineTo", [_p$46, _p$47]), "closePath", []);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shape, "holes");
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "absarc", [0, 0, 0.246, 0, _p$48, true])]);
      const v_triangle = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.048 }, { _0: "bevelEnabled", _1: false }], 2))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "frame")]);
      const _p$49 = "Probe three-point lift plate";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_triangle, "name", _p$49);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_triangle, "rotation");
      const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$50) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "x", _p$51);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_triangle, "position"), "y", 0.104);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_z_slide.val, "add", [v_triangle]);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 49 }], 1));
      const _p$52 = (_v__, v_i) => {
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$53) / _M0FP36vectie14moontown_2dweb6bridge6number(8);
        const v_angle = _p$54;
        const _tmp$28 = v_vector.val;
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.022) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lift_pitch) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$56) / _M0FP36vectie14moontown_2dweb6bridge6number(16);
        const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(0.022) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_p$55, _p$57, _p$58]);
      };
      const v_winding = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "from", [_tmp$27, _p$52]);
      const v_thread = _M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3"), [v_winding]), 48, 0.005, 5, false]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_sleeve = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "absarc", [0, 0, 0.064, 0, _p$53]);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sleeve, "holes");
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "absarc", [0, 0, 0.036, 0, _p$54, true])]);
      const v_sleeve_geometry = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_sleeve, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.108 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 18 }], 3))]);
      const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.318);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$55, _p$56]);
      const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.318);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([0.53, _p$57]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.53])]), "entries", []));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$32 = 0;
      while (true) {
        const _ = _tmp$32;
        if (_ < _bind$8) {
          const item_95240 = _bind$9[_];
          const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_95240, "0");
          const group_95258 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_95240, "1");
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_95258, "0");
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_95258, "1");
          const _tmp$33 = v_disc.val;
          const _tmp$34 = v_z_slide.val;
          const _p$58 = "steel";
          const v_shaft = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_tmp$34, _p$58, v_x, 0.01, v_z, 0.068, 0.188]);
          const _p$59 = "Probe support shaft ";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_shaft, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$59, v_index));
          const _tmp$35 = v_disc.val;
          const _tmp$36 = v_z_slide.val;
          const _p$60 = "warm";
          const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_tmp$36, _p$60, v_x, 0.117, v_z, 0.109, 0.025]);
          const _p$61 = "Probe point load washer ";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$37, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$61, v_index));
          const v_guide$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_sleeve_geometry, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "dark")]);
          const _p$62 = "Probe support shaft guide ";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_guide$2, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$62, v_index));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_guide$2, "position"), "set", [v_x, 0.18, v_z]);
          const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_guide$2, "rotation");
          const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$63) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "x", _p$64);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_y_slide.val, "add", [v_guide$2]);
          let v_offset_x;
          const _p$65 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_x, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$65)) {
            v_offset_x = 0.121;
          } else {
            const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [v_x])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.116);
            v_offset_x = _p$66;
          }
          const v_screw = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_y_slide.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_offset_x), 0.154, v_z]);
          const _p$66 = "Probe rotating lift screw ";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_screw, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$66, v_index));
          const _tmp$39 = v_disc.val;
          const _p$67 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_screw, _p$67, 0, 0.12, 0, 0.035, 0.24]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_screw, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_thread, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "copper")])]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_lift_screws, "push", [v_screw]);
          const _tmp$40 = v_disc.val;
          const _tmp$41 = v_y_slide.val;
          const _p$68 = "dark";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_tmp$41, _p$68, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_offset_x), 0.122, v_z, 0.124, 0.069]);
          const _tmp$42 = v_disc.val;
          const _tmp$43 = v_z_slide.val;
          const _p$69 = "frame";
          const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_tmp$43, _p$69, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_offset_x), 0.035, v_z, 0.083, 0.052]);
          const _p$70 = "Probe travelling lift nut ";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$70, v_index));
          const _tmp$45 = v_box.val;
          const _tmp$46 = v_z_slide.val;
          const _p$71 = "steel";
          const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset_x) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_tmp$46, _p$71, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$72), 0.036, v_z, 0.164, 0.048, 0.058]);
          const _tmp$47 = v_box.val;
          const _tmp$48 = v_y_slide.val;
          const _p$73 = "dark";
          const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.089);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_tmp$48, _p$73, v_x, 0.205, _p$74, 0.044, 0.2, 0.018]);
          const _tmp$49 = v_box.val;
          const _tmp$50 = v_z_slide.val;
          const _p$75 = "green";
          const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.089);
          const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_tmp$50, _p$75, v_x, 0.026, _p$76, 0.042, 0.048, 0.022]);
          const _p$77 = "Probe lift readhead ";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$77, v_index));
          _tmp$32 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$33 = v_disc.val;
      const _tmp$34 = v_z_slide.val;
      const _p$58 = "frame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_tmp$34, _p$58, 0, 0.09, 0, 0.48, 0.22]);
      const _tmp$35 = v_disc.val;
      const _tmp$36 = v_z_slide.val;
      const _p$59 = "dark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [_tmp$36, _p$59, 0, 0.24, 0, 0.73, 0.09]);
      const _tmp$37 = v_disc.val;
      const _tmp$38 = v_z_slide.val;
      const _p$60 = "steel";
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_tmp$38, _p$60, 0, 0.298, 0, 0.84, 0.026]);
      const _p$61 = "Prober ceramic chuck";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "name", _p$61);
      const _tmp$40 = v_disc.val;
      const _tmp$41 = v_z_slide.val;
      const _p$62 = "copper";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_tmp$41, _p$62, 0, 0.185, 0, 0.69, 0.04]);
      const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, 1]);
      const _p$64 = (v_side) => {
        let v_color;
        const _p$65 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$65)) {
          const _p$66 = "glass";
          v_color = _p$66;
        } else {
          const _p$66 = "copper";
          v_color = _p$66;
        }
        const _tmp$43 = v_line.val;
        const _tmp$44 = v_z_slide.val;
        const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$66, 0.19, 0.19]);
        const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, 0.18, 0.25]);
        const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_tmp$44, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$45, _tmp$46, _M0FP36vectie14moontown_2dweb6bridge4list([_p$68, 0.065, 0.34])]), 0.046]);
        const _tmp$47 = v_disc.val;
        const _tmp$48 = v_z_slide.val;
        const _p$69 = "steel";
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
        const _p$71 = "z";
        const v_coupler = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [_tmp$48, _p$69, _p$70, 0.065, 0.34, 0.097, 0.052, _p$71]);
        const _p$72 = "Probe moving coolant fitting ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_coupler, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$72, v_side));
        const v_start = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
        const _tmp$49 = v_vector.val;
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.27);
        const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.138);
        const v_end = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$73, _p$74, 0.98]);
        const _tmp$50 = v_disc.val;
        const _p$75 = "steel";
        const _tmp$51 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_end, "x");
        const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_end, "y");
        const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_end, "z"), 0.026);
        const _p$76 = "z";
        const v_end_fitting = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_node, _p$75, _tmp$51, _tmp$52, _tmp$53, 0.095, 0.052, _p$76]);
        const _p$77 = "Probe fixed coolant fitting ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_end_fitting, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$77, v_side));
        const _tmp$54 = v_box.val;
        const _p$78 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_node, _p$78, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_end, "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_end, "y"), 0.958, 0.155, 0.128, 0.111]);
        const v_bends = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0])]);
        const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
        const _p$79 = () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_span.val, [v_node, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 1, 0]), 0.038]);
        const v_segments = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "from", [_tmp$56, _p$79]);
        const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_segments, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$80 = "Probe coolant hose inlet ";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$80, v_side));
        const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_segments, _M0FP36vectie14moontown_2dweb6bridge4text(3));
        const _p$81 = "Probe coolant hose outlet ";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$81, v_side));
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "coupler", _1: v_coupler }, { _0: "start", _1: v_start }, { _0: "end", _1: v_end }, { _0: "bends", _1: v_bends }, { _0: "segments", _1: v_segments }], 5));
      };
      const v_cooling = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "map", [_p$64]);
      const v_tangent = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_up = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 1, 0]);
      const _p$65 = () => {
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_cooling);
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$43 = 0;
        while (true) {
          const _ = _tmp$43;
          if (_ < _bind$11) {
            const item_97675 = _bind$12[_];
            const v_coupler = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_97675, "coupler");
            const v_start = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_97675, "start");
            const v_end = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_97675, "end");
            const v_bends = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_97675, "bends");
            const v_segments = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_97675, "segments");
            _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_coupler, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_start, "set", [0, 0.5, 0])])]);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bends, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "copy", [v_start]), "z", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bends, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "copy", [v_start]), "z"), 0.115));
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bends, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "set", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_start, "x"), 0.114, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [0.86, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bends, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "z"), 0.065)])]);
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bends, _M0FP36vectie14moontown_2dweb6bridge4text(2)), "set", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_end, "x"), 0.004, 1.052]);
            const v_route = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_start]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_bends]), _M0FP36vectie14moontown_2dweb6bridge4list([v_end])]));
            const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_segments, "entries", []));
            const _bind$14 = _bind$13.len;
            const _bind$15 = _bind$13.buf;
            let _tmp$44 = 0;
            while (true) {
              const _$2 = _tmp$44;
              if (_$2 < _bind$14) {
                const item_98001 = _bind$15[_$2];
                const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_98001, "0");
                const v_segment = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_98001, "1");
                _M0FP36vectie14moontown_2dweb6bridge4call(v_tangent, "subVectors", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_route, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1))), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_route, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))]);
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_segment, "position"), "copy", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_route, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))]), "lerp", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_route, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1))), 0.5]);
                _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_segment, "scale"), "y", _M0FP36vectie14moontown_2dweb6bridge4call(v_tangent, "length", []));
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_segment, "quaternion"), "setFromUnitVectors", [v_up, _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(v_tangent, "normalize", [])]);
                _tmp$44 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$43 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_settle_cooling.val = _p$65;
      v_settle_cooling.val;
      v_test_die.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_z_slide.val]);
      v_test_die.val;
      const _tmp$43 = v_box.val;
      const _tmp$44 = v_test_die.val;
      const _p$66 = "circuit";
      const v_die = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_tmp$44, _p$66, 0, 0.358, 0, 0.37, 0.018, 0.32]);
      const _p$67 = "Aligned probe die";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_die, "name", _p$67);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_locations, "entries", []));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$45 = 0;
      while (true) {
        const _ = _tmp$45;
        if (_ < _bind$11) {
          const item_98438 = _bind$12[_];
          const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_98438, "0");
          const group_98456 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_98438, "1");
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_98456, "0");
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_98456, "1");
          const _tmp$46 = v_box.val;
          const _tmp$47 = v_test_die.val;
          const _p$68 = "warm";
          const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.004);
          const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [_tmp$47, _p$68, v_x, _p$69, v_z, 0.049, 0.008, 0.052]);
          const _p$70 = "Aligned wafer contact pad";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_pad, "name", _p$70);
          const _p$71 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 7);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$71)) {
            v_wafer_contact.val = v_pad;
            v_wafer_contact.val;
          }
          _tmp$45 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$68 = (v_p) => {
        const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_x_slide.val, "position");
        const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
        const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$69);
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.008, 0.055])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.09, 0.144]));
        const _p$71 = _tmp$47 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$70);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "x", _p$71);
        const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_y_slide.val, "position");
        const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6number(0.23);
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.045, 0.1])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.1, 0.175]));
        const _p$73 = _tmp$49 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$72);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "z", _p$73);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_z_contact, [v_p]));
        _M0FP36vectie14moontown_2dweb6bridge10invoke__if(v_flex_probes.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position"), "y")]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "run", _1: _p$68 }], 1));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$27, _p$28, _tmp$6, _tmp$7, _p$29]);
    const _p$30 = "竖直探针卡与双导板";
    const _p$31 = "吸盘先抬升到针尖刚接触焊盘，再继续微抬。导板固定，针身在两板之间弯曲，针尖始终贴住焊盘。";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 1.91, 0.43]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.61, 1.06]);
    const _p$32 = (v_node) => {
      const v_holder = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_guide_plate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_from = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$33 = (v_y, v_offset, v_name) => {
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.264);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "moveTo", [_p$34, _p$35]);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "lineTo", [0.264, _p$36]), "lineTo", [0.264, 0.2]);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.264);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "lineTo", [_p$37, 0.2]);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.264);
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "lineTo", [_p$38, _p$39]);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_locations);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$14 = 0;
        while (true) {
          const _ = _tmp$14;
          if (_ < _bind$5) {
            const item_99852 = _bind$6[_];
            const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_99852, "0");
            const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_99852, "1");
            const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "holes");
            const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
            const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_offset);
            const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
            const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "absarc", [_tmp$17, _p$40, 0.017, 0, _p$41, true])]);
            _tmp$14 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const v_model = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_plate, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.027 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 5 }], 3))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "steel")]);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_model, "rotation");
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "x", _p$41);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_model, "position"), "y", v_y);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_model, "name", v_name);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_holder.val, "add", [v_model]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_guide_plate.val = _p$33;
      const _p$34 = "Prober guided probe card assembly";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", _p$34);
      v_holder.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_node]);
      const _tmp$10 = v_box.val;
      const _tmp$11 = v_holder.val;
      const _p$35 = "circuit";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$35, 0, 0.245, 0, 1.06, 0.035, 0.6]);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_pogo_sites, "entries", []));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$12 = 0;
      while (true) {
        const _ = _tmp$12;
        if (_ < _bind$5) {
          const item_99153 = _bind$6[_];
          const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_99153, "0");
          const group_99167 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_99153, "1");
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_99167, "0");
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_99167, "1");
          const _tmp$13 = v_box.val;
          const _tmp$14 = v_holder.val;
          const _p$36 = "warm";
          const v_contact_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$36, v_x, 0.26, v_z, 0.087, 0.02, 0.088]);
          const _p$37 = "Probe card docking pad ";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_contact_pad, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, v_i));
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 7);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
            v_card_contact.val = v_contact_pad;
            v_card_contact.val;
          }
          _tmp$12 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$13 = v_box.val;
      const _tmp$14 = v_holder.val;
      const _p$36 = "dark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$36, 0, 0.18, 0, 1.08, 0.12, 0.98]);
      const _tmp$15 = v_disc.val;
      const _tmp$16 = v_holder.val;
      const _p$37 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _p$37, 0, 0.07, 0, 0.94, 0.16]);
      const _tmp$17 = v_disc.val;
      const _tmp$18 = v_holder.val;
      const _p$38 = "circuit";
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_tmp$18, _p$38, 0, _p$39, 0, 0.76, 0.078]);
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 0.44]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$19 = 0;
      while (true) {
        const _ = _tmp$19;
        if (_ < _bind$8) {
          const item_99511 = _bind$9[_];
          const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.37]));
          const _bind$11 = _bind$10.len;
          const _bind$12 = _bind$10.buf;
          let _tmp$20 = 0;
          while (true) {
            const _$2 = _tmp$20;
            if (_$2 < _bind$11) {
              const item_99539 = _bind$12[_$2];
              const _tmp$21 = v_disc.val;
              const _tmp$22 = v_holder.val;
              const _p$42 = "steel";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$22, _p$42, item_99511, 0.2, item_99539, 0.105, 0.17]);
              const _tmp$23 = v_disc.val;
              const _tmp$24 = v_holder.val;
              const _p$43 = "dark";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$43, item_99511, 0.28, item_99539, 0.145, 0.055]);
              _tmp$20 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$19 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$20 = v_guide_plate.val;
      const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.129);
      const _p$42 = "Upper probe guide plate";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_p$41, 0.008, _p$42]);
      const _tmp$21 = v_guide_plate.val;
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.276);
      const _p$44 = "Lower probe guide plate";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$43, 0, _p$44]);
      const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.219);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$45, 0.219]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$22 = 0;
      while (true) {
        const _ = _tmp$22;
        if (_ < _bind$11) {
          const item_100322 = _bind$12[_];
          const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 0.16]));
          const _bind$14 = _bind$13.len;
          const _bind$15 = _bind$13.buf;
          let _tmp$23 = 0;
          while (true) {
            const _$2 = _tmp$23;
            if (_$2 < _bind$14) {
              const item_100352 = _bind$15[_$2];
              const _tmp$24 = v_disc.val;
              const _tmp$25 = v_holder.val;
              const _p$47 = "dark";
              const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.192);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_tmp$25, _p$47, item_100322, _p$48, item_100352, 0.057, 0.164]);
              _tmp$23 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$22 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$46 = (arg_0, v_index) => {
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        const _tmp$23 = v_disc.val;
        const _tmp$24 = v_holder.val;
        const _p$47 = "copper";
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.008);
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.093);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$47, _tmp$25, _p$48, v_z, 0.016, 0.038]);
        const _tmp$26 = v_sphere.val;
        const _tmp$27 = v_holder.val;
        const _p$49 = "steel";
        const v_tip = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_tmp$27, _p$49, v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_tip_y, 0.009), v_z, 0.018]);
        const _p$50 = "Vertical probe tip ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_tip, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$50, v_index));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tip, "userData"), "heightError", 0);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_tips, _M0FP36vectie14moontown_2dweb6bridge4text(v_index), v_tip);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 7);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
          v_calibration_tip.val = v_tip;
          v_calibration_tip.val;
        }
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
        const _p$52 = (_v__, v_i) => {
          const _tmp$30 = v_disc.val;
          const _tmp$31 = v_holder.val;
          const _p$53 = "copper";
          const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
          const v_segment = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_tmp$31, _p$53, v_x, _p$54, v_z, 0.017, 0.1]);
          const _p$55 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$55)) {
            const _p$56 = "Probe flex segment ";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_segment, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$56, v_index));
          }
          return v_segment;
        };
        const v_segments = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "from", [_tmp$29, _p$52]);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "x", _1: v_x }, { _0: "z", _1: v_z }, { _0: "tip", _1: v_tip }, { _0: "segments", _1: v_segments }], 4));
      };
      const v_probes = _M0FP36vectie14moontown_2dweb6bridge4call(v_locations, "map", [_p$46]);
      const _tmp$23 = v_box.val;
      const _tmp$24 = v_holder.val;
      const _p$47 = "read";
      const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.031);
      const v_contact = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$47, 0.33, _p$48, 0.21, 0.067, 0.031, 0.065]);
      v_from.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_to = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_axis = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 1, 0]);
      const _p$49 = (v_height) => {
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(v_first_contact);
        const v_overdrive = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "max", [0, _p$50]);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(0.66) * _M0FP36vectie14moontown_2dweb6bridge6number(v_overdrive);
        const v_bow = _M0FP36vectie14moontown_2dweb6bridge3add(0.01, _p$51);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_probes);
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$26 = 0;
        while (true) {
          const _ = _tmp$26;
          if (_ < _bind$14) {
            const item_101293 = _bind$15[_];
            const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_101293, "x");
            const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_101293, "z");
            const v_tip = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_101293, "tip");
            const v_segments = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_101293, "segments");
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tip, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_tip_y, 0.009), v_overdrive), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tip, "userData"), "heightError")));
            const _tmp$27 = v_from.val;
            const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.008);
            const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.111);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "set", [_tmp$28, _p$52, v_z]);
            const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_segments, "entries", []));
            const _bind$17 = _bind$16.len;
            const _bind$18 = _bind$16.buf;
            let _tmp$29 = 0;
            while (true) {
              const _$2 = _tmp$29;
              if (_$2 < _bind$17) {
                const item_101449 = _bind$18[_$2];
                const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_101449, "0");
                const v_segment = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_101449, "1");
                const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
                  const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
                  const v_fraction = _p$54;
                  const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6number(0.008);
                  const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction);
                  const _p$56 = _tmp$30 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$55);
                  const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$56);
                  const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bow);
                  const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                  const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction);
                  const _p$58 = _tmp$32 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "sin", [_p$57]));
                  const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$31, _p$58);
                  const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.111);
                  const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$59);
                  const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(0.146) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction);
                  const _p$61 = _tmp$35 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$60);
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_to, "set", [_tmp$34, _p$61, v_z]);
                } else {
                  _M0FP36vectie14moontown_2dweb6bridge4call(v_to, "set", [v_x, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tip, "position"), "y"), v_z]);
                }
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_segment, "position"), "copy", [v_from.val]), "lerp", [v_to, 0.5]);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_from.val, "sub", [v_to]);
                _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_segment, "scale"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(v_from.val, "length", []), 0.004));
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_segment, "quaternion"), "setFromUnitVectors", [v_axis, _M0FP36vectie14moontown_2dweb17equipment__shapes19dispatch__normalize(v_from.val, "normalize", [])]);
                _M0FP36vectie14moontown_2dweb6bridge4call(v_from.val, "copy", [v_to]);
                _tmp$29 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$26 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_height, v_first_contact, ">=");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_contact, "visible", _p$52);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      v_flex_probes.val = _p$49;
      v_flex_probes.val;
      const _p$50 = (v_p) => {
        const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_holder.val, "position");
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
        const _p$52 = _tmp$26 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$51);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "y", _p$52);
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
        const _p$54 = _tmp$27 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$53);
        v_card_gap.val = _p$54;
        v_card_gap.val;
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$25 = { _0: "mount", _1: _p$50 };
      const _p$51 = (v_p) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_z_contact, [v_p]));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flex_probes.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position"), "y")]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$25, { _0: "run", _1: _p$51 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$30, _p$31, _tmp$8, _tmp$9, _p$32, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [1.01, 0.16, 2.71]), _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 1.57, 0.52])]);
    const _p$33 = "测试头对接与弹簧触点";
    const _p$34 = "导向销先入孔，旋转凸轮拉紧测试头。弹簧触点接上探针卡，晶圆抬升接触后才发出测试信号。";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 2.61, 0.43]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.08, 0.19, 0.28]);
    const _p$35 = (v_node) => {
      const _tmp$12 = v_test_head_dock.val;
      const _tmp$13 = v_card_contact.val;
      const _p$36 = (v_out) => _M0FP36vectie14moontown_2dweb6bridge4call(v_wafer_contact.val, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_out, "set", [0, 0.5, 0])]);
      const _p$37 = (v_p) => {
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.447, 0.554])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.683, 0.744]));
        const v_approach = _p$38;
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6number(0.037);
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.554, 0.581])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.676, 0.683]));
        const _p$40 = _tmp$14 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$39);
        const v_overdrive = _p$40;
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position");
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_first_contact) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) * _M0FP36vectie14moontown_2dweb6bridge6number(v_approach);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(0.19, _p$42), v_overdrive));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flex_probes.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position"), "y")]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _p$38 = () => v_card_gap.val;
      const _p$39 = (v_selected) => {
        v_showing_dock.val = v_selected;
        v_showing_dock.val;
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_node, v_pogo_sites, _tmp$13, _p$36, _p$37, _p$38, _p$39]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$33, _p$34, _tmp$10, _tmp$11, _p$35, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [1.16, 0.98, 4.95]), _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 2.4, 0.54])]);
    const _p$36 = "晶圆盒开门与取片";
    const _p$37 = "双钥匙打开盒门。载门板后退再下沉，托叉从货位取片，并把同一片晶圆放到探针吸盘。";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.57);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 1.82, 0.98]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 0.24, 1.01]);
    const _p$40 = (v_node) => {
      v_feed_port.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_foup_load_port.val, [v_node]);
      const v_port = v_feed_port.val;
      const v_fork = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_port, "fork");
      const v_payload = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_port, "payload");
      const v_pickup = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [1.08, 0.215, 0]);
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_inspecting_port = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
      const _p$41 = () => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_z_slide.val, "add", [v_payload]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_payload, "position"), "set", [0, 0.324, 0]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const v_park_wafer = _p$41;
      const _p$42 = (_v__, v_selected) => {
        v_inspecting_port.val = v_selected;
        v_inspecting_port.val;
        const _p$43 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_showing_dock.val);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_fork, "visible", _p$43);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected) ? v_node : v_z_slide.val, "add", [v_payload]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$14 = { _0: "mount", _1: _p$42 };
      const _p$43 = (v_p) => {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_port, "run", [v_p]);
        const _p$44 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_port.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_park_wafer, []);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.927, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_node, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_z_slide.val, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_target, "set", [0, 0.324, 0])])]);
        const v_travel = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.927, 0.962]);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "x"), v_travel]);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "y");
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.0195);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "y"));
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.961, 0.978]));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "set", [_tmp$16, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$48), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "z"), v_travel])]);
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.978, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_payload, "position"), "copy", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position")]), "add", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0.0195, 0])]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_park_wafer, []);
          const v_back = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.984, 1]);
          const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
          const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position"), "x"));
          const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(0.37) * _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
          const _p$51 = _tmp$19 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$50);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "x", _p$51);
          const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
          const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position"), "y"));
          const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.075) * _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
          const _p$53 = _tmp$21 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$52);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "y", _p$53);
          const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
          const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position"), "z");
          const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(0.55) * _M0FP36vectie14moontown_2dweb6bridge6number(v_back);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$23, _p$54));
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "run", _1: _p$43 }], 2));
    };
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [1.91, 1.68, 5.15]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$36, _p$37, _tmp$12, _tmp$13, _p$40, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 1.64, 0.7])]);
    const _p$42 = "针尖高度规与上视相机";
    const _p$43 = "先将独立测力台升到参考针尖，再切换上视相机，按测得的针高匹配工作距离并校准平面坐标。";
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 1.51, 0.43]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0, 0.38]);
    const _p$44 = () => {
      const v_fixture = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_z_slide.val, 0.58, 0.12, 0]);
      const _p$45 = "Prober calibration fixture";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_fixture, "name", _p$45);
      const _tmp$17 = v_box.val;
      const _p$46 = "frame";
      const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.185);
      const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.042);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_fixture, _p$46, _p$47, _p$48, 0, 0.69, 0.083, 0.63]);
      const _tmp$18 = v_box.val;
      const _p$49 = "circuit";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_fixture, _p$49, 0, 0.013, 0, 0.227, 0.062, 0.55]);
      const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$50, 0.236]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$19 = 0;
      while (true) {
        const _ = _tmp$19;
        if (_ < _bind$5) {
          const item_104478 = _bind$6[_];
          const _tmp$20 = v_disc.val;
          const _p$51 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_fixture, _p$51, 0, 0.041, item_104478, 0.079, 0.05]);
          _tmp$19 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_load_cell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_fixture, 0, 0.072, 0.17]);
      const _tmp$20 = v_disc.val;
      const _p$51 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_load_cell, _p$51, 0, 0.021, 0, 0.2, 0.083]);
      const _tmp$21 = v_disc.val;
      const _p$52 = "warm";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_load_cell, _p$52, 0, 0.082, 0, 0.147, 0.049]);
      const _tmp$22 = v_disc.val;
      const _p$53 = "mirror";
      const v_sensor_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_load_cell, _p$53, 0, 0.168, 0, 0.127, 0.024]);
      const _p$54 = "Probe height force sensor";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sensor_plate, "name", _p$54);
      const _tmp$23 = v_box.val;
      const _p$55 = "read";
      const v_contact_lamp = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_load_cell, _p$55, 0.084, 0.091, 0.04, 0.029, 0.024, 0.038]);
      v_height_rig.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "fixture", _1: v_fixture }, { _0: "lamp", _1: v_contact_lamp }, { _0: "sensor", _1: v_sensor_plate }], 3));
      v_height_rig.val;
      const _tmp$24 = v_group.val;
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
      const v_camera = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_fixture, 0, 0, _p$56]);
      const _tmp$25 = v_box.val;
      const _p$57 = "dark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_camera, _p$57, 0, 0.02, 0, 0.193, 0.127, 0.196]);
      const _tmp$26 = v_disc.val;
      const _p$58 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_camera, _p$58, 0, 0.071, 0, 0.152, 0.052]);
      const _tmp$27 = v_disc.val;
      const _p$59 = "glass";
      const v_lens = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_camera, _p$59, 0, 0.08, 0, 0.107, 0.02]);
      const _p$60 = "Probe upward camera lens";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_lens, "name", _p$60);
      const _tmp$28 = v_span.val;
      const _p$61 = "read";
      const v_sight = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_camera, _p$61, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.09, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.252, 0]), 0.016]);
      const v_focal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_camera, 0, 0.252, 0]);
      const _p$62 = "Probe upward camera focal reference";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_focal, "name", _p$62);
      const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$63, 1]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$29 = 0;
      while (true) {
        const _ = _tmp$29;
        if (_ < _bind$8) {
          const item_105352 = _bind$9[_];
          const _tmp$30 = v_box.val;
          const _p$64 = "warm";
          const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(item_105352) * _M0FP36vectie14moontown_2dweb6bridge6number(0.051);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_focal, _p$64, _p$65, 0, 0, 0.014, 0.012, 0.06]);
          _tmp$29 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_point = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_tip = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_active = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$64 = (_v__, v_selected) => {
        v_active.val = v_selected;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_fixture, "visible", v_active.val);
        const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_feed_port.val, "payload");
        const _tmp$31 = v_test_die.val;
        const _p$65 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "visible", _p$65));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_feed_port.val, "fork"), "visible", false);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$30 = { _0: "mount", _1: _p$64 };
      const _p$65 = (v_p) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_contact_lamp, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_sight, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_focal, "visible", false)));
        const _p$66 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$66)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.02, 0.22])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.92, 1]));
        const v_enter = _p$67;
        const v_change = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.5, 0.67]);
        const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.23, 0.35])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.405, 0.5]));
        const v_measure_height = _p$68;
        const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.68, 0.81])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.89, 0.94]));
        const v_focus = _p$69;
        const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_x_slide.val, "position");
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(0.046) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
        const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$70) * _M0FP36vectie14moontown_2dweb6bridge6number(v_enter);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "x", _p$71);
        const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_y_slide.val, "position");
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(0.34) * _M0FP36vectie14moontown_2dweb6bridge6number(v_change);
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$72) - _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$73) * _M0FP36vectie14moontown_2dweb6bridge6number(v_enter);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "z", _p$74);
        const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position");
        const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(v_first_contact) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$75) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_measure_height, v_focus]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$33, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.19, _p$76));
        const _tmp$34 = v_calibration_tip.val;
        const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_tip, "set", [0, _p$77, 0])]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_sensor_plate, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_point, "set", [0, 0.5, 0])]);
        const _p$78 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_measure_height, 0.99, ">");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_contact_lamp, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$78, () => {
          const _p$79 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(v_point, "distanceTo", [v_tip]), 0.005, "<");
          return _p$79;
        }));
        const _p$79 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_focus, 0.95, ">");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_sight, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_focal, "visible", _p$79));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, { _0: "run", _1: _p$65 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$42, _p$43, _tmp$15, _tmp$16, _p$44, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [1.2, 1.63, 4.28])]);
    const _p$45 = "多针共面度与测力台扫描";
    const _p$46 = "测力台逐一经过针卡四角，换点时先降下，比较各针尖相对同一块计量面的高度。";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 1.51, 0.43]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0, 0.38]);
    const _p$47 = () => {
      const v_points = _M0FP36vectie14moontown_2dweb6bridge4list([0, 2, 9, 11]);
      const group_106636 = v_height_rig.val;
      const v_fixture = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_106636, "fixture");
      const v_lamp = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_106636, "lamp");
      const v_sensor = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_106636, "sensor");
      const v_measured = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_datum = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_active = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$48 = (_v__, v_selected, v_mode) => {
        v_active.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
          const _p$49 = "run";
          const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$49);
          return _p$50;
        });
        v_active.val;
        const _p$49 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_fixture, "visible", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_feed_port.val, "payload"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_feed_port.val, "fork"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_test_die.val, "visible", false)));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$19 = { _0: "mount", _1: _p$48 };
      const _p$49 = (v_p) => {
        const _p$50 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$50)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
        const v_traverse = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "min", [_p$51, 3.99]);
        const v_i = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_traverse]);
        const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_traverse) - _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const v_sub = _p$52;
        const group_107148 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_locations, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))));
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_107148, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_107148, "1");
        let group_107192;
        const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
          group_107192 = _M0FP36vectie14moontown_2dweb6bridge4list([0.58, 0.17]);
        } else {
          const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          group_107192 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_locations, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$54))));
        }
        const v_px = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_107192, "0");
        const v_pz = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_107192, "1");
        const v_move = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_sub, 0, 0.34]);
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_sub, 0.35, 0.54])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_sub, 0.74, 0.99]));
        const v_up = _p$54;
        const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_x_slide.val, "position");
        const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp", [v_px, v_x, v_move])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "x", _p$55);
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_y_slide.val, "position");
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp", [v_pz, v_z, v_move])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "z", _p$56);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp", [0.19, v_first_contact, v_up]));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "userData"), "activeTip", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)));
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_up, 0.99, ">");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_lamp, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$57, () => {
          const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tips, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))));
          const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _p$59 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_measured, "set", [0, _p$58, 0])]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge4call(v_sensor, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_datum, "set", [0, 0.5, 0])])]), 0.007, "<");
          return _p$59;
        }));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$19, { _0: "run", _1: _p$49 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$45, _p$46, _tmp$17, _tmp$18, _p$47, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [1.09, 1.54, 4.58])]);
    const _p$48 = "四线接触电阻见证片";
    const _p$49 = "给参考载片接入两根供电针和两根测压针，在两个电流档测量接触损耗。读数按模型电路计算。";
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 1.54, 0.43]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([0.15, 0.31, 0.2]);
    const _p$50 = () => {
      const v_coupon = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_z_slide.val]);
      const _p$51 = "Prober Kelvin witness coupon";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_coupon, "name", _p$51);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_coupon, "userData", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "referenceOhms", _1: 0.184 }, { _0: "leadOhms", _1: 0.021 }], 2)));
      const _tmp$21 = v_disc.val;
      const _p$52 = "wafer";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_coupon, _p$52, 0, 0.323, 0, 0.84, 0.024]);
      const _tmp$22 = v_box.val;
      const _p$53 = "circuit";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_coupon, _p$53, 0, 0.348, 0, 0.44, 0.019, 0.35]);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 2, 9, 11]);
      const _p$54 = (v_index, v_i) => {
        const group_108190 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_locations, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_108190, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_108190, "1");
        const _p$55 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
        const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$55, 0);
        const v_force = _p$56;
        const _tmp$24 = v_box.val;
        let _tmp$25;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_force)) {
          const _p$57 = "warm";
          _tmp$25 = _p$57;
        } else {
          const _p$57 = "read";
          _tmp$25 = _p$57;
        }
        const _tmp$26 = _tmp$25;
        const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pad_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.004);
        const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_coupon, _tmp$26, v_x, _p$57, v_z, 0.049, 0.008, 0.052]);
        const _p$58 = `Prober Kelvin landing pad ${_M0FP36vectie14moontown_2dweb6bridge4text(v_index)}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_pad, "name", _p$58);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pad, "userData"), "oxideOhms", 0);
        const _tmp$27 = v_line.val;
        let _tmp$28;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_force)) {
          const _p$59 = "copper";
          _tmp$28 = _p$59;
        } else {
          const _p$59 = "green";
          _tmp$28 = _p$59;
        }
        const _tmp$29 = _tmp$28;
        const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.364, v_z]);
        const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(0.62);
        const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, 0.364, v_z]);
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(0.62);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_coupon, _tmp$29, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$30, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_p$60, 0.364, 0])]), 0.014]);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "index", _1: v_index }, { _0: "pad", _1: v_pad }, { _0: "force", _1: v_force }], 3));
      };
      const v_terminals = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "map", [_p$54]);
      const _tmp$24 = v_box.val;
      const _p$55 = "dark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_coupon, _p$55, 0, 0.376, 0, 0.175, 0.023, 0.098]);
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.078);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$56, 0.078]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$25 = 0;
      while (true) {
        const _ = _tmp$25;
        if (_ < _bind$5) {
          const item_108597 = _bind$6[_];
          const _tmp$26 = v_box.val;
          const _p$57 = "warm";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_coupon, _p$57, item_108597, 0.391, 0, 0.014, 0.012, 0.081]);
          _tmp$25 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_center = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_active = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$57 = (_v__, v_selected, v_mode) => {
        v_active.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
          const _p$58 = "run";
          const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$58);
          return _p$59;
        });
        _M0FP36vectie14moontown_2dweb6bridge3put(v_coupon, "visible", v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_feed_port.val, "payload"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_feed_port.val, "fork"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_test_die.val, "visible", false)));
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$26 = { _0: "mount", _1: _p$57 };
      const _p$58 = (v_p) => {
        const v_current = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coupon, "userData"), "current", 0);
        const _p$59 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$59)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.2, 0.53])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.82, 0.98]));
        const v_press = _p$60;
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp", [0.19, _M0FP36vectie14moontown_2dweb6bridge3add(v_first_contact, 0.042), v_press]));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_flex_probes.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position"), "y")]);
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.55, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$61, () => {
          const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.82, ">");
          return _p$62;
        }))) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_coupon, "userData");
        let _tmp$27;
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.68, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$62)) {
          _tmp$27 = 0.024;
        } else {
          _tmp$27 = 0.038;
        }
        v_current.val = _tmp$27;
        let v_contact_ohms = 0;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_terminals);
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$28 = 0;
        while (true) {
          const _ = _tmp$28;
          if (_ < _bind$8) {
            const item_109354 = _bind$9[_];
            const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_109354, "index");
            const v_pad = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_109354, "pad");
            const v_force = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_109354, "force");
            const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tips, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
            const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
            const v_actual = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_center, "set", [0, _p$63, 0])]);
            const v_landing = _M0FP36vectie14moontown_2dweb6bridge4call(v_pad, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_target, "set", [0, 0.5, 0])]);
            const v_gap = _M0FP36vectie14moontown_2dweb6bridge4call(v_actual, "distanceTo", [v_landing]);
            const _p$64 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_gap, 0.025, ">");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$64)) {
              return _M0FP36vectie14moontown_2dweb6bridge7missing;
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_force)) {
              const _tmp$30 = v_contact_ohms;
              const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3add(0.007, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pad, "userData"), "oxideOhms"));
              const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_gap) * _M0FP36vectie14moontown_2dweb6bridge6number(3.5);
              v_contact_ohms = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$30, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$31, _p$65));
              v_contact_ohms;
            }
            _tmp$28 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
        const _tmp$30 = { _0: "current", _1: v_current.val };
        const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_current.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_r, "referenceOhms"));
        const _tmp$31 = { _0: "senseVolts", _1: _p$63 };
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_current.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_r, "referenceOhms"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_r, "leadOhms")), v_contact_ohms));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "assign", [v_r, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, _tmp$31, { _0: "sourceVolts", _1: _p$64 }], 3))]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, { _0: "run", _1: _p$58 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$48, _p$49, _tmp$19, _tmp$20, _p$50, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.76, 1.09, 4.34])]);
    const _p$51 = "独立测温片与恒温核验";
    const _p$52 = "在温控吸盘落座见证片，分别比较中心和周边的电阻式温度传感器。恒温段取两个时刻，读数为模拟热响应。";
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 1.51, 0.43]);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.25, 0.34]);
    const _p$53 = () => {
      const v_wafer$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_z_slide.val, 0, 0.324, 0]);
      const _p$54 = "Prober thermal witness wafer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer$2, "name", _p$54);
      const _tmp$23 = v_disc.val;
      const _p$55 = "copper";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_wafer$2, _p$55, 0, 0, 0, 0.86, 0.026]);
      const v_setpoint = 46;
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0]);
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, 0]);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([0.25, 0]);
      const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _tmp$26, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$57]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.25])]);
      const _p$58 = (arg_0, v_i) => {
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        const _tmp$28 = v_box.val;
        const _p$59 = "read";
        const v_probe = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_wafer$2, _p$59, v_x, 0.024, v_z, 0.062, 0.02, 0.062]);
        const _p$60 = `Prober witness temperature sensor ${_M0FP36vectie14moontown_2dweb6bridge4text(v_i)}`;
        _M0FP36vectie14moontown_2dweb6bridge3put(v_probe, "name", _p$60);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_probe, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_probe, "material"), "clone", []));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_probe, "userData"), "sensorBias", 0);
        const _tmp$29 = v_line.val;
        const _p$61 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_wafer$2, _p$61, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.016, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.019, 0.32]), _M0FP36vectie14moontown_2dweb6bridge4list([0.2, 0.024, 0.36])]), 0.012]);
        return v_probe;
      };
      const v_thermistors = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "map", [_p$58]);
      const _tmp$28 = v_box.val;
      const _p$59 = "circuit";
      const v_puck = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_wafer$2, _p$59, 0.2, 0.034, 0.35, 0.095, 0.035, 0.079]);
      const _p$60 = "Prober thermal witness logger";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_puck, "name", _p$60);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_puck, "userData"), "setpoint", v_setpoint);
      const _tmp$29 = v_z_slide.val;
      const _p$61 = "Prober ceramic chuck";
      const v_chuck = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "getObjectByName", [_p$61]);
      const v_point = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0, 0, 0]);
      const v_active = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$62 = (_v__, v_selected, v_mode) => {
        v_active.val = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
          const _p$63 = "run";
          const _p$64 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$63);
          return _p$64;
        });
        _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer$2, "visible", v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val)) {
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_feed_port.val, "payload"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_feed_port.val, "fork"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_test_die.val, "visible", false)));
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      const _tmp$30 = { _0: "mount", _1: _p$62 };
      const _p$63 = (v_p) => {
        const _p$64 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active.val);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$64)) {
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        }
        const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer$2, "position");
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
        const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.09, 0.3]));
        const _p$66 = _tmp$32 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$65);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.324, _p$66));
        const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(8);
        const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$67) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step, [v_p, 0.3, 0.82]));
        const _p$69 = _tmp$33 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "exp", [_p$68]));
        const v_warming = _p$69;
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_wafer$2, "getWorldPosition", [v_point]), "distanceTo", [_M0FP36vectie14moontown_2dweb6bridge4call(v_chuck, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_face, "set", [0, 0.5, 0])])])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.013);
        const v_separation = _p$70;
        const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(8) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_separation]));
        const _p$72 = _tmp$36 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$71);
        const v_coupled = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "max", [0, _p$72]);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_thermistors);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$37 = 0;
        while (true) {
          const _ = _tmp$37;
          if (_ < _bind$5) {
            const item_111389 = _bind$6[_];
            const v_radial = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_111389, "position"), "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_111389, "position"), "z")]);
            const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_111389, "userData");
            const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_setpoint) - _M0FP36vectie14moontown_2dweb6bridge6number(23);
            const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$73) * _M0FP36vectie14moontown_2dweb6bridge6number(v_warming);
            const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$74) * _M0FP36vectie14moontown_2dweb6bridge6number(v_coupled);
            const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(23, _p$75));
            const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(0.9) * _M0FP36vectie14moontown_2dweb6bridge6number(v_radial);
            const _p$77 = _tmp$39 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$76);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "temperature", _M0FP36vectie14moontown_2dweb6bridge3add(_p$77, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_111389, "userData"), "sensorBias")));
            const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_111389, "material"), "color"), "set", [9882581]);
            const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_materials.val, "laser"), "color");
            const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_warming) * _M0FP36vectie14moontown_2dweb6bridge6number(v_coupled);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "lerp", [_tmp$41, _p$78]);
            _tmp$37 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, { _0: "run", _1: _p$63 }], 2));
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_assembly, [_p$51, _p$52, _tmp$21, _tmp$22, _p$53, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_vector.val, [0.91, 1.78, 4.92])]);
    const _p$54 = () => {
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_z_slide.val, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$55) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$56) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57) / _M0FP36vectie14moontown_2dweb6bridge6number(v_lift_pitch);
      const v_turns = _p$58;
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_lift_screws);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$23 = 0;
      while (true) {
        const _ = _tmp$23;
        if (_ < _bind$5) {
          const item_111840 = _bind$6[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_111840, "rotation"), "y", v_turns);
          _tmp$23 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_settle_cooling.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_result, [_p$54]);
  };
  v_probing.val = _p$7;
  const _p$8 = (v_id) => {
    const v_models = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "LI-03", _1: v_lithography.val }, { _0: "IN-05", _1: v_metrology.val }, { _0: "TE-06", _1: v_probing.val }], 3));
    const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_models, _M0FP36vectie14moontown_2dweb6bridge4text(v_id)));
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RangeError");
      const _p$10 = "Unknown optics cutaway: ";
      return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$10, v_id)]));
    }
    return _M0FP36vectie14moontown_2dweb6bridge4call(v_models, _M0FP36vectie14moontown_2dweb6bridge4text(v_id), []);
  };
  v_build_cutaway.val = _p$8;
  const _p$9 = (v_x, v_y, v_z) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [v_x, v_y, v_z]);
  v_vector.val = _p$9;
  v_shapes.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BoxGeometry"), []) }, { _0: "cylinder", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [0.5, 0.5, 1, 24]) }, { _0: "sphere", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes6sphere(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "SphereGeometry"), [0.5, 12, 8]) }], 3));
  const v_colors = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "shell", _1: 15395036 }, { _0: "floor", _1: 8360596 }, { _0: "frame", _1: 8755615 }, { _0: "dark", _1: 3229520 }, { _0: "steel", _1: 11978959 }, { _0: "warm", _1: 13012304 }, { _0: "copper", _1: 11762504 }, { _0: "cable", _1: 3492179 }, { _0: "green", _1: 5735291 }, { _0: "purple", _1: 7034260 }, { _0: "mirror", _1: 11706825 }, { _0: "glass", _1: 6001566 }, { _0: "wafer", _1: 8308688 }, { _0: "chip", _1: 11589843 }, { _0: "black", _1: 2372669 }, { _0: "circuit", _1: 3626831 }], 16));
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_colors]);
  const _p$10 = (arg_0) => {
    const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
    const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshStandardMaterial");
    const _tmp$4 = { _0: "color", _1: v_color };
    let _tmp$5;
    const _p$11 = "mirror";
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_name, _p$11);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
      _tmp$5 = 0.48;
    } else {
      _tmp$5 = 0.12;
    }
    return _M0FP36vectie14moontown_2dweb6bridge4list([v_name, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, { _0: "metalness", _1: _tmp$5 }, { _0: "roughness", _1: 0.68 }], 3))])]);
  };
  v_materials.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$10])]);
  _M0FP36vectie14moontown_2dweb6bridge3put(v_materials.val, "light", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 11696371 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.65 }, { _0: "depthWrite", _1: false }], 4))]));
  _M0FP36vectie14moontown_2dweb6bridge3put(v_materials.val, "laser", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16755810 }], 1))]));
  _M0FP36vectie14moontown_2dweb6bridge3put(v_materials.val, "read", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 10218955 }], 1))]));
  _M0FP36vectie14moontown_2dweb6bridge3put(v_materials.val, "pulse", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16571793 }], 1))]));
  v_scanner_wafer_diameter.val = 0.725;
  const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([33, 26]);
  const _p$11 = (v_mm) => {
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scanner_wafer_diameter.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) / _M0FP36vectie14moontown_2dweb6bridge6number(300);
    return _p$13;
  };
  v_scanner_field.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$11]);
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildCutaway", _1: v_build_cutaway.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb30equipment__cutaway__optics__js10initialize({"Rend": townImport0});
export const buildCutaway = townModule["buildCutaway"];
