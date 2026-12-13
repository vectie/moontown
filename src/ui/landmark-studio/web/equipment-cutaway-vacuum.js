// Generated from src/ui/town-web/equipment_cutaway_vacuum_js/module.mbt by scripts/build-web.mbtx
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes3has(p, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(p, key));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS306(curve, t) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(curve, "getPoint", [t]);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(curve, u) {
  let lengths;
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(curve, "moonTownArcLengths")) {
    lengths = _M0FP36vectie14moontown_2dweb6bridge3get(curve, "moonTownArcLengths");
  } else {
    const table = $make_array_len_and_init(201, 0);
    let previous = _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS306(curve, 0);
    let _tmp = 1;
    let _tmp$2 = true;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const next = _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS306(curve, (i + 0) / (200 + 0));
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
  return _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS306(curve, (lo + 0 + part) / (200 + 0));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const p = _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(item, _M0FP36vectie14moontown_2dweb6bridge6number(0 >>> 0 < args.length ? args[0] : $oob()));
  return args.length > 1 ? _M0FP36vectie14moontown_2dweb6bridge4call(1 >>> 0 < args.length ? args[1] : $oob(), "copy", [p]) : p;
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__set__z(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  return _M0FP36vectie14moontown_2dweb6bridge4call(item, "setXYZ", [0 >>> 0 < args.length ? args[0] : $oob(), _M0FP36vectie14moontown_2dweb6bridge4call(item, "getX", [0 >>> 0 < args.length ? args[0] : $oob()]), _M0FP36vectie14moontown_2dweb6bridge4call(item, "getY", [0 >>> 0 < args.length ? args[0] : $oob()]), 1 >>> 0 < args.length ? args[1] : $oob()]);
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
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS338(_env, key, data, width) {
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
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS338(_env, "position", self.positions, 3);
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS338(_env, "uv", self.uv, 2);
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
function _M0FP36vectie14moontown_2dweb30equipment__cutaway__vacuum__js22install__vacuum__parts(bindings, v_tau, v_paint, v_geometry, v_point, v_wave, v_step, v_live, v_apart, v_focus, v_group, v_mesh, v_box, v_bore, v_rectangle, v_circular_profile, v_extrude, v_horizontal_plate, v_disk, v_tube, v_arc, v_beam_flange, v_flange, v_mounts, v_cabinet, v_base, v_load_port, v_deposition_cover, v_etch_cover, v_implant_cover, v_wafer, v_pump, v_throttle_flanges, v_etch_exhaust, v_transfer_gate, v_shower_face, v_zoned_showerhead, v_single_wafer_load_lock, v_heated_pedestal, v_indexing_collar, v_deposition_index_drive, v_make_deposition) {
  const _p$2 = (v_parent, v_name, arg_2, arg_3, arg_4) => {
    const v_x = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
    const v_y = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0);
    const v_z = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0);
    const v_node = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_node, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_node, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge10method__if(v_parent, "add", [v_node]);
    return v_node;
  };
  v_group.val = _p$2;
  const _p$3 = (v_parent, v_shape, v_color, v_x, v_y, v_z, v_w, v_h, v_d) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_geometry.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_shape));
    let _tmp$3;
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge4kind(v_color);
    const _p$5 = "string";
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$4, _p$5);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$6)) {
      _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color));
    } else {
      _tmp$3 = v_color;
    }
    const v_node = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_tmp$2, _tmp$3]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_node, "position"), "set", [v_x, v_y, v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_node, "scale"), "set", [v_w, v_h, v_d]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_node]);
    return v_node;
  };
  v_mesh.val = _p$3;
  const _p$4 = (v_parent, v_color, v_x, v_y, v_z, v_w, v_h, v_d) => {
    const _tmp = v_mesh.val;
    const _p$5 = "box";
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$5, v_color, v_x, v_y, v_z, v_w, v_h, v_d]);
  };
  v_box.val = _p$4;
  const _p$5 = (v_shape, v_x, v_z, v_radius) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shape, "holes");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "absarc", [v_x, _p$6, v_radius, 0, v_tau.val, true])]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_bore.val = _p$5;
  const _p$6 = (v_left, v_right, v_half_depth) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half_depth);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "moveTo", [v_left, _p$7]);
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half_depth);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "lineTo", [v_right, _p$8]), "lineTo", [v_right, v_half_depth]), "lineTo", [v_left, v_half_depth]), "closePath", []);
  };
  v_rectangle.val = _p$6;
  const _p$7 = (v_radius) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "absarc", [0, 0, v_radius, 0, v_tau.val]);
  v_circular_profile.val = _p$7;
  const _p$8 = (v_shape, v_depth, arg_2) => {
    const v_curve_segments = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 12);
    return _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: v_depth }, { _0: "curveSegments", _1: v_curve_segments }, { _0: "bevelEnabled", _1: false }], 3))]);
  };
  v_extrude.val = _p$8;
  const _p$9 = (v_parent, v_name, v_color, v_shape, v_y, v_depth, v_segments) => {
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_extrude.val, [v_shape, v_depth, v_segments]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color))]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_plate, "name", v_name);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "rotation");
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$11);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "position"), "y", v_y);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_plate]);
    return v_plate;
  };
  v_horizontal_plate.val = _p$9;
  const _p$10 = (v_parent, v_color, v_x, v_y, v_z, v_diameter, v_thickness, arg_7, arg_8) => {
    const v_axis = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => {
      const _p$11 = "y";
      return _p$11;
    });
    const v_shape = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_8, () => {
      const _p$11 = "drum";
      return _p$11;
    });
    const v_item = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_mesh.val, [v_parent, v_shape, v_color, v_x, v_y, v_z, v_diameter, v_thickness, v_diameter]);
    const _p$11 = "x";
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$11);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$12)) {
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_item, "rotation");
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "z", _p$13);
    }
    const _p$13 = "z";
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$13);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_item, "rotation");
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$15);
    }
    return v_item;
  };
  v_disk.val = _p$10;
  const _p$11 = (v_parent, v_color, v_path, arg_3) => {
    const v_radius = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0.045);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
    const _p$12 = (v_coords) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_coords])]));
    const v_curve = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge4call(v_path, "map", [_p$12])]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, "length")) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
    const v_item = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_tmp$3, [v_curve, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "max", [8, _p$13]), v_radius, 8]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color))]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_item]);
    return v_curve;
  };
  v_tube.val = _p$11;
  const _p$12 = (v_parent, v_color, v_x, v_y, v_z, v_radius, v_depth, arg_7, arg_8, arg_9) => {
    const v_start = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => 0);
    const v_length = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_8, () => v_tau.val);
    const v_wall = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_9, () => 0.085);
    const v_core = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [v_radius, v_radius, v_depth, 48, 1, true, v_start, v_length]);
    const v_outer = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [_M0FP36vectie14moontown_2dweb6bridge3add(v_radius, v_wall), _M0FP36vectie14moontown_2dweb6bridge3add(v_radius, v_wall), v_depth, 48, 1, true, v_start, v_length]);
    const v_material = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color)), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_core, v_outer]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_3785 = _bind$3[_];
        const v_node = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [item_3785, v_material]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_node, "position"), "set", [v_x, v_y, v_z]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_node]);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "RingGeometry");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_radius, v_wall);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_start);
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$14 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
    const v_rim = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [v_radius, _tmp$4, 48, 1, _p$14, v_length]), v_material]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rim, "rotation");
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "x", _p$16);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rim, "position");
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "set", [v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$17), v_z]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_rim]);
    return v_rim;
  };
  v_arc.val = _p$12;
  const _p$13 = (v_parent, v_x, v_diameter, arg_3) => {
    const v_bore_ratio = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0.59);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_radius = _p$14;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "RingGeometry");
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(v_bore_ratio);
    const v_face = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_p$15, v_radius, 28]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_4327 = _bind$3[_];
        const v_rim = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_face, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "edge")]);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rim, "rotation");
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(item_4327);
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _p$18);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rim, "position");
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(item_4327) * _M0FP36vectie14moontown_2dweb6bridge6number(0.059);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "x", _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$19));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_rim]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_wall = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [v_radius, v_radius, 0.118, 28, 1, true]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "edge")]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wall, "rotation");
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "z", _p$17);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wall, "position"), "x", v_x);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_wall]);
    const _tmp$4 = v_flange.val;
    const _p$18 = "x";
    const _p$19 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, v_x, 0, 0, v_diameter, _p$18, _p$19, false]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_beam_flange.val = _p$13;
  const _p$14 = (v_parent, v_x, v_y, v_z, v_diameter, arg_5, arg_6, arg_7) => {
    const v_axis = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => {
      const _p$15 = "y";
      return _p$15;
    });
    const v_color = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => {
      const _p$15 = "metal";
      return _p$15;
    });
    const v_with_face = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => true);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_with_face)) {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disk.val, [v_parent, v_color, v_x, v_y, v_z, v_diameter, 0.095, v_axis]);
      const _tmp = v_disk.val;
      const _p$15 = "rubber";
      let _tmp$2;
      const _p$16 = "y";
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$16);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.06);
      } else {
        _tmp$2 = v_y;
      }
      const _tmp$3 = _tmp$2;
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.83);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$15, v_x, _tmp$3, v_z, _p$18, 0.04, v_axis]);
    }
    let v_i = 0;
    let first_5011 = true;
    while (true) {
      if (first_5011) {
        first_5011 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 12, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        break;
      }
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) / _M0FP36vectie14moontown_2dweb6bridge6number(12);
      const v_a = _p$17;
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) * _M0FP36vectie14moontown_2dweb6bridge6number(0.445);
      const v_u = _p$19;
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(0.445);
      const v_v = _p$21;
      let v_dx;
      const _p$22 = "x";
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$22);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        v_dx = 0.059;
      } else {
        v_dx = v_u;
      }
      let v_dy;
      const _p$24 = "y";
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$24);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
        v_dy = 0.059;
      } else {
        v_dy = v_v;
      }
      let v_dz;
      const _p$26 = "z";
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$26);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
        v_dz = 0.059;
      } else {
        const _p$28 = "x";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$28);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
          v_dz = v_u;
        } else {
          v_dz = v_v;
        }
      }
      const _tmp = v_disk.val;
      const _p$28 = "edge";
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, v_dx);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, v_dy);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_z, v_dz);
      const _p$29 = "pin";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$28, _tmp$2, _tmp$3, _tmp$4, 0.065, 0.046, v_axis, _p$29]);
      continue;
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_flange.val = _p$14;
  const _p$15 = (v_parent, v_xs, v_zs, v_y) => {
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_xs);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_5420 = _bind$3[_];
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_zs);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item_5440 = _bind$6[_$2];
            const _tmp$3 = v_disk.val;
            const _p$16 = "metal";
            const _p$17 = "y";
            const _p$18 = "pin";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$16, item_5420, v_y, item_5440, 0.088, 0.045, _p$17, _p$18]);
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
  v_mounts.val = _p$15;
  const _p$16 = (v_parent, v_x, v_y, v_z, v_w, v_h, v_d, arg_7) => {
    const v_indicator = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => {
      const _p$17 = "teal";
      return _p$17;
    });
    const _tmp = v_box.val;
    const _p$17 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$17, v_x, v_y, v_z, v_w, v_h, v_d]);
    const _tmp$2 = v_box.val;
    const _p$18 = "enamel";
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$19), 0.02);
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) - _M0FP36vectie14moontown_2dweb6bridge6number(0.085);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) - _M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$18, v_x, v_y, _tmp$3, _p$20, _p$21, 0.055]);
    const _tmp$4 = v_box.val;
    const _p$22 = "rubber";
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _p$24 = _tmp$5 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$23);
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$25);
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$26), 0.055);
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.52);
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$22, _p$24, _tmp$6, _tmp$7, _p$27, _p$28, 0.033]);
    const _tmp$8 = v_box.val;
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _p$30 = _tmp$9 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$31);
    const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$32), 0.081);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.41);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_parent, v_indicator, _p$30, _tmp$10, _tmp$11, _p$33, _p$34, 0.025]);
    let v_index = 0;
    let first_5888 = true;
    while (true) {
      if (first_5888) {
        first_5888 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 7, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
        break;
      }
      const _tmp$12 = v_box.val;
      const _p$36 = "edge";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
      const _p$38 = _tmp$13 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$37);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) * _M0FP36vectie14moontown_2dweb6bridge6number(0.085);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$38, _p$40);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _p$42 = _tmp$15 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$43), 0.063);
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_parent, _p$36, _tmp$14, _p$42, _tmp$16, _p$44, _p$45, 0.029]);
      continue;
    }
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$2) {
        const item_6049 = _bind$3[_];
        const _tmp$13 = v_box.val;
        const _p$36 = "metal";
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6049) * _M0FP36vectie14moontown_2dweb6bridge6number(v_w);
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) * _M0FP36vectie14moontown_2dweb6bridge6number(0.39);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$38);
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$39), 0.091);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) * _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_parent, _p$36, _tmp$14, v_y, _tmp$15, 0.058, _p$40, 0.062]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_cabinet.val = _p$16;
  const _p$17 = (v_parent, v_width, v_depth) => {
    const _tmp = v_box.val;
    const _p$18 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$18, 0, 0.26, 0, v_width, 0.26, v_depth]);
    const _tmp$2 = v_box.val;
    const _p$19 = "rail";
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$19, 0, 0.41, 0, _p$20, 0.078, _p$21]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_6318 = _bind$3[_];
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$5) {
            const item_6343 = _bind$6[_$2];
            const _tmp$5 = v_disk.val;
            const _p$24 = "rubber";
            const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6318);
            const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) - _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
            const _p$27 = _tmp$6 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$26);
            const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6343);
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) - _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
            const _p$30 = _tmp$7 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, _p$24, _p$27, 0.1, _p$30, 0.46, 0.17]);
            const _tmp$8 = v_disk.val;
            const _p$31 = "metal";
            const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6318);
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) - _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
            const _p$34 = _tmp$9 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$33);
            const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6343);
            const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) - _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
            const _p$37 = _tmp$10 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$36);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_parent, _p$31, _p$34, 0.19, _p$37, 0.25, 0.042]);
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
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$5) {
        const item_6554 = _bind$6[_];
        const _tmp$5 = v_box.val;
        const _p$24 = "teal";
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(item_6554) * _M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.93);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, _p$24, 0, 0.295, _p$26, _p$27, 0.12, 0.036]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_base.val = _p$17;
  const _p$18 = (v_bank, v_z, v_width, v_tone) => {
    const _tmp = v_group.val;
    const _p$19 = "FOUP load port";
    const v_port = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_bank, _p$19, 0, 0, v_z]);
    const _tmp$2 = v_box.val;
    const _p$20 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_port, _p$20, 0.04, 1.34, 0, 0.115, 1.42, v_width]);
    const _tmp$3 = v_box.val;
    const _p$21 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_port, _p$21, 0.18, 1.39, 0, 0.38, 0.05, _M0FP36vectie14moontown_2dweb6bridge3add(v_width, 0.055)]);
    const _tmp$4 = v_box.val;
    const _p$22 = "shell";
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.9);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_port, _p$22, 0.09, 0.87, 0, 0.14, 0.7, _p$23]);
    const _tmp$5 = v_box.val;
    const _p$24 = "rubber";
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.9);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_port, _p$24, 0.11, 1.81, 0, 0.038, 0.59, _p$25]);
    const _tmp$6 = v_box.val;
    const _p$26 = "edge";
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.77);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_port, _p$26, 0.16, 1.73, 0, 0.065, 0.58, _p$27]);
    const _tmp$7 = v_box.val;
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_port, v_tone, 0.3, 1.68, 0, 0.25, 0.46, _p$28]);
    const _tmp$8 = v_box.val;
    const _p$29 = "rubber";
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_port, _p$29, 0.44, 1.67, 0, 0.035, 0.37, _p$30]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$2) {
        const item_7148 = _bind$3[_];
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.51, 1.63, 1.75, 1.87]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$5) {
            const item_7181 = _bind$6[_$2];
            const _tmp$11 = v_box.val;
            const _p$32 = "edge";
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7148) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_port, _p$32, 0.31, item_7181, _p$34, 0.225, 0.027, 0.027]);
            _tmp$10 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$11 = v_disk.val;
        const _p$32 = "metal";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(item_7148) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(0.393);
        const _p$35 = "y";
        const _p$36 = "pin";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_port, _p$32, 0.164, 1.42, _p$34, 0.055, 0.029, _p$35, _p$36]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = v_box.val;
    const _p$32 = "frame";
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_port, _p$32, 0.33, 1.944, 0, 0.147, 0.05, _p$33]);
    const _tmp$11 = v_box.val;
    const _p$34 = "lime";
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_port, _p$34, 0.117, 2.065, _p$35, 0.022, 0.026, 0.073]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_load_port.val = _p$18;
  const _p$19 = (v_parent) => {
    const _tmp = v_group.val;
    const _p$20 = "VECTOR QSM enclosure and EFEM";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$20]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "userData");
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "inspectionDirection", _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 0.25, 0.75]));
    const _tmp$3 = v_group.val;
    const _p$22 = "Front-end handling module";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.52);
    const v_bank = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _p$22, _p$23, 0, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bank, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _tmp$4 = v_box.val;
    const _p$24 = "shell";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_bank, _p$24, _p$25, 1.87, 0, 0.27, 2.69, 3.92]);
    const _tmp$5 = v_box.val;
    const _p$26 = "shell";
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_bank, _p$26, _p$27, 3.23, 0, 1.14, 0.145, 3.99]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.8);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 1.8]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const item_8010 = _bind$3[_];
        const _tmp$7 = v_box.val;
        const _p$29 = "shell";
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_bank, _p$29, _p$30, 1.88, item_8010, 0.94, 2.7, 0.31]);
        const _tmp$8 = v_box.val;
        const _p$31 = "orange";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_bank, _p$31, 0, 1.89, item_8010, 0.032, 0.79, 0.15]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.06);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0, 1.06]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$5) {
        const item_8158 = _bind$6[_];
        const _tmp$8 = v_load_port.val;
        const _p$30 = "orange";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_bank, item_8158, 0.91, _p$30]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$8 = v_group.val;
    const _p$30 = "Quad-station process service panels";
    const v_qsm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shell, _p$30, 0.51]);
    const _tmp$9 = v_box.val;
    const _p$31 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_qsm, _p$31, 0, 3.03, 0, 5.64, 0.15, 4.38]);
    const _tmp$10 = v_box.val;
    const _p$32 = "frame";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_qsm, _p$32, 0, 1.78, _p$33, 5.61, 2.53, 0.12]);
    const _tmp$11 = v_box.val;
    const _p$34 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_qsm, _p$34, 2.78, 1.78, 0, 0.12, 2.53, 4.34]);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.11);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 2.11]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$8) {
        const item_8451 = _bind$9[_];
        const _tmp$13 = v_box.val;
        const _p$36 = "shell";
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.18);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_qsm, _p$36, _p$37, 1.777, item_8451, 0.81, 2.5, 0.13]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.82);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 1.73]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.01);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 1.8]), _M0FP36vectie14moontown_2dweb6bridge4list([1.82, 1.74])]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$11) {
        const item_8528 = _bind$12[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_8528, "0");
        const v_width = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_8528, "1");
        const _tmp$15 = v_box.val;
        const _p$38 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_qsm, _p$38, v_x, 1.8, 2.117, v_width, 2.46, 0.12]);
        const _tmp$16 = v_box.val;
        const _p$39 = "metal";
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.79);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_qsm, _p$39, v_x, 2.56, 2.21, _p$40, 0.47, 0.052]);
        const _tmp$17 = v_box.val;
        const _p$41 = "edge";
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_qsm, _p$41, v_x, 0.875, 2.213, _p$42, 0.45, 0.057]);
        const _tmp$18 = v_box.val;
        const _p$43 = "rubber";
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_qsm, _p$43, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$44), 1.72, 2.243, 0.078, 0.31, 0.076]);
        let v_slot = 0;
        let first_8841 = true;
        while (true) {
          if (first_8841) {
            first_8841 = false;
          } else {
            v_slot = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 1);
            v_slot;
          }
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_slot, 5, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
            break;
          }
          const _tmp$19 = v_box.val;
          const _p$46 = "frame";
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot) * _M0FP36vectie14moontown_2dweb6bridge6number(0.065);
          const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(0.744, _p$47);
          const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_qsm, _p$46, v_x, _tmp$20, 2.246, _p$48, 0.018, 0.027]);
          continue;
        }
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.19);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 1.22]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$14) {
        const item_8939 = _bind$15[_];
        const _tmp$16 = v_box.val;
        const _p$39 = "frame";
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_qsm, _p$39, item_8939, 3.23, _p$40, 1.17, 0.32, 0.73]);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.89);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$17 = 0;
        while (true) {
          const _$2 = _tmp$17;
          if (_$2 < _bind$17) {
            const item_9029 = _bind$18[_$2];
            const _tmp$18 = v_tube.val;
            const _p$43 = "metal";
            const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(item_8939) - _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
            const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 3.16, item_9029]);
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(item_8939) - _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, 3.44, item_9029]);
            const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(item_8939) - _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_qsm, _p$43, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$19, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 3.6, item_9029]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(item_8939, 0.18), 3.6, item_9029]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(item_8939, 0.36), 3.45, item_9029]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(item_8939, 0.39), 3.24, item_9029])]), 0.071]);
            _tmp$17 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_shell;
  };
  v_deposition_cover.val = _p$19;
  const _p$20 = (v_parent, v_center) => {
    const _tmp = v_group.val;
    const _p$21 = "Kiyo process module covers";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$21]);
    const _tmp$2 = v_group.val;
    const _p$22 = "Symmetric process head enclosure";
    const v_cover = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_shell, _p$22, v_center]);
    const _tmp$3 = v_disk.val;
    const _p$23 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_cover, _p$23, 0, 2.08, 0, 3.14, 0.19]);
    const _tmp$4 = v_disk.val;
    const _p$24 = "shell";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_cover, _p$24, 0, 2.37, 0, 2.9, 0.46]);
    const _tmp$5 = v_disk.val;
    const _p$25 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_cover, _p$25, 0, 2.63, 0, 2.97, 0.09]);
    const _tmp$6 = v_disk.val;
    const _p$26 = "shell";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_cover, _p$26, 0, 2.82, 0, 2.63, 0.34]);
    const _tmp$7 = v_flange.val;
    const _p$27 = "y";
    const _p$28 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_cover, 0, 2.653, 0, 2.82, _p$27, _p$28, false]);
    const _tmp$8 = v_mounts.val;
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.64]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.61);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_cover, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.61]), 3.17]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.84]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$2) {
        const item_9666 = _bind$3[_];
        const _tmp$11 = v_box.val;
        const _p$32 = "edge";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_cover, _p$32, 0, 3.07, item_9666, 1.71, 0.22, 0.34]);
        const _tmp$12 = v_box.val;
        const _p$33 = "shell";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_cover, _p$33, 0, 3.47, item_9666, 0.63, 0.69, 0.44]);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 0.56]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$13 = 0;
        while (true) {
          const _$2 = _tmp$13;
          if (_$2 < _bind$5) {
            const item_9804 = _bind$6[_$2];
            const _tmp$14 = v_box.val;
            const _p$35 = "rubber";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_cover, _p$35, item_9804, 3.24, item_9666, 0.11, 0.24, 0.084]);
            _tmp$13 = _$2 + 1 | 0;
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
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 1]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$5) {
        const item_9888 = _bind$6[_];
        const _tmp$12 = v_box.val;
        const _p$33 = "frame";
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(item_9888) * _M0FP36vectie14moontown_2dweb6bridge6number(1.48);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$33, v_center, 1.18, _p$34, 3.26, 1.46, 0.092]);
        const _tmp$13 = v_box.val;
        const _p$35 = "metal";
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(item_9888) * _M0FP36vectie14moontown_2dweb6bridge6number(1.548);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_shell, _p$35, v_center, 1.82, _p$36, 3.18, 0.23, 0.067]);
        const _tmp$14 = v_box.val;
        const _p$37 = "edge";
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(item_9888) * _M0FP36vectie14moontown_2dweb6bridge6number(1.531);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, _p$37, v_center, 1.05, _p$38, 2.67, 0.73, 0.043]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = v_group.val;
    const _p$33 = "Vacuum transfer and front control panel";
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.49);
    const v_transfer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$33, _p$34]);
    const _tmp$13 = v_box.val;
    const _p$35 = "shell";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_transfer, _p$35, 0, 1.49, 0, 2.1, 2.09, 2.72]);
    const _tmp$14 = v_box.val;
    const _p$36 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_transfer, _p$36, 0, 2.55, 0, 2.13, 0.14, 2.76]);
    const _tmp$15 = v_box.val;
    const _p$37 = "rubber";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_transfer, _p$37, _p$38, 2.06, 1.382, 0.85, 0.47, 0.051]);
    const _tmp$16 = v_box.val;
    const _p$39 = "glass";
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_transfer, _p$39, _p$40, 2.06, 1.414, 0.71, 0.35, 0.024]);
    const _tmp$17 = v_box.val;
    const _p$41 = "orange";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_transfer, _p$41, 0.51, 2.06, 1.4, 0.106, 0.11, 0.064]);
    const _tmp$18 = v_group.val;
    const _p$42 = "RF and vacuum service cabinet";
    const v_services = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_shell, _p$42, 2.91]);
    const _tmp$19 = v_box.val;
    const _p$43 = "shell";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_services, _p$43, 0, 1.72, 0, 0.96, 2.57, 3.22]);
    const _tmp$20 = v_box.val;
    const _p$44 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_services, _p$44, 0, 3.01, 0, 1.01, 0.15, 3.24]);
    const _tmp$21 = v_box.val;
    const _p$45 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_services, _p$45, 0, 1.22, 1.634, 0.74, 1.03, 0.056]);
    let v_slot = 0;
    let first_10655 = true;
    while (true) {
      if (first_10655) {
        first_10655 = false;
      } else {
        v_slot = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 1);
        v_slot;
      }
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_slot, 7, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
        break;
      }
      const _tmp$22 = v_box.val;
      const _p$47 = "rail";
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot) * _M0FP36vectie14moontown_2dweb6bridge6number(0.105);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_services, _p$47, 0, _M0FP36vectie14moontown_2dweb6bridge3add(0.84, _p$48), 1.673, 0.61, 0.027, 0.029]);
      continue;
    }
    const _tmp$22 = v_box.val;
    const _p$46 = "rubber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_services, _p$46, 0.31, 2.14, 1.634, 0.075, 0.32, 0.045]);
    return v_shell;
  };
  v_etch_cover.val = _p$20;
  const _p$21 = (v_parent) => {
    const _tmp = v_group.val;
    const _p$22 = "Purion H end station and beamline cover";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$22]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "userData"), "inspectionDirection", _M0FP36vectie14moontown_2dweb6bridge4list([1, 0.24, 0.76]));
    const _tmp$2 = v_group.val;
    const _p$23 = "Purion common four-port station";
    const v_bank = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_shell, _p$23, 3.86, 0, 0]);
    const _tmp$3 = v_box.val;
    const _p$24 = "shell";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.112);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_bank, _p$24, _p$25, 1.99, 0, 0.19, 3.06, 3.9]);
    const _tmp$4 = v_box.val;
    const _p$26 = "shell";
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_bank, _p$26, _p$27, 3.52, 0, 1.32, 0.135, 3.96]);
    const _tmp$5 = v_box.val;
    const _p$28 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_bank, _p$28, 0.01, 2.69, 0, 0.074, 0.69, 3.38]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.29);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _p$30, 0.43, 1.29]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const item_11350 = _bind$3[_];
        const _tmp$7 = v_load_port.val;
        const _p$31 = "lavender";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_bank, item_11350, 0.77, _p$31]);
        const _tmp$8 = v_box.val;
        const _p$32 = "rubber";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_bank, _p$32, 0.06, 2.62, item_11350, 0.052, 0.47, 0.66]);
        const _tmp$9 = v_box.val;
        const _p$33 = "blue";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_bank, _p$33, 0.097, 2.62, item_11350, 0.022, 0.34, 0.51]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.76);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 1.76]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$5) {
        const item_11529 = _bind$6[_];
        const _tmp$8 = v_box.val;
        const _p$32 = "shell";
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_bank, _p$32, _p$33, 1.98, item_11529, 0.94, 3, 0.31]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$8 = v_group.val;
    const _p$32 = "End station operator display";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.84);
    const v_control = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_bank, _p$32, 0.12, 2.14, _p$33]);
    const _tmp$9 = v_box.val;
    const _p$34 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_control, _p$34, 0.16, 0, 0, 0.42, 0.08, 0.105]);
    const _tmp$10 = v_box.val;
    const _p$35 = "rubber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_control, _p$35, 0.38, 0.16, 0, 0.072, 0.43, 0.37]);
    const _tmp$11 = v_box.val;
    const _p$36 = "glass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_control, _p$36, 0.427, 0.16, 0, 0.02, 0.35, 0.3]);
    const _tmp$12 = v_box.val;
    const _p$37 = "metal";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_control, _p$37, 0.365, _p$38, 0, 0.33, 0.04, 0.37]);
    const _p$39 = "lime";
    const _p$40 = "brass";
    const _p$41 = "orange";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40, _p$41]), "entries", []));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$8) {
        const item_11874 = _bind$9[_];
        const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_11874, "0");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_11874, "1");
        const _tmp$14 = v_disk.val;
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.075);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(3.66, _p$43);
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.71);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_bank, v_color, _p$42, _tmp$15, _p$44, 0.097, 0.068]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = v_group.val;
    const _p$42 = "High-voltage source and scan cabinets";
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const v_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, _p$42, _p$43]);
    const _tmp$15 = v_box.val;
    const _p$44 = "shell";
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.25);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_source, _p$44, _p$45, 2.77, _p$46, 3.72, 0.13, 3.76]);
    const _tmp$16 = v_box.val;
    const _p$47 = "shell";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_source, _p$47, 1.91, 3.08, _p$48, 2.7, 0.14, 3.76]);
    const _tmp$17 = v_box.val;
    const _p$49 = "frame";
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.14);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_source, _p$49, _p$50, 1.61, _p$51, 0.11, 2.26, 3.7]);
    const _tmp$18 = v_box.val;
    const _p$52 = "shell";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.35);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_source, _p$52, _p$53, 2.77, _p$54, 2.49, 0.13, 0.81]);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.79);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$55, 0.725]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$19 = 0;
    while (true) {
      const _ = _tmp$19;
      if (_ < _bind$11) {
        const item_12435 = _bind$12[_];
        const _tmp$20 = v_box.val;
        const _p$56 = "shell";
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.35);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_source, _p$56, item_12435, 1.575, _p$57, 0.09, 2.29, 0.81]);
        _tmp$19 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.94);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$56, 1.79]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$20 = 0;
    while (true) {
      const _ = _tmp$20;
      if (_ < _bind$14) {
        const item_12515 = _bind$15[_];
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.45);
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$57, 1.29, 2.72]);
        const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$21, _M0FP36vectie14moontown_2dweb6bridge4list([_p$58, 1.24, 2.72]), _M0FP36vectie14moontown_2dweb6bridge4list([0.09, 1.19, 2.72]), _M0FP36vectie14moontown_2dweb6bridge4list([1.39, 1.32, 3.04]), _M0FP36vectie14moontown_2dweb6bridge4list([2.69, 1.2, 3.04])]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$22 = 0;
        while (true) {
          const _$2 = _tmp$22;
          if (_$2 < _bind$17) {
            const item_12551 = _bind$18[_$2];
            const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_12551, "0");
            const v_w = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_12551, "1");
            const v_top = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_12551, "2");
            const v_normal = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [item_12515]);
            let v_door_z;
            const _p$59 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_12515, 0, "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$59, () => {
              const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
              const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, _p$60, ">=");
              return _p$61;
            }), () => {
              const _p$60 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, 0.09, "<=");
              return _p$60;
            }))) {
              const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.74);
              v_door_z = _p$60;
            } else {
              v_door_z = item_12515;
            }
            const _tmp$23 = v_box.val;
            const _p$60 = "shell";
            const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.43, v_top)) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
            const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.43);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_source, _p$60, v_x, _p$61, v_door_z, v_w, _p$62, 0.107]);
            const _tmp$24 = v_box.val;
            const _p$63 = "edge";
            const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) * _M0FP36vectie14moontown_2dweb6bridge6number(0.33);
            const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$64);
            const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_normal) * _M0FP36vectie14moontown_2dweb6bridge6number(0.071);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_source, _p$63, _tmp$25, 1.54, _M0FP36vectie14moontown_2dweb6bridge3add(v_door_z, _p$65), 0.062, 0.32, 0.047]);
            let v_slot = 0;
            let first_12900 = true;
            while (true) {
              if (first_12900) {
                first_12900 = false;
              } else {
                v_slot = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 1);
                v_slot;
              }
              const _p$66 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_slot, 4, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$66)) {
                break;
              }
              const _tmp$26 = v_box.val;
              const _p$67 = "frame";
              const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot) * _M0FP36vectie14moontown_2dweb6bridge6number(0.056);
              const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3add(0.68, _p$68);
              const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(v_normal) * _M0FP36vectie14moontown_2dweb6bridge6number(0.057);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_source, _p$67, v_x, _tmp$27, _M0FP36vectie14moontown_2dweb6bridge3add(v_door_z, _p$69), 0.64, 0.019, 0.013]);
              continue;
            }
            _tmp$22 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$20 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v_shell;
  };
  v_implant_cover.val = _p$21;
  const _p$22 = (v_parent, v_x, v_y, v_z, v_diameter, arg_5) => {
    const v_axis = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => {
      const _p$23 = "y";
      return _p$23;
    });
    const _tmp = v_group.val;
    const _p$23 = "Wafer";
    const v_puck = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$23, v_x, v_y, v_z]);
    const _tmp$2 = v_disk.val;
    const _p$24 = "rubber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_puck, _p$24, 0, 0, 0, v_diameter, 0.044]);
    const _tmp$3 = v_disk.val;
    const _p$25 = "wafer";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.97);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_puck, _p$25, 0, 0.03, 0, _p$26, 0.024]);
    const _tmp$4 = v_box.val;
    const _p$27 = "ceramic";
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.435);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_puck, _p$27, 0, 0.048, _p$28, 0.057, 0.015, 0.06]);
    const _p$29 = "x";
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_axis, _p$29);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_puck, "rotation");
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "z", _p$31);
    }
    return v_puck;
  };
  v_wafer.val = _p$22;
  const _p$23 = (v_parent, v_x, v_y, v_z, arg_4) => {
    const v_diameter = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0.56);
    const _tmp = v_group.val;
    const _p$24 = "Turbo rotor";
    const v_rotor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$24, v_x, v_y, v_z]);
    const _tmp$2 = v_disk.val;
    const _p$25 = "edge";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_parent, _p$25, v_x, _p$26, v_z, _M0FP36vectie14moontown_2dweb6bridge3add(v_diameter, 0.12), 0.28]);
    const _tmp$3 = v_disk.val;
    const _p$27 = "metal";
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.046);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.98);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_parent, _p$27, v_x, _p$28, v_z, _p$29, 0.066]);
    const _tmp$4 = v_disk.val;
    const _p$30 = "ceramic";
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_rotor, _p$30, 0, 0.044, 0, _p$31, 0.09]);
    let v_i = 0;
    let first_13661 = true;
    while (true) {
      if (first_13661) {
        first_13661 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 10, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
        break;
      }
      const _tmp$5 = v_group.val;
      const _p$33 = "Rotor blade";
      const v_blade = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_rotor, _p$33]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "rotation");
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "y", _p$35);
      const _tmp$7 = v_box.val;
      const _p$36 = "rail";
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diameter) * _M0FP36vectie14moontown_2dweb6bridge6number(0.27);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_blade, _p$36, _p$37, 0.03, 0, _p$38, 0.04, 0.037]), "rotation");
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "y", _p$39);
      continue;
    }
    return v_rotor;
  };
  v_pump.val = _p$23;
  const _p$24 = (v_valve, v_bore_radius) => {
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_bore_radius);
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) / _M0FP36vectie14moontown_2dweb6bridge6number(160);
    const v_mm = _p$26;
    const _tmp = v_circular_profile.val;
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(112.5) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    const v_profile = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$27]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bore.val, [v_profile, 0, 0, v_bore_radius]);
    let v_i = 0;
    let first_14133 = true;
    while (true) {
      if (first_14133) {
        first_14133 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 8, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        break;
      }
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 0.5));
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(8);
      const v_a = _p$30;
      const _tmp$2 = v_bore.val;
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(100) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(100) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(5.5) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_profile, _p$32, _p$34, _p$35]);
      continue;
    }
    const _tmp$2 = v_extrude.val;
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(16) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_profile, _p$28, 24]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.158);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.158]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_14297 = _bind$3[_];
        const v_flange$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_ring, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "metal")]);
        const _p$30 = "DN160 ISO-F throttle flange";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_flange$2, "name", _p$30);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_flange$2, "rotation");
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "y", _p$31);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_flange$2, "position");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(item_14297);
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(8) * _M0FP36vectie14moontown_2dweb6bridge6number(v_mm);
        const _p$33 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$32);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "x", _p$33);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_valve, "add", [v_flange$2]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_throttle_flanges.val = _p$24;
  const _p$25 = (v_root) => {
    const v_duct = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$26 = (v_parent, v_x, v_length, v_radius) => {
      const v_material = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "edge"), "clone", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry");
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_wall = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [v_radius, v_radius, v_length, 28, 1, true, _p$27, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")]), v_material]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wall, "rotation");
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "z", _p$28);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wall, "position"), "x", v_x);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_wall]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_duct.val = _p$26;
    const v_axis_y = 1.224;
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const v_axis_z = _p$27;
    const v_valve_x = 2.02;
    const v_pump_x = 2.91;
    const _tmp = v_group.val;
    const _p$28 = "Confinement ring outlet to throttle";
    const v_collector = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$28]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([1.51, 1.335, 0]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([1.51, 1.039, 0]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([1.59, 1.011, _p$29]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    const v_plenum_path = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([1.565, 1.125, _p$30]), _M0FP36vectie14moontown_2dweb6bridge4list([1.565, v_axis_y, v_axis_z])]);
    const _tmp$5 = v_tube.val;
    const _p$31 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_collector, _p$31, _M0FP36vectie14moontown_2dweb6bridge4call(v_plenum_path, "slice", [1]), 0.092]);
    const v_sight = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_collector, "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "material"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sight, "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sight, "opacity", 0.32);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sight, "depthWrite", false);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_collector, "children"), _M0FP36vectie14moontown_2dweb6bridge4text(0)), "material", v_sight);
    const _tmp$6 = v_group.val;
    const _p$32 = "Sectioned butterfly valve";
    const v_valve = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_root, _p$32, v_valve_x, v_axis_y, v_axis_z]);
    const v_bore$2 = 0.147;
    const _tmp$7 = v_duct.val;
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_valve, _p$33, 0.45, v_bore$2]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_duct.val, [v_valve, 0.45, 0.82, v_bore$2]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_throttle_flanges.val, [v_valve, v_bore$2]);
    const _tmp$8 = v_group.val;
    const _p$34 = "Butterfly plate and stem";
    const v_gate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_valve, _p$34]);
    const _tmp$9 = v_disk.val;
    const _p$35 = "metal";
    const _p$36 = "x";
    const v_seal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_gate, _p$35, 0, 0, 0, 0.29, 0.026, _p$36]);
    const _p$37 = "Butterfly shutoff disc";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_seal, "name", _p$37);
    const _tmp$10 = v_disk.val;
    const _p$38 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_gate, _p$38, 0, 0.079, 0, 0.037, 0.526]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.081);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 0, 0.081]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_15788 = _bind$3[_];
        const _tmp$12 = v_disk.val;
        const _p$40 = "rail";
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.023);
        const _p$42 = "x";
        const _p$43 = "pin";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_gate, _p$40, _p$41, item_15788, 0, 0.026, 0.025, _p$42, _p$43]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.168);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 0.169]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$5) {
        const item_15871 = _bind$6[_];
        const _tmp$13 = v_disk.val;
        const _p$41 = "edge";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_valve, _p$41, 0, item_15871, 0, 0.094, 0.043]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.199, 0.224]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$8) {
        const item_15939 = _bind$9[_];
        const _tmp$14 = v_arc.val;
        const _p$41 = "rubber";
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_valve, _p$41, 0, item_15939, 0, 0.018, 0.016, 0, v_tau.val, 0.014]);
        const _p$42 = "Rotary feedthrough seal";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "name", _p$42);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = v_group.val;
    const _p$41 = "Split clamp shaft coupling";
    const v_coupling = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_gate, _p$41, 0, 0.259, 0]);
    const _tmp$15 = v_arc.val;
    const _p$42 = "brass";
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_coupling, _p$42, 0, 0, 0, 0.018, 0.063, 0.08, _p$43, 0.037]);
    const _tmp$16 = v_disk.val;
    const _p$44 = "metal";
    const _p$45 = "z";
    const _p$46 = "pin";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_coupling, _p$44, 0.036, 0.011, 0, 0.023, 0.061, _p$45, _p$46]);
    const _tmp$17 = v_group.val;
    const _p$47 = "Stepper encoder rotor";
    const v_encoder = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_gate, _p$47, 0, 0.348, 0]);
    const _tmp$18 = v_disk.val;
    const _p$48 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_encoder, _p$48, 0, 0, 0, 0.118, 0.031]);
    const _tmp$19 = v_box.val;
    const _p$49 = "brass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_encoder, _p$49, 0.044, 0.019, 0, 0.023, 0.008, 0.025]);
    const _tmp$20 = v_box.val;
    const _p$50 = "frame";
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.054);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_valve, _p$50, 0, 0.425, _p$51, 0.205, 0.163, 0.12]);
    const _tmp$21 = v_box.val;
    const _p$52 = "rail";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.054);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_valve, _p$52, 0, 0.511, _p$53, 0.21, 0.025, 0.133]);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$54, 0.07]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$11) {
        const item_16501 = _bind$12[_];
        const _tmp$23 = v_disk.val;
        const _p$55 = "edge";
        const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
        const _p$57 = "z";
        const _p$58 = "pin";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_valve, _p$55, item_16501, 0.459, _p$56, 0.047, 0.048, _p$57, _p$58]);
        _tmp$22 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$23 = v_group.val;
    const _p$55 = "Turbomolecular pump section";
    const v_pump$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_root, _p$55, v_pump_x, 0.69, v_axis_z]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pump$2, "userData"), "efficiency", 1);
    const _tmp$24 = v_arc.val;
    const _p$56 = "edge";
    const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.52);
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_pump$2, _p$56, 0, 0.246, 0, 0.375, 0.576, _p$57, _p$58, 0.053]);
    const _tmp$25 = v_group.val;
    const _p$59 = "Top inlet flange";
    const v_inlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_pump$2, _p$59, 0, 0.526, 0]);
    const _tmp$26 = v_arc.val;
    const _p$60 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_inlet, _p$60, 0, 0, 0, 0.369, 0.052, 0, v_tau.val, 0.072]);
    const _tmp$27 = v_flange.val;
    const _p$61 = "y";
    const _p$62 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_inlet, 0, 0.007, 0, 0.862, _p$61, _p$62, false]);
    const _tmp$28 = v_disk.val;
    const _p$63 = "frame";
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_pump$2, _p$63, 0, _p$64, 0, 0.79, 0.182]);
    const _tmp$29 = v_disk.val;
    const _p$65 = "rubber";
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.059);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_pump$2, _p$65, 0, _p$66, 0, 0.659, 0.06]);
    const _tmp$30 = v_disk.val;
    const _p$67 = "edge";
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.074);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_pump$2, _p$67, 0, _p$68, 0, 0.246, 0.297]);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.43]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$31 = 0;
    while (true) {
      const _ = _tmp$31;
      if (_ < _bind$14) {
        const item_17041 = _bind$15[_];
        const _tmp$32 = v_disk.val;
        const _p$69 = "metal";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_pump$2, _p$69, 0, item_17041, 0, 0.188, 0.052]);
        _tmp$31 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$32 = v_group.val;
    const _p$69 = "ET turbo rotor shaft";
    const v_rotor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_pump$2, _p$69]);
    const _tmp$33 = v_group.val;
    const _p$70 = "ET turbo fixed stator";
    const v_stator = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_pump$2, _p$70]);
    const _tmp$34 = v_disk.val;
    const _p$71 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_rotor, _p$71, 0, 0.215, 0, 0.078, 0.586]);
    const v_rotor_blades = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_geometry.val, "box"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "rail"), 36]);
    const v_stator_blades = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_geometry.val, "box"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "brass"), 36]);
    const v_blade = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Object3D"), []);
    let v_row = 0;
    let first_17439 = true;
    while (true) {
      if (first_17439) {
        first_17439 = false;
      } else {
        v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_row, 1);
        v_row;
      }
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row, 3, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$72)) {
        break;
      }
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6number(0.394);
      const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.139);
      const _p$74 = _tmp$35 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$73);
      const v_y = _p$74;
      const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.025);
      const v_inner = _M0FP36vectie14moontown_2dweb6bridge3add(0.105, _p$75);
      const v_outer = 0.351;
      const _tmp$36 = v_disk.val;
      const _p$76 = "metal";
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(v_inner) * _M0FP36vectie14moontown_2dweb6bridge6number(2.08);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_rotor, _p$76, 0, v_y, 0, _p$77, 0.039]);
      const _tmp$37 = v_arc.val;
      const _p$78 = "metal";
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.066);
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.98);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_stator, _p$78, 0, _p$79, 0, 0.352, 0.035, _p$80, _p$81, 0.022]);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([v_rotor_blades, 1]);
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$38, _M0FP36vectie14moontown_2dweb6bridge4list([v_stator_blades, _p$82])]));
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$39 = 0;
      while (true) {
        const _ = _tmp$39;
        if (_ < _bind$17) {
          const item_17681 = _bind$18[_];
          const v_pack = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_17681, "0");
          const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_17681, "1");
          let v_i = 0;
          let first_17752 = true;
          while (true) {
            if (first_17752) {
              first_17752 = false;
            } else {
              v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
              v_i;
            }
            const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 12, "<");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$83)) {
              break;
            }
            const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
            const _tmp$41 = v_i;
            let _tmp$42;
            const _p$84 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$84)) {
              _tmp$42 = 0.5;
            } else {
              _tmp$42 = 0;
            }
            const _p$85 = _tmp$40 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$41, _tmp$42));
            const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$85) / _M0FP36vectie14moontown_2dweb6bridge6number(12);
            const v_angle = _p$86;
            const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_inner, v_outer)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const v_radius = _p$87;
            const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "position");
            const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
            let _tmp$44;
            const _p$89 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$89)) {
              const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.066);
              _tmp$44 = _p$90;
            } else {
              _tmp$44 = 0;
            }
            const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _tmp$44);
            const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "set", [_p$88, _tmp$45, _p$90]);
            const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "rotation");
            const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.53);
            const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_angle);
            const _p$93 = "YXZ";
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "set", [_p$91, _p$92, 0, _p$93]);
            const _tmp$47 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "scale");
            const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_outer) - _M0FP36vectie14moontown_2dweb6bridge6number(v_inner);
            const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6number(0.079);
            const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.008);
            const _p$96 = _tmp$48 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$95);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "set", [_p$94, 0.018, _p$96]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_blade, "updateMatrix", []);
            const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(12);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_pack, "setMatrixAt", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$97, v_i), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "matrix")]);
            continue;
          }
          _tmp$39 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rotor, "add", [v_rotor_blades]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_stator, "add", [v_stator_blades]);
    const _tmp$35 = v_tube.val;
    const _p$72 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_root, _p$72, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_pump_x, 0.314), 0.58, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, 0.12)]), _M0FP36vectie14moontown_2dweb6bridge4list([3.44, 0.58, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, 0.12)]), _M0FP36vectie14moontown_2dweb6bridge4list([3.54, 0.545, 0.09]), _M0FP36vectie14moontown_2dweb6bridge4list([3.54, 0.545, 0.55])]), 0.059]);
    const _tmp$36 = v_flange.val;
    const _p$73 = "z";
    const _p$74 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_root, 3.54, 0.546, 0.53, 0.22, _p$73, _p$74, false]);
    const _p$75 = (v_vertices) => {
      const v_trace = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CurvePath"), []);
      const _p$76 = (v_coords) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_coords])]));
      const v_points = _M0FP36vectie14moontown_2dweb6bridge4call(v_vertices, "map", [_p$76]);
      let v_i = 1;
      let first_18523 = true;
      while (true) {
        if (first_18523) {
          first_18523 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$77 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$77)) {
          break;
        }
        const _tmp$37 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineCurve3");
        const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_trace, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$37, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$78)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))])]);
        continue;
      }
      return v_trace;
    };
    const v_route = _p$75;
    const v_witnesses = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.088);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$76, 0.088]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$37 = 0;
    while (true) {
      const _ = _tmp$37;
      if (_ < _bind$17) {
        const item_18661 = _bind$18[_];
        const v_feed = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([1.55, v_axis_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, item_18661)]), _M0FP36vectie14moontown_2dweb6bridge4list([1.95, v_axis_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, item_18661)])]);
        const v_before = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_route, [v_feed]);
        const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_feed]);
        const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([2.22, v_axis_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, item_18661)])]);
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([2.66, v_axis_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, item_18661)])]);
        const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pump_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_axis_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.106);
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$77, _p$78, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, item_18661)])]);
        const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pump_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$79, 0.746, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, item_18661)])]);
        const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pump_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
        const v_outlet = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$38, _tmp$39, _tmp$40, _tmp$41, _tmp$42, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 0.585, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, 0.12)])]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_pump_x, 0.314), 0.58, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, 0.12)])]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([3.44, 0.58, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, 0.12)])]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([3.54, 0.545, 0.55])])]));
        const v_after = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_route, [v_outlet]);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([1.015, 1.49, 0])]);
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([1.39, 1.354, 0])]);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
        const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_connected = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_route, [_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$43, _tmp$44, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_plenum_path, "slice", [0, _p$81])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_outlet])]))]);
        let v_i = 0;
        let first_19183 = true;
        while (true) {
          if (first_19183) {
            first_19183 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$82 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$82)) {
            break;
          }
          const _tmp$46 = v_mesh.val;
          const _p$83 = "dot";
          const _p$84 = "blue";
          const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_root, _p$83, _p$84, 0, 0, 0, 0.044, 0.044, 0.044]);
          const _p$85 = "Throttle exhaust tracer";
          _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", _p$85);
          const _tmp$47 = { _0: "dot", _1: v_dot };
          const _tmp$48 = { _0: "before", _1: v_before };
          const _tmp$49 = { _0: "after", _1: v_after };
          const _tmp$50 = { _0: "connected", _1: v_connected };
          const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(6);
          let _tmp$51;
          const _p$87 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_18661, 0, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$87)) {
            _tmp$51 = 0.075;
          } else {
            _tmp$51 = 0;
          }
          const _p$88 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$86, _tmp$51)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_witnesses, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$47, _tmp$48, _tmp$49, _tmp$50, { _0: "offset", _1: _p$88 }], 5))]);
          continue;
        }
        _tmp$37 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$77 = (v_phase, v_active, v_gap, arg_3) => {
      const v_joined = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => false);
      let v_opening;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$78);
        let _tmp$39;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_joined)) {
          const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_phase, 0.05, 0.2])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_phase, 0.83, 0.96]));
          _tmp$39 = _p$79;
        } else {
          _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wave.val, [v_phase]);
        }
        const _p$79 = _tmp$38 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$39);
        v_opening = _p$79;
      } else {
        v_opening = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_collector, "visible", v_joined);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gate, "rotation"), "y", v_opening);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rotor, "rotation");
      let _tmp$39;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(3.6);
        const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$78) * _M0FP36vectie14moontown_2dweb6bridge6number(v_phase);
        const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$79) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pump$2, "userData"), "efficiency"));
        _tmp$39 = _p$80;
      } else {
        _tmp$39 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "y", _tmp$39);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rotor, "position");
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_gap) * _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "y", _p$78);
      const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_inlet, "position");
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_gap) * _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.526, _p$79));
      const v_disc_opening = _M0FP36vectie14moontown_2dweb6bridge3add(v_opening, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_seal, "rotation"), "y"));
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(0.145) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_disc_opening])]));
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(0.013) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_disc_opening])]));
      const v_projected = _M0FP36vectie14moontown_2dweb6bridge3add(_p$80, _p$81);
      let v_throughput;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(0.145) - _M0FP36vectie14moontown_2dweb6bridge6number(v_projected);
        const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$82) / _M0FP36vectie14moontown_2dweb6bridge6number(0.132);
        const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "clamp", [_p$83, 0, 1])) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pump$2, "userData"), "efficiency"));
        v_throughput = _p$84;
      } else {
        v_throughput = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pump$2, "userData"), "throughput", v_throughput);
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_projected, 0.088, "<");
      const v_pass = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$82, () => {
        const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_throughput, 0.2, ">");
        return _p$83;
      });
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_witnesses);
      const _bind$20 = _bind$19.len;
      const _bind$21 = _bind$19.buf;
      let _tmp$42 = 0;
      while (true) {
        const _ = _tmp$42;
        if (_ < _bind$20) {
          const item_20111 = _bind$21[_];
          const v_dot = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20111, "dot");
          const v_before = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20111, "before");
          const v_after = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20111, "after");
          const v_connected = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20111, "connected");
          const v_offset = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_20111, "offset");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
            const _p$83 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_joined);
            return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$83, () => v_pass);
          }));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_joined) ? _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "lime") : _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "blue"));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "visible"))) {
            const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge5truth(v_joined) ? v_connected : _M0FP36vectie14moontown_2dweb6bridge5truth(v_pass) ? v_after : v_before;
            const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(2.3);
            const _p$84 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$83, v_offset)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "getPoint", [_p$84, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
          } else {
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
          }
          _tmp$42 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$77;
  };
  v_etch_exhaust.val = _p$25;
  const _p$26 = (v_parent, v_x, arg_2, arg_3) => {
    const v_y = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 1.35);
    const v_z = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => 0);
    const _tmp = v_group.val;
    const _p$27 = "Slit valve";
    const v_gate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$27, v_x, v_y, v_z]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_20548 = _bind$3[_];
        const _tmp$3 = v_box.val;
        const _p$29 = "rail";
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(item_20548) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_gate, _p$29, 0, 0.19, _p$30, 0.19, 0.89, 0.105]);
        const _tmp$4 = v_disk.val;
        const _p$31 = "metal";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(item_20548) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_gate, _p$31, 0, 0.64, _p$32, 0.085, 0.16]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = v_box.val;
    const _p$29 = "edge";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_gate, _p$29, 0, _p$30, 0, 0.23, 0.12, 0.94]);
    const _tmp$4 = v_box.val;
    const _p$31 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_gate, _p$31, 0, 0.51, 0, 0.26, 0.11, 1.08]);
    const _tmp$5 = v_group.val;
    const _p$32 = "Valve blade";
    const v_shutter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_gate, _p$32]);
    const _tmp$6 = v_box.val;
    const _p$33 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shutter, _p$33, 0, 0.05, 0, 0.12, 0.46, 0.89]);
    const _tmp$7 = v_box.val;
    const _p$34 = "rubber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shutter, _p$34, 0.069, 0.02, 0, 0.03, 0.29, 0.79]);
    return v_shutter;
  };
  v_transfer_gate.val = _p$26;
  const _p$27 = (v_parent, v_x, v_y, v_z) => {
    const v_rings = _M0FP36vectie14moontown_2dweb6bridge4list([6, 12, 18, 24]);
    const v_holes = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_geometry.val, "pin"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "rail"), 61]);
    const v_pose = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Object3D"), []);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "scale"), "set", [0.029, 0.012, 0.029]);
    let v_count = 0;
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([1]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_rings])])), "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_21192 = _bind$3[_];
        const v_ring = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21192, "0");
        const v_length = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21192, "1");
        let v_i = 0;
        let first_21251 = true;
        while (true) {
          if (first_21251) {
            first_21251 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_length, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
            break;
          }
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
          const _tmp$3 = v_i;
          const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _p$29 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_ring), _M0FP36vectie14moontown_2dweb6bridge6number(2));
          const _p$30 = _tmp$4 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
          const _p$31 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$3, _p$30));
          const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) / _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
          const v_angle = _p$32;
          const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "position");
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(0.103) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ring);
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$34);
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(0.103) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ring);
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "set", [_tmp$6, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$36)]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_pose, "updateMatrix", []);
          const prior = v_count;
          v_count = _M0FP36vectie14moontown_2dweb6bridge3add(v_count, 1);
          v_count;
          _M0FP36vectie14moontown_2dweb6bridge4call(v_holes, "setMatrixAt", [prior, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pose, "matrix")]);
          continue;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_holes]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_shower_face.val = _p$27;
  const _p$28 = (v_parent, v_x, v_z) => {
    const v_head = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_sample_flow = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$29 = (v_name, v_color, v_inlet, v_outlets) => {
      const _p$30 = (arg_0) => {
        const v_px = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_pz = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        const v_route = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CurvePath"), []);
        const _p$31 = (v_coords) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_coords])]));
        const v_supply = _M0FP36vectie14moontown_2dweb6bridge4call(v_inlet, "map", [_p$31]);
        const _tmp = v_point.val;
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.123);
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_px, _p$32, v_pz]);
        const _tmp$3 = v_point.val;
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.199);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_px, _p$33, v_pz]);
        const _tmp$5 = v_point.val;
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_supply, "push", [_tmp$2, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_px, _p$34, v_pz])]);
        let v_i = 1;
        let first_23760 = true;
        while (true) {
          if (first_23760) {
            first_23760 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_supply, "length"), "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
            break;
          }
          const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineCurve3");
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_route, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_supply, _M0FP36vectie14moontown_2dweb6bridge4text(_p$36)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_supply, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))])]);
          continue;
        }
        return v_route;
      };
      const v_routes = _M0FP36vectie14moontown_2dweb6bridge4call(v_outlets, "map", [_p$30]);
      const _p$31 = (v_route, v_i) => {
        const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1]);
        const _p$32 = (v_sample) => {
          const _tmp$2 = v_mesh.val;
          const _tmp$3 = v_head.val;
          const _p$33 = "dot";
          const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$33, v_color, 0, 0, 0, 0.041, 0.052, 0.041]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", v_name);
          const _tmp$4 = { _0: "dot", _1: v_dot };
          const _tmp$5 = { _0: "route", _1: v_route };
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sample) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
          const _p$36 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$34, _p$35)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "offset", _1: _p$36 }], 3));
        };
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "map", [_p$32]);
      };
      const v_dots = _M0FP36vectie14moontown_2dweb6bridge4call(v_routes, "flatMap", [_p$31]);
      const _p$32 = (v_phase, v_active) => {
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_dots);
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp = 0;
        while (true) {
          const _ = _tmp;
          if (_ < _bind$2) {
            const item_24129 = _bind$3[_];
            const v_dot = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24129, "dot");
            const v_route = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24129, "route");
            const v_offset = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_24129, "offset");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", v_active);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
              const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(3.2);
              const _p$34 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$33, v_offset)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
              _M0FP36vectie14moontown_2dweb6bridge4call(v_route, "getPoint", [_p$34, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
            } else {
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
            }
            _tmp = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _p$32;
    };
    v_sample_flow.val = _p$29;
    const _tmp = v_group.val;
    const _p$30 = "Dual-zone showerhead";
    v_head.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$30, v_x, 0, v_z]);
    const _p$31 = (v_r, v_count, arg_2) => {
      const v_offset = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => 0);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: v_count }], 1));
      const _p$32 = (_v__, v_i) => {
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3add(_p$34, v_offset);
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
        return _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "from", [_tmp$3, _p$32]);
    };
    const v_hole_positions = _p$31;
    const v_inner = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 0])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_hole_positions, [0.132, 6])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_hole_positions, [0.234, 10, 0.09])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_hole_positions, [0.333, 14, 0.04])])]));
    const v_edge = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_hole_positions, [0.463, 20]);
    const v_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_circular_profile.val, [0.528]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_inner]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_edge])])));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_21977 = _bind$3[_];
        const v_px = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21977, "0");
        const v_pz = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21977, "1");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bore.val, [v_face, v_px, v_pz, 0.014]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = v_horizontal_plate.val;
    const _tmp$4 = v_head.val;
    const _p$32 = "Perforated showerhead face";
    const _p$33 = "ceramic";
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.199);
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$32, _p$33, v_face, _p$34, 0.048, 8]);
    const _tmp$5 = v_group.val;
    const _tmp$6 = v_head.val;
    const _p$35 = "Showerhead back plate";
    const v_back = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_tmp$6, _p$35]);
    const _tmp$7 = v_arc.val;
    const _p$36 = "edge";
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.04);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_back, _p$36, 0, 0.09, 0, 0.19, 0.059, _p$37, _p$38, 0.342]);
    const _p$39 = "metal";
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.393, _p$39]);
    const _p$40 = "brass";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([0.511, _p$40])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$5) {
        const item_22261 = _bind$6[_];
        const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_22261, "0");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_22261, "1");
        const _tmp$10 = v_arc.val;
        const _tmp$11 = v_head.val;
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.08);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, v_color, 0, _p$41, 0, v_radius, 0.185, _p$42, _p$43, 0.014]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = v_arc.val;
    const _tmp$11 = v_head.val;
    const _p$41 = "rubber";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.141);
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$41, 0, _p$42, 0, 0.397, 0.024, _p$43, _p$44, 0.014]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([1.82, 2.51, 3.14, 4.08, 4.49]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$8) {
        const item_22476 = _bind$9[_];
        const _tmp$13 = v_disk.val;
        const _tmp$14 = v_head.val;
        const _p$45 = "metal";
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(0.298) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [item_22476]));
        const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.061);
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(0.298) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [item_22476]));
        const _p$49 = "y";
        const _p$50 = "pin";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$45, _p$46, _p$47, _p$48, 0.046, 0.166, _p$49, _p$50]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$13 = v_group.val;
    const _p$45 = "Center plenum inlet and baffle";
    const v_inner_lid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_back, _p$45]);
    const _tmp$14 = v_disk.val;
    const _p$46 = "edge";
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_inner_lid, _p$46, _p$47, 0.294, _p$48, 0.16, 0.34]);
    const _tmp$15 = v_disk.val;
    const _p$49 = "brass";
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_inner_lid, _p$49, _p$50, 0.479, _p$51, 0.179, 0.066]);
    const _tmp$16 = v_disk.val;
    const _p$52 = "brass";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_inner_lid, _p$52, 0, _p$53, 0, 0.357, 0.029]);
    const _tmp$17 = v_group.val;
    const _p$54 = "Edge plenum radial supply";
    const v_edge_lid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_back, _p$54]);
    const _tmp$18 = v_disk.val;
    const _p$55 = "teal";
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_edge_lid, _p$55, 0.105, 0.303, _p$56, 0.158, 0.326]);
    const _tmp$19 = v_disk.val;
    const _p$57 = "metal";
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_edge_lid, _p$57, 0.105, 0.479, _p$58, 0.177, 0.067]);
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, 0.519, _p$60]);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$61, 0.34, _p$62]);
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, 0.146, _p$64]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, 0.018, _p$66]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([0.211, 0.007, _p$67]);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.087);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    const v_central_inlet = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _M0FP36vectie14moontown_2dweb6bridge4list([0.211, _p$68, _p$69])]);
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0.105, 0.51, _p$70]);
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([0.105, 0.284, _p$71]);
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([0.105, 0.117, _p$72]);
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([0.337, 0.117, _p$73]);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([0.463, 0.065, _p$74]);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.124);
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    const v_edge_inlet = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _M0FP36vectie14moontown_2dweb6bridge4list([0.463, _p$75, _p$76])]);
    const _tmp$30 = v_tube.val;
    const _p$77 = "brass";
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.033);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, 0.486, _p$79]);
    const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 0.61, _p$81]);
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.97);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_back, _p$77, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$31, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, 0.61, _p$83])]), 0.033]);
    const _tmp$33 = v_tube.val;
    const _p$84 = "teal";
    const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4list([0.105, 0.486, _p$85]);
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0.21, 0.61, _p$86]);
    const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.97);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_back, _p$84, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$34, _tmp$35, _M0FP36vectie14moontown_2dweb6bridge4list([0.31, 0.61, _p$87])]), 0.031]);
    const _tmp$36 = v_tube.val;
    const _p$88 = "teal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_edge_lid, _p$88, _M0FP36vectie14moontown_2dweb6bridge4call(v_edge_inlet, "slice", [2]), 0.025]);
    const _tmp$37 = v_sample_flow.val;
    const _p$89 = "Center plenum tracer";
    const _p$90 = "lime";
    const v_central_flow = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_p$89, _p$90, v_central_inlet, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_inner, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_inner, _M0FP36vectie14moontown_2dweb6bridge4text(2)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_inner, _M0FP36vectie14moontown_2dweb6bridge4text(8)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_inner, _M0FP36vectie14moontown_2dweb6bridge4text(17))])]);
    const v_edge_outlets = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_edge, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edge, _M0FP36vectie14moontown_2dweb6bridge4text(2)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edge, _M0FP36vectie14moontown_2dweb6bridge4text(4)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edge, _M0FP36vectie14moontown_2dweb6bridge4text(6))]);
    const _p$91 = (arg_0) => {
      const v_px = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_pz = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const v_angle = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [v_pz, v_px]);
      const v_path = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_edge_inlet])]));
      let v_i = 1;
      let first_24761 = true;
      while (true) {
        if (first_24761) {
          first_24761 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$92 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 5, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$92)) {
          break;
        }
        const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6number(0.463);
        const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(v_angle) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$93) / _M0FP36vectie14moontown_2dweb6bridge6number(5);
        const _p$95 = _tmp$38 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "cos", [_p$94]));
        const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.123);
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6number(0.463);
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(v_angle) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$97) / _M0FP36vectie14moontown_2dweb6bridge6number(5);
        const _p$99 = _tmp$40 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "sin", [_p$98]));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_p$95, _p$96, _p$99])]);
        continue;
      }
      const _tmp$38 = v_sample_flow.val;
      const _p$92 = "Edge plenum tracer";
      const _p$93 = "blue";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_p$92, _p$93, v_path, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_px, v_pz])])]);
    };
    const v_edge_flow = _M0FP36vectie14moontown_2dweb6bridge4call(v_edge_outlets, "map", [_p$91]);
    const _p$92 = (v_phase, v_active, v_exploded) => {
      const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_back, "position");
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(0.3) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "y", _p$93);
      const _tmp$39 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "position");
      const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.199);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$94);
      const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(0.21) * _M0FP36vectie14moontown_2dweb6bridge6number(v_exploded);
      const _p$96 = _tmp$40 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$95);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "y", _p$96);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_central_flow, [v_phase, _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.08, ">");
        return _p$97;
      }), () => {
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.65, "<");
        return _p$97;
      })]);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_edge_flow);
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$41 = 0;
      while (true) {
        const _ = _tmp$41;
        if (_ < _bind$11) {
          const item_25105 = _bind$12[_];
          _M0FP36vectie14moontown_2dweb6bridge6invoke(item_25105, [v_phase, _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
            const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.38, ">");
            return _p$97;
          }), () => {
            const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.94, "<");
            return _p$97;
          })]);
          _tmp$41 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$92;
  };
  v_zoned_showerhead.val = _p$28;
  const _p$29 = (v_root) => {
    const _tmp = v_group.val;
    const _p$30 = "Single wafer load lock";
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.25);
    const v_bay = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$30, _p$31, 1.54, 0]);
    const _tmp$2 = v_rectangle.val;
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const v_floor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$32, 0.66, 0.59]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0, 0.083]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.29, 0.39, 0.051]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.37, 0.047])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_25335 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_25335, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_25335, "1");
        const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_25335, "2");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bore.val, [v_floor, v_x, v_z, v_radius]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = v_horizontal_plate.val;
    const _p$34 = "Load lock floor with through ports";
    const _p$35 = "metal";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_bay, _p$34, _p$35, v_floor, _p$36, 0.14]);
    const _tmp$7 = v_box.val;
    const _p$37 = "rail";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_bay, _p$37, 0, 0.055, _p$38, 1.22, 0.76, 0.13]);
    const _tmp$8 = v_group.val;
    const _p$39 = "Load lock lid";
    const v_lid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_bay, _p$39, 0, 0.431, 0]);
    const _tmp$9 = v_box.val;
    const _p$40 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_lid, _p$40, 0, 0, 0, 1.28, 0.12, 1.22]);
    const _tmp$10 = v_box.val;
    const _p$41 = "edge";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_lid, _p$41, 0, 0.079, _p$42, 0.66, 0.045, 0.49]);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, _p$44, 0, 0.25, 0.5]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$5) {
        const item_25706 = _bind$6[_];
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$45, 0.5]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$12 = 0;
        while (true) {
          const _$2 = _tmp$12;
          if (_$2 < _bind$8) {
            const item_25745 = _bind$9[_$2];
            const _tmp$13 = v_disk.val;
            const _p$46 = "rail";
            const _p$47 = "y";
            const _p$48 = "pin";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_lid, _p$46, item_25706, 0.073, item_25745, 0.067, 0.043, _p$47, _p$48]);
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
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, 1]);
    const _p$46 = (v_side, v_i) => {
      const _tmp$13 = v_group.val;
      const _p$47 = "Sectioned gate housing";
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.645);
      const v_frame = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_bay, _p$47, _p$48, 0.015, 0]);
      const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.533);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 0.533]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$14 = 0;
      while (true) {
        const _ = _tmp$14;
        if (_ < _bind$8) {
          const item_25948 = _bind$9[_];
          const _tmp$15 = v_box.val;
          const _p$50 = "rail";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_frame, _p$50, 0, 0, item_25948, 0.22, 0.74, 0.14]);
          const _tmp$16 = v_disk.val;
          const _p$51 = "metal";
          const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.126);
          const _p$53 = "x";
          const _p$54 = "pin";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_frame, _p$51, _p$52, 0.22, item_25948, 0.067, 0.035, _p$53, _p$54]);
          const _tmp$17 = v_disk.val;
          const _p$55 = "metal";
          const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.126);
          const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
          const _p$58 = "x";
          const _p$59 = "pin";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_frame, _p$55, _p$56, _p$57, item_25948, 0.067, 0.035, _p$58, _p$59]);
          _tmp$14 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$15 = v_box.val;
      const _p$50 = "edge";
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.077);
      const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.251);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_frame, _p$50, _p$51, _p$52, 0, 0.067, 0.204, 1.22]);
      const _tmp$16 = v_box.val;
      const _p$53 = "edge";
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.077);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_frame, _p$53, _p$54, 0.244, 0, 0.067, 0.183, 1.22]);
      const _tmp$17 = v_group.val;
      let _tmp$18;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$55 = "Vacuum-side gate";
        _tmp$18 = _p$55;
      } else {
        const _p$55 = "Atmosphere-side gate";
        _tmp$18 = _p$55;
      }
      const v_blade = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_frame, _tmp$18]);
      const _tmp$19 = v_box.val;
      let _tmp$20;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$55 = "teal";
        _tmp$20 = _p$55;
      } else {
        const _p$55 = "brass";
        _tmp$20 = _p$55;
      }
      const v_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_blade, _tmp$20, 0, 0, 0, 0.105, 0.34, 1.01]);
      let _tmp$21;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$55 = "Vacuum-side valve plate";
        _tmp$21 = _p$55;
      } else {
        const _p$55 = "Atmosphere-side valve plate";
        _tmp$21 = _p$55;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_plate, "name", _tmp$21);
      const _tmp$22 = v_box.val;
      const _p$55 = "rubber";
      const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_side);
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$56) * _M0FP36vectie14moontown_2dweb6bridge6number(0.058);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_blade, _p$55, _p$57, 0, 0, 0.018, 0.263, 0.93]);
      const _tmp$23 = v_group.val;
      const _p$58 = "Gate actuator stem";
      const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.242);
      const v_stem = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_frame, _p$58, 0, _p$59, 0.46]);
      const _tmp$24 = v_disk.val;
      const _p$60 = "metal";
      const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_stem, _p$60, 0, _p$61, 0, 0.057, 0.5]);
      const _tmp$25 = v_box.val;
      const _p$62 = "rail";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_stem, _p$62, 0, 0.017, 0.035, 0.089, 0.053, 0.15]);
      const _tmp$26 = v_disk.val;
      const _p$63 = "edge";
      const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.765);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_frame, _p$63, 0, _p$64, 0.46, 0.19, 0.4]);
      const _tmp$27 = v_disk.val;
      const _p$65 = "metal";
      const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.546);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_frame, _p$65, 0, _p$66, 0.46, 0.17, 0.055]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "blade", _1: v_blade }, { _0: "stem", _1: v_stem }, { _0: "plate", _1: v_plate }], 3));
    };
    const v_valves = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "map", [_p$46]);
    const _tmp$13 = v_group.val;
    const _p$47 = "Lifted cooling pedestal";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const v_cold_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_bay, _p$47, 0, _p$48, 0]);
    const _tmp$14 = v_disk.val;
    const _p$49 = "metal";
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_cold_plate, _p$49, 0, _p$50, 0, 0.56, 0.069]);
    const _tmp$15 = v_disk.val;
    const _p$51 = "teal";
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.066);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_cold_plate, _p$51, 0, _p$52, 0, 0.52, 0.032]);
    const _tmp$16 = v_disk.val;
    const _p$53 = "rail";
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_cold_plate, _p$53, 0, _p$54, 0, 0.13, 0.52]);
    const _tmp$17 = v_disk.val;
    const _p$55 = "edge";
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.515);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_bay, _p$55, 0, _p$56, 0, 0.2, 0.21]);
    const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$58) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0, _p$57, _p$59]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$18 = 0;
    while (true) {
      const _ = _tmp$18;
      if (_ < _bind$8) {
        const item_27074 = _bind$9[_];
        const _tmp$19 = v_disk.val;
        const _p$60 = "ceramic";
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(0.326) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [item_27074]));
        const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(0.326) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [item_27074]));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_bay, _p$60, _p$61, _p$62, _p$63, 0.047, 0.3]);
        _tmp$18 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_wafer_top = 0.022;
    const _tmp$19 = v_wafer.val;
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.22);
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_bay, _p$60, _M0FP36vectie14moontown_2dweb6bridge3add(v_wafer_top, 0.08), 0, 0.768]);
    const _p$61 = "Load lock tracked wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "name", _p$61);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$62, 1]);
    const _p$63 = (v_side, v_i) => {
      const _tmp$21 = v_group.val;
      let _tmp$22;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$64 = "Vacuum-side fork";
        _tmp$22 = _p$64;
      } else {
        const _p$64 = "Atmosphere-side fork";
        _tmp$22 = _p$64;
      }
      const _tmp$23 = _tmp$22;
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(1.22);
      const v_base$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_bay, _tmp$23, _p$64, 0, 0]);
      const _tmp$24 = v_box.val;
      const _p$65 = "edge";
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
      const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.072);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_base$2, _p$65, _p$66, _p$67, 0, 0.17, 0.063, 0.54]);
      const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$68, 0.2]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$25 = 0;
      while (true) {
        const _ = _tmp$25;
        if (_ < _bind$11) {
          const item_27499 = _bind$12[_];
          const _tmp$26 = v_box.val;
          let _tmp$27;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
            const _p$69 = "teal";
            _tmp$27 = _p$69;
          } else {
            const _p$69 = "olive";
            _tmp$27 = _p$69;
          }
          const _tmp$28 = _tmp$27;
          const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.17);
          const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_base$2, _tmp$28, _p$69, _p$70, item_27499, 0.65, 0.048, 0.09]);
          const _tmp$29 = v_disk.val;
          const _p$71 = "ceramic";
          const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.009);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_base$2, _p$71, 0, _p$72, item_27499, 0.063, 0.018]);
          _tmp$25 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_base$2;
    };
    const v_forks = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "map", [_p$63]);
    const _tmp$21 = v_group.val;
    const _p$64 = "Pump and vent sight sections";
    const v_sight_lines = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_bay, _p$64]);
    const _tmp$22 = v_tube.val;
    const _p$65 = "teal";
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([0.29, _p$66, 0.39]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.52);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([0.29, _p$67, 0.39]);
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0.29, _p$68, 0.71]);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([0.39, _p$69, 0.85]);
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const v_pump_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_sight_lines, _p$65, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$23, _tmp$24, _tmp$25, _tmp$26, _M0FP36vectie14moontown_2dweb6bridge4list([0.69, _p$70, 0.85])]), 0.043]);
    const _tmp$27 = v_tube.val;
    const _p$71 = "copper";
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$72, _p$73, 0.88]);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74, _p$75, 0.88]);
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$76, _p$77, 0.64]);
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, _p$79, 0.37]);
    const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const v_vent_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_sight_lines, _p$71, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$28, _tmp$29, _tmp$30, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, _p$81, 0.37])]), 0.036]);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sight_lines, "children"));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$32 = 0;
    while (true) {
      const _ = _tmp$32;
      if (_ < _bind$11) {
        const item_28009 = _bind$12[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(item_28009, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_28009, "material"), "clone", []));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_28009, "material"), "transparent", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_28009, "material"), "opacity", 0.55);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_28009, "material"), "depthWrite", false);
        _tmp$32 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$33 = v_disk.val;
    const _p$82 = "rail";
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
    const _p$84 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_bay, _p$82, 0.71, _p$83, 0.85, 0.26, 0.21, _p$84]);
    const _tmp$34 = v_disk.val;
    const _p$85 = "metal";
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$88 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_bay, _p$85, _p$86, _p$87, 0.88, 0.18, 0.21, _p$88]);
    const _tmp$35 = v_group.val;
    const _p$89 = "Load lock pressure status";
    const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const v_gauge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_bay, _p$89, _p$90, 0.574, _p$91]);
    const _tmp$36 = v_box.val;
    const _p$92 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_gauge, _p$92, 0, 0, 0, 0.46, 0.19, 0.14]);
    const _tmp$37 = v_box.val;
    const _p$93 = "blue";
    const v_pressure = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_gauge, _p$93, 0, 0.05, 0.078, 0.36, 0.032, 0.016]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gauge, "userData"), "pumpCapacity", 1);
    const _p$94 = "orange";
    const _p$95 = "brass";
    const _p$96 = "lime";
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$94, _p$95, _p$96]);
    const _p$97 = (v_color, v_i) => {
      const _tmp$39 = v_disk.val;
      const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
      const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$98, _p$99);
      const _p$100 = "z";
      const _p$101 = "pin";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_gauge, v_color, _tmp$40, 0, 0.08, 0.071, 0.031, _p$100, _p$101]);
    };
    const v_lamps = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "map", [_p$97]);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([v_pump_path, v_vent_path]);
    const _p$98 = (v_path, v_i) => {
      const _tmp$40 = { _0: "path", _1: v_path };
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 5 }], 1));
      const _p$99 = () => {
        const _tmp$43 = v_mesh.val;
        const _p$100 = "dot";
        let _tmp$44;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
          const _p$101 = "brass";
          _tmp$44 = _p$101;
        } else {
          const _p$101 = "lime";
          _tmp$44 = _p$101;
        }
        const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_bay, _p$100, _tmp$44, 0, 0, 0, 0.051, 0.051, 0.051]);
        let _tmp$45;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
          const _p$101 = "Vent trace";
          _tmp$45 = _p$101;
        } else {
          const _p$101 = "Pumpdown trace";
          _tmp$45 = _p$101;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", _tmp$45);
        return v_dot;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$40, { _0: "dots", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "from", [_tmp$42, _p$99]) }], 2));
    };
    const v_traces = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$39, "map", [_p$98]);
    const _tmp$40 = { _0: "bay", _1: v_bay };
    const _tmp$41 = { _0: "sample", _1: v_sample };
    const _tmp$42 = { _0: "vacuumFork", _1: _M0FP36vectie14moontown_2dweb18equipment__support8required(v_forks, _M0FP36vectie14moontown_2dweb6bridge4text(1)) };
    const _p$99 = (v_t, v_gap, v_running) => {
      const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.057, 0.09])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.3, 0.35]));
      const v_intake = _p$100;
      const _p$101 = (arg_0) => {
        const v_plate = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "plate");
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "position"), "length", []), 0.01, "<");
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$102, () => {
          const _p$103 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "rotation"), "z")]), 0.015, "<");
          return _p$103;
        });
      };
      const v_intact = _M0FP36vectie14moontown_2dweb6bridge4call(v_valves, "every", [_p$101]);
      const v_permitted = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_intact, () => {
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_intake, 0);
        return _p$102;
      });
      let v_evacuated;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_permitted)) {
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(6);
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$102);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
        const _p$104 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$103) / _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const _p$105 = _tmp$44 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$45, "clamp", [_p$104, 0, 1]));
        const _p$106 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$105) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gauge, "userData"), "pumpCapacity"));
        v_evacuated = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "exp", [_p$106]);
      } else {
        v_evacuated = 1;
      }
      const v_matching = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_running, () => v_permitted), () => {
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_evacuated, 0.04, "<");
        return _p$102;
      });
      let v_vacuum;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_matching)) {
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.58, 0.64])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.88, 0.925]));
        v_vacuum = _p$102;
      } else {
        v_vacuum = 0;
      }
      const v_pumpdown = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_running, () => v_permitted), () => {
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.36, ">=");
        return _p$102;
      }), () => {
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.56, "<");
        return _p$102;
      });
      const v_venting = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_running, () => v_permitted), () => {
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_vacuum, 0);
        return _p$102;
      }), () => {
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.932, ">=");
        return _p$102;
      }), () => {
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.985, "<");
        return _p$102;
      });
      const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_gauge, "userData");
      const _tmp$44 = { _0: "pumping", _1: v_pumpdown };
      const _tmp$45 = { _0: "venting", _1: v_venting };
      const _tmp$46 = { _0: "ratio", _1: _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "lerp", [v_evacuated, 1, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.932, 0.985])]) };
      const _p$102 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_vacuum, 0, ">");
      const _tmp$47 = { _0: "vacuumOpen", _1: _p$102 };
      const _p$103 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_intake, 0, ">");
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "state", _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$44, _tmp$45, _tmp$46, _tmp$47, { _0: "intakeOpen", _1: _p$103 }], 5)));
      const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pressure, "scale");
      const _p$104 = _M0FP36vectie14moontown_2dweb6bridge6number(0.36) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gauge, "userData"), "state"), "ratio"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "x", _p$104);
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid, "position");
      const _p$105 = _M0FP36vectie14moontown_2dweb6bridge6number(0.58) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.431, _p$105));
      const _p$106 = (arg_0, v_i) => {
        const v_blade = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "blade");
        const v_stem = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "stem");
        const _p$107 = _M0FP36vectie14moontown_2dweb6bridge6number(0.38) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_i) ? v_vacuum : v_intake);
        const v_travel = _p$107;
        const _tmp$50 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "position");
        let _tmp$51;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
          _tmp$51 = 1;
        } else {
          const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          _tmp$51 = _p$108;
        }
        const _p$108 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$51) * _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
        const _p$109 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$108) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        const _p$110 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "set", [_p$109, _p$110, 0]);
        const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_stem, "position");
        const _p$111 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.242);
        const _p$112 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$111) - _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$52, "y", _p$112);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_valves, "forEach", [_p$106]);
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.1, 0.185]);
      const v_air_retract = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.235, 0.289]);
      const v_vacuum_entry = _M0FP36vectie14moontown_2dweb6bridge5truth(v_matching) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.65, 0.725]) : 0;
      const v_vacuum_retract = _M0FP36vectie14moontown_2dweb6bridge5truth(v_matching) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.774, 0.872]) : 0;
      const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6number(0.075);
      const _p$107 = _M0FP36vectie14moontown_2dweb6bridge6number(0.133) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.185, 0.235]));
      const _p$108 = _tmp$50 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$107);
      const v_air_height = _p$108;
      const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
      const _p$110 = _M0FP36vectie14moontown_2dweb6bridge6number(0.133) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_matching) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.725, 0.774]) : 0);
      const v_vac_height = _M0FP36vectie14moontown_2dweb6bridge3add(_p$109, _p$110);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6number(0.235);
      const _p$111 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.353, 0.4])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.57, 0.629]));
      const _p$112 = _tmp$51 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$111);
      const v_pedestal_height = _p$112;
      const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cold_plate, "position");
      const _p$113 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$52, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$113, v_pedestal_height));
      const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_forks, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position");
      const _p$114 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.22);
      const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$114);
      const _p$115 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_entry);
      const _p$116 = _tmp$54 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$115, v_air_retract));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "set", [_p$116, v_air_height, 0]);
      const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_forks, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "position");
      const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6number(1.22);
      const _p$117 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_vacuum_entry);
      const _p$118 = _tmp$56 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$117, v_vacuum_retract));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "set", [_p$118, v_vac_height, 0]);
      const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$119 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cold_plate, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.0005);
      const v_stage_height = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$57, "max", [0, _p$119]);
      const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "position");
      const _p$120 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.22);
      const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$120);
      const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_entry);
      const _p$122 = _tmp$59 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$121);
      const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(1.22) * _M0FP36vectie14moontown_2dweb6bridge6number(v_vacuum_retract);
      const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$122, _p$123);
      const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      let _tmp$62;
      const _p$124 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.235, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$124)) {
        _tmp$62 = v_air_height;
      } else {
        _tmp$62 = 0;
      }
      const _tmp$63 = _tmp$62;
      let _tmp$64;
      const _p$125 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.725, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$125)) {
        _tmp$64 = v_vac_height;
      } else {
        _tmp$64 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "set", [_tmp$60, _M0FP36vectie14moontown_2dweb6bridge3add(v_wafer_top, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$61, "max", [v_stage_height, _tmp$63, _tmp$64])), 0]);
      const v_status = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_pumpdown, () => v_venting)) ? 1 : _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_matching, () => {
        const _p$126 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.932, "<");
        return _p$126;
      })) ? 2 : 0;
      const _p$126 = (v_lamp, v_i) => {
        let v_diameter;
        const _p$127 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, v_status);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$127)) {
          v_diameter = 0.071;
        } else {
          v_diameter = 0.04;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lamp, "scale"), "set", [v_diameter, 0.031, v_diameter]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_lamps, "forEach", [_p$126]);
      const _p$127 = (arg_0, v_i) => {
        const v_path = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "path");
        const v_dots = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "dots");
        const _p$128 = (v_dot, v_j) => {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_running, () => _M0FP36vectie14moontown_2dweb6bridge5truth(v_i) ? v_venting : v_pumpdown));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "visible"))) {
            const _p$129 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(9);
            const _p$130 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dots, "length"));
            const _p$131 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$129, _p$130)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
            _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(v_path, "getPointAt", [_p$131, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
          } else {
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_dots, "forEach", [_p$128]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_traces, "forEach", [_p$127]);
      return v_matching;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$40, _tmp$41, _tmp$42, { _0: "animate", _1: _p$99 }], 4));
  };
  v_single_wafer_load_lock.val = _p$29;
  const _p$30 = (v_parent) => {
    const v_seat = 0.278;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 3 }], 1));
    const _p$31 = (_v__, v_i) => {
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_a = _p$33;
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(0.269) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(0.269) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$34, _p$35]);
    };
    const v_pin_sites = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$31]);
    const v_perforated = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_circular_profile.val, [0.377]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pin_sites);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_31536 = _bind$3[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_31536, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_31536, "1");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bore.val, [v_perforated, v_x, v_z, 0.034]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_horizontal_plate.val;
    const _p$32 = "AlN wafer seat";
    const _p$33 = "ceramic";
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seat) - _M0FP36vectie14moontown_2dweb6bridge6number(0.212);
    const v_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$32, _p$33, v_perforated, 0.212, _p$34, 24]);
    const _tmp$5 = v_horizontal_plate.val;
    const _p$35 = "Perforated ceramic heater carrier";
    const _p$36 = "metal";
    const v_carrier = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_parent, _p$35, _p$36, v_perforated, 0.132, 0.08, 24]);
    const _tmp$6 = v_group.val;
    const _p$37 = "Heater routing and terminals";
    const v_wiring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_parent, _p$37]);
    const _tmp$7 = v_group.val;
    const _p$38 = "Embedded heater traces";
    const v_elements = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_parent, _p$38]);
    const _tmp$8 = v_group.val;
    const _p$39 = "Heater feedthrough shaft";
    const v_leads = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_parent, _p$39]);
    const _tmp$9 = v_arc.val;
    const _p$40 = "ceramic";
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.157);
    const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.47);
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_leads, _p$40, 0, _p$41, 0, 0.104, 0.565, _p$42, _p$43, 0.027]);
    const v_feeds = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$44 = "brass";
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44, _M0FP36vectie14moontown_2dweb6bridge4list([0.087, 0.132, 0.177, 0.216])]);
    const _p$45 = "copper";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, _M0FP36vectie14moontown_2dweb6bridge4list([0.323, 0.35])])]), "entries", []));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$5) {
        const item_32076 = _bind$6[_];
        const v_zone = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32076, "0");
        const group_32093 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32076, "1");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_32093, "0");
        const v_radii = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_32093, "1");
        const _p$46 = (v_r, v_k) => {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 31 }], 1));
          const _p$47 = (_v__, v_i) => {
            let _tmp$14;
            const _p$48 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_k), _M0FP36vectie14moontown_2dweb6bridge6number(2));
            const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$48, 0);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
              _tmp$14 = v_i;
            } else {
              const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(30) - _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
              _tmp$14 = _p$50;
            }
            const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$14);
            const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) - _M0FP36vectie14moontown_2dweb6bridge6number(1.08);
            const _p$51 = _tmp$15 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$50);
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$51) / _M0FP36vectie14moontown_2dweb6bridge6number(30);
            const v_a = _M0FP36vectie14moontown_2dweb6bridge3add(0.54, _p$52);
            const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
            const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
            return _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, 0.209, _p$54]);
          };
          return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "from", [_tmp$13, _p$47]);
        };
        const v_path = _M0FP36vectie14moontown_2dweb6bridge4call(v_radii, "flatMap", [_p$46]);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
        const _p$47 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_v])]));
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "map", [_p$47]);
        const _p$48 = "centripetal";
        const v_trace_curve = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$12, [_tmp$13, false, _p$48]);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry");
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, "length")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const v_trace = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$14, [_M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_tmp$15, [v_trace_curve, _p$49, 0.008, 6, false]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color)), "clone", [])]);
        const _p$50 = "Heater resistive circuit ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_trace, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$50, v_zone));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_elements, "add", [v_trace]);
        const v_indicators = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(0));
        const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$16, _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "at", [_p$51])]), "entries", []));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$17 = 0;
        while (true) {
          const _$2 = _tmp$17;
          if (_$2 < _bind$8) {
            const item_32695 = _bind$9[_$2];
            const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32695, "0");
            const group_32709 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32695, "1");
            const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_32709, "0");
            const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_32709, "2");
            let _tmp$18;
            const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
              _tmp$18 = 1;
            } else {
              const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
              _tmp$18 = _p$53;
            }
            const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$18);
            const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_zone) * _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
            const _p$54 = _tmp$19 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.035, _p$53));
            const v_terminal_x = _p$54;
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6number(0.122);
            const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.034) * _M0FP36vectie14moontown_2dweb6bridge6number(v_zone);
            const _p$56 = _tmp$20 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$55);
            const v_routing_y = _p$56;
            const _tmp$21 = v_disk.val;
            const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.205, v_routing_y)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(0.205) - _M0FP36vectie14moontown_2dweb6bridge6number(v_routing_y);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_wiring, v_color, v_x, _p$57, v_z, 0.02, _p$58]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tube.val, [v_wiring, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_routing_y, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_terminal_x, v_routing_y, 0.042]), _M0FP36vectie14moontown_2dweb6bridge4list([v_terminal_x, 0.074, 0.042])]), 0.009]);
            const _tmp$22 = v_disk.val;
            const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.128);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_leads, v_color, v_terminal_x, _p$59, 0.042, 0.02, 0.405]);
            const _tmp$23 = v_disk.val;
            const _p$60 = "metal";
            const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.342);
            const v_terminal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_leads, _p$60, v_terminal_x, _p$61, 0.042, 0.03, 0.052]);
            const _p$62 = "Heater circuit terminal ";
            const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$62, v_zone);
            const _p$63 = " ";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_terminal, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$24, _p$63), v_i));
            const _tmp$25 = v_disk.val;
            const _p$64 = "lime";
            const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.372);
            const v_light = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_leads, _p$64, v_terminal_x, _p$65, 0.042, 0.024, 0.01]);
            _M0FP36vectie14moontown_2dweb6bridge3put(v_light, "visible", false);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_indicators, "push", [v_light]);
            _tmp$17 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_feeds, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "trace", _1: v_trace }, { _0: "indicators", _1: v_indicators }], 2))]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = v_tube.val;
    const _p$46 = "teal";
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.023);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$47, _p$48]);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.023);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_leads, _p$46, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.079, _p$49]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.194, 0])]), 0.012]);
    const _tmp$14 = v_disk.val;
    const _p$50 = "teal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_leads, _p$50, 0, 0.2, 0, 0.03, 0.026]);
    const _tmp$15 = v_group.val;
    const _p$51 = "Heater pin lift ring and actuator flange";
    const v_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_parent, _p$51]);
    const _tmp$16 = v_arc.val;
    const _p$52 = "frame";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.103);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_lift, _p$52, 0, _p$53, 0, 0.209, 0.038, 0, v_tau.val, 0.135]);
    const _tmp$17 = v_arc.val;
    const _p$54 = "metal";
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.151);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_lift, _p$54, 0, _p$55, 0, 0.133, 0.033, 0, v_tau.val, 0.079]);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.402);
    const v_bellows_base = _p$56;
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.167);
    const v_bellows_end = _p$57;
    const v_profile = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.163, 0])]);
    let v_i = 0;
    let first_33764 = true;
    while (true) {
      if (first_33764) {
        first_33764 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 24, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$58)) {
        break;
      }
      let _tmp$18;
      const _p$59 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$59, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$60)) {
        _tmp$18 = 0.172;
      } else {
        _tmp$18 = 0.206;
      }
      const _tmp$19 = _tmp$18;
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(24);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$19, _p$61])]);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([0.163, 1]), _M0FP36vectie14moontown_2dweb6bridge4list([0.163, 0])]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$58 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_v])]));
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$58]);
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
    const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    const v_bellows = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$18, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$19, _tmp$20, 40, _p$59, _p$60]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "rail")]);
    const _p$61 = "Sectioned pedestal bellows";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_bellows, "name", _p$61);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bellows, "position"), "y", v_bellows_base);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_bellows]);
    const _tmp$21 = v_arc.val;
    const _p$62 = "frame";
    const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bellows_base) - _M0FP36vectie14moontown_2dweb6bridge6number(0.018);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_parent, _p$62, 0, _p$63, 0, 0.128, 0.035, 0, v_tau.val, 0.095]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_pin_sites, "entries", []));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$8) {
        const item_34179 = _bind$9[_];
        const v_i$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_34179, "0");
        const group_34193 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_34179, "1");
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_34193, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_34193, "1");
        const _tmp$23 = v_disk.val;
        const _p$64 = "metal";
        const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.096);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_lift, _p$64, v_x, _p$65, v_z, 0.062, 0.049]);
        const _tmp$24 = v_disk.val;
        const _p$66 = "ceramic";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_lift, _p$66, v_x, 0.076, v_z, 0.039, 0.35]);
        const _tmp$25 = v_disk.val;
        const _p$67 = "ceramic";
        const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seat) - _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
        const v_tip = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_lift, _p$67, v_x, _p$68, v_z, 0.051, 0.014]);
        const _p$69 = "Heater lift pin tip ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_tip, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$69, v_i$2));
        const _tmp$26 = v_box.val;
        const _p$70 = "edge";
        const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) * _M0FP36vectie14moontown_2dweb6bridge6number(0.775);
        const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.129);
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.775);
        const v_link = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_lift, _p$70, _p$71, _p$72, _p$73, 0.056, 0.037, 0.174]);
        const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_link, "rotation");
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
        const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$74) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "y", _p$75);
        _tmp$22 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_parent, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_seat, 0.022), 0, 0.84]);
    const _p$64 = "Tracked heated wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "name", _p$64);
    const _tmp$23 = { _0: "sample", _1: v_sample };
    const _p$65 = (v_t, v_gap, v_selected) => {
      let v_stroke;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6number(0.178);
        const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.12, 0.33])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.49, 0.72]));
        const _p$67 = _tmp$24 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$66);
        v_stroke = _p$67;
      } else {
        v_stroke = 0;
      }
      const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_face, "position");
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.212, _p$66));
      const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_carrier, "position");
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(0.05) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.132, _p$67));
      const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_elements, "position");
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(0.177) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "y", _p$68);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wiring, "position");
      const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(0.082) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$27, "y", _p$69);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lift, "position"), "y", v_stroke);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bellows, "scale");
      const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_bellows_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_bellows_base);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$70, v_stroke));
      const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "position");
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3add(v_seat, 0.022);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke) - _M0FP36vectie14moontown_2dweb6bridge6number(0.016);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$30, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "max", [0, _p$71]));
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$32, _p$72));
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_feeds, "entries", []));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$33 = 0;
      while (true) {
        const _ = _tmp$33;
        if (_ < _bind$11) {
          const item_35056 = _bind$12[_];
          const v_i$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_35056, "0");
          const group_35070 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_35056, "1");
          const v_trace = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_35070, "trace");
          const v_indicators = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_35070, "indicators");
          const v_active = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
            const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
            const _p$74 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, _M0FP36vectie14moontown_2dweb6bridge3add(0.74, _p$73), ">");
            return _p$74;
          }), () => {
            const _p$73 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.99, "<");
            return _p$73;
          });
          const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_trace, "material"), "emissive");
          let _tmp$35;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
            const _p$73 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i$2, 0);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$73)) {
              _tmp$35 = 9397543;
            } else {
              _tmp$35 = 9977889;
            }
          } else {
            _tmp$35 = 0;
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "setHex", [_tmp$35]);
          const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_indicators);
          const _bind$14 = _bind$13.len;
          const _bind$15 = _bind$13.buf;
          let _tmp$36 = 0;
          while (true) {
            const _$2 = _tmp$36;
            if (_$2 < _bind$14) {
              const item_35267 = _bind$15[_$2];
              _M0FP36vectie14moontown_2dweb6bridge3put(item_35267, "visible", v_active);
              _tmp$36 = _$2 + 1 | 0;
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
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$23, { _0: "animate", _1: _p$65 }], 2));
  };
  v_heated_pedestal.val = _p$30;
  const _p$31 = (v_parent, v_name, v_color, v_profile, arg_4, arg_5) => {
    const v_start = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0);
    const v_sweep = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => v_tau.val);
    const v_material = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color)), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$32 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$32]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(36) * _M0FP36vectie14moontown_2dweb6bridge6number(v_sweep);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) / _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
    const v_geometry$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp, _tmp$2, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "ceil", [_p$34]), v_start, v_sweep]);
    const v_piece = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_geometry$2, v_material]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_piece, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_piece]);
    return v_piece;
  };
  v_indexing_collar.val = _p$31;
  const _p$32 = (v_body) => {
    const _tmp = v_group.val;
    const _p$33 = "Indexer lift and rotary drive";
    const v_drive = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_body, _p$33]);
    const v_seal_y = 0.965;
    const v_seal_foot_y = 0.635;
    const v_screw_lead = 0.049;
    const _tmp$2 = v_box.val;
    const _p$34 = "edge";
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.031);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_drive, _p$34, 0.042, 0.46, _p$35, 0.956, 0.028, 0.53]);
    const _tmp$3 = v_mounts.val;
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.356);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 0.435]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.257);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_drive, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0.184]), 0.478]);
    const _tmp$5 = v_indexing_collar.val;
    const _p$38 = "Fixed chamber seal flange";
    const _p$39 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_drive, _p$38, _p$39, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.128, 0.949]), _M0FP36vectie14moontown_2dweb6bridge4list([0.252, 0.949]), _M0FP36vectie14moontown_2dweb6bridge4list([0.252, 0.982]), _M0FP36vectie14moontown_2dweb6bridge4list([0.128, 0.982]), _M0FP36vectie14moontown_2dweb6bridge4list([0.128, 0.949])])]);
    const _tmp$6 = v_group.val;
    const _p$40 = "Indexer Z carriage";
    const v_lifts = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_drive, _p$40]);
    const _tmp$7 = v_group.val;
    const _p$41 = "Moving lower seal flange";
    const v_lower_seal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_lifts, _p$41, 0, v_seal_foot_y, 0]);
    const _tmp$8 = v_indexing_collar.val;
    const _p$42 = "Lower bellows mounting face";
    const _p$43 = "edge";
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.024);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([0.084, _p$44]);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.024);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.181, _p$45]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.181, 0]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([0.084, 0]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.024);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_lower_seal, _p$42, _p$43, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([0.084, _p$46])])]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 41 }], 1));
    const _p$47 = (_v__, v_i) => {
      let v_r;
      const _p$48 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(4));
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$48, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$49, () => {
        const _p$50 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(4));
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$50, 2);
        return _p$51;
      }))) {
        v_r = 0.177;
      } else {
        v_r = 0.147;
      }
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(40);
      return _M0FP36vectie14moontown_2dweb6bridge4list([v_r, _p$50]);
    };
    const v_folds = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "from", [_tmp$14, _p$47]);
    const _tmp$15 = v_indexing_collar.val;
    const _p$48 = "Axial vacuum bellows";
    const _p$49 = "metal";
    const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.34);
    const v_bellows = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_drive, _p$48, _p$49, v_folds, _p$50, _p$51]);
    const _tmp$16 = v_indexing_collar.val;
    const _p$52 = "Bellows front section";
    const _p$53 = "metal";
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$54) * _M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const v_front_folds = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_drive, _p$52, _p$53, v_folds, _p$55, _p$56]);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.275);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$57, 0.275]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$2) {
        const item_36740 = _bind$3[_];
        const _tmp$18 = v_disk.val;
        const _p$58 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_drive, _p$58, item_36740, 0.477, 0.066, 0.131, 0.057]);
        const _tmp$19 = v_disk.val;
        const _p$59 = "metal";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_drive, _p$59, item_36740, 0.719, 0.066, 0.048, 0.434]);
        const _tmp$20 = v_disk.val;
        const _p$60 = "edge";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_drive, _p$60, item_36740, 0.939, 0.066, 0.111, 0.024]);
        const _tmp$21 = v_box.val;
        const _p$61 = "rail";
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(item_36740) * _M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_lifts, _p$61, _p$62, 0.574, 0.066, 0.192, 0.058, 0.109]);
        const _tmp$22 = v_indexing_collar.val;
        const _tmp$23 = v_group.val;
        const _p$63 = "Lift guide bushing";
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_lifts, _p$63, item_36740, 0.572, 0.066]);
        const _p$64 = "Guide housing";
        const _p$65 = "edge";
        const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0.025, _p$66]);
        const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([0.061, _p$67]);
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([0.061, 0.045]);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([0.025, 0.045]);
        const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$24, _p$64, _p$65, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _tmp$26, _tmp$27, _tmp$28, _M0FP36vectie14moontown_2dweb6bridge4list([0.025, _p$68])])]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_drive_x = 0.369;
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.117);
    const v_drive_z = _p$58;
    const _tmp$18 = v_group.val;
    const _p$59 = "Indexer Z lead screw";
    const v_screw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_drive, _p$59, v_drive_x, 0.528, v_drive_z]);
    const _tmp$19 = v_disk.val;
    const _p$60 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_screw, _p$60, 0, 0.203, 0, 0.063, 0.409]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 133 }], 1));
    const _p$61 = (_v__, v_i) => {
      const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.392);
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$62) / _M0FP36vectie14moontown_2dweb6bridge6number(132);
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3add(_p$63, 0.017);
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$64) / _M0FP36vectie14moontown_2dweb6bridge6number(v_screw_lead);
      const v_angle = _p$65;
      const _tmp$23 = v_point.val;
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(0.042) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(0.042) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_p$66, v_y, _p$67]);
    };
    const v_helix = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$20, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "from", [_tmp$22, _p$61])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_screw, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry"), [v_helix, 132, 0.007, 6]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "rail")])]);
    const _tmp$23 = v_disk.val;
    const _p$62 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_drive, _p$62, v_drive_x, 0.501, v_drive_z, 0.177, 0.097]);
    const _tmp$24 = v_disk.val;
    const _p$63 = "brass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_drive, _p$63, v_drive_x, 0.941, v_drive_z, 0.105, 0.028]);
    const _tmp$25 = v_box.val;
    const _p$64 = "rail";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_lifts, _p$64, 0.226, 0.59, v_drive_z, 0.25, 0.045, 0.103]);
    const _tmp$26 = v_indexing_collar.val;
    const _tmp$27 = v_group.val;
    const _p$65 = "Indexer brass lift nut";
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_lifts, _p$65, v_drive_x, 0.59, v_drive_z]);
    const _p$66 = "Lift nut threaded sleeve";
    const _p$67 = "brass";
    const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([0.049, _p$68]);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([0.075, _p$69]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([0.075, 0.026]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([0.049, 0.026]);
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_tmp$28, _p$66, _p$67, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$29, _tmp$30, _tmp$31, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([0.049, _p$70])])]);
    const _tmp$33 = v_group.val;
    const _p$71 = "Elevating theta stator";
    const v_motor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_lifts, _p$71, 0, 0.547, 0]);
    const _tmp$34 = v_indexing_collar.val;
    const _p$72 = "Sectioned theta motor stator";
    const _p$73 = "edge";
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0.081, _p$74]);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([0.156, _p$75]);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([0.156, 0.048]);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([0.081, 0.048]);
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$35, _tmp$36, _tmp$37, _tmp$38, _M0FP36vectie14moontown_2dweb6bridge4list([0.081, _p$76])]);
    const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.41);
    const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_motor, _p$72, _p$73, _tmp$39, _p$77, _p$78]);
    let v_i = 0;
    let first_38149 = true;
    while (true) {
      if (first_38149) {
        first_38149 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 9, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$79)) {
        break;
      }
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$80) / _M0FP36vectie14moontown_2dweb6bridge6number(12);
      const v_a = _p$81;
      const _tmp$40 = v_box.val;
      const _p$82 = "copper";
      const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(0.101) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(0.101) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const v_coil = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_motor, _p$82, _p$83, 0, _p$84, 0.044, 0.061, 0.038]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coil, "rotation"), "y", v_a);
      continue;
    }
    const v_bearing_heights = _M0FP36vectie14moontown_2dweb6bridge4list([0.601, 0.626]);
    const v_balls = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_geometry.val, "dot"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "metal"), 20]);
    const _p$79 = "Indexer rotary bearing balls";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_balls, "name", _p$79);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_lifts, "add", [v_balls]);
    const v_ball_pose = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Matrix4"), []), "makeScale", [0.021, 0.021, 0.021]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_bearing_heights, "entries", []));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$40 = 0;
    while (true) {
      const _ = _tmp$40;
      if (_ < _bind$5) {
        const item_38560 = _bind$6[_];
        const v_row = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_38560, "0");
        const v_height = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_38560, "1");
        const _tmp$41 = v_indexing_collar.val;
        const _p$80 = "Rotating shaft bearing outer race";
        const _p$81 = "metal";
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.01);
        const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([0.091, _p$82]);
        const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.01);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([0.109, _p$83]);
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([0.109, _M0FP36vectie14moontown_2dweb6bridge3add(v_height, 0.01)]);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([0.091, _M0FP36vectie14moontown_2dweb6bridge3add(v_height, 0.01)]);
        const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height) - _M0FP36vectie14moontown_2dweb6bridge6number(0.01);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_lifts, _p$80, _p$81, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$42, _tmp$43, _tmp$44, _tmp$45, _M0FP36vectie14moontown_2dweb6bridge4list([0.091, _p$84])])]);
        let v_i$2 = 0;
        let first_38800 = true;
        while (true) {
          if (first_38800) {
            first_38800 = false;
          } else {
            v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
            v_i$2;
          }
          const _p$85 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 10, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$85)) {
            break;
          }
          const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
          const _tmp$47 = v_i$2;
          const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$87 = _tmp$46 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$47, _p$86));
          const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$87) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
          const v_angle = _p$88;
          const _tmp$48 = v_i$2;
          const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(10);
          const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$48, _p$89);
          const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(0.0795) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
          const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(0.0795) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_balls, "setMatrixAt", [_tmp$49, _M0FP36vectie14moontown_2dweb6bridge4call(v_ball_pose, "setPosition", [_p$90, v_height, _p$91])]);
          continue;
        }
        _tmp$40 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$41 = v_group.val;
    const _p$80 = "Indexer through-shaft";
    const v_shaft = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_drive, _p$80]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_bearing_heights);
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$42 = 0;
    while (true) {
      const _ = _tmp$42;
      if (_ < _bind$8) {
        const item_39037 = _bind$9[_];
        const _tmp$43 = v_indexing_collar.val;
        const _p$81 = "Rotating shaft bearing inner race";
        const _p$82 = "edge";
        const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(item_39037) - _M0FP36vectie14moontown_2dweb6bridge6number(0.009);
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([0.056, _p$83]);
        const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(item_39037) - _M0FP36vectie14moontown_2dweb6bridge6number(0.009);
        const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([0.067, _p$84]);
        const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([0.067, _M0FP36vectie14moontown_2dweb6bridge3add(item_39037, 0.009)]);
        const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([0.056, _M0FP36vectie14moontown_2dweb6bridge3add(item_39037, 0.009)]);
        const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(item_39037) - _M0FP36vectie14moontown_2dweb6bridge6number(0.009);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_shaft, _p$81, _p$82, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$44, _tmp$45, _tmp$46, _tmp$47, _M0FP36vectie14moontown_2dweb6bridge4list([0.056, _p$85])])]);
        _tmp$42 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$43 = v_disk.val;
    const _p$81 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_shaft, _p$81, 0, 0.918, 0, 0.113, 0.798]);
    const _tmp$44 = v_disk.val;
    const _p$82 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_shaft, _p$82, 0, 0.548, 0, 0.145, 0.084]);
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$83, 1]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$45 = 0;
    while (true) {
      const _ = _tmp$45;
      if (_ < _bind$11) {
        const item_39345 = _bind$12[_];
        const _tmp$46 = v_box.val;
        const _p$84 = "brass";
        const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(item_39345) * _M0FP36vectie14moontown_2dweb6bridge6number(0.046);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_shaft, _p$84, _p$85, 0.555, 0, 0.055, 0.065, 0.022]);
        _tmp$45 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$46 = v_box.val;
    const _p$84 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_shaft, _p$84, 0, 1.301, 0, 0.203, 0.079, 0.099]);
    const _tmp$47 = v_disk.val;
    const _p$85 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_shaft, _p$85, 0, 1.271, 0, 0.24, 0.043]);
    const _p$86 = (v_stroke, v_angle, v_gap, v_open) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_lifts, "position"), "y", v_stroke);
      const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shaft, "position");
      const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(0.6) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "y", _M0FP36vectie14moontown_2dweb6bridge3add(v_stroke, _p$87));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shaft, "rotation"), "y", v_angle);
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_screw, "rotation");
      const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke);
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$88) / _M0FP36vectie14moontown_2dweb6bridge6number(v_screw_lead);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$49, "y", _p$89);
      const _tmp$50 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_balls, "rotation");
      const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(v_angle) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$50, "y", _p$90);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_bellows, v_front_folds]));
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$51 = 0;
      while (true) {
        const _ = _tmp$51;
        if (_ < _bind$14) {
          const item_39754 = _bind$15[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_39754, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(v_seal_foot_y, v_stroke));
          const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_39754, "scale");
          const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seal_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_39754, "position"), "y"));
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$52, "y", _p$91);
          _tmp$51 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$91 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_open);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_front_folds, "visible", _p$91);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "animate", _1: _p$86 }], 1));
  };
  v_deposition_index_drive.val = _p$32;
  const _p$33 = () => {
    const _tmp = v_group.val;
    const _p$34 = "DP-02 · Deposition platform";
    const v_root = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge11null__value, _p$34]);
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_deposition_cover.val, [v_root]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_base.val, [v_root, 7.34, 4.8]);
    const _tmp$2 = v_group.val;
    const _p$35 = "Shared vacuum chamber";
    const v_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$35, 0.97, 0, 0]);
    const v_belly = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([1.77, 0.45]), _M0FP36vectie14moontown_2dweb6bridge4list([1.99, 0.45]), _M0FP36vectie14moontown_2dweb6bridge4list([1.99, 0.98]), _M0FP36vectie14moontown_2dweb6bridge4list([1.77, 0.98]), _M0FP36vectie14moontown_2dweb6bridge4list([1.77, 0.45])]);
    const _tmp$3 = v_indexing_collar.val;
    const _p$36 = "Sectioned chamber lower skirt";
    const _p$37 = "frame";
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.04);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_body, _p$36, _p$37, v_belly, _p$38, _p$39]);
    const _tmp$4 = v_indexing_collar.val;
    const _p$40 = "Lower chamber front skirt";
    const _p$41 = "frame";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$42) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.96);
    const v_chamber_cover = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_body, _p$40, _p$41, v_belly, _p$43, _p$44]);
    const v_floor_profile = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.164, 0.98]), _M0FP36vectie14moontown_2dweb6bridge4list([2.01, 0.98]), _M0FP36vectie14moontown_2dweb6bridge4list([2.01, 1.12]), _M0FP36vectie14moontown_2dweb6bridge4list([0.164, 1.12]), _M0FP36vectie14moontown_2dweb6bridge4list([0.164, 0.98])]);
    const v_cut_start = 0.425;
    const v_cut_end = 1.14;
    const _tmp$5 = v_indexing_collar.val;
    const _p$45 = "Chamber floor with indexer bore";
    const _p$46 = "metal";
    const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cut_end);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_body, _p$45, _p$46, v_floor_profile, v_cut_end, _M0FP36vectie14moontown_2dweb6bridge3add(_p$47, v_cut_start)]);
    const _tmp$6 = v_indexing_collar.val;
    const _p$48 = "Chamber floor sightline sector";
    const _p$49 = "metal";
    const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_cut_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cut_start);
    const v_solid_sector = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_body, _p$48, _p$49, v_floor_profile, v_cut_start, _p$50]);
    const _tmp$7 = v_group.val;
    const _p$51 = "Chamber floor cut faces";
    const v_cut_faces = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_body, _p$51]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_cut_start, v_cut_end]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$2) {
        const item_40954 = _bind$3[_];
        const _tmp$9 = v_group.val;
        const _p$52 = "Cut surface";
        const v_side = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_cut_faces, _p$52, 0, 1.05, 0]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_side, "rotation"), "y", item_40954);
        const _tmp$10 = v_box.val;
        const _p$53 = "edge";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_side, _p$53, 0, 0, 1.087, 0.003, 0.14, 1.846]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$9 = v_arc.val;
    const _p$52 = "rail";
    const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.95);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_body, _p$52, 0, 1.48, 0, 1.92, 0.86, _p$53, _p$54, 0.14]);
    const _tmp$10 = v_flange.val;
    const _p$55 = "y";
    const _p$56 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_body, 0, 1.04, 0, 4.02, _p$55, _p$56, false]);
    const _tmp$11 = v_group.val;
    const _p$57 = "Lift-and-rotate indexing spider";
    const v_carousel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_body, _p$57, 0, 1.18, 0]);
    const v_drive = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_deposition_index_drive.val, [v_body]);
    const _tmp$12 = v_disk.val;
    const _p$58 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_carousel, _p$58, 0, 0.15, 0, 0.59, 0.14]);
    const _tmp$13 = v_flange.val;
    const _p$59 = "y";
    const _p$60 = "ceramic";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_carousel, 0, 0.15, 0, 0.57, _p$59, _p$60, false]);
    const _tmp$14 = v_group.val;
    const _p$61 = "Gas showerheads and manifold";
    const v_heads = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_body, _p$61, 0, 2.18, 0]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1.12]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([1.12, 0]);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$62]);
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    const v_cups = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$15, _tmp$16, _tmp$17, _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, 0])]);
    const _tmp$18 = v_group.val;
    const _p$64 = "QSM lid and station seals";
    const v_lid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_heads, _p$64]);
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_circular_profile.val, [1.99]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_cups);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$19 = 0;
    while (true) {
      const _ = _tmp$19;
      if (_ < _bind$5) {
        const item_41730 = _bind$6[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_41730, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_41730, "1");
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bore.val, [v_plate, v_x, v_z, 0.53]);
        _tmp$19 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$20 = v_horizontal_plate.val;
    const _p$65 = "QSM shared four-opening top plate";
    const _p$66 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_lid, _p$65, _p$66, v_plate, 0.154, 0.064, 24]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_cups);
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$8) {
        const item_41865 = _bind$9[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_41865, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_41865, "1");
        const _tmp$22 = v_arc.val;
        const _p$67 = "rubber";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_lid, _p$67, v_x, 0.146, v_z, 0.525, 0.016, 0, v_tau.val, 0.035]);
        _tmp$21 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$22 = v_group.val;
    const _p$67 = "Fixed heated chuck";
    const v_front = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_body, _p$67, 0, 1.18, 1.12]);
    const v_pedestal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_heated_pedestal.val, [v_front]);
    const _tmp$23 = v_group.val;
    const _p$68 = "Pedestal inspection mount";
    const v_pedestal_fixture = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_body, _p$68, 0, 0.895, 2.16]);
    const _tmp$24 = v_box.val;
    const _p$69 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_pedestal_fixture, _p$69, 0, 0, 0, 0.61, 0.055, 0.49]);
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$70, 0.23]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$25 = 0;
    while (true) {
      const _ = _tmp$25;
      if (_ < _bind$11) {
        const item_42180 = _bind$12[_];
        const _tmp$26 = v_box.val;
        const _p$71 = "frame";
        const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.163);
        const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_pedestal_fixture, _p$71, item_42180, _p$72, _p$73, 0.1, 0.29, 0.33]);
        _tmp$25 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_shower = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_receiving_wafer = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_receiver_pins = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_carriers = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_station_wafers = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_indexed_samples = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_carrier_rest = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.353, 0.201]), _M0FP36vectie14moontown_2dweb6bridge4list([0.43, 0.201]), _M0FP36vectie14moontown_2dweb6bridge4list([0.43, 0.236]), _M0FP36vectie14moontown_2dweb6bridge4list([0.353, 0.236]), _M0FP36vectie14moontown_2dweb6bridge4list([0.353, 0.201])]);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_cups, "entries", []));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$26 = 0;
    while (true) {
      const _ = _tmp$26;
      if (_ < _bind$14) {
        const item_42470 = _bind$15[_];
        const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_42470, "0");
        const group_42489 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_42470, "1");
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_42489, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_42489, "1");
        let v_seat;
        const _p$71 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$71)) {
          v_seat = v_front;
        } else {
          const _tmp$27 = v_group.val;
          const _p$72 = "Fixed station ";
          v_seat = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_body, _M0FP36vectie14moontown_2dweb6bridge3add(_p$72, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)), v_x, 1.18, v_z]);
        }
        const _tmp$27 = v_indexing_collar.val;
        const _p$72 = "Station ring landing shoulder";
        const _p$73 = "metal";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_seat, _p$72, _p$73, v_carrier_rest]);
        const _p$74 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$74)) {
          const _tmp$28 = v_disk.val;
          const _p$75 = "rail";
          const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.065);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_seat, _p$75, 0, _p$76, 0, 0.56, 0.25]);
          const _tmp$29 = v_disk.val;
          const _p$77 = "olive";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_seat, _p$77, 0, 0.15, 0, 0.77, 0.17]);
          const _tmp$30 = v_disk.val;
          const _p$78 = "ceramic";
          const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_seat, _p$78, 0, 0.24, 0, 0.73, 0.074]);
          const _p$79 = "Deposition pedestal face ";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$79, v_index));
          const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
          const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$81) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
          const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0, _p$80, _p$82]));
          const _bind$17 = _bind$16.len;
          const _bind$18 = _bind$16.buf;
          let _tmp$32 = 0;
          while (true) {
            const _$2 = _tmp$32;
            if (_$2 < _bind$17) {
              const item_42947 = _bind$18[_$2];
              let v_px;
              const _p$83 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 3);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$83)) {
                const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [item_42947]));
                v_px = _p$84;
              } else {
                const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [item_42947]));
                v_px = _p$84;
              }
              let v_pz;
              const _p$84 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 3);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$84)) {
                const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [item_42947]));
                v_pz = _p$85;
              } else {
                const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [item_42947]));
                v_pz = _p$85;
              }
              const _tmp$33 = v_disk.val;
              const _p$85 = "frame";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_seat, _p$85, v_px, 0.276, v_pz, 0.07, 0.012]);
              _tmp$32 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const v_cargo = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_seat, 0, 0.3, 0, 0.84]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_station_wafers, "push", [v_cargo]);
          const _p$83 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 3);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$83)) {
            v_receiving_wafer.val = v_cargo;
            v_receiving_wafer.val;
            const _tmp$33 = v_group.val;
            const _p$84 = "Receiving lift pins";
            v_receiver_pins.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_seat, _p$84]);
            v_receiver_pins.val;
            let v_i = 0;
            let first_43398 = true;
            while (true) {
              if (first_43398) {
                first_43398 = false;
              } else {
                v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
                v_i;
              }
              const _p$85 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$85)) {
                break;
              }
              const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
              const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$86) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
              const v_angle = _p$87;
              const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
              const v_px = _p$88;
              const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
              const v_pz = _p$89;
              const _tmp$34 = v_disk.val;
              const _tmp$35 = v_receiver_pins.val;
              const _p$90 = "metal";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_tmp$35, _p$90, v_px, 0.199, v_pz, 0.039, 0.156]);
              const _tmp$36 = v_disk.val;
              const _tmp$37 = v_receiver_pins.val;
              const _p$91 = "ceramic";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_tmp$37, _p$91, v_px, 0.272, v_pz, 0.059, 0.012]);
              continue;
            }
            const _tmp$34 = v_disk.val;
            const _p$85 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_seat, _p$85, 0, 0.02, 0, 0.37, 0.062]);
            const _tmp$35 = v_disk.val;
            const _p$86 = "metal";
            const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_seat, _p$86, 0, _p$87, 0, 0.114, 0.21]);
          }
        }
        const _tmp$28 = v_group.val;
        const _p$75 = "Rim-contact lifting fork";
        const v_spider = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_carousel, _p$75]);
        const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spider, "rotation");
        const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$76) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "y", _p$77);
        const _tmp$30 = v_box.val;
        const _p$78 = "edge";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_spider, _p$78, 0, 0.117, 0.427, 0.139, 0.066, 0.45]);
        const _tmp$31 = v_box.val;
        const _p$79 = "ceramic";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_spider, _p$79, 0, 0.139, 0.646, 0.98, 0.051, 0.104]);
        const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 1]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$32 = 0;
        while (true) {
          const _$2 = _tmp$32;
          if (_$2 < _bind$17) {
            const item_43979 = _bind$18[_$2];
            const _tmp$33 = v_box.val;
            const _p$81 = "ceramic";
            const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(item_43979) * _M0FP36vectie14moontown_2dweb6bridge6number(0.458);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_spider, _p$81, _p$82, 0.149, 0.944, 0.076, 0.072, 0.58]);
            const _tmp$34 = v_box.val;
            const _p$83 = "edge";
            const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(item_43979) * _M0FP36vectie14moontown_2dweb6bridge6number(0.452);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_spider, _p$83, _p$84, 0.189, 1.2, 0.076, 0.022, 0.084]);
            _tmp$32 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.452);
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$81, 1.2]), _M0FP36vectie14moontown_2dweb6bridge4list([0.452, 1.2]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.662])]));
        const _bind$20 = _bind$19.len;
        const _bind$21 = _bind$19.buf;
        let _tmp$33 = 0;
        while (true) {
          const _$2 = _tmp$33;
          if (_$2 < _bind$20) {
            const item_44142 = _bind$21[_$2];
            const v_px = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_44142, "0");
            const v_pz = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_44142, "1");
            const _tmp$34 = v_disk.val;
            const _p$82 = "brass";
            const _p$83 = "y";
            const _p$84 = "pin";
            const v_button = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_spider, _p$82, v_px, 0.202, v_pz, 0.051, 0.028, _p$83, _p$84]);
            const _p$85 = "Indexer ring support contact";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_button, "name", _p$85);
            _tmp$33 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$34 = v_group.val;
        const _p$82 = "Indexed wafer carrier ";
        const v_carrier = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_carousel, _M0FP36vectie14moontown_2dweb6bridge3add(_p$82, v_index), v_x, 0, v_z]);
        const _tmp$35 = v_indexing_collar.val;
        const _p$83 = "Carrier ring supporting lip ";
        const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$83, v_index);
        const _p$84 = "olive";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_carrier, _tmp$36, _p$84, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.397, 0.236]), _M0FP36vectie14moontown_2dweb6bridge4list([0.502, 0.236]), _M0FP36vectie14moontown_2dweb6bridge4list([0.502, 0.325]), _M0FP36vectie14moontown_2dweb6bridge4list([0.427, 0.325]), _M0FP36vectie14moontown_2dweb6bridge4list([0.427, 0.278]), _M0FP36vectie14moontown_2dweb6bridge4list([0.397, 0.278]), _M0FP36vectie14moontown_2dweb6bridge4list([0.397, 0.236])])]);
        const v_indexed = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_carrier, 0, 0.3, 0, 0.84]);
        const _p$85 = "Indexed wafer ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_indexed, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$85, v_index));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_indexed_samples, "push", [v_indexed]);
        const _p$86 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$86)) {
          const _tmp$37 = v_box.val;
          const _p$87 = "copper";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_carrier, _p$87, 0, 0.328, 0.476, 0.093, 0.014, 0.032]);
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_carriers, "push", [v_carrier]);
        const _p$87 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$87)) {
          v_shower.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_zoned_showerhead.val, [v_heads, v_x, v_z]);
          v_shower.val;
        } else {
          const _tmp$37 = v_disk.val;
          const _p$88 = "edge";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_heads, _p$88, v_x, 0, v_z, 1.07, 0.19]);
          const _tmp$38 = v_disk.val;
          const _p$89 = "ceramic";
          const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1615);
          const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_heads, _p$89, v_x, _p$90, v_z, 0.94, 0.075]);
          const _p$91 = "Deposition shower face ";
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$91, v_index));
          const _tmp$40 = v_shower_face.val;
          const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.206);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_heads, v_x, _p$92, v_z]);
          const _tmp$41 = v_arc.val;
          const _p$93 = "brass";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_heads, _p$93, v_x, 0.125, v_z, 0.43, 0.09, 0, v_tau.val, 0.033]);
          const _tmp$42 = v_flange.val;
          const _p$94 = "y";
          const _p$95 = "metal";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_heads, v_x, 0.105, v_z, 1.06, _p$94, _p$95, false]);
          const _tmp$43 = v_disk.val;
          const _p$96 = "rail";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_heads, _p$96, v_x, 0.23, v_z, 0.31, 0.33]);
          const _tmp$44 = v_tube.val;
          const _p$97 = "brass";
          const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.41, v_z]);
          const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.58, v_z]);
          const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.12);
          const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
          const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$47, 0.65, _p$98]);
          const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, 0.12);
          const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.72);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_heads, _p$97, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$45, _tmp$46, _tmp$48, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$49, 0.65, _p$99])])]);
        }
        _tmp$26 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$27 = v_group.val;
    const _p$71 = "Station supply bulkhead";
    const v_manifold = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_heads, _p$71]);
    const _tmp$28 = v_box.val;
    const _p$72 = "frame";
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.76);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_manifold, _p$72, 0, 0.67, _p$73, 2.92, 0.18, 0.18]);
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$76 = "brass";
    const _p$77 = "Station 4";
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74, _p$75, _p$76, _p$77]);
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
    const _p$80 = "brass";
    const _p$81 = "Station 1 center";
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, _p$79, _p$80, _p$81]);
    const _p$82 = "brass";
    const _p$83 = "Station 3";
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([0.12, 0.12, _p$82, _p$83]);
    const _p$84 = "teal";
    const _p$85 = "Station 1 edge";
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([0.62, 0.31, _p$84, _p$85]);
    const _p$86 = "brass";
    const _p$87 = "Station 2";
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$29, _tmp$30, _tmp$31, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([1.24, 1.24, _p$86, _p$87])]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$33 = 0;
    while (true) {
      const _ = _tmp$33;
      if (_ < _bind$17) {
        const item_45616 = _bind$18[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_45616, "0");
        const v_start = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_45616, "1");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_45616, "2");
        const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_45616, "3");
        const _tmp$34 = v_group.val;
        const _p$88 = " gas metering branch";
        const v_branch = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_manifold, _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$88)]);
        const _p$89 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_start, v_x);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$89)) {
          const _tmp$35 = v_tube.val;
          const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([v_start, 0.61, 0.15]);
          const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
          const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([v_start, 0.74, _p$90]);
          const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
          const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.74, _p$91]);
          const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.72);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_branch, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$36, _tmp$37, _tmp$38, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.65, _p$92])]), 0.031]);
        }
        const _tmp$35 = v_disk.val;
        const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.713);
        const _p$91 = "z";
        const _p$92 = "pin";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_branch, v_color, v_x, 0.65, _p$90, 0.118, 0.113, _p$91, _p$92]);
        const _tmp$36 = v_disk.val;
        const _p$93 = "edge";
        const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.826);
        const _p$95 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_branch, _p$93, v_x, 0.65, _p$94, 0.102, 0.12, _p$95]);
        const _tmp$37 = v_box.val;
        const _p$96 = "metal";
        const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.97);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_branch, _p$96, v_x, 0.65, _p$97, 0.186, 0.134, 0.19]);
        const _tmp$38 = v_box.val;
        const _p$98 = "frame";
        const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.967);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_branch, _p$98, v_x, 0.744, _p$99, 0.145, 0.064, 0.147]);
        const _tmp$39 = v_tube.val;
        const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.065);
        const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.65, _p$100]);
        const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.105);
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.71, _p$101]);
        const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_branch, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$40, _tmp$41, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.813, _p$102])]), 0.031]);
        _tmp$33 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$34 = v_group.val;
    const _p$88 = "Upstream station gas header";
    const v_supply = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_manifold, _p$88]);
    const _tmp$35 = v_tube.val;
    const _p$89 = "metal";
    const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.42);
    const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$90, 0.813, _p$91]);
    const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$92, 0.813, _p$93]);
    const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([0.55, 0.813, _p$94]);
    const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_supply, _p$89, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$36, _tmp$37, _tmp$38, _M0FP36vectie14moontown_2dweb6bridge4list([1.24, 0.813, _p$95])]), 0.051]);
    const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.7);
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$96, 1.7]));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$39 = 0;
    while (true) {
      const _ = _tmp$39;
      if (_ < _bind$20) {
        const item_46469 = _bind$21[_];
        const _tmp$40 = v_box.val;
        const _p$97 = "rail";
        const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.7);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_body, _p$97, item_46469, 2.1, _p$98, 0.14, 2.02, 0.15]);
        _tmp$39 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$40 = v_cabinet.val;
    const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.72);
    const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.6);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_root, _p$97, 0.89, _p$98, 0.97, 0.9, 0.61]);
    const _tmp$41 = v_group.val;
    const _p$99 = "Process chamber transfer hardware";
    const v_feed = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_root, _p$99]);
    const _tmp$42 = v_box.val;
    const _p$100 = "metal";
    const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.51);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_feed, _p$100, _p$101, 1.2, 0, 1.28, 0.38, 1.08]);
    const _tmp$43 = v_box.val;
    const _p$102 = "rail";
    const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.52);
    const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.52);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_feed, _p$102, _p$103, 1.36, _p$104, 1.43, 0.29, 0.1]);
    const _tmp$44 = v_mounts.val;
    const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.09);
    const _p$106 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$105, _p$106]);
    const _p$107 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_feed, _tmp$45, _M0FP36vectie14moontown_2dweb6bridge4list([_p$107, 0.45]), 1.41]);
    const _tmp$46 = v_group.val;
    const _p$108 = "Twin-prong transfer fork";
    const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.63);
    const v_blade = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_feed, _p$108, _p$109, 1.49, 0]);
    const _tmp$47 = v_box.val;
    const _p$110 = "edge";
    const _p$111 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    const _p$112 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.034);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_blade, _p$110, _p$111, _p$112, 0, 0.63, 0.067, 0.22]);
    const _p$113 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$113, 1]));
    const _bind$23 = _bind$22.len;
    const _bind$24 = _bind$22.buf;
    let _tmp$48 = 0;
    while (true) {
      const _ = _tmp$48;
      if (_ < _bind$23) {
        const item_46947 = _bind$24[_];
        const _tmp$49 = v_box.val;
        const _p$114 = "rail";
        const _p$115 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
        const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(item_46947) * _M0FP36vectie14moontown_2dweb6bridge6number(0.175);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_blade, _p$114, 0.11, _p$115, _p$116, 0.31, 0.052, 0.093]);
        const _tmp$50 = v_box.val;
        const _p$117 = "metal";
        const _p$118 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.017);
        const _p$119 = _M0FP36vectie14moontown_2dweb6bridge6number(item_46947) * _M0FP36vectie14moontown_2dweb6bridge6number(0.175);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_blade, _p$117, 0.435, _p$118, _p$119, 0.58, 0.037, 0.064]);
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.3, 0.62]));
        const _bind$26 = _bind$25.len;
        const _bind$27 = _bind$25.buf;
        let _tmp$51 = 0;
        while (true) {
          const _$2 = _tmp$51;
          if (_$2 < _bind$26) {
            const item_47096 = _bind$27[_$2];
            const _tmp$52 = v_disk.val;
            const _p$120 = "ceramic";
            const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(item_46947) * _M0FP36vectie14moontown_2dweb6bridge6number(0.175);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_blade, _p$120, item_47096, 0.009, _p$121, 0.064, 0.015]);
            _tmp$51 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$48 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$49 = v_wafer.val;
    const _p$114 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
    const v_incoming_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_feed, _p$114, 1.528, 0, 0.84]);
    const _p$115 = "Tracked transfer wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_incoming_wafer, "name", _p$115);
    const _tmp$50 = v_transfer_gate.val;
    const _p$116 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.43);
    const v_shutter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_feed, _p$116, 1.29]);
    const _p$117 = "Isolation valve blade";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_shutter, "name", _p$117);
    const _tmp$51 = v_tube.val;
    const _p$118 = "teal";
    const _p$119 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    const _p$120 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.48);
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$119, 0.65, _p$120]);
    const _p$121 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.98);
    const _p$122 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.51);
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$121, 0.63, _p$122]);
    const _p$123 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.58);
    const _p$124 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.51);
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$123, 0.63, _p$124]);
    const _p$125 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.73);
    const _p$126 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.33);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_root, _p$118, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$52, _tmp$53, _tmp$54, _M0FP36vectie14moontown_2dweb6bridge4list([_p$125, 0.66, _p$126])]), 0.083]);
    const v_load_lock = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_single_wafer_load_lock.val, [v_root]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_lock, "bay"), "visible", false);
    const v_continuous_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_wafer.val, [v_root, 0, 0, 0, 0.84]);
    const _p$127 = "Wafer through load lock and deposition";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_continuous_wafer, "name", _p$127);
    const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_continuous_wafer, "children"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const _p$128 = "Deposition witness wafer surface";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$55, "name", _p$128);
    const _tmp$56 = v_disk.val;
    const _p$129 = "teal";
    const v_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [v_continuous_wafer, _p$129, 0, 0.049, 0, 0.8, 0.014]);
    const _p$130 = "Deposited film on tracked wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "name", _p$130);
    const _tmp$57 = v_group.val;
    const _p$131 = "Deposition film profile";
    const v_profile = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [v_continuous_wafer, _p$131]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profile, "userData"), "edgeBias", 0.018);
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0]);
    const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge4list([0.3, 0]);
    const _p$132 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$132, 0]);
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.3]);
    const _p$133 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$58, _tmp$59, _tmp$60, _tmp$61, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$133])]);
    const _p$134 = (arg_0, v_i) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const _tmp$63 = v_disk.val;
      let _tmp$64;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$135 = "blue";
        _tmp$64 = _p$135;
      } else {
        const _p$135 = "lime";
        _tmp$64 = _p$135;
      }
      const _tmp$65 = _tmp$64;
      const _p$135 = "y";
      const _p$136 = "pin";
      const v_section = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [v_profile, _tmp$65, v_x, 0.049, v_z, 0.037, 0.014, _p$135, _p$136]);
      const _p$137 = "Deposition profile thickness ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_section, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$137, v_i));
      return v_section;
    };
    const v_film_gauges = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$62, "map", [_p$134]);
    const _tmp$63 = v_group.val;
    const _p$135 = "Load lock to chamber sleeve";
    const _p$136 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    const v_sleeve = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [v_root, _p$135, _p$136, 1.51, 0]);
    const _p$137 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.245);
    const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$137, 0.278]));
    const _bind$26 = _bind$25.len;
    const _bind$27 = _bind$25.buf;
    let _tmp$64 = 0;
    while (true) {
      const _ = _tmp$64;
      if (_ < _bind$26) {
        const item_48280 = _bind$27[_];
        const _tmp$65 = v_box.val;
        const _p$138 = "edge";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [v_sleeve, _p$138, 0, item_48280, 0, 0.58, 0.083, 1.06]);
        _tmp$64 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$65 = v_box.val;
    const _p$138 = "edge";
    const _p$139 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.515);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [v_sleeve, _p$138, 0, 0, _p$139, 0.58, 0.49, 0.064]);
    const v_position = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [0, 0, 0]);
    const _tmp$66 = { _0: "root", _1: v_root };
    const _tmp$67 = { _0: "shell", _1: v_shell };
    const _tmp$68 = v_focus.val;
    const _p$140 = "装载与隔离阀";
    const _p$141 = "隔离阀先打开。托叉进腔后，三根顶针接起同一片晶圆；托叉退出后，晶圆才落到加热台。";
    const _p$142 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.4);
    const _tmp$69 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$68, [_p$140, _p$141, _p$142, 1.51, 0.08]);
    const object_48565 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$71 = v_focus.val;
    const _p$143 = "四工位转位与真空传动";
    const _p$144 = "叉臂托起四个承载环，晶圆随环转 90° 后落到下一工位。腔下丝杆负责升降，波纹管随行程伸缩。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$70, "assign", [object_48565, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [_p$143, _p$144, 0.97, 1.16, 0.08])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_48565, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [2.94, 3.52, 5.06]));
    const object_48714 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$73 = v_focus.val;
    const _p$145 = "中央与边缘分气盘";
    const _p$146 = "两路供气分别进入中央腔和边缘环腔，各从自己的孔排到晶圆上方。绿色和蓝色分别追踪两路气体。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$72, "assign", [object_48714, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [_p$145, _p$146, 0.97, 2.15, 1.12])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_48714, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [1, 0.91, 3.7]));
    const object_48860 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$75 = v_focus.val;
    const _p$147 = "分区加热承片与顶针";
    const _p$148 = "顶针穿过陶瓷盘，由同一升降环托举。晶圆落座后，中央与外环的加热回路分别供电。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$74, "assign", [object_48860, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$75, [_p$147, _p$148, 0.97, 1.41, 2.24])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_48860, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [1.03, 1.16, 3.12]));
    const object_49003 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$77 = v_focus.val;
    const _p$149 = "单片装载锁";
    const _p$150 = "常压侧托叉把晶圆交给固定支销。两门关闭后抽气，压力匹配后真空侧才开门取片。";
    const _p$151 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.25);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$76, "assign", [object_49003, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [_p$149, _p$150, _p$151, 1.45, 0.1])]);
    const _tmp$78 = v_point.val;
    const _p$152 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_49003, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [_p$152, 1.22, 4.05]));
    const object_49140 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$80 = v_focus.val;
    const _p$153 = "从装载到沉积";
    const _p$154 = "同一片晶圆经过装载锁抽气，由真空叉交给工位顶针，转位后在双区分气盘下成膜。";
    const _p$155 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$79, "assign", [object_49140, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [_p$153, _p$154, _p$155, 1.53, 0.32])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_49140, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [0.49, 3.7, 7.3]));
    const _tmp$81 = { _0: "assemblies", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$69, object_48565, object_48714, object_48860, object_49003, object_49140]) };
    const _p$156 = (v_index, v_mode, v_phase) => {
      const v_t = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_live.val, [v_mode, v_phase]);
      const v_gap = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_apart.val, [v_mode, v_phase]);
      const _p$157 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 5);
      const v_sequence = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$157, () => {
        const _p$158 = "shell";
        const _p$159 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$158);
        return _p$159;
      });
      const _p$158 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 4);
      const v_lock_selected = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$158, () => {
        const _p$159 = "shell";
        const _p$160 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$159);
        return _p$160;
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_lock, "bay"), "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_lock_selected, () => v_sequence));
      const _p$159 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_lock, "bay"), "visible"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_feed, "visible", _p$159);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sleeve, "visible", v_sequence);
      const v_transfer_ready = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(v_lock_selected, () => v_sequence))) {
        let v_lock_phase;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sequence)) {
          const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$160 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(0.871);
          const _p$161 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$160) / _M0FP36vectie14moontown_2dweb6bridge6number(0.255);
          const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$82, "min", [0.871, _p$161]);
          const _p$162 = _M0FP36vectie14moontown_2dweb6bridge6number(0.129) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.423, 0.51]));
          v_lock_phase = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$83, _p$162);
        } else {
          v_lock_phase = v_t;
        }
        const _p$160 = "run";
        const _p$161 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$160);
        v_transfer_ready.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_load_lock, "animate", [v_lock_phase, v_gap, _p$161]);
        v_transfer_ready.val;
      }
      const v_running = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_sequence, () => v_transfer_ready.val);
      const _tmp$82 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_lock, "sample");
      const _p$160 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_sequence);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$82, "visible", _p$160);
      const _tmp$83 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shutter, "position");
      let _tmp$84;
      const _p$161 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$161)) {
        const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
        const _p$162 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.02, 0.18])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.84, 0.98]));
        const _p$163 = _tmp$85 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$162);
        const _p$164 = _M0FP36vectie14moontown_2dweb6bridge6number(0.79) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$163, _p$164);
      } else {
        _tmp$84 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$83, "y", _tmp$84);
      const v_entry = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.19, 0.46]);
      const v_withdrawal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.56, 0.81]);
      const _tmp$85 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "position");
      const _p$162 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.63);
      let _tmp$86;
      const _p$163 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$163)) {
        const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$164 = _M0FP36vectie14moontown_2dweb6bridge6number(v_entry) - _M0FP36vectie14moontown_2dweb6bridge6number(v_withdrawal);
        const _p$165 = _tmp$87 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$164);
        const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$165);
        const _p$166 = _M0FP36vectie14moontown_2dweb6bridge6number(0.66) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        const _p$167 = _tmp$88 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$166);
        _tmp$86 = _p$167;
      } else {
        _tmp$86 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$85, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_p$162, _tmp$86));
      const _p$164 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      const v_loading = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$164, () => {
        const _p$165 = "run";
        const _p$166 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$165);
        return _p$166;
      });
      const _p$165 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
      const v_indexing = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$165, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_running, () => {
        const _p$166 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.475, ">=");
        return _p$166;
      }));
      let v_indexed_phase;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sequence)) {
        const _tmp$87 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$166 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(0.475);
        const _p$167 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$166) / _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
        v_indexed_phase = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$87, "clamp", [_p$167, 0, 1]);
      } else {
        v_indexed_phase = v_t;
      }
      const v_pickup = _M0FP36vectie14moontown_2dweb6bridge5truth(v_loading) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.46, 0.55]) : 0;
      const v_deposit = _M0FP36vectie14moontown_2dweb6bridge5truth(v_loading) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.81, 0.945]) : 0;
      const v_seated_y = 1.48;
      const v_transfer_y = 1.528;
      const v_lifted_y = _M0FP36vectie14moontown_2dweb6bridge3add(v_transfer_y, 0.117);
      const _p$166 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lifted_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_seated_y);
      const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$166);
      const _p$167 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pickup) - _M0FP36vectie14moontown_2dweb6bridge6number(v_deposit);
      const _p$168 = _tmp$87 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$167);
      const v_pins_y = _p$168;
      let v_wafer_y;
      const _p$169 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_deposit, 0, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$169)) {
        v_wafer_y = _M0FP36vectie14moontown_2dweb6bridge3add(v_seated_y, v_pins_y);
      } else {
        v_wafer_y = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_transfer_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_seated_y, v_pins_y)]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_receiver_pins.val, "position"), "y", v_pins_y);
      const _tmp$88 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_incoming_wafer, "position");
      let _tmp$89;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_loading)) {
        const _p$170 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.15);
        const _p$171 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_entry);
        _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$170, _p$171);
      } else {
        _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "position"), "x"), 0.48);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$88, "set", [_tmp$89, v_wafer_y, 0]);
      const _tmp$90 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pedestal, "sample");
      const _p$170 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$90, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$170, () => {
        const _p$171 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_sequence);
        return _p$171;
      }));
      const _p$171 = (v_wafer$2) => {
        const _p$172 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer$2, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$172, () => {
          const _p$173 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_sequence);
          return _p$173;
        }));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_station_wafers, "forEach", [_p$171]);
      const _tmp$91 = v_receiving_wafer.val;
      const _p$172 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$91, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$172, () => {
        const _p$173 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_loading);
        return _p$173;
      }), () => {
        const _p$173 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_sequence);
        return _p$173;
      }));
      let v_lift;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing)) {
        const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge6number(0.254);
        const _p$173 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_indexed_phase, 0.03, 0.24])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_indexed_phase, 0.7, 0.91]));
        const _p$174 = _tmp$92 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$173);
        v_lift = _p$174;
      } else {
        v_lift = 0;
      }
      let v_angle;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing)) {
        const _p$173 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$174 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$173) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_indexed_phase, 0.27, 0.68]));
        v_angle = _p$174;
      } else {
        v_angle = 0;
      }
      const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_carriers);
      const _bind$29 = _bind$28.len;
      const _bind$30 = _bind$28.buf;
      let _tmp$92 = 0;
      while (true) {
        const _ = _tmp$92;
        if (_ < _bind$29) {
          const item_51272 = _bind$30[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(item_51272, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_indexing, () => v_sequence));
          const _tmp$93 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_51272, "position");
          const _p$173 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_lift, 0.02]));
          let _tmp$94;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing)) {
            const _p$174 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
            _tmp$94 = _p$174;
          } else {
            _tmp$94 = 0;
          }
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$93, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$173, _tmp$94));
          _tmp$92 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_indexed_samples);
      const _bind$32 = _bind$31.len;
      const _bind$33 = _bind$31.buf;
      let _tmp$93 = 0;
      while (true) {
        const _ = _tmp$93;
        if (_ < _bind$32) {
          const item_51444 = _bind$33[_];
          const _p$173 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_sequence);
          _M0FP36vectie14moontown_2dweb6bridge3put(item_51444, "visible", _p$173);
          _tmp$93 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_carousel, "rotation"), "y", v_angle);
      const _tmp$94 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_carousel, "position");
      const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge3add(1.18, v_lift);
      let _tmp$96;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing)) {
        const _p$173 = _M0FP36vectie14moontown_2dweb6bridge6number(0.62) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        _tmp$96 = _p$173;
      } else {
        _tmp$96 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$94, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$95, _tmp$96));
      const _p$173 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_chamber_cover, "visible", _p$173);
      const _p$174 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_solid_sector, "visible", _p$174);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_cut_faces, "visible", v_indexing);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_drive, "animate", [v_lift, v_angle, _M0FP36vectie14moontown_2dweb6bridge5truth(v_indexing) ? v_gap : 0, v_indexing]);
      const _tmp$97 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_heads, "position");
      let _tmp$98;
      const _p$175 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$175)) {
        const _p$176 = _M0FP36vectie14moontown_2dweb6bridge6number(0.93) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        _tmp$98 = _p$176;
      } else {
        const _p$176 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$176, () => v_sequence))) {
          const _p$177 = _M0FP36vectie14moontown_2dweb6bridge6number(0.38) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
          _tmp$98 = _p$177;
        } else {
          _tmp$98 = 0;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$97, "y", _M0FP36vectie14moontown_2dweb6bridge3add(2.18, _tmp$98));
      const _p$176 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_lid, "visible", _p$176);
      const _p$177 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 3);
      const v_pedestal_selected = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$177, () => {
        const _p$178 = "shell";
        const _p$179 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$178);
        return _p$179;
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pedestal_fixture, "visible", v_pedestal_selected);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_front, "position"), "set", [0, _M0FP36vectie14moontown_2dweb6bridge3add(1.18, _M0FP36vectie14moontown_2dweb6bridge5truth(v_pedestal_selected) ? 0.18 : 0), _M0FP36vectie14moontown_2dweb6bridge5truth(v_pedestal_selected) ? 2.24 : 1.12]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pedestal, "animate", [v_t, _M0FP36vectie14moontown_2dweb6bridge5truth(v_pedestal_selected) ? v_gap : 0, _M0FP36vectie14moontown_2dweb6bridge9and__then(v_pedestal_selected, () => {
        const _p$178 = "run";
        const _p$179 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$178);
        return _p$179;
      })]);
      const _tmp$99 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
      const _p$178 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(0.752);
      const _p$179 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$178) / _M0FP36vectie14moontown_2dweb6bridge6number(0.238);
      const v_deposition_phase = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$99, "clamp", [_p$179, 0, 1]);
      const _tmp$100 = v_shower.val;
      const _tmp$101 = _M0FP36vectie14moontown_2dweb6bridge5truth(v_sequence) ? v_deposition_phase : v_t;
      const _p$180 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
      const _tmp$102 = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$180, () => {
        const _p$181 = "run";
        const _p$182 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$181);
        return _p$182;
      }), () => v_running);
      let _tmp$103;
      const _p$181 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$181)) {
        _tmp$103 = v_gap;
      } else {
        _tmp$103 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$100, [_tmp$101, _tmp$102, _tmp$103]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_continuous_wafer, "visible", v_sequence);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_running, () => {
        const _p$182 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_deposition_phase, 0.14, ">");
        return _p$182;
      }));
      const _p$182 = _M0FP36vectie14moontown_2dweb6bridge6number(0.8) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_deposition_phase, 0.14, 0.91]));
      const v_film_radius = _p$182;
      const _p$183 = _M0FP36vectie14moontown_2dweb6bridge6number(0.014) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_deposition_phase, 0.14, 0.91]));
      const v_film_depth = _p$183;
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "scale"), "set", [v_film_radius, v_film_depth, v_film_radius]);
      const _tmp$104 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "position");
      const _p$184 = _M0FP36vectie14moontown_2dweb6bridge6number(v_film_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$104, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.042, _p$184));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_profile, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "visible"), () => {
        const _p$185 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_deposition_phase, 0.9, ">");
        return _p$185;
      }));
      const _p$185 = (v_section, v_i) => {
        const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge6number(v_film_depth);
        const _tmp$106 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profile, "userData"), "edgeBias"));
        let _tmp$107;
        const _p$186 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$186)) {
          _tmp$107 = 0;
        } else {
          const _p$187 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$187)) {
            _tmp$107 = 0.6;
          } else {
            _tmp$107 = 1;
          }
        }
        const _p$187 = _tmp$106 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$107);
        const _p$188 = _tmp$105 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(1, _p$187));
        const v_thickness = _p$188;
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_section, "scale"), "y", v_thickness);
        const _tmp$108 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_section, "position");
        const _p$189 = _M0FP36vectie14moontown_2dweb6bridge6number(v_thickness) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$108, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.042, _p$189));
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_film_gauges, "forEach", [_p$185]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_continuous_wafer, "position"), "set", [0, 0, 0]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_sequence)) {
        const v_fork = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_lock, "vacuumFork");
        const _p$186 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.255, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$186, () => {
          const _p$187 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_transfer_ready.val);
          return _p$187;
        }))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_lock, "bay"), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_position, "copy", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_load_lock, "sample"), "position")])])]);
        } else {
          const _p$187 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.475, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$187)) {
            const v_incoming = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.255, 0.337]);
            const v_withdraw = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.355, 0.42]);
            const _tmp$105 = _M0FP36vectie14moontown_2dweb6bridge6number(0.157);
            const _p$188 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.3, 0.346])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.425, 0.475]));
            const _p$189 = _tmp$105 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$188);
            const v_lift$2 = _p$189;
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_receiver_pins.val, "position"), "y", v_lift$2);
            const _tmp$106 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
            const _p$190 = _M0FP36vectie14moontown_2dweb6bridge6number(0.88) * _M0FP36vectie14moontown_2dweb6bridge6number(v_incoming);
            const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(1.22, _p$190));
            const _p$191 = _M0FP36vectie14moontown_2dweb6bridge6number(1.02) * _M0FP36vectie14moontown_2dweb6bridge6number(v_withdraw);
            const _p$192 = _tmp$107 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$191);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$106, "x", _p$192);
            const _p$193 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.346, "<");
            const v_on_fork = _p$193;
            const _p$194 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
            const _p$195 = _M0FP36vectie14moontown_2dweb6bridge6number(0.88) * _M0FP36vectie14moontown_2dweb6bridge6number(v_incoming);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_position, "set", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$194, _p$195), _M0FP36vectie14moontown_2dweb6bridge5truth(v_on_fork) ? 1.637 : _M0FP36vectie14moontown_2dweb6bridge3add(1.48, v_lift$2), 0]);
          } else {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_root, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_carriers, _M0FP36vectie14moontown_2dweb6bridge4text(3)), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge4call(v_position, "set", [0, 0.3, 0])])]);
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_continuous_wafer, "position"), "copy", [v_position]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$66, _tmp$67, _tmp$81, { _0: "animate", _1: _p$156 }], 4));
  };
  v_make_deposition.val = _p$33;
}
function _M0FP36vectie14moontown_2dweb30equipment__cutaway__vacuum__js10initialize(bindings) {
  const v_tau = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_palette = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_paint = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_geometry = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_point = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wave = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_live = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_apart = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_focus = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_group = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mesh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_box = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_bore = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_rectangle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_circular_profile = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_extrude = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_horizontal_plate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_disk = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tube = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_arc = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_beam_flange = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_flange = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_mounts = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_cabinet = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_base = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_load_port = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_deposition_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_etch_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_wafer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_pump = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_throttle_flanges = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_etch_exhaust = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_transfer_gate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_shower_face = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_zoned_showerhead = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_single_wafer_load_lock = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_heated_pedestal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_indexing_collar = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_deposition_index_drive = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_make_deposition = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_exhaust_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_variable_match_capacitor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_etch_rf_source = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_etch_chuck = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_make_etch = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_beam_line = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_beam_inspection = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_analyzer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_scan_offset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_scanner = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ion_source_cutaway = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_transfer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_angle_monitor = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_dose_map = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_scan_arm = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_matching_lenses = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_implant_beam_tunnel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_make_implant = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_cutaway = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  _M0FP36vectie14moontown_2dweb30equipment__cutaway__vacuum__js22install__vacuum__parts(bindings, v_tau, v_paint, v_geometry, v_point, v_wave, v_step, v_live, v_apart, v_focus, v_group, v_mesh, v_box, v_bore, v_rectangle, v_circular_profile, v_extrude, v_horizontal_plate, v_disk, v_tube, v_arc, v_beam_flange, v_flange, v_mounts, v_cabinet, v_base, v_load_port, v_deposition_cover, v_etch_cover, v_implant_cover, v_wafer, v_pump, v_throttle_flanges, v_etch_exhaust, v_transfer_gate, v_shower_face, v_zoned_showerhead, v_single_wafer_load_lock, v_heated_pedestal, v_indexing_collar, v_deposition_index_drive, v_make_deposition);
  const _p$2 = (v_parent, v_color, v_height, v_geometry$2) => {
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_geometry$2, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color))]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "position"), "y", v_height);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "rotation");
    const _p$3 = "YXZ";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "order", _p$3);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "rotation");
    const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$4) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "x", _p$5);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_plate]);
    return v_plate;
  };
  v_exhaust_ring.val = _p$2;
  const _p$3 = (v_parent, v_name, v_x, v_z) => {
    const v_profile = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cap = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_parent, v_name, v_x, 0.08, v_z]);
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const v_cut = _p$4;
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.04);
    const v_sweep = _p$5;
    const _p$6 = (v_anchor, v_color, v_y, v_r, v_h, v_wall) => {
      const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_h);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge4list([v_r, _p$8]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_r, v_wall);
      const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_h);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$9) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _p$10]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_r, v_wall);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _p$11]);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_h) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([v_r, _p$12]);
      const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_h);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_profile$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp, _tmp$3, _tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([v_r, _p$14])]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
      const _p$15 = (arg_0) => {
        const v_a = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_b = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_a, v_b]);
      };
      const v_mesh$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$8, _M0FP36vectie14moontown_2dweb6bridge4call(v_profile$2, "map", [_p$15]), 32, v_cut, v_sweep]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color))]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mesh$2, "position"), "y", v_y);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_anchor, "add", [v_mesh$2]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_cut, _M0FP36vectie14moontown_2dweb6bridge3add(v_cut, v_sweep)]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$9 = 0;
      while (true) {
        const _ = _tmp$9;
        if (_ < _bind$2) {
          const item_54584 = _bind$3[_];
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_wall) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const v_center = _M0FP36vectie14moontown_2dweb6bridge3add(v_r, _p$16);
          const _tmp$10 = v_box.val;
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_center) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [item_54584]));
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_center) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [item_54584]));
          const v_end = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_anchor, v_color, _p$17, v_y, _p$18, 0.001, v_h, v_wall]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_end, "rotation"), "y", item_54584);
          _tmp$9 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_section = _p$6;
    const _p$7 = "ceramic";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section, [v_cap, _p$7, 0.201, 0.155, 0.333, 0.025]);
    const _tmp = v_disk.val;
    const _p$8 = "copper";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_cap, _p$8, 0, 0.035, 0, 0.337, 0.044]);
    const _tmp$2 = v_group.val;
    const _p$9 = " fixed electrode bank";
    const v_lower = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_cap, _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$9)]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.046, 0.101]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_54922 = _bind$3[_];
        const _p$10 = "copper";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section, [v_lower, _p$10, 0.133, item_54922, 0.16, 0.012]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = v_group.val;
    const _p$10 = " moving electrode bank";
    const v_upper = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_cap, _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$10)]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper, "userData"), "trimError", 0);
    const _tmp$5 = v_disk.val;
    const _p$11 = "brass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_upper, _p$11, 0, 0.325, 0, 0.286, 0.031]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.072, 0.128]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$5) {
        const item_55125 = _bind$6[_];
        const _p$12 = "brass";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section, [v_upper, _p$12, 0.253, item_55125, 0.144, 0.011]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$7 = v_disk.val;
    const _p$12 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_cap, _p$12, 0, 0.391, 0, 0.361, 0.035]);
    v_profile.val = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.076, 0])]);
    let v_i = 0;
    let first_55267 = true;
    while (true) {
      if (first_55267) {
        first_55267 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 16, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
        break;
      }
      const _tmp$8 = v_profile.val;
      let _tmp$9;
      const _p$14 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$14, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        _tmp$9 = 0.08;
      } else {
        _tmp$9 = 0.103;
      }
      const _tmp$10 = _tmp$9;
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(16);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _p$16])]);
      continue;
    }
    _M0FP36vectie14moontown_2dweb6bridge4call(v_profile.val, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([0.076, 1]), _M0FP36vectie14moontown_2dweb6bridge4list([0.076, 0])]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _tmp$10 = v_profile.val;
    const _p$13 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_v])]));
    const v_bellows = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$8, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$9, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$13]), 32]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "metal")]);
    const _p$14 = " vacuum bellows";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_bellows, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$14));
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bellows, "position"), "y", 0.339);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_cap, "add", [v_bellows]);
    const _tmp$11 = v_group.val;
    const _p$15 = " adjuster screw";
    const v_screw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_cap, _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$15), 0, 0.405, 0]);
    const _tmp$12 = v_disk.val;
    const _p$16 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_screw, _p$16, 0, 0, 0, 0.04, 0.18]);
    const _tmp$13 = v_tube.val;
    const _p$17 = "brass";
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 33 }], 1));
    const _p$18 = (_v__, v_i$2) => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) / _M0FP36vectie14moontown_2dweb6bridge6number(32);
      const v_a = _p$21;
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(0.02) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.071);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0038);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$23, _p$24);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(0.02) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _tmp$16, _p$25]);
    };
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_screw, _p$17, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "from", [_tmp$15, _p$18]), 0.004]);
    const _tmp$16 = v_box.val;
    const _p$19 = "brass";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_screw, _p$19, 0, 0.071, 0, 0.075, 0.025, 0.03]);
    const _tmp$17 = v_box.val;
    const _p$20 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_cap, _p$20, 0, 0.507, 0, 0.187, 0.137, 0.168]);
    const _tmp$18 = v_box.val;
    const _p$21 = "rail";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_cap, _p$21, 0, 0.505, 0.088, 0.118, 0.085, 0.035]);
    const _p$22 = (v_phase) => {
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.087) * _M0FP36vectie14moontown_2dweb6bridge6number(v_phase);
      const v_stroke = _M0FP36vectie14moontown_2dweb6bridge3add(_p$23, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper, "userData"), "trimError"));
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper, "position");
      const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_stroke);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "y", _p$24);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bellows, "position");
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(0.339) - _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "y", _p$25);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bellows, "scale"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.037, v_stroke));
      const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_screw, "rotation");
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(2.4);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "y", _p$27);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke) / _M0FP36vectie14moontown_2dweb6bridge6number(0.087);
      return _p$28;
    };
    return _p$22;
  };
  v_variable_match_capacitor.val = _p$3;
  const _p$4 = (v_lid) => {
    const _tmp = v_disk.val;
    const _p$5 = "ceramic";
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.088);
    const v_window = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_lid, _p$5, 0, _p$6, 0, 2.68, 0.159]);
    const _p$7 = "Etch dielectric window";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_window, "name", _p$7);
    const _tmp$2 = v_arc.val;
    const _p$8 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_lid, _p$8, 0, 0.018, 0, 1.3, 0.123, 0, v_tau.val, 0.175]);
    const _tmp$3 = v_flange.val;
    const _p$9 = "y";
    const _p$10 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_lid, 0, 0.085, 0, 2.94, _p$9, _p$10, false]);
    const _tmp$4 = v_group.val;
    const _p$11 = "TCP antenna assembly";
    const v_antenna = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_lid, _p$11, 0, 0.177, 0]);
    const _tmp$5 = v_group.val;
    const _p$12 = "TCP coax and return connections";
    const v_wiring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_lid, _p$12]);
    const _tmp$6 = v_group.val;
    const _p$13 = "Open RF matching chassis";
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.14);
    const v_board = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_lid, _p$13, _p$14, 0.04, 0.1]);
    const _tmp$7 = v_box.val;
    const _p$15 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_board, _p$15, 0, 0, 0, 1.33, 0.075, 1.33]);
    const _tmp$8 = v_box.val;
    const _p$16 = "metal";
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.015);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.635);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_board, _p$16, _p$17, 0.062, _p$18, 1.31, 0.105, 0.08]);
    const _tmp$9 = v_box.val;
    const _p$19 = "metal";
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.64);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_board, _p$19, _p$20, 0.062, 0, 0.08, 0.105, 1.26]);
    const _tmp$10 = v_mounts.val;
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 0.57]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_board, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 0.54]), 0.062]);
    const _tmp$12 = v_variable_match_capacitor.val;
    const _p$23 = "Inner branch C5";
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    const v_inner_cap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_board, _p$23, 0.06, _p$24]);
    const _tmp$13 = v_variable_match_capacitor.val;
    const _p$25 = "Outer branch C4";
    const v_outer_cap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_board, _p$25, 0.42, 0.37]);
    const _tmp$14 = v_group.val;
    const _p$26 = "RF input and matching stage";
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const v_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_board, _p$26, _p$27, 0.186, _p$28]);
    const _tmp$15 = v_box.val;
    const _p$29 = "rail";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_source, _p$29, 0, 0, 0, 0.34, 0.28, 0.38]);
    const _tmp$16 = v_disk.val;
    const _p$30 = "metal";
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.181);
    const _p$32 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_source, _p$30, _p$31, 0.015, 0, 0.133, 0.055, _p$32]);
    const _tmp$17 = v_disk.val;
    const _p$33 = "ceramic";
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.219);
    const _p$35 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_source, _p$33, _p$34, 0.015, 0, 0.082, 0.044, _p$35]);
    const _tmp$18 = v_disk.val;
    const _p$36 = "brass";
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.242);
    const _p$38 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_source, _p$36, _p$37, 0.015, 0, 0.028, 0.028, _p$38]);
    const _tmp$19 = v_box.val;
    const _p$39 = "metal";
    const v_ground = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_board, _p$39, 0, 0.125, 0.617, 1.05, 0.114, 0.076]);
    const _p$40 = "Matching chassis ground bar";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_ground, "name", _p$40);
    const _tmp$20 = v_group.val;
    const _p$41 = "RF directional coupler";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const v_coupler = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_board, _p$41, _p$42, 0.41, _p$43]);
    const _tmp$21 = v_box.val;
    const _p$44 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_coupler, _p$44, 0, 0, 0, 0.28, 0.16, 0.25]);
    const _tmp$22 = v_box.val;
    const _p$45 = "rail";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_coupler, _p$45, 0, 0.093, 0, 0.24, 0.025, 0.14]);
    const _tmp$23 = v_box.val;
    const _p$46 = "orange";
    const v_reflected = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_coupler, _p$46, 0, 0.11, 0, 0.2, 0.021, 0.1]);
    const v_series = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_i = 0;
    let first_57590 = true;
    while (true) {
      if (first_57590) {
        first_57590 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 46, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$47)) {
        break;
      }
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$49) / _M0FP36vectie14moontown_2dweb6bridge6number(46);
      const v_a = _p$50;
      const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.32) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$52) / _M0FP36vectie14moontown_2dweb6bridge6number(46);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$51, _p$53);
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(0.072) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(0.235, _p$54);
      const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(0.072) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_series, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$25, _M0FP36vectie14moontown_2dweb6bridge3add(_p$55, _p$56)])]);
      continue;
    }
    const _tmp$24 = v_tube.val;
    const _p$47 = "copper";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_board, _p$47, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$48, 0.325, _p$49]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_series, _M0FP36vectie14moontown_2dweb6bridge4text(0))]), 0.02]);
    const _tmp$25 = v_tube.val;
    const _p$50 = "copper";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_board, _p$50, v_series, 0.023]);
    const _tmp$26 = v_tube.val;
    const _p$51 = "copper";
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4call(v_series, "at", [_p$52]);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 0.195, _p$53]);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_board, _p$51, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, _tmp$28, _M0FP36vectie14moontown_2dweb6bridge4list([0.06, 0.115, _p$54])]), 0.022]);
    const _tmp$29 = v_tube.val;
    const _p$55 = "copper";
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, 0.22, _p$57]);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.205);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_board, _p$55, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$30, _M0FP36vectie14moontown_2dweb6bridge4list([_p$58, 0.19, 0.04]), _M0FP36vectie14moontown_2dweb6bridge4list([0.42, 0.19, 0.06]), _M0FP36vectie14moontown_2dweb6bridge4list([0.42, 0.119, 0.37])]), 0.022]);
    const _tmp$31 = v_group.val;
    const _p$59 = "Outer return C7";
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const v_return_cap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_board, _p$59, _p$60, 0.205, 0.32]);
    const _tmp$32 = v_disk.val;
    const _p$61 = "ceramic";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_return_cap, _p$61, 0, 0, 0, 0.186, 0.175]);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$62, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$33 = 0;
    while (true) {
      const _ = _tmp$33;
      if (_ < _bind$2) {
        const item_58103 = _bind$3[_];
        const _tmp$34 = v_disk.val;
        const _p$63 = "copper";
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(item_58103) * _M0FP36vectie14moontown_2dweb6bridge6number(0.096);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_return_cap, _p$63, 0, _p$64, 0, 0.194, 0.034]);
        _tmp$33 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$34 = v_tube.val;
    const _p$63 = "brass";
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$64, 0.104, 0.32]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, 0.103, 0.51]);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_board, _p$63, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$35, _tmp$36, _M0FP36vectie14moontown_2dweb6bridge4list([_p$66, 0.13, 0.58])]), 0.023]);
    const _tmp$37 = v_tube.val;
    const _p$67 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_board, _p$67, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.18, 0.13, 0.58]), _M0FP36vectie14moontown_2dweb6bridge4list([0.18, 0.13, 0.45]), _M0FP36vectie14moontown_2dweb6bridge4list([0.2, 0.113, 0.42])]), 0.022]);
    const v_traces = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$68 = "brass";
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([0.18, 0.571, _p$68]);
    const _p$69 = "copper";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$38, _M0FP36vectie14moontown_2dweb6bridge4list([0.71, 1.197, _p$69])]), "entries", []));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$39 = 0;
    while (true) {
      const _ = _tmp$39;
      if (_ < _bind$5) {
        const item_58357 = _bind$6[_];
        const v_zone = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_58357, "0");
        const group_58374 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_58357, "1");
        const v_start = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58374, "0");
        const v_end = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58374, "1");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58374, "2");
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_zone) * _M0FP36vectie14moontown_2dweb6bridge6number(0.154);
        const v_span_y = _M0FP36vectie14moontown_2dweb6bridge3add(0.58, _p$70);
        let v_departure;
        const _p$71 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_zone, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$71)) {
          const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.08);
          const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
          v_departure = _M0FP36vectie14moontown_2dweb6bridge4list([_p$72, 0.477, _p$73]);
        } else {
          const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.72);
          v_departure = _M0FP36vectie14moontown_2dweb6bridge4list([_p$72, 0.477, 0.47]);
        }
        let v_return_to;
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_zone, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$72)) {
          const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
          v_return_to = _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, 0.172, 0.685]);
        } else {
          const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.51);
          v_return_to = _M0FP36vectie14moontown_2dweb6bridge4list([_p$73, 0.343, 0.42]);
        }
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0, 1]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$40 = 0;
        while (true) {
          const _$2 = _tmp$40;
          if (_$2 < _bind$8) {
            const item_58633 = _bind$9[_$2];
            let _tmp$41;
            const _p$73 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_zone, 0);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$73)) {
              const _p$74 = "Inner";
              _tmp$41 = _p$74;
            } else {
              const _p$74 = "Outer";
              _tmp$41 = _p$74;
            }
            const _tmp$42 = _tmp$41;
            const _p$74 = " TCP winding ";
            const v_name = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$42, _p$74), item_58633);
            const v_winding = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_antenna, v_name]);
            const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
            const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 49 }], 1));
            const _p$75 = (_v__, v_i$2) => {
              const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
              const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(3) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
              const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$76) / _M0FP36vectie14moontown_2dweb6bridge6number(48);
              const _p$78 = _tmp$45 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(item_58633, _p$77));
              const v_a = _p$78;
              const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
              const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) / _M0FP36vectie14moontown_2dweb6bridge6number(48);
              const v_radius = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "lerp", [v_start, v_end, _p$79]);
              const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
              const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
              return _M0FP36vectie14moontown_2dweb6bridge4list([_p$80, 0, _p$81]);
            };
            const v_path = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$43, "from", [_tmp$44, _p$75]);
            const v_curve = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tube.val, [v_winding, v_color, v_path, 0.028]);
            const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(0));
            const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$45, _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "at", [_p$76])]), "entries", []));
            const _bind$11 = _bind$10.len;
            const _bind$12 = _bind$10.buf;
            let _tmp$46 = 0;
            while (true) {
              const _$3 = _tmp$46;
              if (_$3 < _bind$11) {
                const item_59055 = _bind$12[_$3];
                const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_59055, "0");
                const group_59073 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_59055, "1");
                const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_59073, "0");
                const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_59073, "2");
                const _tmp$47 = v_disk.val;
                const _p$77 = "brass";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_winding, _p$77, v_x, 0.07, v_z, 0.091, 0.141]);
                const _tmp$48 = v_disk.val;
                const _p$78 = "ceramic";
                const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.081);
                const v_collar = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_winding, _p$78, v_x, _p$79, v_z, 0.105, 0.155]);
                let _tmp$49;
                const _p$80 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$80)) {
                  const _p$81 = " feed post";
                  _tmp$49 = _p$81;
                } else {
                  const _p$81 = " return post";
                  _tmp$49 = _p$81;
                }
                _M0FP36vectie14moontown_2dweb6bridge3put(v_collar, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _tmp$49));
                _tmp$46 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const group_59331 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(0));
            const v_sx = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_59331, "0");
            const v_sz = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_59331, "2");
            const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            const group_59363 = _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "at", [_p$77]);
            const v_ex = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_59363, "0");
            const v_ez = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_59363, "2");
            const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.38);
            const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$78);
            const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(0.19) * _M0FP36vectie14moontown_2dweb6bridge6number(item_58633);
            const _p$80 = _tmp$47 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$79);
            const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$80);
            const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18) * _M0FP36vectie14moontown_2dweb6bridge6number(v_zone);
            const _p$82 = _tmp$48 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$81);
            const v_branch_z = _p$82;
            const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(0.17) * _M0FP36vectie14moontown_2dweb6bridge6number(item_58633);
            const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge3add(0.38, _p$83);
            const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(0.19) * _M0FP36vectie14moontown_2dweb6bridge6number(v_zone);
            const v_rz = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$49, _p$84);
            const _tmp$50 = v_tube.val;
            const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.47);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_wiring, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([v_departure, _M0FP36vectie14moontown_2dweb6bridge4list([_p$85, v_span_y, v_branch_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_sx, v_span_y, v_branch_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_sx, v_span_y, v_sz]), _M0FP36vectie14moontown_2dweb6bridge4list([v_sx, 0.247, v_sz])]), 0.021]);
            const _tmp$51 = v_tube.val;
            const _p$86 = "edge";
            const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([v_ex, 0.247, v_ez]);
            const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(0.062) * _M0FP36vectie14moontown_2dweb6bridge6number(v_zone);
            const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge4list([v_ex, _M0FP36vectie14moontown_2dweb6bridge3add(0.275, _p$87), v_rz]);
            const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.46);
            const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(0.062) * _M0FP36vectie14moontown_2dweb6bridge6number(v_zone);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_wiring, _p$86, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$52, _tmp$53, _M0FP36vectie14moontown_2dweb6bridge4list([_p$88, _M0FP36vectie14moontown_2dweb6bridge3add(0.275, _p$89), v_rz]), v_return_to]), 0.021]);
            const _tmp$54 = v_mesh.val;
            const _p$90 = "dot";
            let _tmp$55;
            const _p$91 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_zone, 0);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$91)) {
              const _p$92 = "lime";
              _tmp$55 = _p$92;
            } else {
              const _p$92 = "purple";
              _tmp$55 = _p$92;
            }
            const v_signal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_winding, _p$90, _tmp$55, 0, 0, 0, 0.08, 0.08, 0.08]);
            const _p$92 = " current witness";
            _M0FP36vectie14moontown_2dweb6bridge3put(v_signal, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$92));
            _M0FP36vectie14moontown_2dweb6bridge4call(v_traces, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "curve", _1: v_curve }, { _0: "signal", _1: v_signal }, { _0: "zone", _1: v_zone }, { _0: "turn", _1: item_58633 }, { _0: "home", _1: _M0FP36vectie14moontown_2dweb6bridge4call(v_curve, "getPoint", [0]) }], 5))]);
            _tmp$40 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.64, 2.71, 4.71]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$41 = 0;
        while (true) {
          const _$2 = _tmp$41;
          if (_$2 < _bind$11) {
            const item_59906 = _bind$12[_$2];
            const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_start);
            const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$73) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
            const v_r = _M0FP36vectie14moontown_2dweb6bridge3add(v_start, _p$74);
            const _tmp$42 = v_disk.val;
            const _p$75 = "ceramic";
            const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [item_59906]));
            const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.118);
            const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [item_59906]));
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_antenna, _p$75, _p$76, _p$77, _p$78, 0.075, 0.109]);
            _tmp$41 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$39 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$70 = (v_t, v_active, v_gap) => {
      const _tmp$40 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_antenna, "position");
      const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(0.35) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$40, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.177, _p$71));
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_gap, 0.018, "<");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wiring, "visible", _p$72);
      let v_inner;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(0.87) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.22, 0.48]));
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$73);
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(0.51) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.6, 0.84]));
        const _p$75 = _tmp$41 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$74);
        v_inner = _p$75;
      } else {
        v_inner = 0;
      }
      let v_outer;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(0.29) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.22, 0.48]));
        const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.6, 0.84]));
        v_outer = _M0FP36vectie14moontown_2dweb6bridge3add(_p$73, _p$74);
      } else {
        v_outer = 0;
      }
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_inner_cap, [v_inner])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_outer_cap, [v_outer])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.94);
      const v_match_error = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "hypot", [_p$73, _p$74]);
      const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_coupler, "userData");
      let _tmp$43;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
        const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(v_match_error) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(2, v_match_error));
        _tmp$43 = _p$75;
      } else {
        _tmp$43 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$42, "reflection", _tmp$43);
      const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_reflected, "scale");
      const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(0.2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coupler, "userData"), "reflection"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "x", _p$75);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_traces);
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$45 = 0;
      while (true) {
        const _ = _tmp$45;
        if (_ < _bind$8) {
          const item_60515 = _bind$9[_];
          const v_curve = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_60515, "curve");
          const v_signal = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_60515, "signal");
          const v_zone = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_60515, "zone");
          const v_turn = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_60515, "turn");
          const v_home = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_60515, "home");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_signal, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
            const _p$76 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.21, ">");
            return _p$76;
          }), () => {
            const _p$76 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.93, "<");
            return _p$76;
          }));
          const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_signal, "position");
          let _tmp$47;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_signal, "visible"))) {
            const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge5truth(v_zone) ? 2 : 2.6);
            const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(v_turn) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
            const _p$78 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$76, _p$77)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
            _tmp$47 = _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(v_curve, "getPointAt", [_p$78]);
          } else {
            _tmp$47 = v_home;
          }
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "copy", [_tmp$47]);
          _tmp$45 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$70;
  };
  v_etch_rf_source.val = _p$4;
  const _p$5 = (v_chuck) => {
    const v_plate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_face = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fluid_line = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$6 = (v_parent, v_name, v_color, v_radius, v_y, v_depth, v_bores, arg_7) => {
      const v_inner_radius = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => 0);
      const v_face$2 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_circular_profile.val, [v_radius]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inner_radius)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bore.val, [v_face$2, 0, 0, v_inner_radius]);
      }
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_bores);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_61419 = _bind$3[_];
          const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_61419, "0");
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_61419, "1");
          const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_61419, "2");
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bore.val, [v_face$2, v_x, v_z, v_r]);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_horizontal_plate.val, [v_parent, v_name, v_color, v_face$2, v_y, v_depth, 24]);
    };
    v_plate.val = _p$6;
    const _p$7 = (v_name, v_color, v_coordinates, v_radius) => {
      const v_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tube.val, [v_chuck, v_color, v_coordinates, v_radius]);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck, "children");
      const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const v_pipe = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "at", [_p$8]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pipe, "name", v_name);
      const v_solid = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pipe, "material");
      const v_section = _M0FP36vectie14moontown_2dweb6bridge4call(v_solid, "clone", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_section, "transparent", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_section, "opacity", 0.36);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_section, "depthWrite", false);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pipe, "userData"), "conductance", 1);
      const _tmp$2 = { _0: "path", _1: v_path };
      const _tmp$3 = { _0: "pipe", _1: v_pipe };
      const _p$9 = (v_open) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_pipe, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_open) ? v_section : v_solid);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, _tmp$3, { _0: "sectioned", _1: _p$9 }], 3));
    };
    v_fluid_line.val = _p$7;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 3 }], 1));
    const _p$8 = (_v__, v_i) => {
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_angle = _M0FP36vectie14moontown_2dweb6bridge3add(_p$9, _p$11);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(0.46) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(0.46) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$12, _p$13]);
    };
    const v_pin_sites = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "from", [_tmp$2, _p$8]);
    const _p$9 = "Inner";
    const _tmp$3 = { _0: "name", _1: _p$9 };
    const _tmp$4 = { _0: "radius", _1: 0.19 };
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$5 = { _0: "side", _1: _p$10 };
    const _p$11 = "lime";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$3, _tmp$4, _tmp$5, { _0: "color", _1: _p$11 }], 4));
    const _p$12 = "Outer";
    const _tmp$7 = { _0: "name", _1: _p$12 };
    const _tmp$8 = { _0: "radius", _1: 0.54 };
    const _tmp$9 = { _0: "side", _1: 1 };
    const _p$13 = "lavender";
    const v_zones = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$7, _tmp$8, _tmp$9, { _0: "color", _1: _p$13 }], 4))]);
    const v_pin_top = 0.099;
    const _p$14 = (arg_0) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_z, 0.044]);
    };
    const v_pin_bores = _M0FP36vectie14moontown_2dweb6bridge4call(v_pin_sites, "map", [_p$14]);
    const _p$15 = (arg_0) => {
      const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "radius");
      return _M0FP36vectie14moontown_2dweb6bridge4list([0, v_radius, 0.023]);
    };
    const v_gas_bores = _M0FP36vectie14moontown_2dweb6bridge4call(v_zones, "map", [_p$15]);
    const v_ports = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_pin_bores]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_gas_bores])]));
    const _tmp$10 = v_group.val;
    const _p$16 = "Perforated ceramic puck";
    v_face.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_chuck, _p$16]);
    const _tmp$11 = v_plate.val;
    const _tmp$12 = v_face.val;
    const _p$17 = "Dielectric face with lift-pin and helium bores";
    const _p$18 = "ceramic";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _p$17, _p$18, 0.639, 0.075, 0.056, v_ports]);
    const _tmp$13 = v_group.val;
    const _tmp$14 = v_face.val;
    const _p$19 = "Helium zone and pin seals";
    const v_seals = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$19]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.386, 0.605]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$2) {
        const item_61742 = _bind$3[_];
        const _tmp$16 = v_arc.val;
        const _p$20 = "ceramic";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_seals, _p$20, 0, 0.142, 0, item_61742, 0.022, 0, v_tau.val, 0.023]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pin_sites);
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$5) {
        const item_61822 = _bind$6[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_61822, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_61822, "1");
        const _tmp$17 = v_arc.val;
        const _p$20 = "ceramic";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_seals, _p$20, v_x, 0.142, v_z, 0.044, 0.022, 0, v_tau.val, 0.014]);
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_mesa_sites = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.09, 0.24, 0.32, 0.49, 0.575]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$8) {
        const item_61930 = _bind$9[_];
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(item_61930) * _M0FP36vectie14moontown_2dweb6bridge6number(52);
        const v_count = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "round", [_p$20]);
        let v_i = 0;
        let first_62012 = true;
        while (true) {
          if (first_62012) {
            first_62012 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_count, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
            break;
          }
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 0.5)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
          const v_angle = _p$23;
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(item_61930) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
          const v_x = _p$24;
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(item_61930) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
          const v_z = _p$25;
          const _p$26 = (arg_0) => {
            const v_px = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
            const v_pz = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
            const v_hole = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "2");
            const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_px);
            const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pz);
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$19, "hypot", [_p$27, _p$28]), _M0FP36vectie14moontown_2dweb6bridge3add(v_hole, 0.03), "<");
            return _p$29;
          };
          const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_ports, "some", [_p$26]));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_mesa_sites, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_z])]);
          }
          continue;
        }
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_mesas = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_geometry.val, "pin"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "shell"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mesa_sites, "length")]);
    const _p$20 = "Ceramic contact mesas";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_mesas, "name", _p$20);
    const v_matrix = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Matrix4"), []), "makeScale", [0.031, 0.022, 0.031]);
    const _p$21 = (arg_0, v_i) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge4call(v_mesas, "setMatrixAt", [v_i, _M0FP36vectie14moontown_2dweb6bridge4call(v_matrix, "setPosition", [v_x, 0.142, v_z])]);
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_mesa_sites, "forEach", [_p$21]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_face.val, "add", [v_mesas]);
    const _tmp$18 = v_group.val;
    const _p$22 = "Buried bipolar clamp electrodes";
    const v_electrodes = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_chuck, _p$22]);
    const _tmp$19 = v_plate.val;
    const _p$23 = "Inner clamping electrode";
    const _p$24 = "copper";
    const v_center = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_electrodes, _p$23, _p$24, 0.352, 0.063, 0.012, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gas_bores, _M0FP36vectie14moontown_2dweb6bridge4text(0))])]);
    const _tmp$20 = v_plate.val;
    const _p$25 = "Outer clamping electrode";
    const _p$26 = "brass";
    const v_outer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_electrodes, _p$25, _p$26, 0.595, 0.063, 0.012, _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_pin_bores]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_gas_bores, _M0FP36vectie14moontown_2dweb6bridge4text(1))])])), 0.397]);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_center, v_outer]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$11) {
        const item_62830 = _bind$12[_];
        _M0FP36vectie14moontown_2dweb6bridge3put(item_62830, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_62830, "material"), "clone", []));
        _tmp$21 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$22 = v_group.val;
    const _p$27 = "Insulated clamp feedthroughs";
    const v_leads = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_electrodes, _p$27]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.164);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.133);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.409);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([0.275, _p$30])]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$24 = 0;
    while (true) {
      const _ = _tmp$24;
      if (_ < _bind$14) {
        const item_62987 = _bind$15[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_62987, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_62987, "1");
        const _tmp$25 = v_disk.val;
        const _p$31 = "ceramic";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_leads, _p$31, v_x, 0.022, v_z, 0.064, 0.075]);
        const _tmp$26 = v_disk.val;
        const _p$32 = "copper";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_leads, _p$32, v_x, 0.032, v_z, 0.026, 0.072]);
        _tmp$24 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$25 = v_group.val;
    const _p$31 = "Ceramic support and bond";
    const v_support = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_chuck, _p$31]);
    const _tmp$26 = v_plate.val;
    const _p$32 = "Perforated ceramic support layer";
    const _p$33 = "ceramic";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_support, _p$32, _p$33, 0.789, 0.016, 0.047, v_ports]);
    const _tmp$27 = v_plate.val;
    const _p$34 = "Bond layer at the cooling plate";
    const _p$35 = "rubber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_support, _p$34, _p$35, 0.789, 0.002, 0.014, v_ports]);
    const _tmp$28 = v_plate.val;
    const _p$36 = "Bored aluminum cold plate cover";
    const _p$37 = "edge";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
    const v_cover = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_chuck, _p$36, _p$37, 0.812, _p$38, 0.048, v_ports]);
    const _tmp$29 = v_plate.val;
    const _p$39 = "Cold plate base and pin passages";
    const _p$40 = "metal";
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.231);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_chuck, _p$39, _p$40, 0.814, _p$41, 0.039, v_pin_bores]);
    const _tmp$30 = v_group.val;
    const _p$42 = "Cold plate section wall";
    const v_foreground = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_chuck, _p$42]);
    const _tmp$31 = v_arc.val;
    const _p$43 = "teal";
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.119);
    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) - _M0FP36vectie14moontown_2dweb6bridge6number(2.7);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_chuck, _p$43, 0, _p$44, 0, 0.788, 0.146, 1.35, _p$45, 0.026]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, _p$47]);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.54);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([_p$48, 0.54]), _M0FP36vectie14moontown_2dweb6bridge4list([0.72, 1.12])]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$33 = 0;
    while (true) {
      const _ = _tmp$33;
      if (_ < _bind$17) {
        const item_63658 = _bind$18[_];
        const v_start = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_63658, "0");
        const v_end = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_63658, "1");
        const _tmp$34 = v_arc.val;
        const _p$49 = "teal";
        const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.119);
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_start);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_foreground, _p$49, 0, _p$50, 0, 0.788, 0.146, v_start, _p$51, 0.026]);
        _tmp$33 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 25 }], 1));
    const _p$49 = (_v__, v_i) => {
      const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.96);
      const _p$51 = _tmp$36 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$50);
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$51) / _M0FP36vectie14moontown_2dweb6bridge6number(24);
      const v_angle = _M0FP36vectie14moontown_2dweb6bridge3add(0.48, _p$52);
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.714) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.135);
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.714) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$53, _p$54, _p$55]);
    };
    const v_coolant_route = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "from", [_tmp$35, _p$49]);
    const _tmp$36 = v_fluid_line.val;
    const _p$50 = "Cold plate liquid coolant circuit";
    const _p$51 = "blue";
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.135);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.48, _p$52, 0.96])]);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.135);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.48, _p$53, 0.86])]);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_coolant_route]);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.135);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55, 0.86])]);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.135);
    const v_coolant = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_p$50, _p$51, _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$37, _tmp$38, _tmp$39, _tmp$40, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$56, _p$57, 0.96])])])), 0.028]);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$58, 0.48]));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$41 = 0;
    while (true) {
      const _ = _tmp$41;
      if (_ < _bind$20) {
        const item_64584 = _bind$21[_];
        const _tmp$42 = v_group.val;
        const _p$59 = "Liquid coolant fitting";
        const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.135);
        const v_fitting = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_chuck, _p$59, item_64584, _p$60, 0.891]);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fitting, "rotation");
        const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "x", _p$61);
        const _tmp$44 = v_arc.val;
        const _p$62 = "metal";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_fitting, _p$62, 0, 0, 0, 0.029, 0.098, 0, v_tau.val, 0.015]);
        _tmp$41 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_tracer_paint = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "lime", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 3328657 }], 1))]) }, { _0: "lavender", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 12159992 }], 1))]) }, { _0: "blue", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 5353197 }], 1))]) }], 3));
    const _p$59 = (v_name, v_color, v_size) => {
      const _tmp$42 = v_mesh.val;
      const _p$60 = "dot";
      const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_chuck, _p$60, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tracer_paint, _M0FP36vectie14moontown_2dweb6bridge4text(v_color)), 0, 0, 0, v_size, v_size, v_size]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", v_name);
      return v_dot;
    };
    const v_tracer = _p$59;
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 14 }], 1));
    const _p$60 = () => {
      const _p$61 = "Liquid coolant tracer";
      const _p$62 = "blue";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tracer, [_p$61, _p$62, 0.046]);
    };
    const v_coolant_dots = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "from", [_tmp$43, _p$60]);
    const _p$61 = (arg_0) => {
      const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "name");
      const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "radius");
      const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "side");
      const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "color");
      const _tmp$44 = v_fluid_line.val;
      const _p$62 = " helium supply line";
      const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$62);
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.86);
      const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, _p$64, 0.31]);
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
      const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _p$66, 0.25]);
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.136);
      const _p$68 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
      const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, _p$68, v_radius]);
      const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.053);
      const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$69, v_radius]);
      const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.021);
      const v_inlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [_tmp$45, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$46, _tmp$47, _tmp$48, _tmp$49, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$70, v_radius])]), 0.016]);
      const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 6 }], 1));
      const _p$71 = () => {
        const _p$72 = " helium feed tracer";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tracer, [_M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$72), v_color, 0.024]);
      };
      const v_feed = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "from", [_tmp$51, _p$71]);
      const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 14 }], 1));
      const _p$72 = () => {
        const _p$73 = " helium surface tracer";
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tracer, [_M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$73), v_color, 0.016]);
      };
      const v_surface = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "from", [_tmp$53, _p$72]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "inlet", _1: v_inlet }, { _0: "feed", _1: v_feed }, { _0: "surface", _1: v_surface }, { _0: "radius", _1: v_radius }, { _0: "side", _1: v_side }], 5));
    };
    const v_gas = _M0FP36vectie14moontown_2dweb6bridge4call(v_zones, "map", [_p$61]);
    const _tmp$44 = v_group.val;
    const _p$62 = "Three etch lift pins";
    const v_pins = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_chuck, _p$62]);
    const _tmp$45 = v_group.val;
    const _p$63 = "Common lift ring";
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.498);
    const v_lift_ring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_pins, _p$63, 0, _p$64, 0]);
    const _tmp$46 = v_arc.val;
    const _p$65 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_lift_ring, _p$65, 0, 0, 0, 0.385, 0.038, 0, v_tau.val, 0.142]);
    const _tmp$47 = v_group.val;
    const _p$66 = "Lift actuator body";
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.631);
    const v_lifter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_chuck, _p$66, 0, _p$67, 0]);
    const _tmp$48 = v_arc.val;
    const _p$68 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_lifter, _p$68, 0, 0, 0, 0.066, 0.206, 0, v_tau.val, 0.102]);
    const _tmp$49 = v_disk.val;
    const _p$69 = "edge";
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.097);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_lifter, _p$69, 0, _p$70, 0, 0.4, 0.038]);
    const _tmp$50 = v_disk.val;
    const _p$71 = "metal";
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.621);
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_pins, _p$71, 0, _p$72, 0, 0.108, 0.252]);
    const _p$73 = "Lift actuator rod";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "name", _p$73);
    let v_i = 0;
    let first_66101 = true;
    while (true) {
      if (first_66101) {
        first_66101 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$74 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$74)) {
        break;
      }
      const _tmp$52 = v_group.val;
      const _p$75 = "Drive spider spoke";
      const v_spoke = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_lift_ring, _p$75]);
      const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spoke, "rotation");
      const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$77) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$53, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$76, _p$78));
      const _tmp$54 = v_box.val;
      const _p$79 = "metal";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_spoke, _p$79, 0, 0, 0.242, 0.082, 0.033, 0.46]);
      continue;
    }
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pin_sites);
    const _bind$23 = _bind$22.len;
    const _bind$24 = _bind$22.buf;
    let _tmp$52 = 0;
    while (true) {
      const _ = _tmp$52;
      if (_ < _bind$23) {
        const item_66282 = _bind$24[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_66282, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_66282, "1");
        const _tmp$53 = v_disk.val;
        const _p$74 = "ceramic";
        const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pin_top) - _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
        const v_pin = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [v_pins, _p$74, v_x, _p$75, v_z, 0.059, 0.58]);
        const _p$76 = "ESC ceramic lift pin";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_pin, "name", _p$76);
        const _tmp$54 = v_disk.val;
        const _p$77 = "metal";
        const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.481);
        const _p$79 = "y";
        const _p$80 = "pin";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_pins, _p$77, v_x, _p$78, v_z, 0.082, 0.042, _p$79, _p$80]);
        _tmp$52 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$53 = { _0: "pinTop", _1: v_pin_top };
    const _p$74 = (v_t, v_gap, v_inspecting, v_running, v_lift) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pins, "position"), "y", v_lift);
      const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_face.val, "position");
      const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(0.32) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$54, "y", _p$75);
      const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_electrodes, "position");
      const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(0.19) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$55, "y", _p$76);
      const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_support, "position");
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(0.092) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$56, "y", _p$77);
      const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cover, "position");
      const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(0.04) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$78, _p$79));
      const _p$80 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_foreground, "visible", _p$80);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_coolant, "sectioned", [v_running]);
      const v_clamped = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_running, () => {
        const _p$81 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.235, ">");
        return _p$81;
      }), () => {
        const _p$81 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.76, "<");
        return _p$81;
      });
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_center, "material"), "emissive"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_clamped) ? 7356451 : 0]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_outer, "material"), "emissive"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_clamped) ? 7557157 : 0]);
      const _p$81 = (arg_0, v_zone) => {
        const v_inlet = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "inlet");
        const v_feed = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "feed");
        const v_surface = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "surface");
        const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "radius");
        const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "side");
        _M0FP36vectie14moontown_2dweb6bridge4call(v_inlet, "sectioned", [v_running]);
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(v_zone) * _M0FP36vectie14moontown_2dweb6bridge6number(0.055);
        const v_supply = _M0FP36vectie14moontown_2dweb6bridge3add(0.29, _p$82);
        const v_requested = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_clamped, () => {
          const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, v_supply, ">");
          return _p$83;
        }), () => {
          const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.7, "<");
          return _p$83;
        });
        let v_pressure;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_requested)) {
          const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_inlet, "pipe"), "userData"), "conductance")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, v_supply, _M0FP36vectie14moontown_2dweb6bridge3add(v_supply, 0.07)]));
          v_pressure = _p$83;
        } else {
          v_pressure = 0;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_inlet, "pipe"), "userData"), "pressure", v_pressure);
        const v_active = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_requested, () => {
          const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_pressure, 0.015, ">");
          return _p$83;
        });
        const _p$83 = (v_dot, v_i$2) => {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", v_active);
          const _p$84 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$84)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          }
          const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
          const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$85) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_inlet, "pipe"), "userData"), "conductance"));
          const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_feed, "length"));
          const _p$88 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$86, _p$87)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          const v_progress = _p$88;
          const _p$89 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_progress, 0.72, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$89)) {
            const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_inlet, "path");
            const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress) / _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
            _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(_tmp$58, "getPointAt", [_p$90, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
          } else {
            const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position");
            const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
            const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.021);
            const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress) - _M0FP36vectie14moontown_2dweb6bridge6number(0.72);
            const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$91) / _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "set", [0, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$59, "lerp", [_p$90, 0.14, _p$92]), v_radius]);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_feed, "forEach", [_p$83]);
        const _p$84 = (v_dot, v_i$2) => {
          _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", v_active);
          const _p$85 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$85)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          }
          const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
          const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(1.45);
          const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_surface, "length"));
          const _p$88 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$86, _p$87)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          const _p$89 = _tmp$58 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$88);
          const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$89) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
          const v_angle = _p$90;
          const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position");
          const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
          const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$59, "set", [_p$91, 0.142, _p$92]);
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        _M0FP36vectie14moontown_2dweb6bridge4call(v_surface, "forEach", [_p$84]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_gas, "forEach", [_p$81]);
      const _p$82 = (v_dot, v_i$2) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_running, () => {
          const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.06, ">");
          return _p$83;
        }), () => {
          const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.92, "<");
          return _p$83;
        }));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "visible"))) {
          const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_coolant, "path");
          const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(1.65);
          const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coolant_dots, "length"));
          const _p$85 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$83, _p$84)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(_tmp$58, "getPointAt", [_p$85, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_coolant_dots, "forEach", [_p$82]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$53, { _0: "animate", _1: _p$74 }], 2));
  };
  v_etch_chuck.val = _p$5;
  const _p$6 = () => {
    const _tmp = v_group.val;
    const _p$7 = "ET-04 · Plasma etch";
    const v_root = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge11null__value, _p$7]);
    const v_x = 0.38;
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_etch_cover.val, [v_root, v_x]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_base.val, [v_root, 7.4, 4.64]);
    const _tmp$2 = v_group.val;
    const _p$8 = "Symmetric chamber";
    const v_chamber = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$8, v_x]);
    const _tmp$3 = v_group.val;
    const _p$9 = "Sectioned etch chamber vessel";
    const v_vessel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_chamber, _p$9]);
    const _tmp$4 = v_arc.val;
    const _p$10 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_vessel, _p$10, 0, 0.68, 0, 0.88, 0.45, 0, v_tau.val, 0.635]);
    const _tmp$5 = v_arc.val;
    const _p$11 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_vessel, _p$11, 0, 0.95, 0, 0.88, 0.2, 0, v_tau.val, 0.68]);
    const _tmp$6 = v_arc.val;
    const _p$12 = "rail";
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.78);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_vessel, _p$12, 0, 1.47, 0, 1.39, 1.02, _p$13, _p$14, 0.12]);
    const _tmp$7 = v_flange.val;
    const _p$15 = "y";
    const _p$16 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_vessel, 0, 1.02, 0, 3.08, _p$15, _p$16, false]);
    const _tmp$8 = v_group.val;
    const _p$17 = "Kiyo optical emission viewport";
    const v_view_port = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_vessel, _p$17, 1.46, 1.84, 0]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_view_port, "rotation");
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$18) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "z", _p$19);
    const _tmp$10 = v_arc.val;
    const _p$20 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_view_port, _p$20, 0, 0.006, 0, 0.087, 0.19, 0, v_tau.val, 0.051]);
    const _tmp$11 = v_arc.val;
    const _p$21 = "rubber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_view_port, _p$21, 0, 0.107, 0, 0.084, 0.014, 0, v_tau.val, 0.032]);
    const _tmp$12 = v_disk.val;
    const _p$22 = "glass";
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_view_port, _p$22, 0, 0.094, 0, 0.171, 0.02]);
    const _p$23 = "Quartz viewport window";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "name", _p$23);
    const _tmp$14 = v_arc.val;
    const _p$24 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_view_port, _p$24, 0, 0.158, 0, 0.059, 0.09, 0, v_tau.val, 0.038]);
    const _tmp$15 = v_disk.val;
    const _p$25 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_view_port, _p$25, 0, 0.218, 0, 0.092, 0.086]);
    const _tmp$16 = v_tube.val;
    const _p$26 = "lavender";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.256, 0]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.34, 0.05]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.37, 0.16]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.6);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.68, 0.22]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_view_port, _p$26, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$17, _tmp$18, _tmp$19, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.82, 0.57])]), 0.024]);
    const _tmp$21 = v_box.val;
    const _p$31 = "frame";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.69);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_view_port, _p$31, _p$32, 0.84, 0.64, 0.21, 0.235, 0.16]);
    const _p$33 = "Optical emission receiver";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "name", _p$33);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.37);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 1.37]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$2) {
        const item_69421 = _bind$3[_];
        const _tmp$24 = v_box.val;
        const _p$35 = "edge";
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.05);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_vessel, _p$35, item_69421, 2.2, _p$36, 0.14, 2.36, 0.14]);
        const _tmp$25 = v_mounts.val;
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([item_69421]);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.17);
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.93);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_vessel, _tmp$26, _M0FP36vectie14moontown_2dweb6bridge4list([_p$37, _p$38]), 1.06]);
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.138);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 1.138]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$24 = 0;
    while (true) {
      const _ = _tmp$24;
      if (_ < _bind$5) {
        const item_69562 = _bind$6[_];
        const _tmp$25 = v_group.val;
        const _p$36 = "Chamber deck lifting handle";
        const v_handle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_vessel, _p$36, 0, 1.075, item_69562]);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.358);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0.358]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$26 = 0;
        while (true) {
          const _$2 = _tmp$26;
          if (_$2 < _bind$8) {
            const item_69678 = _bind$9[_$2];
            const _tmp$27 = v_box.val;
            const _p$38 = "metal";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_handle, _p$38, item_69678, 0, 0, 0.151, 0.053, 0.198]);
            const _tmp$28 = v_box.val;
            const _p$39 = "rubber";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_handle, _p$39, item_69678, 0.145, 0, 0.078, 0.246, 0.106]);
            const _tmp$29 = v_mounts.val;
            const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([item_69678]);
            const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.073);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_handle, _tmp$30, _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 0.073]), 0.035]);
            _tmp$26 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$27 = v_box.val;
        const _p$38 = "rubber";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_handle, _p$38, 0, 0.267, 0, 0.791, 0.074, 0.12]);
        _tmp$24 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$25 = v_group.val;
    const _p$36 = "Inductive source lid";
    const v_electrode = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_chamber, _p$36, 0, 2.32, 0]);
    const v_rf = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_etch_rf_source.val, [v_electrode]);
    const _tmp$26 = v_cabinet.val;
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.22);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.63);
    const _p$39 = "lavender";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_root, _p$37, 2.75, _p$38, 0.97, 0.84, 0.68, _p$39]);
    const _tmp$27 = v_group.val;
    const _p$40 = "Electrostatic chuck";
    const v_chuck = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_chamber, _p$40, 0, 1.16, 0]);
    const v_esc = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_etch_chuck.val, [v_chuck]);
    const _tmp$28 = v_group.val;
    const _p$41 = "Replaceable edge ring";
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_chamber, _p$41, 0, 1.306, 0]);
    const _tmp$29 = v_arc.val;
    const _p$42 = "olive";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_ring, _p$42, 0, 0.011, 0, 0.641, 0.077, 0, v_tau.val, 0.204]);
    const _tmp$30 = v_arc.val;
    const _p$43 = "edge";
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.052);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_ring, _p$43, 0, _p$44, 0, 0.681, 0.06, 0, v_tau.val, 0.164]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$45) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$46, 0.048);
    const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(3) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$47) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) - _M0FP36vectie14moontown_2dweb6bridge6number(0.048);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "absarc", [0, 0, 0.63, _tmp$32, _p$49]);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.613);
    const v_notch = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "lineTo", [0, _p$50]), "closePath", []);
    const _tmp$34 = v_group.val;
    const _p$51 = "Etch transfer wafer";
    const v_etch_wafer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_root, _p$51, 0.38, 1.335, 0]);
    const _tmp$35 = v_horizontal_plate.val;
    const _p$52 = "";
    const _p$53 = "wafer";
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.022);
    const v_wafer_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_etch_wafer, _p$52, _p$53, v_notch, _p$54, 0.044, 42]);
    const _tmp$36 = v_group.val;
    const _p$55 = "Pattern-transfer witness on wafer";
    const v_pattern = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_etch_wafer, _p$55, 0, 0.023, 0.32]);
    const v_unmasked = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(3);
    let v_i = _p$56;
    let first_70749 = true;
    while (true) {
      if (first_70749) {
        first_70749 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$57)) {
        break;
      }
      const _p$58 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$58, 0);
      const v_masked = _p$59;
      const _tmp$37 = v_box.val;
      let _tmp$38;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_masked)) {
        const _p$60 = "orange";
        _tmp$38 = _p$60;
      } else {
        const _p$60 = "teal";
        _tmp$38 = _p$60;
      }
      const _tmp$39 = _tmp$38;
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.107);
      const v_surface = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_pattern, _tmp$39, _p$60, 0.021, 0, 0.1, 0.042, 0.235]);
      const _p$61 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_masked);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
        const _p$62 = "Etch exposed film segment";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "name", _p$62);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_unmasked, "push", [v_surface]);
      } else {
        const _p$62 = "Etch protected film segment";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_surface, "name", _p$62);
        const _tmp$40 = v_box.val;
        const _p$63 = "lavender";
        const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.107);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_pattern, _p$63, _p$64, 0.049, 0, 0.1, 0.015, 0.235]);
      }
      continue;
    }
    const _tmp$37 = v_group.val;
    const _p$57 = "Etch coupon profile";
    const v_depth_map = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_etch_wafer, _p$57, 0, 0.023, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_depth_map, "userData"), "edgeBias", 0.018);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$58]);
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, _p$60]);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([0.42, _p$61]);
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$38, _tmp$39, _tmp$40, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$62])]);
    const _p$63 = (arg_0, v_i$2) => {
      const v_cx = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_cz = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const _tmp$42 = v_box.val;
      const _p$64 = "lavender";
      const v_support = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_depth_map, _p$64, v_cx, 0.021, v_cz, 0.102, 0.042, 0.086]);
      const _tmp$43 = v_box.val;
      const _p$65 = "teal";
      const v_trench = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_depth_map, _p$65, _M0FP36vectie14moontown_2dweb6bridge3add(v_cx, 0.067), 0.021, v_cz, 0.03, 0.042, 0.086]);
      const _p$66 = "Etch coupon protected ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_support, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$66, v_i$2));
      const _p$67 = "Etch coupon exposed ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_trench, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$67, v_i$2));
      return v_trench;
    };
    const v_profile_coupons = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "map", [_p$63]);
    const v_section_wafer = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "wafer"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_section_wafer, "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_section_wafer, "opacity", 0.29);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_section_wafer, "depthWrite", false);
    const v_glow_material = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 13792255 }, { _0: "opacity", _1: 0.21 }, { _0: "transparent", _1: true }, { _0: "depthWrite", _1: false }], 4))]);
    const v_plasma = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_disk.val, [v_chamber, v_glow_material, 0, 1.84, 0, 2.17, 0.22]);
    const _p$64 = "Etch plasma below window";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_plasma, "name", _p$64);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 16 }], 1));
    const _p$65 = (_v__, v_index) => {
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(2.39996);
      const v_a = _p$66;
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$67 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) / _M0FP36vectie14moontown_2dweb6bridge6number(16);
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "sqrt", [_p$67])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.67);
      const v_r = _p$68;
      const _tmp$45 = v_mesh.val;
      const _p$69 = "dot";
      const _p$70 = "purple";
      const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_chamber, _p$69, _p$70, _p$71, 1.76, _p$72, 0.038, 0.11, 0.038]);
    };
    const v_particles = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "from", [_tmp$43, _p$65]);
    const _tmp$44 = v_transfer_gate.val;
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.24);
    const v_shutter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_root, _p$66, 1.26, 0]);
    const _p$67 = "Etch isolation valve blade";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_shutter, "name", _p$67);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shutter, "parent");
    const _p$68 = "Etch wafer transfer slit";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$45, "name", _p$68);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shutter, "parent"), "scale"), "z", 1.48);
    const _tmp$46 = v_box.val;
    const _p$69 = "frame";
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.32);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_root, _p$69, _p$70, 0.91, 0, 1.62, 0.59, 1.34]);
    const _tmp$47 = v_box.val;
    const _p$71 = "rail";
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.32);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_root, _p$71, _p$72, 1.21, 0, 1.59, 0.09, 1.37]);
    const _tmp$48 = v_group.val;
    const _p$73 = "Etch load fork";
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.77);
    const v_fork = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_root, _p$73, _p$74, 1.414, 0]);
    const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$75, 0.17]), "entries", []));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$49 = 0;
    while (true) {
      const _ = _tmp$49;
      if (_ < _bind$8) {
        const item_72560 = _bind$9[_];
        const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_72560, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_72560, "1");
        const _tmp$50 = v_box.val;
        const _p$76 = "metal";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_fork, _p$76, 0.52, 0, v_z, 1.24, 0.046, 0.091]);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([0.43, 0.91]), "entries", []));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$51 = 0;
        while (true) {
          const _$2 = _tmp$51;
          if (_$2 < _bind$11) {
            const item_72664 = _bind$12[_$2];
            const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_72664, "0");
            const v_tip = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_72664, "1");
            const _tmp$52 = v_disk.val;
            const _p$77 = "ceramic";
            const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_fork, _p$77, v_tip, 0.029, v_z, 0.07, 0.012]);
            const _p$78 = "Etch fork contact pad ";
            const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$53, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$78, _M0FP36vectie14moontown_2dweb6bridge3add(_p$79, v_index)));
            _tmp$51 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$49 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$50 = v_mounts.val;
    const _p$76 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.03);
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.6);
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$76, _p$77]);
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_root, _tmp$51, _M0FP36vectie14moontown_2dweb6bridge4list([_p$78, 0.59]), 1.29]);
    const v_exhaust = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_etch_exhaust.val, [v_root]);
    const _tmp$52 = v_cabinet.val;
    const _p$79 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.45);
    const _p$80 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_root, 2.71, 1.19, _p$79, 0.78, 1.31, 0.78, _p$80]);
    const _tmp$53 = v_tube.val;
    const _p$81 = "orange";
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.15);
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([2.57, 1.36, _p$82]);
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.03);
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge4list([2.43, 1.43, _p$83]);
    const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.89);
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge4list([1.85, 1.02, _p$84]);
    const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [v_root, _p$81, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$54, _tmp$55, _tmp$56, _M0FP36vectie14moontown_2dweb6bridge4list([1.51, 1.02, _p$85])])]);
    const v_slot_count = 24;
    const v_slot_width = 0.128;
    const v_ring_section = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_circular_profile.val, [1.32]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_bore.val, [v_ring_section, 0, 0, 0.94]);
    let v_i$2 = 0;
    let first_73270 = true;
    while (true) {
      if (first_73270) {
        first_73270 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$86 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, v_slot_count, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$86)) {
        break;
      }
      const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$87) / _M0FP36vectie14moontown_2dweb6bridge6number(v_slot_count);
      const v_angle = _p$88;
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_half = _p$89;
      const v_slot = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
      const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(1.254) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [_M0FP36vectie14moontown_2dweb6bridge3add(v_angle, v_half)]));
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(1.254) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [_M0FP36vectie14moontown_2dweb6bridge3add(v_angle, v_half)]));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_slot, "moveTo", [_p$90, _p$91]);
      let v_segment = 1;
      let first_73498 = true;
      while (true) {
        if (first_73498) {
          first_73498 = false;
        } else {
          v_segment = _M0FP36vectie14moontown_2dweb6bridge3add(v_segment, 1);
          v_segment;
        }
        const _p$92 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_segment, 4, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$92)) {
          break;
        }
        const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_angle, v_half));
        const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot_width) * _M0FP36vectie14moontown_2dweb6bridge6number(v_segment);
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$93) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const _p$95 = _tmp$57 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$94);
        const v_a = _p$95;
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(1.254) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(1.254) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_slot, "lineTo", [_p$96, _p$97]);
        continue;
      }
      let v_segment$2 = 0;
      let first_73674 = true;
      while (true) {
        if (first_73674) {
          first_73674 = false;
        } else {
          v_segment$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_segment$2, 1);
          v_segment$2;
        }
        const _p$92 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_segment$2, 4, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$92)) {
          break;
        }
        const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(v_angle) - _M0FP36vectie14moontown_2dweb6bridge6number(v_half);
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot_width) * _M0FP36vectie14moontown_2dweb6bridge6number(v_segment$2);
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$94) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const v_a = _M0FP36vectie14moontown_2dweb6bridge3add(_p$93, _p$95);
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(1.008) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(1.008) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_slot, "lineTo", [_p$96, _p$97]);
        continue;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_slot, "closePath", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_ring_section, "holes"), "push", [v_slot]);
      continue;
    }
    const v_ring_geometry = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_extrude.val, [v_ring_section, 0.055, 36]);
    const _tmp$57 = v_exhaust_ring.val;
    const _p$86 = "metal";
    const v_fixed_ring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [v_chamber, _p$86, 1.175, v_ring_geometry]);
    const _p$87 = "Fixed confinement ring";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_fixed_ring, "name", _p$87);
    const _tmp$58 = v_exhaust_ring.val;
    const _p$88 = "brass";
    const v_control_ring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [v_chamber, _p$88, 1.102, v_ring_geometry]);
    const _p$89 = "Indexed pressure control ring";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_control_ring, "name", _p$89);
    const _tmp$59 = v_group.val;
    const _p$90 = "Pressure ring motor";
    const v_actuator = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_chamber, _p$90, 1.18, 1.39, 0.64]);
    const _tmp$60 = v_disk.val;
    const _p$91 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [v_actuator, _p$91, 0, 0, 0, 0.244, 0.25]);
    const _tmp$61 = v_disk.val;
    const _p$92 = "ceramic";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [v_actuator, _p$92, 0, 0.142, 0, 0.216, 0.055]);
    const _tmp$62 = v_disk.val;
    const _p$93 = "metal";
    const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.154);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [v_actuator, _p$93, 0, _p$94, 0, 0.086, 0.14]);
    const _tmp$63 = v_tube.val;
    const _p$95 = "orange";
    const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.15, 0]);
    const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge4list([0.09, 0.19, 0.06]);
    const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 0.14, 0.16]);
    const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [v_actuator, _p$95, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$64, _tmp$65, _tmp$66, _M0FP36vectie14moontown_2dweb6bridge4list([0.33, _p$96, 0.17])]), 0.025]);
    const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 6 }], 1));
    const _p$97 = (_v__, v_i$3) => {
      const _tmp$69 = v_mesh.val;
      const _p$98 = "dot";
      const _p$99 = "blue";
      const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [v_chamber, _p$98, _p$99, 0, 0, 0, 0.042, 0.042, 0.042]);
      const _p$100 = "Confinement exhaust tracer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", _p$100);
      const _tmp$70 = { _0: "dot", _1: v_dot };
      const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$3, 15)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$102 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$101) / _M0FP36vectie14moontown_2dweb6bridge6number(v_slot_count);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$70, { _0: "angle", _1: _p$102 }], 2));
    };
    const v_exhaust_witnesses = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$67, "from", [_tmp$68, _p$97]);
    const _tmp$69 = { _0: "root", _1: v_root };
    const _tmp$70 = { _0: "shell", _1: v_shell };
    const _tmp$71 = v_focus.val;
    const _p$98 = "狭缝阀与传片臂";
    const _p$99 = "阀片抬起后托叉进腔，顶针接住晶圆。托叉退出后，顶针把晶圆落到吸盘。";
    const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [_p$98, _p$99, _p$100, 1.43, 0.06]);
    const object_74888 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$74 = v_focus.val;
    const _p$101 = "双区感应线圈与射频匹配";
    const _p$102 = "内外线圈各有两条交错绕组。电机改变真空电容的电极重叠量，介质窗下方显示等离子体。";
    const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$73, "assign", [object_74888, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$74, [_p$101, _p$102, _p$103, 2.44, 0.04])]);
    const _tmp$75 = v_point.val;
    const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_74888, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$75, [_p$104, 2.61, 5.95]));
    const object_75035 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$77 = v_focus.val;
    const _p$105 = "静电吸盘与背氦冷却";
    const _p$106 = "顶针落下后吸盘夹持晶圆。绿色和紫色显示晶圆背面的两路氦气，蓝色显示底座液冷。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$76, "assign", [object_75035, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$77, [_p$105, _p$106, 0.38, 1.34, 0.16])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_75035, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [1.32, 1.69, 3.61]));
    const object_75177 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$79 = v_focus.val;
    const _p$107 = "蝶阀与涡轮分子泵";
    const _p$108 = "步进电机经夹紧联轴器带动阀片，双轴封保持真空。阀片打开后，排气经过泵的动叶和静叶。";
    const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.33);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$78, "assign", [object_75177, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [_p$107, _p$108, 2.36, 1.22, _p$109])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_75177, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [1.34, 0.93, 3.4]));
    const _tmp$80 = v_focus.val;
    const _p$110 = "限域环与排气槽";
    const _p$111 = "外侧电机转动下环。两层槽孔对齐时气体可向下排出，错开后通道逐渐收窄。";
    const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [_p$110, _p$111, 0.38, 1.22, 0.5]);
    const object_75401 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$82 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$83 = v_focus.val;
    const _p$112 = "刻蚀与整段排气";
    const _p$113 = "排气建立后点亮等离子体。露出的材料逐渐移除，绿色尾气经限域环和蝶阀进入泵。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$82, "assign", [object_75401, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [_p$112, _p$113, 1.46, 1.5, 0.17])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_75401, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [0.77, 2.91, 6.2]));
    const object_75537 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$85 = v_focus.val;
    const _p$114 = "同片上料、刻蚀与退料";
    const _p$115 = "同一片试片由托叉交给顶针，落座后闭阀刻蚀。等离子体停止后重新开阀，取回保留刻蚀轮廓的试片。";
    const _p$116 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$84, "assign", [object_75537, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [_p$114, _p$115, _p$116, 1.52, 0.24])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_75537, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [0.74, 3.33, 6.3]));
    const _tmp$86 = { _0: "assemblies", _1: _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$72, object_74888, object_75035, object_75177, _tmp$81, object_75401, object_75537]) };
    const _p$117 = (v_index, v_mode, v_phase) => {
      const v_t = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_live.val, [v_mode, v_phase]);
      const v_gap = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_apart.val, [v_mode, v_phase]);
      const _p$118 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 6);
      const v_transport_cycle = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$118, () => {
        const _p$119 = "shell";
        const _p$120 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$119);
        return _p$120;
      });
      const _p$119 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 5);
      const v_whole_cycle = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$119, () => v_transport_cycle), () => {
        const _p$120 = "shell";
        const _p$121 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$120);
        return _p$121;
      });
      const v_processing = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_whole_cycle, () => {
        const _p$120 = "run";
        const _p$121 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$120);
        return _p$121;
      }), () => {
        const _p$120 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_transport_cycle);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$120, () => {
          const _p$121 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.28, ">=");
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$121, () => {
            const _p$122 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_t, 0.78, "<");
            return _p$122;
          });
        });
      });
      let v_process_phase;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_transport_cycle)) {
        const _tmp$87 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$120 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
        const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$120) / _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
        v_process_phase = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$87, "clamp", [_p$121, 0, 1]);
      } else {
        v_process_phase = v_t;
      }
      const _p$120 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      const v_transferring = _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$120, () => v_transport_cycle);
      let v_transfer_phase;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_transport_cycle)) {
        const _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) / _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
        const _p$122 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$122) / _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
        v_transfer_phase = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$87, "min", [1, _p$121, _p$123]);
      } else {
        v_transfer_phase = v_t;
      }
      const _tmp$87 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shutter, "position");
      let _tmp$88;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_transferring)) {
        const _tmp$89 = _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_transfer_phase, 0.04, 0.18])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_transfer_phase, 0.91, 1]));
        const _p$122 = _tmp$89 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$121);
        const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(0.78) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$122, _p$123);
      } else {
        _tmp$88 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$87, "y", _tmp$88);
      const _tmp$89 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
      const _p$121 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.77);
      let _tmp$90;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_transferring)) {
        const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6number(2.5);
        const _p$122 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_transfer_phase, 0.23, 0.44])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_transfer_phase, 0.59, 0.78]));
        const _p$123 = _tmp$91 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$122);
        const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$123);
        const _p$124 = _M0FP36vectie14moontown_2dweb6bridge6number(0.54) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        const _p$125 = _tmp$92 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$124);
        _tmp$90 = _p$125;
      } else {
        _tmp$90 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$89, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_p$121, _tmp$90));
      const _p$122 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
      const v_inspecting_chuck = _p$122;
      const v_chuck_running = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspecting_chuck, () => {
        const _p$123 = "run";
        const _p$124 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$123);
        return _p$124;
      });
      const v_ring_clearance = _M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_chuck) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_gap, 0.64, 1]) : 0;
      let v_pin_lift;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_transferring)) {
        const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_transfer_phase, 0.45, 0.57])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_transfer_phase, 0.8, 0.9]));
        const _p$124 = _tmp$91 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$123);
        v_pin_lift = _p$124;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_chuck_running)) {
          const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6number(0.157);
          const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.035, 0.2]));
          const _p$124 = _tmp$91 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$123, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.82, 0.94])));
          v_pin_lift = _p$124;
        } else {
          v_pin_lift = 0;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_esc, "animate", [v_t, _M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_chuck) ? v_gap : 0, v_inspecting_chuck, v_chuck_running, v_pin_lift]);
      const v_on_fork = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_transferring, () => {
        const _p$123 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_transfer_phase, 0.57, "<");
        return _p$123;
      });
      const v_fork_wafer_y = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position"), "y"), 0.057);
      const v_pin_wafer_y = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [1.335, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck, "position"), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_esc, "pinTop")), 0.022), v_pin_lift)]);
      const _tmp$91 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_etch_wafer, "position");
      const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge5truth(v_on_fork) ? _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position"), "x"), 0.65) : 0.38;
      let _tmp$93;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_on_fork)) {
        _tmp$93 = v_fork_wafer_y;
      } else {
        let _tmp$94;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_chuck)) {
          const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(0.71) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
          _tmp$94 = _p$123;
        } else {
          _tmp$94 = 0;
        }
        _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge3add(v_pin_wafer_y, _tmp$94);
      }
      const _tmp$94 = _tmp$93;
      const _p$123 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      const _p$124 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$123) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ring_clearance);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$91, "set", [_tmp$92, _tmp$94, _p$124]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer_body, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_chuck_running) ? v_section_wafer : _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "wafer"));
      const _tmp$95 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_electrode, "position");
      let _tmp$96;
      const _p$125 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$125, () => v_whole_cycle))) {
        const _p$126 = _M0FP36vectie14moontown_2dweb6bridge6number(0.46) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        _tmp$96 = _p$126;
      } else {
        _tmp$96 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$95, "y", _M0FP36vectie14moontown_2dweb6bridge3add(2.32, _tmp$96));
      const _p$126 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_chuck);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_electrode, "visible", _p$126);
      const _p$127 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_chuck);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_vessel, "visible", _p$127);
      const _tmp$97 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_ring, "position");
      const _p$128 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _p$129 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$128) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ring_clearance);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$97, "x", _p$129);
      const _tmp$98 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_ring, "position");
      let _tmp$99;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_chuck)) {
        const _p$130 = _M0FP36vectie14moontown_2dweb6bridge6number(0.46) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        _tmp$99 = _p$130;
      } else {
        _tmp$99 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$98, "y", _M0FP36vectie14moontown_2dweb6bridge3add(1.306, _tmp$99));
      const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge11alternative(v_processing, () => {
        const _p$130 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 3);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$130, () => {
          const _p$131 = "run";
          const _p$132 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$131);
          return _p$132;
        });
      });
      let _tmp$101;
      const _p$130 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 3);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$130)) {
        _tmp$101 = v_gap;
      } else {
        _tmp$101 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_exhaust, [v_process_phase, _tmp$100, _tmp$101, v_whole_cycle]);
      const _p$131 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 4);
      const v_inspecting_ring = _p$131;
      const _p$132 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_chuck);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_fixed_ring, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_control_ring, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_actuator, "visible", _p$132)));
      let v_offset;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_ring)) {
        const _p$133 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot_width) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_wave.val, [v_t]));
        v_offset = _p$133;
      } else {
        v_offset = 0;
      }
      const _tmp$102 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fixed_ring, "position");
      let _tmp$103;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_ring)) {
        const _p$133 = _M0FP36vectie14moontown_2dweb6bridge6number(0.45) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        _tmp$103 = _p$133;
      } else {
        _tmp$103 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$102, "y", _M0FP36vectie14moontown_2dweb6bridge3add(1.175, _tmp$103));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_control_ring, "rotation"), "y", v_offset);
      const _tmp$104 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_actuator, "position");
      let _tmp$105;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_ring)) {
        const _p$133 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        _tmp$105 = _p$133;
      } else {
        _tmp$105 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$104, "y", _M0FP36vectie14moontown_2dweb6bridge3add(1.39, _tmp$105));
      const _p$133 = (arg_0, v_i$3) => {
        const v_dot = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "dot");
        const v_angle = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "angle");
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_inspecting_ring, () => {
          const _p$134 = "run";
          const _p$135 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$134);
          return _p$135;
        }), () => {
          const _p$134 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot_width) - _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
          const _p$135 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$134, 0.015, ">");
          return _p$135;
        }));
        const _p$134 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const v_open_center = _M0FP36vectie14moontown_2dweb6bridge3add(v_angle, _p$134);
        const _p$135 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$136 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_exhaust_witnesses, "length"));
        const _p$137 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$135, _p$136)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        const v_fall = _p$137;
        const _tmp$106 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position");
        const _p$138 = _M0FP36vectie14moontown_2dweb6bridge6number(1.13) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_open_center]));
        const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge6number(1.34);
        const _p$139 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) * _M0FP36vectie14moontown_2dweb6bridge6number(v_fall);
        const _p$140 = _tmp$107 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$139);
        const _p$141 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.13);
        const _p$142 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$141) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_open_center]));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$106, "set", [_p$138, _p$140, _p$142]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_exhaust_witnesses, "forEach", [_p$133]);
      const v_tuning = _M0FP36vectie14moontown_2dweb6bridge11alternative(v_processing, () => {
        const _p$134 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$134, () => {
          const _p$135 = "run";
          const _p$136 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$135);
          return _p$136;
        });
      });
      let _tmp$106;
      const _p$134 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$134)) {
        _tmp$106 = v_gap;
      } else {
        _tmp$106 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rf, [v_process_phase, v_tuning, _tmp$106]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_plasma, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_tuning, () => {
        const _p$135 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_process_phase, _M0FP36vectie14moontown_2dweb6bridge5truth(v_whole_cycle) ? 0.24 : 0.21, ">");
        return _p$135;
      }), () => {
        const _p$135 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_process_phase, _M0FP36vectie14moontown_2dweb6bridge5truth(v_whole_cycle) ? 0.79 : 0.93, "<");
        return _p$135;
      }));
      const _p$135 = _M0FP36vectie14moontown_2dweb6bridge6number(0.2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_wave.val, [v_t]));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_glow_material, "opacity", _M0FP36vectie14moontown_2dweb6bridge3add(0.12, _p$135));
      const _p$136 = (v_dot, v_i$3) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plasma, "visible"));
        const _tmp$107 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position");
        const _tmp$108 = _M0FP36vectie14moontown_2dweb6bridge6number(2.02);
        const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
        const _p$137 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(2.2);
        const _p$138 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) * _M0FP36vectie14moontown_2dweb6bridge6number(0.321);
        const _p$139 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$137, _p$138)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        const _p$140 = _tmp$109 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$139);
        const _p$141 = _tmp$108 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$140);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$107, "y", _p$141);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_particles, "forEach", [_p$136]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pattern, "visible", v_whole_cycle);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_depth_map, "visible", v_whole_cycle);
      const _tmp$107 = _M0FP36vectie14moontown_2dweb6bridge6number(0.042);
      const _p$137 = _M0FP36vectie14moontown_2dweb6bridge6number(0.036) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_process_phase, 0.3, 0.77]));
      const _p$138 = _tmp$107 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$137);
      const v_film_depth = _p$138;
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_unmasked);
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$108 = 0;
      while (true) {
        const _ = _tmp$108;
        if (_ < _bind$11) {
          const item_79037 = _bind$12[_];
          const _tmp$109 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_79037, "position");
          const _p$139 = _M0FP36vectie14moontown_2dweb6bridge6number(v_film_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$109, "y", _p$139);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_79037, "scale"), "y", v_film_depth);
          _tmp$108 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$139 = (v_coupon, v_i$3) => {
        const _p$140 = _M0FP36vectie14moontown_2dweb6bridge6number(0.042) - _M0FP36vectie14moontown_2dweb6bridge6number(v_film_depth);
        const _p$141 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$140) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(1, _M0FP36vectie14moontown_2dweb6bridge5truth(v_i$3) ? _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_depth_map, "userData"), "edgeBias") : 0));
        const v_removal = _p$141;
        const _tmp$109 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_coupon, "scale");
        const _p$142 = _M0FP36vectie14moontown_2dweb6bridge6number(0.042) - _M0FP36vectie14moontown_2dweb6bridge6number(v_removal);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$109, "y", _p$142);
        const _tmp$110 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_coupon, "position");
        const _p$143 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coupon, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$110, "y", _p$143);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_profile_coupons, "forEach", [_p$139]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$69, _tmp$70, _tmp$86, { _0: "animate", _1: _p$117 }], 4));
  };
  v_make_etch.val = _p$6;
  const _p$7 = (v_parent, v_name, v_color, v_points, v_opacity) => {
    const v_contour = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferGeometry"), []), "setFromPoints", [v_points]);
    const v_line = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Line"), [v_contour, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: _M0FP36vectie14moontown_2dweb18equipment__support8required(v_palette.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color)) }, { _0: "transparent", _1: true }, { _0: "opacity", _1: v_opacity }, { _0: "depthWrite", _1: false }], 4))])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_line, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_line]);
    return v_line;
  };
  v_beam_line.val = _p$7;
  const _p$8 = (v_parent) => {
    const v_parts = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const v_translucent = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Map"), []);
    const _p$9 = (v_part) => {
      const _p$10 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_part, "isMesh"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      const v_solid = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_part, "material");
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(v_translucent, "has", [v_solid]));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        const v_sight = _M0FP36vectie14moontown_2dweb6bridge4call(v_solid, "clone", []);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_sight, "transparent", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_sight, "opacity", 0.25);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_sight, "depthWrite", false);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_translucent, "set", [v_solid, v_sight]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "part", _1: v_part }, { _0: "solid", _1: v_solid }, { _0: "sight", _1: _M0FP36vectie14moontown_2dweb6bridge4call(v_translucent, "get", [v_solid]) }], 3))]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "traverse", [_p$9]);
    const v_viewing = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    const _p$10 = (v_enabled) => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_viewing.val, v_enabled);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_viewing.val = v_enabled;
      v_viewing.val;
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_parts);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_80253 = _bind$3[_];
          const v_part = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_80253, "part");
          const v_solid = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_80253, "solid");
          const v_sight = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_80253, "sight");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_part, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_viewing.val) ? v_sight : v_solid);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$10;
  };
  v_beam_inspection.val = _p$8;
  const _p$9 = (v_root, v_y, v_z) => {
    const v_radius = 0.92;
    const v_turn = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "degToRad", [110]);
    const v_segments = 36;
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const v_end_x = _p$10;
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
    const v_axis_z = _p$11;
    const _p$12 = (v_r, v_a) => {
      const _tmp = v_point.val;
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_end_x, _p$13);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_tmp$2, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(v_axis_z, _p$14)]);
    };
    const v_curved = _p$12;
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
    const v_entrance = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_curved, [v_radius, _p$13]);
    const v_along = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_turn]), 0, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_turn])]);
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_entrance, "clone", []);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.13);
    const v_source_at = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "addScaledVector", [v_along, _p$14]);
    const _tmp$2 = v_group.val;
    const _p$15 = "Curved analysis dipole";
    const v_magnet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$15, v_end_x, v_y, v_axis_z]);
    const _p$16 = (v_parent, v_color, v_inner, v_outer, v_from, v_to, v_height, v_at_y) => {
      const v_profile = _M0FP36vectie14moontown_2dweb6bridge4list([]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_outer, v_inner]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$2) {
          const item_80991 = _bind$3[_];
          let v_i = 0;
          let first_81022 = true;
          while (true) {
            if (first_81022) {
              first_81022 = false;
            } else {
              v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
              v_i;
            }
            const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, v_segments, "<=");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
              break;
            }
            const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
            let _tmp$5;
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_80991, v_outer);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
              _tmp$5 = v_i;
            } else {
              const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_segments) - _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
              _tmp$5 = _p$19;
            }
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$5) / _M0FP36vectie14moontown_2dweb6bridge6number(v_segments);
            const v_a = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "lerp", [v_from, v_to, _p$19]);
            const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
            const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(item_80991) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
            const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(item_80991);
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
            _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "push", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$6, [_p$20, _p$22])]);
            continue;
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$4 = v_horizontal_plate.val;
      const _p$17 = "";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_parent, _p$17, v_color, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), [v_profile]), v_at_y, v_height]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const v_sector = _p$16;
    const _tmp$3 = v_group.val;
    const _p$17 = "Upper curved pole and winding";
    const v_upper = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_magnet, _p$17, 0, 0.208, 0]);
    const _p$18 = "metal";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sector, [v_upper, _p$18, 0.48, 1.36, _p$19, 0, 0.101, 0]);
    const _p$20 = "edge";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sector, [v_upper, _p$20, 0.54, 1.3, _p$21, 0, 0.151, 0.101]);
    const _p$22 = "metal";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.309);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sector, [v_magnet, _p$22, 0.48, 1.36, _p$23, 0, 0.101, _p$24]);
    const _p$25 = "edge";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sector, [v_magnet, _p$25, 0.54, 1.3, _p$26, 0, 0.151, _p$27]);
    const _p$28 = "frame";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) - _M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sector, [v_magnet, _p$28, 0.35, 0.48, _p$30, 0.06, 0.82, _p$31]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([v_upper, 0.12]);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.449);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([v_magnet, _p$32])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_81627 = _bind$3[_];
        const v_parent = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_81627, "0");
        const v_base$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_81627, "1");
        let v_i = 0;
        let first_81685 = true;
        while (true) {
          if (first_81685) {
            first_81685 = false;
          } else {
            v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
            v_i;
          }
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
            break;
          }
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(0.044) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
          const v_height = _M0FP36vectie14moontown_2dweb6bridge3add(v_base$2, _p$34);
          const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) - _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.5, 0.55, _p$36, 0.08]);
          const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) - _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([1.29, 1.35, _p$38, 0.08]);
          const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) - _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
          const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
          const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) - _M0FP36vectie14moontown_2dweb6bridge6number(0.015);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([0.54, 1.3, _p$40, _p$42]), _M0FP36vectie14moontown_2dweb6bridge4list([0.54, 1.3, 0.015, 0.08])]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$8 = 0;
          while (true) {
            const _$2 = _tmp$8;
            if (_$2 < _bind$5) {
              const item_81744 = _bind$6[_$2];
              const v_inner = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_81744, "0");
              const v_outer = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_81744, "1");
              const v_from = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_81744, "2");
              const v_to = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_81744, "3");
              const _p$43 = "copper";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sector, [v_parent, _p$43, v_inner, v_outer, v_from, v_to, 0.028, v_height]);
              _tmp$8 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          continue;
        }
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_show_gap = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_beam_inspection.val, [v_upper]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.91, 0.5, 0.09]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$5) {
        const item_82023 = _bind$6[_];
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(item_82023);
        const v_a = _p$34;
        const v_at = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_curved, [0.77, v_a]);
        const _tmp$7 = v_group.val;
        const _p$35 = "Dipole support";
        const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_at, "x");
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.93);
        const v_stem = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_root, _p$35, _tmp$8, _p$36, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_at, "z")]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stem, "rotation"), "y", v_a);
        const _tmp$9 = v_box.val;
        const _p$37 = "rail";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_stem, _p$37, 0, 0, 0, 0.16, 0.8, 0.33]);
        const _tmp$10 = v_box.val;
        const _p$38 = "metal";
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_stem, _p$38, 0, _p$39, 0, 0.39, 0.064, 0.47]);
        const _tmp$11 = v_mounts.val;
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 0.13]);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.16]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_stem, _tmp$12, _tmp$13, _p$42]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.083);
    const v_mask_x = _p$33;
    const _tmp$7 = v_group.val;
    const _p$34 = "Resolving aperture frame";
    const v_mask = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_root, _p$34, v_mask_x, v_y, v_z]);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 1]);
    const _p$36 = (v_side) => {
      const _tmp$9 = v_box.val;
      const _p$37 = "rail";
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.255);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.177);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_mask, _p$37, 0, _p$38, _p$39, 0.29, 0.1, 0.46]);
      const _tmp$10 = v_box.val;
      const _p$40 = "metal";
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.172);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_mask, _p$40, 0, 0.247, _p$41, 0.21, 0.095, 0.4]);
      const _tmp$11 = v_disk.val;
      const _p$42 = "metal";
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.408);
      const _p$44 = "z";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_mask, _p$42, 0.02, 0, _p$43, 0.12, 0.26, _p$44]);
      const _tmp$12 = v_group.val;
      const _p$45 = "Resolving slit jaw";
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.179);
      const v_jaw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_mask, _p$45, 0, 0, _p$46]);
      const _tmp$13 = v_box.val;
      const _p$47 = "rubber";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_jaw, _p$47, 0, 0, 0, 0.085, 0.388, 0.244]);
      const _tmp$14 = v_box.val;
      const _p$48 = "metal";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_jaw, _p$48, 0.061, 0, 0, 0.038, 0.432, 0.254]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "side", _1: v_side }, { _0: "jaw", _1: v_jaw }], 2));
    };
    const v_jaws = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$36]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4call(v_source_at, "clone", []);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    const v_start = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "addScaledVector", [v_along, _p$37]);
    const _p$38 = (v_r, v_end) => {
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([v_start]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: _M0FP36vectie14moontown_2dweb6bridge3add(v_segments, 1) }], 1));
      const _p$39 = (_v__, v_i) => {
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_turn);
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_turn) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) / _M0FP36vectie14moontown_2dweb6bridge6number(v_segments);
        const v_angle = _M0FP36vectie14moontown_2dweb6bridge3add(_p$40, _p$42);
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_turn])));
        const v_delta_x = _p$43;
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_turn]));
        const _p$45 = _tmp$14 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$44);
        const v_delta_z = _p$45;
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_entrance, "x"), v_delta_x), v_y, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_entrance, "z"), v_delta_z)]);
      };
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "from", [_tmp$13, _p$39])]);
      const _tmp$15 = v_point.val;
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_entrance, "z");
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r);
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_turn]));
      const _p$41 = _tmp$17 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$40);
      return _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$10, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_end, v_y, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$16, _p$41)])])]));
    };
    const v_route = _p$38;
    const v_success = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_route, [v_radius, 0.245]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 0.13]);
    const _p$40 = (v_displacement) => {
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_displacement);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_turn]));
      const _p$42 = _tmp$11 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(v_radius, _p$42);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_mask_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.043);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_route, [_tmp$12, _p$43]);
    };
    const v_rejects = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$40]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([v_success]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_rejects])]));
    const _p$41 = (v_points, v_i) => {
      const _tmp$12 = v_beam_line.val;
      let _tmp$13;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$42 = "Rejected ion path";
        _tmp$13 = _p$42;
      } else {
        const _p$42 = "Selected ion path";
        _tmp$13 = _p$42;
      }
      const _tmp$14 = _tmp$13;
      let _tmp$15;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$42 = "orange";
        _tmp$15 = _p$42;
      } else {
        const _p$42 = "lime";
        _tmp$15 = _p$42;
      }
      const v_line = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_root, _tmp$14, _tmp$15, v_points, _M0FP36vectie14moontown_2dweb6bridge5truth(v_i) ? 0.69 : 0.78]);
      const v_route$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CurvePath"), []);
      let v_j = 1;
      let first_83679 = true;
      while (true) {
        if (first_83679) {
          first_83679 = false;
        } else {
          v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
          v_j;
        }
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
          break;
        }
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineCurve3");
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_route$2, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$43)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_j))])]);
        continue;
      }
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: _M0FP36vectie14moontown_2dweb6bridge5truth(v_i) ? 4 : 9 }], 1));
      const _p$42 = () => {
        const _tmp$18 = v_mesh.val;
        const _p$43 = "dot";
        let _tmp$19;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
          const _p$44 = "orange";
          _tmp$19 = _p$44;
        } else {
          const _p$44 = "lime";
          _tmp$19 = _p$44;
        }
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_root, _p$43, _tmp$19, 0, 0, 0, 0.042, 0.042, 0.042]);
      };
      const v_dots = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "from", [_tmp$17, _p$42]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "line", _1: v_line }, { _0: "route", _1: v_route$2 }, { _0: "dots", _1: v_dots }], 3));
    };
    const v_paths = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$41]);
    const _tmp$12 = { _0: "sourceAt", _1: v_source_at };
    const _tmp$13 = { _0: "turn", _1: v_turn };
    const _p$42 = (v_phase, v_gap, v_enabled) => {
      const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper, "position");
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(0.62) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.208, _p$43));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_gap, [v_enabled]);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_jaws);
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$15 = 0;
      while (true) {
        const _ = _tmp$15;
        if (_ < _bind$8) {
          const item_84047 = _bind$9[_];
          const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_84047, "side");
          const v_jaw = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_84047, "jaw");
          const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_jaw, "position");
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
          const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(0.13) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(0.179, _p$44);
          const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(0.016) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_wave.val, [v_phase]));
          const _p$46 = _tmp$17 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$18, _p$45));
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "z", _p$46);
          _tmp$15 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_paths);
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$16 = 0;
      while (true) {
        const _ = _tmp$16;
        if (_ < _bind$11) {
          const item_84157 = _bind$12[_];
          const v_line = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_84157, "line");
          const v_route$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_84157, "route");
          const v_dots = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_84157, "dots");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_line, "visible", v_enabled);
          const _p$44 = (v_dot, v_i) => {
            _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", v_enabled);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_enabled)) {
              const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(2.3);
              const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dots, "length"));
              const _p$47 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$45, _p$46)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
              _M0FP36vectie14moontown_2dweb6bridge4call(v_route$2, "getPoint", [_p$47, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
            } else {
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
            }
            return _M0FP36vectie14moontown_2dweb6bridge7missing;
          };
          _M0FP36vectie14moontown_2dweb6bridge4call(v_dots, "forEach", [_p$44]);
          _tmp$16 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$12, _tmp$13, { _0: "animate", _1: _p$42 }], 3));
  };
  v_implant_analyzer.val = _p$9;
  const _p$10 = (v_x, v_offset) => {
    const v_start = 0.25;
    const v_scan_end = 0.68;
    const v_first = 1.21;
    const v_first_end = 1.705;
    const v_second = 1.715;
    const v_finish = 2.21;
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_start);
    const v_scan_length = _p$11;
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_first_end) - _M0FP36vectie14moontown_2dweb6bridge6number(v_first);
    const v_first_length = _p$12;
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_finish) - _M0FP36vectie14moontown_2dweb6bridge6number(v_second);
    const v_second_length = _p$13;
    const v_counter_bend = 0.18;
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan_length) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$14, v_first)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_scan_end);
    const v_at_first = _p$15;
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(v_first_length);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_counter_bend);
    const _p$17 = _tmp * _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_at_first_end = _M0FP36vectie14moontown_2dweb6bridge3add(v_at_first, _p$18);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(v_at_first_end);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_counter_bend);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_second) - _M0FP36vectie14moontown_2dweb6bridge6number(v_first_end);
    const _p$20 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
    const _p$21 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$20);
    const v_at_second = _p$21;
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(v_at_second);
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_counter_bend) * _M0FP36vectie14moontown_2dweb6bridge6number(v_second_length);
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$24 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$23);
    const v_normalizer = _p$24;
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_start, "<=");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
      return 0;
    }
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_scan_end, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_start);
      const _p$28 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "pow", [_p$27, 2]));
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scan_length);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) * _M0FP36vectie14moontown_2dweb6bridge6number(v_normalizer);
      const _p$31 = _tmp$7 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
      return _p$31;
    }
    const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_first, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_scan_end);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_scan_length) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$30 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$28, _p$29));
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) / _M0FP36vectie14moontown_2dweb6bridge6number(v_normalizer);
      return _p$31;
    }
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_first_end, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_first);
      const v_travel = _p$29;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_at_first, v_travel));
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(1, v_counter_bend)) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_travel, 2]));
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_first_length);
      const _p$32 = _tmp$7 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
      const _p$33 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$32);
      const _p$34 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$33);
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) / _M0FP36vectie14moontown_2dweb6bridge6number(v_normalizer);
      return _p$35;
    }
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_second, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_at_first_end);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_counter_bend);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_first_end);
      const _p$31 = _tmp$7 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
      const _p$32 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
      const _p$33 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$32);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) / _M0FP36vectie14moontown_2dweb6bridge6number(v_normalizer);
      return _p$34;
    }
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x, v_finish, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_counter_bend);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_finish) - _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$32 = _tmp$6 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "pow", [_p$31, 2]));
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_second_length);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(v_normalizer);
      const _p$35 = _tmp$8 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$34);
      const _p$36 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(1, _p$35));
      return _p$36;
    }
    return v_offset;
  };
  v_implant_scan_offset.val = _p$10;
  const _p$11 = (v_root, v_y, v_z) => {
    const _tmp = v_group.val;
    const _p$12 = "Magnetic scanner and corrector";
    const v_scanner = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$12, 0, v_y, v_z]);
    const _p$13 = "Magnetic scan pole";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([0.465, 0.43, 0.52, _p$13]);
    const _p$14 = "First correction dipole";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([1.46, 0.49, 1.66, _p$14]);
    const _p$15 = "Opposed correction dipole";
    const v_units = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _tmp$3, _M0FP36vectie14moontown_2dweb6bridge4list([1.96, 0.49, 1.67, _p$15])]);
    const _p$16 = (arg_0) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_length = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const v_width = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "2");
      const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "3");
      const v_shoe = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_group.val, [v_scanner, v_name, v_x, 0.158, 0]);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([v_shoe, 1]);
      const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([v_scanner, _p$17])]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$2) {
          const item_85753 = _bind$3[_];
          const v_parent = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_85753, "0");
          const v_polarity = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_85753, "1");
          let v_px;
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_polarity, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
            v_px = 0;
          } else {
            v_px = v_x;
          }
          let v_py;
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_polarity, 1);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
            v_py = 0;
          } else {
            const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.158);
            v_py = _p$20;
          }
          const _tmp$6 = v_box.val;
          const _p$20 = "metal";
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_polarity) * _M0FP36vectie14moontown_2dweb6bridge6number(0.065);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_parent, _p$20, v_px, _M0FP36vectie14moontown_2dweb6bridge3add(v_py, _p$21), 0, v_length, 0.13, v_width]);
          const _tmp$7 = v_box.val;
          const _p$22 = "edge";
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_polarity) * _M0FP36vectie14moontown_2dweb6bridge6number(0.183);
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_py, _p$23);
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.86);
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.81);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_parent, _p$22, v_px, _tmp$8, 0, _p$24, 0.21, _p$25]);
          const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0.035]));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$9 = 0;
          while (true) {
            const _$2 = _tmp$9;
            if (_$2 < _bind$5) {
              const item_86039 = _bind$6[_$2];
              const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
              const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(item_86039);
              const v_coil_width = _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, _p$28);
              const _tmp$10 = v_box.val;
              const _p$29 = "copper";
              const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_polarity) * _M0FP36vectie14moontown_2dweb6bridge6number(0.162);
              const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(v_py, _p$30);
              const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_coil_width);
              const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$31) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_parent, _p$29, v_px, _tmp$11, _p$32, _M0FP36vectie14moontown_2dweb6bridge3add(v_length, 0.07), 0.065, 0.032]);
              const _tmp$12 = v_box.val;
              const _p$33 = "copper";
              const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_polarity) * _M0FP36vectie14moontown_2dweb6bridge6number(0.162);
              const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(v_py, _p$34);
              const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_coil_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_parent, _p$33, v_px, _tmp$13, _p$35, _M0FP36vectie14moontown_2dweb6bridge3add(v_length, 0.07), 0.065, 0.032]);
              const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
              const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 1]));
              const _bind$8 = _bind$7.len;
              const _bind$9 = _bind$7.buf;
              let _tmp$14 = 0;
              while (true) {
                const _$3 = _tmp$14;
                if (_$3 < _bind$8) {
                  const item_86289 = _bind$9[_$3];
                  const _tmp$15 = v_box.val;
                  const _p$37 = "copper";
                  const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(item_86289) * _M0FP36vectie14moontown_2dweb6bridge6number(v_length);
                  const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(0.53);
                  const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(v_px, _p$39);
                  const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_polarity) * _M0FP36vectie14moontown_2dweb6bridge6number(0.162);
                  _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_parent, _p$37, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge3add(v_py, _p$40), 0, 0.033, 0.065, v_coil_width]);
                  _tmp$14 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$9 = _$2 + 1 | 0;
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
      const _tmp$6 = v_box.val;
      const _p$18 = "rail";
      const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.48);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_scanner, _p$18, v_x, _p$19, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_length, 0.04), 0.12, _M0FP36vectie14moontown_2dweb6bridge3add(v_width, 0.08)]);
      const _tmp$7 = v_box.val;
      const _p$20 = "frame";
      const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_scanner, _p$20, v_x, 0, _p$22, _M0FP36vectie14moontown_2dweb6bridge3add(v_length, 0.16), 0.74, 0.16]);
      const _tmp$8 = v_mounts.val;
      const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_length);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) * _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$24, _p$25]);
      const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shoe, _tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28]), 0.3]);
      return v_shoe;
    };
    const v_upper = _M0FP36vectie14moontown_2dweb6bridge4call(v_units, "map", [_p$16]);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, 0.71]);
    const _p$18 = (v_offset) => {
      const _tmp$5 = v_beam_line.val;
      const _p$19 = "Scan limit";
      const _p$20 = "blue";
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 36 }], 1));
      const _p$21 = (_v__, v_i) => {
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2.26);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) / _M0FP36vectie14moontown_2dweb6bridge6number(35);
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3add(0.25, _p$23);
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [v_x, 0, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_scan_offset.val, [v_x, v_offset])]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_scanner, _p$19, _p$20, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "from", [_tmp$7, _p$21]), 0.66]);
    };
    const v_envelope = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "map", [_p$18]);
    const v_see_through = _M0FP36vectie14moontown_2dweb6bridge4call(v_upper, "map", [v_beam_inspection.val]);
    const _p$19 = (v_gap, v_active) => {
      const _p$20 = (v_shoe, v_i) => {
        const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shoe, "position");
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(0.12) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const _p$22 = _tmp$6 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.59, _p$21));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.158, _p$22));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_see_through, _M0FP36vectie14moontown_2dweb6bridge4text(v_i), [v_active]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_upper, "forEach", [_p$20]);
      const _p$21 = (v_line) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_line, "visible", v_active);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_envelope, "forEach", [_p$21]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$19;
  };
  v_implant_scanner.val = _p$11;
  const _p$12 = (v_source) => {
    const v_slit = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$13 = (v_parent, v_name, v_x, v_width, v_height, v_bore_width, v_bore_height, v_depth, v_color) => {
      const _tmp = v_rectangle.val;
      const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
      const v_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$14, v_width, v_height]);
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
      const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_bore_width);
      const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_bore_height);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "moveTo", [_p$15, _p$16]);
      const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_bore_width);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "lineTo", [_p$17, v_bore_height]), "lineTo", [v_bore_width, v_bore_height]);
      const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_bore_height);
      const v_cut = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "lineTo", [v_bore_width, _p$18]), "closePath", []);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_form, "holes"), "push", [v_cut]);
      const v_plate = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_extrude.val, [v_form, v_depth]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_color))]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "rotation");
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "y", _p$19);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "position"), "x", v_x);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_plate, "name", v_name);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_plate]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_slit.val = _p$13;
    const _tmp = v_group.val;
    const _p$14 = "Sectioned ion-source arc chamber";
    const v_cell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_source, _p$14]);
    const _tmp$2 = v_box.val;
    const _p$15 = "frame";
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.332);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_cell, _p$15, _p$16, 0, 0, 0.086, 0.57, 0.74]);
    const _tmp$3 = v_box.val;
    const _p$17 = "edge";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_cell, _p$17, _p$18, 0, 0, 0.023, 0.47, 0.67]);
    const _tmp$4 = v_rectangle.val;
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const v_base_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_p$19, 0.16, 0.375]);
    const _tmp$5 = v_bore.val;
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.057);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_base_plate, _p$20, _p$21, 0.033]);
    const _tmp$6 = v_horizontal_plate.val;
    const _p$22 = "Arc chamber floor with gas inlet";
    const _p$23 = "metal";
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_cell, _p$22, _p$23, v_base_plate, _p$24, 0.086, 15]);
    const _tmp$7 = v_group.val;
    const _p$25 = "Removable arc chamber cover";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    const v_lid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_cell, _p$25, _p$26, 0.248, 0]);
    const _tmp$8 = v_box.val;
    const _p$27 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_lid, _p$27, 0, 0, 0, 0.5, 0.085, 0.74]);
    const _tmp$9 = v_box.val;
    const _p$28 = "edge";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.012);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_lid, _p$28, _p$29, _p$30, 0, 0.413, 0.03, 0.66]);
    const _tmp$10 = v_mounts.val;
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.191);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 0.191]);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.282);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_lid, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 0.282]), 0.061]);
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.288);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.288]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$2) {
        const item_87676 = _bind$3[_];
        const _tmp$13 = v_box.val;
        const _p$34 = "rail";
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.295);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.295);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_cell, _p$34, _p$35, _p$36, item_87676, 0.43, 0.092, 0.1]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$13 = v_group.val;
    const _p$34 = "Ceramic-insulated ion source";
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.363);
    const v_cathode = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_source, _p$34, 0, 0, _p$35]);
    const _p$36 = (v_parent, v_color, v_z, v_r, v_wall, v_l) => {
      const _tmp$14 = v_group.val;
      const _p$37 = "Insulating collar";
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
      const v_hub = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_parent, _p$37, _p$38, 0, v_z]);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_hub, "rotation");
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "x", _p$39);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_arc.val, [v_hub, v_color, 0, 0, 0, v_r, v_l, 0, v_tau.val, v_wall]);
      return v_hub;
    };
    const v_collar = _p$36;
    const _p$37 = "ceramic";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.031);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_collar, [v_cathode, _p$37, _p$38, 0.139, 0.076, 0.088]);
    const _p$39 = "edge";
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.074);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_collar, [v_cathode, _p$39, _p$40, 0.155, 0.083, 0.036]);
    const _tmp$14 = v_disk.val;
    const _p$41 = "metal";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
    const _p$43 = "z";
    const v_emitting_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_cathode, _p$41, _p$42, 0, 0.018, 0.266, 0.066, _p$43]);
    const _p$44 = "Indirectly heated cathode face";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_emitting_face, "name", _p$44);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_emitting_face, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "metal"), "clone", []));
    const _tmp$15 = v_disk.val;
    const _p$45 = "copper";
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.068);
    const _p$48 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_cathode, _p$45, _p$46, 0, _p$47, 0.164, 0.109, _p$48]);
    const _tmp$16 = v_group.val;
    const _p$49 = "Filament cartridge outside the chamber";
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.558);
    const v_filament_bay = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_source, _p$49, _p$50, 0, _p$51]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.101);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$52, 0.101]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$5) {
        const item_88450 = _bind$6[_];
        const _tmp$18 = v_disk.val;
        const _p$53 = "ceramic";
        const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.084);
        const _p$55 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_filament_bay, _p$53, item_88450, 0, _p$54, 0.092, 0.137, _p$55]);
        const _tmp$19 = v_disk.val;
        const _p$56 = "brass";
        const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.046);
        const _p$58 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_filament_bay, _p$56, item_88450, 0, _p$57, 0.047, 0.22, _p$58]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 47 }], 1));
    const _p$53 = (_v__, v_i) => {
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(46);
      const v_t = _p$54;
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$55) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
      const v_a = _p$56;
      const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(0.188);
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57) - _M0FP36vectie14moontown_2dweb6bridge6number(0.094);
      const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(0.057) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(0.057) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      return _M0FP36vectie14moontown_2dweb6bridge4list([_p$58, _p$59, _M0FP36vectie14moontown_2dweb6bridge3add(0.072, _p$60)]);
    };
    const v_coil = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "from", [_tmp$19, _p$53]);
    const _tmp$20 = v_tube.val;
    const _p$54 = "copper";
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.101);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_filament_bay, _p$54, _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$55, 0, 0.064])]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_coil]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.101, 0, 0.064])])])), 0.013]);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_filament_bay, "children");
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_filament = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "at", [_p$56]);
    const _p$57 = "External filament winding";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_filament, "name", _p$57);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_filament, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_paint.val, "copper"), "clone", []));
    const _tmp$22 = v_group.val;
    const _p$58 = "Sectioned filament heat shield";
    const v_shield = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_filament_bay, _p$58, 0, 0, 0.02]);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shield, "rotation");
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "x", _p$59);
    const _tmp$24 = v_arc.val;
    const _p$60 = "edge";
    const _p$61 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_shield, _p$60, 0, 0, 0, 0.166, 0.172, _p$61, _p$62, 0.026]);
    const _tmp$25 = v_group.val;
    const _p$63 = "Opposed repeller cartridge";
    const v_repeller = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_source, _p$63, 0, 0, 0.363]);
    const _p$64 = "ceramic";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_collar, [v_repeller, _p$64, 0.025, 0.139, 0.076, 0.084]);
    const _tmp$26 = v_disk.val;
    const _p$65 = "edge";
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
    const _p$68 = "z";
    const v_repeller_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_repeller, _p$65, _p$66, 0, _p$67, 0.266, 0.063, _p$68]);
    const _p$69 = "Arc chamber repeller face";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_repeller_face, "name", _p$69);
    const _tmp$27 = v_disk.val;
    const _p$70 = "metal";
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
    const _p$72 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_repeller, _p$70, _p$71, 0, 0.097, 0.156, 0.149, _p$72]);
    const _tmp$28 = v_disk.val;
    const _p$73 = "brass";
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
    const _p$75 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_repeller, _p$73, _p$74, 0, 0.19, 0.074, 0.1, _p$75]);
    const _tmp$29 = v_group.val;
    const _p$76 = "Extraction electrodes";
    const v_electrodes = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_source, _p$76]);
    const _tmp$30 = v_slit.val;
    const _p$77 = "Arc extraction slit plate";
    const _p$78 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_cell, _p$77, 0.161, 0.354, 0.275, 0.059, 0.157, 0.073, _p$78]);
    const _tmp$31 = v_slit.val;
    const _p$79 = "Extraction lens plate";
    const _p$80 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_electrodes, _p$79, 0.323, 0.281, 0.247, 0.069, 0.162, 0.052, _p$80]);
    const _tmp$32 = v_slit.val;
    const _p$81 = "Suppression slit plate";
    const _p$82 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_electrodes, _p$81, 0.451, 0.265, 0.23, 0.077, 0.166, 0.047, _p$82]);
    const _tmp$33 = v_slit.val;
    const _p$83 = "Grounded exit slit plate";
    const _p$84 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_electrodes, _p$83, 0.593, 0.248, 0.218, 0.084, 0.173, 0.059, _p$84]);
    const _tmp$34 = v_group.val;
    const _p$85 = "Extraction frame and insulators";
    const v_holder = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_electrodes, _p$85]);
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.202);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$86, 0.202]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$35 = 0;
    while (true) {
      const _ = _tmp$35;
      if (_ < _bind$8) {
        const item_90467 = _bind$9[_];
        const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.224);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$87, 0.224]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$36 = 0;
        while (true) {
          const _$2 = _tmp$36;
          if (_$2 < _bind$11) {
            const item_90497 = _bind$12[_$2];
            const _tmp$37 = v_disk.val;
            const _p$88 = "metal";
            const _p$89 = "x";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_holder, _p$88, 0.501, item_90467, item_90497, 0.039, 0.382, _p$89]);
            const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.395, 0.547]));
            const _bind$14 = _bind$13.len;
            const _bind$15 = _bind$13.buf;
            let _tmp$38 = 0;
            while (true) {
              const _$3 = _tmp$38;
              if (_$3 < _bind$14) {
                const item_90582 = _bind$15[_$3];
                const _tmp$39 = v_disk.val;
                const _p$90 = "ceramic";
                const _p$91 = "x";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_holder, _p$90, item_90582, item_90467, item_90497, 0.073, 0.045, _p$91]);
                _tmp$38 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$36 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$35 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$36 = v_group.val;
    const _p$87 = "Grounded beamline flange";
    const v_exit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_source, _p$87]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_beam_flange.val, [v_exit, 0.86, 0.555, 0.62]);
    const _tmp$37 = v_box.val;
    const _p$88 = "frame";
    const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_source, _p$88, 0.67, _p$89, 0, 0.48, 0.089, 0.53]);
    const _tmp$38 = v_tube.val;
    const _p$90 = "blue";
    const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.432);
    const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.353);
    const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$91, _p$92, _p$93]);
    const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.231);
    const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.353);
    const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$94, _p$95, _p$96]);
    const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.088);
    const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.353);
    const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$97, _p$98, _p$99]);
    const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.057);
    const _p$101 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.286);
    const _p$102 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$100, _p$101, _p$102]);
    const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.057);
    const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.161);
    const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    const v_inlet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_cell, _p$90, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$39, _tmp$40, _tmp$41, _tmp$42, _M0FP36vectie14moontown_2dweb6bridge4list([_p$103, _p$104, _p$105])]), 0.029]);
    const _tmp$43 = v_arc.val;
    const _p$106 = "metal";
    const _p$107 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.057);
    const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.276);
    const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_cell, _p$106, _p$107, _p$108, _p$109, 0.033, 0.059, 0, v_tau.val, 0.023]);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
    const _p$110 = (_v__, v_i) => {
      const _tmp$46 = v_mesh.val;
      const _p$111 = "dot";
      const _p$112 = "blue";
      const v_drop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_cell, _p$111, _p$112, 0, 0, 0, 0.041, 0.041, 0.041]);
      const _p$113 = "Source gas tracer ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$113, v_i));
      return v_drop;
    };
    const v_gas = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "from", [_tmp$45, _p$110]);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 9 }], 1));
    const _p$111 = (_v__, v_i) => {
      const _tmp$48 = v_mesh.val;
      const _p$112 = "dot";
      const _p$113 = "lavender";
      const v_drop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [v_cell, _p$112, _p$113, 0, 0, 0, 0.035, 0.035, 0.035]);
      const _p$114 = "Arc electron tracer ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$114, v_i));
      return v_drop;
    };
    const v_electron = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$46, "from", [_tmp$47, _p$111]);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 9 }], 1));
    const _p$112 = (_v__, v_i) => {
      const _tmp$50 = v_mesh.val;
      const _p$113 = "dot";
      const _p$114 = "lime";
      const v_drop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_source, _p$113, _p$114, 0, 0, 0, 0.043, 0.043, 0.043]);
      const _p$115 = "Extracted ion tracer ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$115, v_i));
      return v_drop;
    };
    const v_ions = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "from", [_tmp$49, _p$112]);
    const v_glow = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 11757032 }, { _0: "opacity", _1: 0.22 }, { _0: "transparent", _1: true }, { _0: "depthWrite", _1: false }], 4))]);
    const _tmp$50 = v_mesh.val;
    const _p$113 = "dot";
    const _p$114 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.059);
    const v_column = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_cell, _p$113, v_glow, _p$114, 0, 0, 0.255, 0.245, 0.61]);
    const _p$115 = "Arc plasma column";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_column, "name", _p$115);
    const _p$116 = (v_p, v_gap, v_active) => {
      const _tmp$51 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_filament_bay, "position");
      const _p$117 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.558);
      const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$117);
      const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(0.59) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      const _p$119 = _tmp$52 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$118);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "z", _p$119);
      const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cathode, "position");
      const _p$120 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.363);
      const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$120);
      const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      const _p$122 = _tmp$54 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$121);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$53, "z", _p$122);
      const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_repeller, "position");
      const _p$123 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$55, "z", _M0FP36vectie14moontown_2dweb6bridge3add(0.363, _p$123));
      const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_electrodes, "position");
      const _p$124 = _M0FP36vectie14moontown_2dweb6bridge6number(0.38) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$56, "x", _p$124);
      const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_exit, "position");
      const _p$125 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "x", _p$125);
      const _p$126 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_lid, "visible", _p$126);
      const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid, "position");
      const _p$127 = _M0FP36vectie14moontown_2dweb6bridge6number(0.39) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.248, _p$127));
      const v_heating = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.065, ">");
        return _p$128;
      }), () => {
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.96, "<");
        return _p$128;
      });
      const v_arc_on = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.225, ">");
        return _p$128;
      }), () => {
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.925, "<");
        return _p$128;
      });
      const v_extracting = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.395, ">");
        return _p$128;
      }), () => {
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.865, "<");
        return _p$128;
      });
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_filament, "material"), "emissive"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_heating) ? 13001240 : 0]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_emitting_face, "material"), "emissive"), "setHex", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_arc_on) ? 5907347 : 0]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_column, "visible", v_arc_on);
      const _p$128 = (v_speed, v_i, v_count) => {
        const _p$129 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(v_speed);
        const _p$130 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
        const _p$131 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$129, _p$130)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        return _p$131;
      };
      const v_phase_at = _p$128;
      const _p$129 = (v_dot, v_i) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
          const _p$130 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.135, ">");
          return _p$130;
        }), () => {
          const _p$130 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.9, "<");
          return _p$130;
        }));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "visible"))) {
          _M0FP36vectie14moontown_2dweb6bridge4call(v_inlet, "getPoint", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_phase_at, [2.6, v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_gas, "length")]), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_gas, "forEach", [_p$129]);
      const _p$130 = (v_dot, v_i) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", v_arc_on);
        const v_t = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_phase_at, [1.8, v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_electron, "length")]);
        const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$131 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$132 = _tmp$61 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$131);
        const _p$133 = _tmp$59 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$60, "abs", [_p$132]));
        const v_drift = _p$133;
        const _tmp$62 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position");
        const _p$134 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.058);
        const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6number(0.052);
        const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$135 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
        const _p$136 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$135) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$137 = _tmp$63 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$64, "sin", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$136, v_i)]));
        const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$134, _p$137);
        const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge6number(0.051);
        const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$138 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
        const _p$139 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$138) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$140 = _tmp$66 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$67, "cos", [_M0FP36vectie14moontown_2dweb6bridge3add(_p$139, v_i)]));
        const _p$141 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.306);
        const _p$142 = _M0FP36vectie14moontown_2dweb6bridge6number(0.6) * _M0FP36vectie14moontown_2dweb6bridge6number(v_drift);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$62, "set", [_tmp$65, _p$140, _M0FP36vectie14moontown_2dweb6bridge3add(_p$141, _p$142)]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_electron, "forEach", [_p$130]);
      const _p$131 = (v_dot, v_i) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", v_extracting);
        const v_travel = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_phase_at, [2.45, v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_ions, "length")]);
        const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position");
        const _p$132 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
        const _p$133 = _M0FP36vectie14moontown_2dweb6bridge6number(1.16) * _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
        const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$132, _p$133);
        const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6number(0.112);
        const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$134 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2.4);
        const _p$135 = _tmp$61 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$62, "sin", [_p$134]));
        const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$135);
        const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$136 = _M0FP36vectie14moontown_2dweb6bridge6number(0.68) * _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
        const _p$137 = _tmp$64 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$136);
        const _p$138 = _tmp$63 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$137);
        const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
        const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$139 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2.4);
        const _p$140 = _tmp$65 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$66, "cos", [_p$139]));
        const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$140);
        const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$141 = _M0FP36vectie14moontown_2dweb6bridge6number(0.68) * _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
        const _p$142 = _tmp$68 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$141);
        const _p$143 = _tmp$67 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$142);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$59, "set", [_tmp$60, _p$138, _p$143]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_ions, "forEach", [_p$131]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$116;
  };
  v_ion_source_cutaway.val = _p$12;
  const _p$13 = (v_terminal, v_end_y, v_wafer_x) => {
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.67);
    const v_home = _p$14;
    const _tmp = v_group.val;
    const _p$15 = "Implant terminal handling module";
    const v_housing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_terminal, _p$15, v_wafer_x, v_end_y, 0]);
    const _tmp$2 = v_group.val;
    const _p$16 = "Implant transfer slit gate";
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.06);
    const v_gate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_housing, _p$16, 0, 0, _p$17]);
    const _tmp$3 = v_box.val;
    const _p$18 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_gate, _p$18, 0, 0, 0, 0.11, 1.31, 0.083]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_93361 = _bind$3[_];
        const _tmp$5 = v_box.val;
        const _p$20 = "edge";
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(item_93361) * _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.06);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_housing, _p$20, _p$21, 0, _p$22, 0.11, 1.35, 0.21]);
        const _tmp$6 = v_box.val;
        const _p$23 = "frame";
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(item_93361) * _M0FP36vectie14moontown_2dweb6bridge6number(0.64);
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.06);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_housing, _p$23, 0, _p$24, _p$25, 0.46, 0.1, 0.22]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.82);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.31);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$5) {
        const item_93505 = _bind$6[_];
        const _tmp$6 = v_box.val;
        const _p$22 = "metal";
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_housing, _p$22, 0.2, _p$23, item_93505, 0.35, 0.1, 0.4]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = v_box.val;
    const _p$22 = "rail";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.59);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.43);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_housing, _p$22, 0.23, _p$23, _p$24, 0.13, 0.085, 0.87]);
    const _tmp$7 = v_group.val;
    const _p$25 = "Implant transfer fork";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    const v_shuttle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_housing, _p$25, _p$26, _p$27, v_home]);
    const _tmp$8 = v_box.val;
    const _p$28 = "frame";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.065);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shuttle, _p$28, 0.18, _p$29, 0, 0.42, 0.08, 0.59]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 1]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$8) {
        const item_93750 = _bind$9[_];
        const _tmp$10 = v_box.val;
        const _p$31 = "metal";
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(item_93750) * _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_shuttle, _p$31, 0.05, 0.086, _p$32, 0.072, 0.23, 0.083]);
        const _tmp$11 = v_box.val;
        const _p$33 = "ceramic";
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [0.575, 2])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [0.2, 2]));
        const _p$35 = _tmp$12 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "sqrt", [_p$34]));
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) - _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(item_93750) * _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
        const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_shuttle, _p$33, 0, _p$36, _p$37, 0.072, 0.046, 0.072]);
        let _tmp$14;
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_93750, 1);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
          const _p$39 = "Implant fork edge pad";
          _tmp$14 = _p$39;
        } else {
          const _p$39 = "Implant opposite edge pad";
          _tmp$14 = _p$39;
        }
        _M0FP36vectie14moontown_2dweb6bridge3put(v_pad, "name", _tmp$14);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = v_group.val;
    const _p$31 = "Implant handoff datum";
    const v_dock = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_terminal, _p$31, v_wafer_x, v_end_y, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dock, "userData"), "transferHeight", 0);
    const v_wafer_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [0, 0, 0]);
    const _p$32 = (v_phase, v_gap, v_selected, v_sample) => {
      let v_travel;
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.5, "<=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        v_travel = _p$34;
      } else {
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_phase);
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        v_travel = _p$35;
      }
      const v_reach = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_travel, 0.2, 0.76]);
      const v_approach = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_travel, 0.75, 0.89]);
      const v_withdraw = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_travel, 0.88, 1]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_gate, "position");
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_travel, 0.07, 0.19])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_travel, 0.9, 1]));
      const _p$35 = _tmp$12 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$34);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "x", _p$35);
      const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shuttle, "position");
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(0.13) * _M0FP36vectie14moontown_2dweb6bridge6number(v_approach);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$36, _p$37));
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(0.25) * _M0FP36vectie14moontown_2dweb6bridge6number(v_withdraw);
      const _p$39 = _tmp$14 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$38);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "x", _p$39);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shuttle, "position");
      let _tmp$16;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_home);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_reach);
        const _p$41 = _tmp$17 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$40, v_withdraw));
        _tmp$16 = _p$41;
      } else {
        _tmp$16 = v_home;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "z", _tmp$16);
      const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_housing, "position");
      const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "y", _M0FP36vectie14moontown_2dweb6bridge3add(v_end_y, _p$40));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_wafer_x);
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(0.09);
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_approach);
        const _p$42 = _tmp$19 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
        const _p$43 = _tmp$18 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$42);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_end_y, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dock, "userData"), "transferHeight"));
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_home);
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_reach);
        const _p$45 = _tmp$21 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$44);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_wafer_target, "set", [_p$43, _tmp$20, _p$45]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "parent"), "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_terminal, "localToWorld", [v_wafer_target])])]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$32;
  };
  v_implant_transfer.val = _p$13;
  const _p$14 = (v_terminal, v_end_y) => {
    const _tmp = v_group.val;
    const _p$15 = "Implant vertical angle monitor";
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.315);
    const v_mount = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_terminal, _p$15, _p$16, v_end_y, 0]);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.065);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, 0.065]);
    const _p$18 = (v_x, v_i) => {
      const _tmp$3 = v_group.val;
      let _tmp$4;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$19 = "Implant vertical exit slit";
        _tmp$4 = _p$19;
      } else {
        const _p$19 = "Implant vertical entry slit";
        _tmp$4 = _p$19;
      }
      const v_slit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_mount, _tmp$4, v_x, 0, 0]);
      const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 1]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$2) {
          const item_95067 = _bind$3[_];
          const _tmp$6 = v_box.val;
          const _p$20 = "metal";
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(item_95067) * _M0FP36vectie14moontown_2dweb6bridge6number(0.061);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_slit, _p$20, 0, _p$21, 0, 0.022, 0.088, 0.22]);
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 1]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$5) {
          const item_95143 = _bind$6[_];
          const _tmp$7 = v_box.val;
          const _p$21 = "rail";
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(item_95143) * _M0FP36vectie14moontown_2dweb6bridge6number(0.105);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_slit, _p$21, 0, 0, _p$22, 0.027, 0.21, 0.026]);
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_slit;
    };
    const v_plates = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$18]);
    const _tmp$3 = v_box.val;
    const _p$19 = "copper";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_mount, _p$19, 0.1, 0, 0, 0.025, 0.17, 0.2]);
    const _tmp$4 = v_box.val;
    const _p$20 = "lime";
    const v_witness = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_mount, _p$20, 0.085, 0, 0, 0.016, 0.05, 0.06]);
    const _p$21 = (v_t, v_active, v_gap, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_mount, "visible", v_selected);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mount, "position");
      const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.315);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22);
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      const _p$24 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$23);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "x", _p$24);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mount, "rotation");
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.17, 0.8]));
      const _p$26 = _tmp$8 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$25);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "z", _p$26);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plates, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position");
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.065);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(0.12) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      const _p$29 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "x", _p$29);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plates, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "position");
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(0.1) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$11, "x", _M0FP36vectie14moontown_2dweb6bridge3add(0.065, _p$30));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_witness, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_active, () => {
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mount, "rotation"), "z")]), 0.012, "<");
        return _p$31;
      }), () => {
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plates, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "position"), "y")]), 0.016, "<");
        return _p$31;
      }));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$21;
  };
  v_implant_angle_monitor.val = _p$14;
  const _p$15 = (v_sample) => {
    const _tmp = v_group.val;
    const _p$16 = "Implant dose profile";
    const v_record = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_sample, _p$16]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_record, "userData"), "lateralSlope", 0.028);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_record, "userData"), "verticalSlope", 0.022);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, 0, 0.27]);
    const _p$18 = (v_y, v_row) => {
      const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 0, 1]);
      const _p$20 = (v_column) => {
        let _tmp$4;
        const _p$21 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_row), _M0FP36vectie14moontown_2dweb6bridge6number(2));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
          const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          _tmp$4 = _p$22;
        } else {
          _tmp$4 = 1;
        }
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$4) * _M0FP36vectie14moontown_2dweb6bridge6number(v_column);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) * _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
        return _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, v_y]);
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "map", [_p$20]);
    };
    const v_sites = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "flatMap", [_p$18]);
    const _p$19 = (arg_0, v_i) => {
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const _tmp$3 = v_box.val;
      const _p$20 = "lime";
      const v_cell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_record, _p$20, v_y, 0.047, v_z, 0.119, 0.01, 0.119]);
      const _p$21 = "Implant dose zone ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_cell, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$21, v_i));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_cell, "material", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cell, "material"), "clone", []));
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cell, "material"), "emissive"), "setHex", [2309915]);
      return v_cell;
    };
    const v_cells = _M0FP36vectie14moontown_2dweb6bridge4call(v_sites, "map", [_p$19]);
    const _p$20 = (v_t, v_active, v_gap, v_selected) => {
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(9) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_t, 0.02, 0.91]));
      const v_sweep = _p$21;
      _M0FP36vectie14moontown_2dweb6bridge3put(v_record, "visible", v_selected);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_record, "position");
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(0.26) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _p$22);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_cells, "entries", []));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$2) {
          const item_96307 = _bind$3[_];
          const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_96307, "0");
          const v_cell = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_96307, "1");
          const group_96360 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sites, _M0FP36vectie14moontown_2dweb6bridge4text(v_i));
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_96360, "0");
          const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_96360, "1");
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_record, "userData"), "lateralSlope"));
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(1, _p$23);
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_record, "userData"), "verticalSlope"));
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$24));
          const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sweep) - _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
          const _p$26 = _tmp$6 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "clamp", [_p$25, 0, 1]));
          const v_dose = _p$26;
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cell, "userData"), "normalizedDose", v_dose);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_cell, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
            const _p$27 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_active);
            return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$27, () => {
              const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_dose, 0, ">");
              return _p$28;
            });
          }));
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cell, "material"), "emissiveIntensity", v_dose);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sites, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [8, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_sweep])])));
    };
    return _p$20;
  };
  v_implant_dose_map.val = _p$15;
  const _p$16 = (v_terminal, v_scan_center_y) => {
    const _tmp = v_group.val;
    const _p$17 = "Purion SCARA base joint";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.89);
    const v_shoulder = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_terminal, _p$17, 0.72, v_scan_center_y, _p$18]);
    const v_upper_length = 0.77;
    const v_lower_length = 0.72;
    const _tmp$2 = v_group.val;
    const _p$19 = "Direct-drive upper scan link";
    const v_upper = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_shoulder, _p$19]);
    const _tmp$3 = v_group.val;
    const _p$20 = "Direct-drive elbow joint";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const v_elbow = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_upper, _p$20, _p$21, 0, v_upper_length]);
    const _tmp$4 = v_group.val;
    const _p$22 = "SCARA wrist tilt housing";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const v_wrist = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_elbow, _p$22, _p$23, 0, v_lower_length]);
    const _tmp$5 = v_group.val;
    const _p$24 = "SCARA chuck attachment datum";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
    const v_datum = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_wrist, _p$24, _p$25, 0, 0]);
    const _tmp$6 = v_box.val;
    const _p$26 = "frame";
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shoulder, _p$26, 0.15, 0, _p$27, 0.205, 0.61, 0.49]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.268);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.043]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$2) {
        const item_97445 = _bind$3[_];
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.211);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.211]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$8 = 0;
        while (true) {
          const _$2 = _tmp$8;
          if (_$2 < _bind$5) {
            const item_97481 = _bind$6[_$2];
            const _tmp$9 = v_disk.val;
            const _p$30 = "metal";
            const _p$31 = "x";
            const _p$32 = "pin";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_shoulder, _p$30, 0.039, item_97481, item_97445, 0.048, 0.045, _p$31, _p$32]);
            _tmp$8 = _$2 + 1 | 0;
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
    const _tmp$8 = v_disk.val;
    const _p$29 = "edge";
    const _p$30 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shoulder, _p$29, 0.05, 0, 0, 0.516, 0.15, _p$30]);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_upper, v_upper_length]), _M0FP36vectie14moontown_2dweb6bridge4list([v_elbow, v_lower_length])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$5) {
        const item_97616 = _bind$6[_];
        const v_joint = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_97616, "0");
        const v_length = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_97616, "1");
        const _tmp$10 = v_disk.val;
        const _p$31 = "metal";
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.01);
        const _p$33 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_joint, _p$31, _p$32, 0, 0, 0.456, 0.194, _p$33]);
        const _tmp$11 = v_disk.val;
        const _p$34 = "edge";
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.122);
        const _p$36 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_joint, _p$34, _p$35, 0, 0, 0.3, 0.047, _p$36]);
        const _tmp$12 = v_disk.val;
        const _p$37 = "rail";
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
        const _p$39 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_joint, _p$37, _p$38, 0, 0, 0.157, 0.041, _p$39]);
        const _tmp$13 = v_box.val;
        const _p$40 = "edge";
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.94);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_joint, _p$40, _p$41, 0, _p$42, 0.145, 0.251, _p$43]);
        const _tmp$14 = v_box.val;
        const _p$44 = "metal";
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.107);
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.85);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_joint, _p$44, _p$45, 0, _p$46, 0.045, 0.161, _p$47]);
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) - _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.19, _p$48]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$15 = 0;
        while (true) {
          const _$2 = _tmp$15;
          if (_$2 < _bind$8) {
            const item_97965 = _bind$9[_$2];
            const _tmp$16 = v_disk.val;
            const _p$49 = "frame";
            const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.138);
            const _p$51 = "x";
            const _p$52 = "pin";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_joint, _p$49, _p$50, 0, item_97965, 0.034, 0.02, _p$51, _p$52]);
            _tmp$15 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = v_disk.val;
    const _p$31 = "frame";
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.061);
    const _p$33 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_wrist, _p$31, _p$32, 0, 0, 0.42, 0.19, _p$33]);
    const _tmp$11 = v_disk.val;
    const _p$34 = "metal";
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.222);
    const _p$36 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_wrist, _p$34, _p$35, 0, 0, 0.35, 0.169, _p$36]);
    const _tmp$12 = v_disk.val;
    const _p$37 = "rail";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.359);
    const _p$39 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_wrist, _p$37, _p$38, 0, 0, 0.255, 0.115, _p$39]);
    const _tmp$13 = v_disk.val;
    const _p$40 = "metal";
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _p$42 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_wrist, _p$40, _p$41, 0, 0, 0.281, 0.062, _p$42]);
    const _p$43 = (v_target) => {
      const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shoulder, "position"), "y"));
      v_y.val = _p$44;
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shoulder, "position"), "z"));
      v_z.val = _p$45;
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_y.val);
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val);
      const v_d_squared = _M0FP36vectie14moontown_2dweb6bridge3add(_p$46, _p$47);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d_squared) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_upper_length, 2]));
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_lower_length, 2]));
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$49);
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_upper_length);
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$50) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lower_length);
      const _p$52 = _tmp$16 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$51);
      const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "acos", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "clamp", [_p$52, _p$53, 1])]));
      const v_bend = _p$54;
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "atan2", [v_y.val, v_z.val]));
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lower_length) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_bend]));
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lower_length) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_bend]));
      const _p$57 = _tmp$17 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "atan2", [_p$55, _M0FP36vectie14moontown_2dweb6bridge3add(v_upper_length, _p$56)]));
      const v_lift = _p$57;
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper, "rotation");
      const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "x", _p$58);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_elbow, "rotation");
      const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_bend);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "x", _p$59);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_wrist, "rotation"), "x", _M0FP36vectie14moontown_2dweb6bridge3add(v_lift, v_bend));
      return v_datum;
    };
    return _p$43;
  };
  v_implant_scan_arm.val = _p$16;
  const _p$17 = (v_parent, v_y, v_z) => {
    const _tmp = v_group.val;
    const _p$18 = "Quadrupole doublet between analyzer and scanner";
    const v_body = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$18, 0.031, v_y, v_z]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.02, 0.121]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_98897 = _bind$3[_];
        const _tmp$3 = v_group.val;
        const _p$19 = "Four-pole matching lens";
        const v_lens = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_body, _p$19, item_98897]);
        const _tmp$4 = v_group.val;
        const _p$20 = "Quadrupole yoke ring";
        const v_yoke = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_lens, _p$20]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_yoke, "rotation");
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "z", _p$21);
        const _tmp$6 = v_arc.val;
        const _p$22 = "edge";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_yoke, _p$22, 0, 0, 0, 0.203, 0.06, 0, v_tau.val, 0.062]);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(3) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$25) / _M0FP36vectie14moontown_2dweb6bridge6number(4);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0, _p$23, _p$24, _p$26]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$7 = 0;
        while (true) {
          const _$2 = _tmp$7;
          if (_$2 < _bind$5) {
            const item_99126 = _bind$6[_$2];
            const _tmp$8 = v_group.val;
            const _p$27 = "Magnetic yoke pole";
            const v_pole = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_lens, _p$27]);
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pole, "rotation"), "x", item_99126);
            const _tmp$9 = v_box.val;
            const _p$28 = "metal";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_pole, _p$28, 0, 0.201, 0, 0.081, 0.083, 0.095]);
            const _tmp$10 = v_box.val;
            const _p$29 = "copper";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_pole, _p$29, 0, 0.226, 0, 0.087, 0.062, 0.141]);
            _tmp$7 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_implant_matching_lenses.val = _p$17;
  const _p$18 = (v_terminal, v_end_y) => {
    const _tmp = v_group.val;
    const _p$19 = "Sectioned process beam tunnel";
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.267);
    const v_tunnel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_terminal, _p$19, _p$20, v_end_y, 0]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.84);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 0.84]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_99637 = _bind$3[_];
        const _tmp$3 = v_box.val;
        const _p$22 = "edge";
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.022);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.057);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_tunnel, _p$22, _p$23, _p$24, item_99637, 0.323, 0.279, 0.066]);
        const _tmp$4 = v_box.val;
        const _p$25 = "metal";
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.006);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_tunnel, _p$25, _p$26, 0.091, item_99637, 0.355, 0.082, 0.153]);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.13]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$5) {
            const item_99777 = _bind$6[_$2];
            const _tmp$6 = v_disk.val;
            const _p$28 = "rail";
            const _p$29 = "y";
            const _p$30 = "pin";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_tunnel, _p$28, item_99777, 0.142, item_99637, 0.049, 0.041, _p$29, _p$30]);
            _tmp$5 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = v_rectangle.val;
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.181);
    const v_floor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$22, 0.119, 0.835]);
    const _tmp$4 = v_bore.val;
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_floor, _p$23, 0, 0.075]);
    const _tmp$5 = v_horizontal_plate.val;
    const _p$24 = "Beam tunnel floor with electron flood aperture";
    const _p$25 = "metal";
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.195);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_tunnel, _p$24, _p$25, v_floor, _p$26, 0.052, 16]);
    const _tmp$6 = v_group.val;
    const _p$27 = "Shielded electron flood assembly";
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.373);
    const v_flood = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_tunnel, _p$27, _p$28, _p$29, 0]);
    const _tmp$7 = v_arc.val;
    const _p$30 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_flood, _p$30, 0, 0, 0, 0.088, 0.32, 0, v_tau.val, 0.072]);
    const _tmp$8 = v_arc.val;
    const _p$31 = "ceramic";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_flood, _p$31, 0, 0.131, 0, 0.075, 0.057, 0, v_tau.val, 0.0315]);
    const _tmp$9 = v_arc.val;
    const _p$32 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_flood, _p$32, 0, 0.159, 0, 0.075, 0.038, 0, v_tau.val, 0.0725]);
    const _tmp$10 = v_disk.val;
    const _p$33 = "metal";
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    const _p$35 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_flood, _p$33, 0, _p$34, 0.087, 0.141, 0.2, _p$35]);
    const _tmp$11 = v_tube.val;
    const _p$36 = "orange";
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$37, 0.196]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$38, 0.27]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40, 0.37]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_flood, _p$36, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$12, _tmp$13, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42, 0.45])]), 0.027]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_implant_beam_tunnel.val = _p$18;
  const _p$19 = () => {
    const _tmp = v_group.val;
    const _p$20 = "IM-09 · Ion implantation";
    const v_root = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_M0FP36vectie14moontown_2dweb6bridge11null__value, _p$20]);
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_cover.val, [v_root]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_base.val, [v_root, 7.7, 4]);
    const _tmp$2 = v_box.val;
    const _p$21 = "frame";
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.17);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.382);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$21, _p$22, 0.26, _p$23, 2.64, 0.26, 0.84]);
    const _tmp$3 = v_box.val;
    const _p$24 = "rail";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.17);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.382);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_root, _p$24, _p$25, 0.41, _p$26, 2.54, 0.078, 0.84]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.28);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_100657 = _bind$3[_];
        const _tmp$5 = v_disk.val;
        const _p$29 = "rubber";
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.62);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_root, _p$29, item_100657, 0.1, _p$30, 0.34, 0.17]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_beam_y = 1.88;
    const v_beam_z = 0.45;
    const v_analyzer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_analyzer.val, [v_root, v_beam_y, v_beam_z]);
    const _tmp$5 = v_group.val;
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([v_root]);
    const _p$29 = "Source and extraction stack";
    const v_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([_p$29]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_analyzer, "sourceAt"), "toArray", [])]));
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_source, "rotation");
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_analyzer, "turn"));
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "y", _p$30);
    const _tmp$8 = v_cabinet.val;
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.02);
    const _p$33 = "orange";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_source, _p$31, _p$32, 0, 1.05, 0.83, 0.95, _p$33]);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 0.32]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$5) {
        const item_101000 = _bind$6[_];
        const _tmp$10 = v_box.val;
        const _p$35 = "rail";
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_source, _p$35, _p$36, _p$37, item_101000, 0.64, 0.3, 0.11]);
        const _tmp$11 = v_box.val;
        const _p$38 = "metal";
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.62);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_source, _p$38, _p$39, _p$40, item_101000, 0.74, 0.09, 0.2]);
        const _tmp$12 = v_mounts.val;
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.03]);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([item_101000]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_source, _tmp$13, _tmp$14, _p$42]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_ion_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ion_source_cutaway.val, [v_source]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_matching_lenses.val, [v_root, v_beam_y, v_beam_z]);
    const v_scan = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_scanner.val, [v_root, v_beam_y, v_beam_z]);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_beam_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.235);
    const v_end_y = _p$35;
    const _tmp$10 = v_group.val;
    const _p$36 = "Deceleration gap and angular energy filter";
    const v_energy_filter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_root, _p$36, 2.41, v_beam_y, v_beam_z]);
    const _tmp$11 = v_group.val;
    const _p$37 = "Upper angular filter electrode";
    const v_upper_filter = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_energy_filter, _p$37]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.172);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.096);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, _p$39]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$8) {
        const item_101512 = _bind$9[_];
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 1]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$13 = 0;
        while (true) {
          const _$2 = _tmp$13;
          if (_$2 < _bind$11) {
            const item_101549 = _bind$12[_$2];
            const _tmp$14 = v_box.val;
            const _p$41 = "ceramic";
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(item_101549) * _M0FP36vectie14moontown_2dweb6bridge6number(0.105);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_energy_filter, _p$41, item_101512, _p$42, 0, 0.03, 0.062, 1.66]);
            const _tmp$15 = v_box.val;
            const _p$43 = "steel";
            const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(item_101549) * _M0FP36vectie14moontown_2dweb6bridge6number(0.156);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_energy_filter, _p$43, item_101512, _p$44, 0, 0.037, 0.042, 1.74]);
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
    const _tmp$13 = v_box.val;
    const _p$40 = "copper";
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.215);
    const v_lower_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_energy_filter, _p$40, 0.032, _p$41, 0, 0.249, 0.038, 1.65]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lower_plate, "rotation");
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "z", _p$42);
    const _tmp$15 = v_box.val;
    const _p$43 = "copper";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_upper_filter, _p$43, 0.032, 0.072, 0, 0.249, 0.038, 1.65]), "rotation");
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "z", _p$44);
    const _tmp$17 = v_box.val;
    const _p$45 = "rubber";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_energy_filter, _p$45, 0.177, 0.029, 0, 0.072, 0.137, 1.65]);
    const _p$46 = "Undeflected neutral catcher";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$18, "name", _p$46);
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.859);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$47, 0.859]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$19 = 0;
    while (true) {
      const _ = _tmp$19;
      if (_ < _bind$11) {
        const item_101993 = _bind$12[_];
        const _tmp$20 = v_box.val;
        const _p$48 = "rail";
        const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.064);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_energy_filter, _p$48, 0.004, _p$49, item_101993, 0.37, 0.51, 0.077]);
        _tmp$19 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$20 = v_beam_line.val;
    const _p$48 = "Neutral path through deceleration gap";
    const _p$49 = "orange";
    const _tmp$21 = v_point.val;
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.202);
    const v_rejected_neutral = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_energy_filter, _p$48, _p$49, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_p$50, 0, 0]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [0.141, 0, 0])]), 0.85]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_rejected_neutral, "frustumCulled", false);
    const v_neutral_positions = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rejected_neutral, "geometry"), "attributes"), "position");
    const _tmp$22 = v_mesh.val;
    const _p$51 = "dot";
    const _p$52 = "orange";
    const v_neutral = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_energy_filter, _p$51, _p$52, 0, 0, 0, 0.052, 0.052, 0.052]);
    const _p$53 = "Undeflected neutral witness";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_neutral, "name", _p$53);
    const v_vacuum = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pump.val, [v_root, 0.96, 0.99, 0.46, 0.66]);
    const _tmp$23 = v_tube.val;
    const _p$54 = "metal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_root, _p$54, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.97, 0.98, 0.47]), _M0FP36vectie14moontown_2dweb6bridge4list([0.97, 1.14, 0.47]), _M0FP36vectie14moontown_2dweb6bridge4list([0.62, 1.32, 0.47]), _M0FP36vectie14moontown_2dweb6bridge4list([0.6, 1.57, 0.44])]), 0.086]);
    const _tmp$24 = v_tube.val;
    const _p$55 = "blue";
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([1.15, 0.76, 0.58]);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([1.55, 0.64, 0.14]);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([1.84, 0.62, _p$56]);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.39);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_root, _p$55, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _tmp$26, _tmp$27, _M0FP36vectie14moontown_2dweb6bridge4list([2.21, 0.65, _p$57])]), 0.056]);
    const _tmp$28 = v_group.val;
    const _p$58 = "Wafer end station";
    const v_terminal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_root, _p$58, 2.9, 0, 0.45]);
    const _tmp$29 = v_cabinet.val;
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.23);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_root, 2.65, 1, _p$59, 1.08, 1.1, 0.84]);
    const _tmp$30 = v_box.val;
    const _p$60 = "edge";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_terminal, _p$60, 0, 0.89, 0, 1.4, 0.83, 1.92]);
    const _tmp$31 = v_box.val;
    const _p$61 = "rail";
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.9);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_terminal, _p$61, 0.86, 1.73, _p$62, 0.17, 1.72, 0.36]);
    const _tmp$32 = v_group.val;
    const _p$63 = "Linear wafer stage";
    const v_carriage = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_terminal, _p$63, 0.05, v_end_y, 0]);
    const _tmp$33 = v_disk.val;
    const _p$64 = "edge";
    const _p$65 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_carriage, _p$64, 0, 0, 0, 1.23, 0.26, _p$65]);
    const _tmp$34 = v_wafer.val;
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
    const _p$67 = "x";
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_carriage, _p$66, 0, 0, 1.15, _p$67]);
    const _p$68 = "Implant wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "name", _p$68);
    const v_surface = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "children"), _M0FP36vectie14moontown_2dweb6bridge4text(1));
    const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "position"), "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_surface, "position"), "y"));
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$69);
    const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_surface, "scale"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$71 = _tmp$35 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$70);
    const v_wafer_face_x = _p$71;
    const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_surface, "scale"), "x")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_wafer_radius = _p$72;
    const v_loading = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_transfer.val, [v_terminal, v_end_y, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_carriage, "position"), "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "position"), "x"))]);
    const v_angle_monitor = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_angle_monitor.val, [v_terminal, v_end_y]);
    const v_dose_map = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_dose_map.val, [v_sample]);
    const v_scan_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_scan_arm.val, [v_terminal, v_end_y]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_scan_arm, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_carriage, "position")]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_beam_tunnel.val, [v_terminal, v_end_y]);
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const v_cup_x = _p$73;
    const v_cup_offset = 0.71;
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$74, 1]);
    const _p$75 = (v_side) => {
      const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(v_cup_offset);
      const v_z = _p$76;
      const _tmp$37 = v_group.val;
      let _tmp$38;
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$77)) {
        const _p$78 = "Negative-side Faraday cup";
        _tmp$38 = _p$78;
      } else {
        const _p$78 = "Positive-side Faraday cup";
        _tmp$38 = _p$78;
      }
      const v_cup = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_terminal, _tmp$38, v_cup_x, v_end_y, v_z]);
      const _tmp$39 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cup, "rotation");
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "z", _p$78);
      const _tmp$40 = v_disk.val;
      const _p$79 = "edge";
      const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_cup, _p$79, 0, _p$80, 0, 0.21, 0.1]);
      const _tmp$41 = v_arc.val;
      const _p$81 = "ceramic";
      const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.004);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_cup, _p$81, 0, _p$82, 0, 0.083, 0.08, 0, v_tau.val, 0.034]);
      const _tmp$42 = v_arc.val;
      const _p$83 = "metal";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_cup, _p$83, 0, 0.043, 0, 0.083, 0.037, 0, v_tau.val, 0.036]);
      const _tmp$43 = v_disk.val;
      const _p$84 = "copper";
      const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
      const v_collector = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_cup, _p$84, 0, _p$85, 0, 0.155, 0.02]);
      const _p$86 = "Faraday collector electrode";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_collector, "name", _p$86);
      const _tmp$44 = v_disk.val;
      const _p$87 = "lime";
      const _p$88 = "y";
      const _p$89 = "pin";
      const v_hit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_cup, _p$87, 0, 0.016, 0, 0.087, 0.018, _p$88, _p$89]);
      let _tmp$45;
      const _p$90 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$90)) {
        const _p$91 = "Negative side current sample";
        _tmp$45 = _p$91;
      } else {
        const _p$91 = "Positive side current sample";
        _tmp$45 = _p$91;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_hit, "name", _tmp$45);
      const _tmp$46 = v_tube.val;
      const _p$91 = "copper";
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_cup_x, 0.1), v_end_y, v_z]);
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
      const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4list([0.03, _p$92, v_z]);
      const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge4list([0.38, 1.36, v_z]);
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(0.71);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_terminal, _p$91, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$47, _tmp$48, _tmp$49, _M0FP36vectie14moontown_2dweb6bridge4list([0.43, 1.13, _p$93])]), 0.033]);
      return v_hit;
    };
    const v_dose_cups = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$36, "map", [_p$75]);
    const v_dump_x = 0.4;
    const _tmp$37 = v_box.val;
    const _p$76 = "rubber";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_terminal, _p$76, _M0FP36vectie14moontown_2dweb6bridge3add(v_dump_x, 0.08), v_end_y, 0, 0.17, 0.33, 1.72]);
    const _tmp$38 = v_box.val;
    const _p$77 = "ceramic";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_terminal, _p$77, v_dump_x, v_end_y, 0, 0.048, 0.16, 1.58]);
    const _tmp$39 = v_disk.val;
    const _p$78 = "lime";
    const _p$79 = "x";
    const _p$80 = "pin";
    const v_wafer_hit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_terminal, _p$78, 0, v_end_y, 0, 0.061, 0.012, _p$79, _p$80]);
    const _p$81 = "Wafer scan spot";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer_hit, "name", _p$81);
    const v_scan_path = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferGeometry"), []);
    const v_scan_positions = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferAttribute"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb6bridge6global("Float32Array"), [126]), 3]);
    const _p$82 = "position";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_scan_path, "setAttribute", [_p$82, v_scan_positions]);
    const v_scan_trace = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Line"), [v_scan_path, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: _M0FP36vectie14moontown_2dweb18equipment__support8required(v_palette.val, "lime") }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.65 }], 3))])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_scan_trace, "frustumCulled", false);
    const _p$83 = "Terminal scan beam";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_scan_trace, "name", _p$83);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_terminal, "add", [v_scan_trace]);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 14 }], 1));
    const _p$84 = () => {
      const _tmp$42 = v_mesh.val;
      const _p$85 = "dot";
      const _p$86 = "lime";
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_terminal, _p$85, _p$86, 0, 0, 0, 0.041, 0.041, 0.041]);
    };
    const v_moving_beam = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "from", [_tmp$41, _p$84]);
    const _tmp$42 = v_tube.val;
    const _p$85 = "orange";
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([0.49, 1.38, _p$86]);
    const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.72);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([0.57, 1.14, _p$87]);
    const _p$88 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([0.2, 0.67, _p$88]);
    const _p$89 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    const _p$90 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.22);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_terminal, _p$85, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$43, _tmp$44, _tmp$45, _M0FP36vectie14moontown_2dweb6bridge4list([_p$89, 0.69, _p$90])]), 0.064]);
    const _tmp$46 = { _0: "root", _1: v_root };
    const _tmp$47 = { _0: "shell", _1: v_shell };
    const object_105365 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$49 = v_focus.val;
    const _p$91 = "间接加热阴极与离子引出";
    const _p$92 = "灯丝在弧腔外加热阴极。电子在阴极与反射极之间运动，离子从侧缝经过引出、抑制和接地极。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "assign", [object_105365, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$91, _p$92, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_analyzer, "sourceAt"), "x"), 0.1), v_beam_y, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_analyzer, "sourceAt"), "z"), 0.07)])]);
    const _tmp$50 = v_point.val;
    const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.67);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_105365, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [1.88, 2.56, _p$93]));
    const object_105553 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$52 = v_focus.val;
    const _p$94 = "110° 分析磁铁与解析狭缝";
    const _p$95 = "不同轨迹随弯道分开。绿色束流通过中心狭缝，橙色轨迹碰到两侧石墨挡片。";
    const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.02);
    const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "assign", [object_105553, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_p$94, _p$95, _p$96, v_beam_y, _p$97])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_105553, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [0.48, 3.24, 3.68]));
    const object_105695 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$54 = v_focus.val;
    const _p$98 = "四极聚焦、扫描与平行校正";
    const _p$99 = "两组四极镜先整形束斑。扫描磁铁把束流扫成扇形，之后的两段磁铁以相反方向偏转，使束流平行出射。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$53, "assign", [object_105695, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_p$98, _p$99, 1.05, v_beam_y, 0.48])]);
    const _tmp$55 = v_point.val;
    const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_105695, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_p$100, 2.98, 3.7]));
    const object_105846 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$57 = v_focus.val;
    const _p$101 = "双连杆承片台与剂量监测";
    const _p$102 = "合格束流经屏蔽束道进入终端。双连杆带动晶圆上下扫描并保持片面朝向束流，两侧法拉第杯在片外取样。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$56, "assign", [object_105846, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_p$101, _p$102, 2.59, v_end_y, 0.45])]);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_105846, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [4.21, 3, 5.15]));
    const object_106003 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$59 = v_focus.val;
    const _p$103 = "全束线与末端能量筛选";
    const _p$104 = "从离子源追踪到选质狭缝、两级校正和能量筛选。绿色束流向下偏转，橙色直行中性粒子被挡住。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "assign", [object_106003, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [_p$103, _p$104, 0.12, v_beam_y, 0.11])]);
    const _tmp$60 = v_point.val;
    const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_106003, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [_p$105, 5.1, 7.59]));
    const object_106147 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$62 = v_focus.val;
    const _p$106 = "终端传片、落座与退叉";
    const _p$107 = "狭缝阀打开后托叉沿导向送片。片面与终端基准合拢后，托叉撤回，离开前关阀。";
    const _p$108 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$61, "assign", [object_106147, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [_p$106, _p$107, 2.79, 1.45, _p$108])]);
    const _tmp$63 = v_point.val;
    const _p$109 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_106147, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$109, 3.6, 4.2]));
    const object_106284 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$65 = v_focus.val;
    const _p$110 = "纵向束角与双狭缝";
    const _p$111 = "转动两道窄缝，比较收集极前的束线方向与纵向基准。量规位置为模拟值。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$64, "assign", [object_106284, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [_p$110, _p$111, 2.64, v_end_y, 0.45])]);
    const _tmp$66 = v_point.val;
    const _p$112 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.8);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_106284, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [_p$112, 2.6, 3.8]));
    const object_106415 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    const _tmp$67 = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
    const _tmp$68 = v_focus.val;
    const _p$113 = "九点剂量轮廓";
    const _p$114 = "按三条扫描带读出各点的归一化注入剂量。亮度表示模拟剂量。";
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$67, "assign", [object_106415, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$68, [_p$113, _p$114, 2.75, v_end_y, 0.45])]);
    const _tmp$69 = v_point.val;
    const _p$115 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.5);
    _M0FP36vectie14moontown_2dweb6bridge3put(object_106415, "view", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [_p$115, 2.25, 4.2]));
    const _tmp$70 = { _0: "assemblies", _1: _M0FP36vectie14moontown_2dweb6bridge4list([object_105365, object_105553, object_105695, object_105846, object_106003, object_106147, object_106284, object_106415]) };
    const _p$116 = (v_index, v_mode, v_phase) => {
      const v_t = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_live.val, [v_mode, v_phase]);
      const v_gap = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_apart.val, [v_mode, v_phase]);
      const _p$117 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 4);
      const v_whole = _p$117;
      const _p$118 = "run";
      const _p$119 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$118);
      const v_beam_on = _p$119;
      const _p$120 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 5);
      const v_handling = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$120, () => {
        const _p$121 = "shell";
        const _p$122 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$121);
        return _p$122;
      });
      const _p$121 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 6);
      const v_angular = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$121, () => {
        const _p$122 = "shell";
        const _p$123 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$122);
        return _p$123;
      });
      const _p$122 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 7);
      const v_dose = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$122, () => {
        const _p$123 = "shell";
        const _p$124 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$123);
        return _p$124;
      });
      const v_vertical_test = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_angular, () => v_beam_on);
      const v_dose_test = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_dose, () => v_beam_on);
      const group_106954 = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dose_map, [v_t, v_dose_test, _M0FP36vectie14moontown_2dweb6bridge5truth(v_dose) ? v_gap : 0, v_dose]);
      const v_dose_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_106954, "0");
      const v_dose_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_106954, "1");
      let _tmp$71;
      const _p$123 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$123)) {
        _tmp$71 = v_t;
      } else {
        _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge5truth(v_whole) ? 0.55 : 0;
      }
      const _tmp$72 = _tmp$71;
      let _tmp$73;
      const _p$124 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$124)) {
        _tmp$73 = v_gap;
      } else {
        _tmp$73 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ion_source, [_tmp$72, _tmp$73, _M0FP36vectie14moontown_2dweb6bridge9and__then(v_beam_on, () => {
        const _p$125 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$125, () => v_whole);
      })]);
      let _tmp$74;
      const _p$125 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$125, () => v_whole))) {
        _tmp$74 = v_t;
      } else {
        _tmp$74 = 0;
      }
      const _tmp$75 = _tmp$74;
      let _tmp$76;
      const _p$126 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$126)) {
        _tmp$76 = v_gap;
      } else {
        _tmp$76 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_analyzer, "animate", [_tmp$75, _tmp$76, _M0FP36vectie14moontown_2dweb6bridge9and__then(v_beam_on, () => {
        const _p$127 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 1);
        return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$127, () => v_whole);
      })]);
      const _tmp$77 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_vacuum, "rotation");
      let _tmp$78;
      const _p$127 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$127)) {
        const _p$128 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
        const _p$129 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$128) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        _tmp$78 = _p$129;
      } else {
        _tmp$78 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$77, "y", _tmp$78);
      let v_scan_height;
      const _p$128 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 3);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$128, () => v_whole))) {
        const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
        const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$129 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
        const _p$130 = _tmp$79 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$80, "sin", [_p$129]));
        const _p$131 = _M0FP36vectie14moontown_2dweb6bridge6number(0.62) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        v_scan_height = _M0FP36vectie14moontown_2dweb6bridge3add(_p$130, _p$131);
      } else {
        v_scan_height = 0;
      }
      const _tmp$79 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_carriage, "position");
      let _tmp$80;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_dose_test)) {
        const _p$129 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_dose_y);
        _tmp$80 = _p$129;
      } else {
        _tmp$80 = v_scan_height;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$79, "y", _M0FP36vectie14moontown_2dweb6bridge3add(v_end_y, _tmp$80));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_scan_arm, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_carriage, "position")]);
      const _tmp$81 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "position");
      const _p$129 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.155);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$81, "set", [_p$129, 0, 0]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_loading, [v_t, _M0FP36vectie14moontown_2dweb6bridge5truth(v_handling) ? v_gap : 0, v_handling, v_sample]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_angle_monitor, [v_t, v_vertical_test, _M0FP36vectie14moontown_2dweb6bridge5truth(v_angular) ? v_gap : 0, v_angular]);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_dose_cups);
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$82 = 0;
      while (true) {
        const _ = _tmp$82;
        if (_ < _bind$14) {
          const item_107607 = _bind$15[_];
          const _tmp$83 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_107607, "parent"), "position");
          const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6number(v_cup_x);
          let _tmp$85;
          const _p$130 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 3);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$130)) {
            const _p$131 = _M0FP36vectie14moontown_2dweb6bridge6number(0.32) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
            _tmp$85 = _p$131;
          } else {
            _tmp$85 = 0;
          }
          const _p$131 = _tmp$84 - _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$85);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$83, "x", _p$131);
          _tmp$82 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$130 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 3);
      const v_scanning = _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$130, () => v_whole), () => v_beam_on), () => v_vertical_test), () => v_dose_test);
      const _p$131 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
      const v_show_scan = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$131, () => v_beam_on);
      let _tmp$83;
      const _p$132 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$132)) {
        _tmp$83 = v_gap;
      } else {
        _tmp$83 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_scan, [_tmp$83, _M0FP36vectie14moontown_2dweb6bridge11alternative(v_show_scan, () => _M0FP36vectie14moontown_2dweb6bridge9and__then(v_whole, () => v_beam_on))]);
      let v_lateral;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vertical_test)) {
        v_lateral = 0;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_dose_test)) {
          v_lateral = v_dose_z;
        } else {
          const _p$133 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_cup_offset);
          const _tmp$84 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$133);
          const _tmp$85 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$134 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(v_tau.val);
          const _p$135 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$134) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
          const _p$136 = _tmp$84 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$85, "cos", [_p$135]));
          v_lateral = _p$136;
        }
      }
      const _tmp$84 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_upper_filter, "position");
      let _tmp$85;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_whole)) {
        const _p$133 = _M0FP36vectie14moontown_2dweb6bridge6number(0.48) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
        _tmp$85 = _p$133;
      } else {
        _tmp$85 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$84, "y", _tmp$85);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_rejected_neutral, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_neutral, "visible", v_scanning));
      const v_neutral_z = _M0FP36vectie14moontown_2dweb6bridge5truth(v_scanning) ? v_lateral : 0;
      _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__set__z(v_neutral_positions, "setZ", [0, v_neutral_z]);
      _M0FP36vectie14moontown_2dweb17equipment__shapes16dispatch__set__z(v_neutral_positions, "setZ", [1, v_neutral_z]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_neutral_positions, "needsUpdate", true);
      const _tmp$86 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_neutral, "position");
      let _tmp$87;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_scanning)) {
        const _p$133 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.202);
        const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6number(0.343);
        const _p$134 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
        const _p$135 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_p$134), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        const _p$136 = _tmp$88 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$135);
        _tmp$87 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$133, _p$136);
      } else {
        _tmp$87 = 0;
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$86, "set", [_tmp$87, 0, v_neutral_z]);
      const _p$133 = (v_x) => {
        const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_beam_y);
        const _p$134 = _M0FP36vectie14moontown_2dweb6bridge6number(0.235) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_step.val, [v_x, 2.32, 2.55]));
        const _p$135 = _tmp$88 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$134);
        return _p$135;
      };
      const v_y_at = _p$133;
      const _p$134 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_carriage, "position"), "y"));
      const v_relative_y = _p$134;
      const _p$135 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_relative_y, v_lateral]), v_wafer_radius, "<=");
      const v_hits_wafer = _p$135;
      const _tmp$88 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$136 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_lateral])) - _M0FP36vectie14moontown_2dweb6bridge6number(v_cup_offset);
      const _p$137 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$88, "abs", [_p$136]), 0.08, "<");
      const v_hits_cup = _p$137;
      let v_end_x;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_vertical_test)) {
        const _p$138 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.215);
        v_end_x = _p$138;
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_hits_cup)) {
          v_end_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_cup_x, 0.04);
        } else {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_hits_wafer)) {
            v_end_x = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_carriage, "position"), "x"), v_wafer_face_x);
          } else {
            const _p$138 = _M0FP36vectie14moontown_2dweb6bridge6number(v_dump_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.025);
            v_end_x = _p$138;
          }
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wafer_hit, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_scanning, () => v_hits_wafer), () => {
        const _p$138 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_vertical_test);
        return _p$138;
      }));
      const _tmp$89 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer_hit, "position");
      const _p$138 = _M0FP36vectie14moontown_2dweb6bridge6number(v_end_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.013);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$89, "set", [_p$138, v_end_y, v_lateral]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dose_cups, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_scanning, () => v_hits_cup), () => {
        const _p$139 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_lateral, 0, "<");
        return _p$139;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dose_cups, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_scanning, () => v_hits_cup), () => {
        const _p$139 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_lateral, 0, ">");
        return _p$139;
      }));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_scan_trace, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(v_scanning, () => v_show_scan));
      const _p$139 = _M0FP36vectie14moontown_2dweb6bridge6number(0.25) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_terminal, "position"), "x"));
      const v_start_x = _p$139;
      let v_finish_x;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_show_scan)) {
        const _p$140 = _M0FP36vectie14moontown_2dweb6bridge6number(2.48) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_terminal, "position"), "x"));
        v_finish_x = _p$140;
      } else {
        v_finish_x = v_end_x;
      }
      let v_i = 0;
      let first_109094 = true;
      while (true) {
        if (first_109094) {
          first_109094 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$140 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_scan_positions, "count"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$140)) {
          break;
        }
        const _tmp$90 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _tmp$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i);
        const _p$141 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_scan_positions, "count")) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$142 = _tmp$91 / _M0FP36vectie14moontown_2dweb6bridge6number(_p$141);
        const v_x = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$90, "lerp", [v_start_x, v_finish_x, _p$142]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_scan_positions, "setXYZ", [v_i, v_x, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_y_at, [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_terminal, "position"), "x"))]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_scan_offset.val, [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_terminal, "position"), "x")), v_lateral])]);
        continue;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_scan_positions, "needsUpdate", true);
      const _p$140 = (v_dot, v_i$2) => {
        const _tmp$90 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils");
        const _p$141 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(2.4);
        const _p$142 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_moving_beam, "length"));
        const _p$143 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$141, _p$142)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
        const v_x = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$90, "lerp", [v_start_x, v_finish_x, _p$143]);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", _M0FP36vectie14moontown_2dweb18equipment__support8required(v_scan_trace, "visible"));
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [v_x, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_y_at, [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_terminal, "position"), "x"))]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_implant_scan_offset.val, [_M0FP36vectie14moontown_2dweb6bridge3add(v_x, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_terminal, "position"), "x")), v_lateral])]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_moving_beam, "forEach", [_p$140]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$46, _tmp$47, _tmp$70, { _0: "animate", _1: _p$116 }], 4));
  };
  v_make_implant.val = _p$19;
  const _p$20 = (v_id) => {
    const _p$21 = "DP-02";
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$21);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_deposition.val, []);
    }
    const _p$23 = "ET-04";
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$23);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_etch.val, []);
    }
    const _p$25 = "IM-09";
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_id, _p$25);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_implant.val, []);
    }
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("RangeError");
    const _p$27 = "Unknown vacuum-tool workshop ";
    return _M0FP36vectie14moontown_2dweb6bridge12throw__error(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge3add(_p$27, v_id)]));
  };
  v_build_cutaway.val = _p$20;
  const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
  v_tau.val = _p$21;
  v_palette.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "shell", _1: 15001306 }, { _0: "glass", _1: 9418939 }, { _0: "enamel", _1: 7574163 }, { _0: "frame", _1: 4084825 }, { _0: "rail", _1: 7771031 }, { _0: "metal", _1: 11386050 }, { _0: "edge", _1: 6651527 }, { _0: "rubber", _1: 3161163 }, { _0: "ceramic", _1: 15063485 }, { _0: "wafer", _1: 9350606 }, { _0: "copper", _1: 13533777 }, { _0: "orange", _1: 13202760 }, { _0: "olive", _1: 9083774 }, { _0: "teal", _1: 5672595 }, { _0: "lavender", _1: 9868990 }, { _0: "brass", _1: 14201960 }, { _0: "blue", _1: 4823504 }, { _0: "lime", _1: 7920565 }, { _0: "purple", _1: 11814865 }], 19));
  const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("Object");
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "entries", [v_palette.val]);
  const _p$22 = (arg_0) => {
    const v_key = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
    const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshStandardMaterial");
    const _tmp$4 = { _0: "color", _1: v_color };
    const _tmp$5 = { _0: "roughness", _1: 0.63 };
    let _tmp$6;
    const _p$23 = "metal";
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_key, _p$23);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$24)) {
      _tmp$6 = 0.33;
    } else {
      _tmp$6 = 0.14;
    }
    return _M0FP36vectie14moontown_2dweb6bridge4list([v_key, _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$4, _tmp$5, { _0: "metalness", _1: _tmp$6 }], 3))])]);
  };
  v_paint.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "fromEntries", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "map", [_p$22])]);
  v_geometry.val = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "box", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BoxGeometry"), []) }, { _0: "drum", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [0.5, 0.5, 1, 40]) }, { _0: "pin", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [0.5, 0.5, 1, 8]) }, { _0: "dot", _1: _M0FP36vectie14moontown_2dweb17equipment__shapes6sphere(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "SphereGeometry"), [0.5, 8, 6]) }], 4));
  _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [1, 0, 0]);
  _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [0, 1, 0]);
  const _p$23 = (v_x, v_y, v_z) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector3"), [v_x, v_y, v_z]);
  v_point.val = _p$23;
  const _p$24 = (v_t) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, 0, 1]);
  const v_ease = _p$24;
  const _p$25 = (v_t) => {
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
    return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "pow", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "sin", [_p$26]), 2]);
  };
  v_wave.val = _p$25;
  const _p$26 = (v_t, v_start, v_finish) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MathUtils"), "smoothstep", [v_t, v_start, v_finish]);
  v_step.val = _p$26;
  const _p$27 = (v_mode, v_phase) => {
    const _p$28 = "run";
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$28);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
      return v_phase;
    } else {
      return 0;
    }
  };
  v_live.val = _p$27;
  const _p$28 = (v_mode, v_phase) => {
    const _p$29 = "assemble";
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_mode, _p$29);
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$30)) {
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_ease, [v_phase]));
      return _p$31;
    } else {
      return 0;
    }
  };
  v_apart.val = _p$28;
  const _p$29 = (v_name, v_detail, v_x, v_y, v_z) => _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "name", _1: v_name }, { _0: "detail", _1: v_detail }, { _0: "target", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_point.val, [v_x, v_y, v_z]) }], 3));
  v_focus.val = _p$29;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildCutaway", _1: v_build_cutaway.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb30equipment__cutaway__vacuum__js10initialize({"Rend": townImport0});
export const buildCutaway = townModule["buildCutaway"];
