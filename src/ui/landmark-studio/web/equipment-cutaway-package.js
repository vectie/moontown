// Generated from src/ui/town-web/equipment_cutaway_package_js/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "./vendor/moonrend-v1.js"
import * as townImport1 from "./equipment-cutaway-package-rig.js"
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
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS299(curve, t) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(curve, "getPoint", [t]);
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(curve, u) {
  let lengths;
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(curve, "moonTownArcLengths")) {
    lengths = _M0FP36vectie14moontown_2dweb6bridge3get(curve, "moonTownArcLengths");
  } else {
    const table = $make_array_len_and_init(201, 0);
    let previous = _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS299(curve, 0);
    let _tmp = 1;
    let _tmp$2 = true;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const next = _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS299(curve, (i + 0) / (200 + 0));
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
  return _M0FP36vectie14moontown_2dweb17equipment__shapes6sampleN5pointS299(curve, (lo + 0 + part) / (200 + 0));
}
function _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(item, key, args) {
  if (_M0FP36vectie14moontown_2dweb17equipment__shapes3has(item, key)) {
    return _M0FP36vectie14moontown_2dweb6bridge4call(item, key, args);
  }
  const p = _M0FP36vectie14moontown_2dweb17equipment__shapes6sample(item, _M0FP36vectie14moontown_2dweb6bridge6number(0 >>> 0 < args.length ? args[0] : $oob()));
  return args.length > 1 ? _M0FP36vectie14moontown_2dweb6bridge4call(1 >>> 0 < args.length ? args[1] : $oob(), "copy", [p]) : p;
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
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS334(_env, key, data, width) {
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
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS334(_env, "position", self.positions, 3);
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS334(_env, "uv", self.uv, 2);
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
function _M0FP36vectie14moontown_2dweb18equipment__support8required(target, key) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key);
}
function _M0FP36vectie14moontown_2dweb31equipment__cutaway__package__js10initialize(bindings) {
  const v_dfd6363_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ad830_plus_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_ad830_plus_controller = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dfd_frame_handling = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dfd_rated_axes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_make_blade_changer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dfd_blade_changer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_die_tape = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_blade_radius = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_blade_face = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_blade_offset = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_spindle_spacing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_spindle_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dicing_spindle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_blade_setup = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dicing_chuck = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_frame_transfer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_groove_profiler = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_dicing = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_cutaway = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p = (v_parent, v_x) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$2 = "DFD6363 cabinet and operator face";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$2, v_x]);
    const v_scale = 2.86;
    const _p$3 = _M0FP36vectie14moontown_2dweb6bridge6number(1.2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    const v_width = _p$3;
    const _p$4 = _M0FP36vectie14moontown_2dweb6bridge6number(1.55) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    const v_depth = _p$4;
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(1.8) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    const v_roof = _p$5;
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_face = _p$6;
    const v_bottom = 0.08;
    const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.355);
    const v_deck = _p$7;
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_width);
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.205);
    const v_left = _M0FP36vectie14moontown_2dweb6bridge3add(_p$9, _p$10);
    const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.205);
    const v_right = _p$11;
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_side = _p$12;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$13 = "DFD6363 1200×1550×1800 body datum";
    const v_enclosure = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_shell, _p$13]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$14 = "white";
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_bottom, v_deck)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_face);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$16, 0.055);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck) - _M0FP36vectie14moontown_2dweb6bridge6number(v_bottom);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_enclosure, _p$14, 0, _p$15, _tmp$4, v_width, _p$17, 0.11]);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$18, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_956 = _bind$3[_];
        const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$19 = "white";
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(item_956) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_bottom, v_deck)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_face) - _M0FP36vectie14moontown_2dweb6bridge6number(0.055);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.493);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck) - _M0FP36vectie14moontown_2dweb6bridge6number(v_bottom);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_enclosure, _p$19, _p$21, _p$22, _p$23, _p$24, _p$25, 0.11]);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$26 = "steelDark";
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(item_956) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) * _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck) - _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$26, _p$28, _p$29, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.013), 0.14, 0.041, 0.021]);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$30 = "white";
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(item_956);
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) - _M0FP36vectie14moontown_2dweb6bridge6number(0.038);
        const _p$32 = _tmp$9 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_bottom, v_deck)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_deck) - _M0FP36vectie14moontown_2dweb6bridge6number(v_bottom);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_enclosure, _p$30, _p$32, _p$33, 0, 0.076, _p$34, v_depth]);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_depth);
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(0.395);
        const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) * _M0FP36vectie14moontown_2dweb6bridge6number(0.395);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, _p$37]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$5) {
            const item_1257 = _bind$6[_$2];
            const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$38 = "steelDark";
            const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(item_956) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
            const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) * _M0FP36vectie14moontown_2dweb6bridge6number(0.408);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_enclosure, _p$38, _p$40, 0.075, item_1257, 0.121, 0.15]);
            const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$41 = "charcoal";
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(item_956) * _M0FP36vectie14moontown_2dweb6bridge6number(v_width);
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$42) * _M0FP36vectie14moontown_2dweb6bridge6number(0.408);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_enclosure, _p$41, _p$43, 0.025, item_1257, 0.213, 0.05]);
            _tmp$10 = _$2 + 1 | 0;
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
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$19 = "white";
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) - _M0FP36vectie14moontown_2dweb6bridge6number(0.075);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_enclosure, _p$19, 0, _p$20, 0, v_width, 0.15, v_depth]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$21 = "white";
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_deck, v_roof)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_face);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$23, 0.045);
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) - _M0FP36vectie14moontown_2dweb6bridge6number(v_deck);
    const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) - _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_enclosure, _p$21, 0, _p$22, _tmp$8, v_width, _p$25, 0.09]);
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) - _M0FP36vectie14moontown_2dweb6bridge6number(0.151);
    const v_fascia_top = _p$26;
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$27 = "charcoal";
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_deck, v_fascia_top)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_face) - _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.365);
    const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_fascia_top) - _M0FP36vectie14moontown_2dweb6bridge6number(v_deck);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_shell, _p$27, v_left, _p$28, _p$29, _p$30, _p$31, 0.1]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$32 = "white";
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.213);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left, _p$33);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_deck, v_fascia_top)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_face) - _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.055);
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_fascia_top) - _M0FP36vectie14moontown_2dweb6bridge6number(v_deck);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_shell, _p$32, _tmp$11, _p$34, _p$35, _p$36, _p$37, 0.08]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$38 = "frame";
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.842);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.015);
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.377);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$38, v_left, _p$39, _tmp$13, _p$40, 0.092, 0.05]);
    const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(19) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0254);
    const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    const v_diagonal = _p$42;
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "operatorScreen");
    const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.637);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.049);
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diagonal) * _M0FP36vectie14moontown_2dweb6bridge6number(5);
    const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [5, 4]));
    const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_diagonal) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
    const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [5, 4]));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, v_left, _p$43, _tmp$15, _p$45, _p$47]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "emergencyStop");
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.215);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left, _p$48);
    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.689);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_shell, _tmp$17, _p$49, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.02)]);
    const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.625);
    const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.585);
    const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.548);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _p$51, _p$52]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$18 = 0;
    while (true) {
      const _ = _tmp$18;
      if (_ < _bind$5) {
        const item_2073 = _bind$6[_];
        const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$53 = "steelDark";
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.215);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left, _p$54);
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.019);
        const _p$55 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_shell, _p$53, _tmp$20, item_2073, _tmp$21, 0.057, 0.023, _p$55]);
        _tmp$18 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$53 = "white";
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.849);
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_face) - _M0FP36vectie14moontown_2dweb6bridge6number(0.055);
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.585);
    const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_shell, _p$53, v_right, _p$54, _p$55, _p$56, _p$57, 0.11]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$58 = "white";
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3add(v_deck, 0.18);
    const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(v_face) - _M0FP36vectie14moontown_2dweb6bridge6number(0.057);
    const _p$60 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.585);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_shell, _p$58, v_right, _tmp$21, _p$59, _p$60, 0.36, 0.116]);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$61 = "steel";
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(v_deck, 0.334);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.039);
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_shell, _p$61, v_right, _tmp$23, _tmp$24, _p$62, 0.091, 0.12]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "glazing");
    const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.546);
    const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(v_face) - _M0FP36vectie14moontown_2dweb6bridge6number(0.119);
    const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.55);
    const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.283);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_shell, v_right, _p$63, _p$64, _p$65, _p$66, 0.033]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_face);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$67, 0.062);
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_face) - _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$26, 0.12, _p$68]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$27 = 0;
    while (true) {
      const _ = _tmp$27;
      if (_ < _bind$8) {
        const item_2568 = _bind$9[_];
        const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$69 = "steel";
        const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) - _M0FP36vectie14moontown_2dweb6bridge6number(0.047);
        const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.54);
        const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.341);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_shell, _p$69, _p$70, _p$71, item_2568, 0.095, _p$72, 0.081]);
        _tmp$27 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$69 = "white";
    const _p$70 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) - _M0FP36vectie14moontown_2dweb6bridge6number(0.046);
    const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.85);
    const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.294);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_shell, _p$69, _p$70, _p$71, 0, 0.093, _p$72, v_depth]);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "glazing");
    const _p$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) - _M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.547);
    const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) * _M0FP36vectie14moontown_2dweb6bridge6number(0.281);
    const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) - _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_shell, _p$73, _p$74, 0, 0.037, _p$75, _p$76]);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$77 = "white";
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$78, 0.043);
    const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_roof, v_deck)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) - _M0FP36vectie14moontown_2dweb6bridge6number(v_deck);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_shell, _p$77, _tmp$31, _p$79, 0, 0.086, _p$80, v_depth]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "signalTower");
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_shell, v_left, v_roof, _p$81]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_dfd6363_cover.val = _p;
  const _p$2 = (v_parent, v_x) => {
    const v_center = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$3 = "AD830Plus 1740×1240×2080 envelope";
    const v_envelope = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$3, v_x]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$4 = "AD830Plus angled head cover and side feed";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_envelope, _p$4]);
    const v_front = 1.78;
    const v_roof = 2.97;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$5 = "white";
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _p$5, 0, 2.235, _p$6, 3.35, 1.53, 0.092]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$7 = "white";
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.72);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_shell, _p$7, 0, 0.435, _p$8, 3.35, 0.11, 0.092]);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.55);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$9, 1.55]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_3264 = _bind$3[_];
        const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$10 = "white";
        const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.72);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$10, item_3264, 0.98, _p$11, 0.25, 0.98, 0.092]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$10 = "AD830Plus removable controller access panel";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.72);
    const v_rear_door = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$10, 0, 0.98, _p$11]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$12 = "white";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_rear_door, _p$12, 0, 0, 0, 2.82, 0.95, 0.092]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$13 = "steelDark";
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.052);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_rear_door, _p$13, 0, 0.334, _p$14, 0.267, 0.047, 0.026]);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.86);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, 0.86]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$5) {
        const item_3536 = _bind$6[_];
        const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$16 = "steel";
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.476);
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_rear_door, _p$16, item_3536, _p$17, _p$18, 0.158, 0.054, 0.057]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$16 = "white";
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_roof) - _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_shell, _p$16, 0, _p$17, _p$18, 3.35, 0.1, 3.18]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$19 = "white";
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_shell, _p$19, 0, 0.97, _p$20, 3.31, 1.85, 0.11]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$21 = "white";
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.03);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$21, 0, 1.968, _p$22, 3.31, 0.152, 0.11]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$23 = "steelDark";
    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_front) - _M0FP36vectie14moontown_2dweb6bridge6number(0.036);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_shell, _p$23, 0, 2.055, _p$24, 3.29, 0.028, 0.071]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$25 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_shell, _p$25, 0.16, 0.97, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.03), 0.014, 1.71, 0.023]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$26 = "charcoal";
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.039);
    const _p$27 = "z";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_shell, _p$26, 0.066, 1.34, _tmp$16, 0.061, 0.018, _p$27]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 1]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$8) {
        const item_3965 = _bind$9[_];
        const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$29 = "white";
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(1.625);
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_shell, _p$29, _p$30, 1.06, _p$31, 0.1, 1.99, 3.45]);
        const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$32 = "white";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(1.625);
        const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_shell, _p$32, _p$33, 2.58, _p$34, 0.1, 0.745, 2.79]);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$35 = "blue";
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(1.68);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_shell, _p$35, _p$36, 1.77, 0.42, 0.25, 0.19, 1.71]);
        const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$37 = "blue";
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(1.68);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_shell, _p$37, _p$38, 2.29, 0.42, 0.25, 0.15, 1.71]);
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$39 = "charcoal";
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(1.619);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_shell, _p$39, _p$40, 2.02, 0.48, 0.024, 0.35, 1.58]);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _p$41 = "AD830Plus magazine guide and crosshead";
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(1.668);
        const v_load_end = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_shell, _p$41, _p$42, 1.884, 0.5]);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.032);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 0.057]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$24 = 0;
        while (true) {
          const _$2 = _tmp$24;
          if (_$2 < _bind$11) {
            const item_4536 = _bind$12[_$2];
            const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
            const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$44, 0.2]));
            const _bind$14 = _bind$13.len;
            const _bind$15 = _bind$13.buf;
            let _tmp$25 = 0;
            while (true) {
              const _$3 = _tmp$25;
              if (_$3 < _bind$14) {
                const item_4565 = _bind$15[_$3];
                const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
                const _p$45 = "steel";
                const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(item_4536);
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_load_end, _p$45, _p$46, 0.44, item_4565, 0.034, 0.918, 0.049]);
                _tmp$25 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$24 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$44 = "steelDark";
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_load_end, _p$44, _p$45, 0.208, 0, 0.147, 0.112, 0.43]);
        const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$46 = "charcoal";
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(0.124);
        const _p$48 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_load_end, _p$46, _p$47, 0.205, 0, 0.123, 0.048, _p$48]);
        const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$49 = "steel";
        const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3965) * _M0FP36vectie14moontown_2dweb6bridge6number(0.024);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_load_end, _p$49, _p$50, 0.179, 0.145, 0.032, 0.38]);
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$29 = "AD830Plus two sloped window panels";
    const v_hood = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_shell, _p$29, 0, 2.515, 1.61]);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_hood, "rotation");
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "x", _p$30);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 1.04]), _M0FP36vectie14moontown_2dweb6bridge4list([0.37, 1.84])]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$20 = 0;
    while (true) {
      const _ = _tmp$20;
      if (_ < _bind$11) {
        const item_4950 = _bind$12[_];
        const v_center$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_4950, "0");
        const v_width = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_4950, "1");
        const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _p$32 = "Hinged observation panel";
        const v_window = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_hood, _p$32, v_center$2]);
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.385);
        const v_lower_sill = _p$33;
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$34 = "white";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_window, _p$34, 0, 0.396, 0, v_width, 0.124, 0.085]);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$35 = "white";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_window, _p$35, 0, v_lower_sill, 0, v_width, 0.181, 0.085]);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 1]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$24 = 0;
        while (true) {
          const _$2 = _tmp$24;
          if (_$2 < _bind$14) {
            const item_5218 = _bind$15[_$2];
            const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$37 = "white";
            const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6number(item_5218);
            const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.168);
            const _p$39 = _tmp$26 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$38);
            const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_window, _p$37, _p$40, 0, 0, 0.168, 0.78, 0.085]);
            _tmp$24 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "glazing");
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.319);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_window, 0, 0.045, _p$37, _p$38, 0.595, 0.031]);
        const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$39 = "charcoal";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_window, _p$39, 0, v_lower_sill, 0.06, 0.32, 0.051, 0.048]);
        _tmp$20 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$32 = "white";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_hood, _p$32, 1.461, 0, 0, 0.37, 0.92, 0.085]);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$33 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_shell, _p$33, 1.07, 1.743, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.085), 0.94, 0.44, 0.14]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "emergencyStop"), [v_shell, 1.41, 1.802, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.165)]);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$34 = "green";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_shell, _p$34, 1.41, 1.661, _M0FP36vectie14moontown_2dweb6bridge3add(v_front, 0.182), 0.055, 0.064, 0.025]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "operatorScreen"), [v_shell, 0.61, 3.231, 0.92, 0.73, 0.45]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "signalTower"), [v_shell, 0.47, 3.513, 0.84]);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.64, 0.89]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$24 = 0;
    while (true) {
      const _ = _tmp$24;
      if (_ < _bind$14) {
        const item_5735 = _bind$15[_];
        const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$35 = "steelDark";
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.686);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_shell, _p$35, _p$36, item_5735, 0.03, 0.03, 0.088, 1.52]);
        _tmp$24 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_scale = 2.04;
    const v_shape = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Box3"), []), "setFromObject", [v_shell]);
    v_center.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_shape, "getCenter", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0, 0, 0])]);
    const v_size = _M0FP36vectie14moontown_2dweb6bridge4call(v_shape, "getSize", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0, 0, 0])]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "scale");
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(1.74) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_size, "x"));
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(2.08) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_size, "y"));
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(1.24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_scale);
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$39) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_size, "z"));
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "set", [_p$36, _p$38, _p$40]);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "position");
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shape, "min"), "y"));
    const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "scale"), "y"));
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_center.val, "z"));
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$43) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "scale"), "z"));
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$26, "set", [0, _p$42, _p$44]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_ad830_plus_cover.val = _p$2;
  const _p$3 = (v_root, v_x) => {
    const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.685);
    const v_seated_z = _p$4;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$5 = "AD830Plus visible controller service bay";
    const v_station = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$5, v_x, 0.5, v_seated_z]);
    const _p$6 = (v_parent, v_paint, v_route, v_radius) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
      const _p$7 = (v_p) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_p])]));
      const v_path = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(v_route, "map", [_p$7])]);
      const v_tube = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry"), [v_path, 18, v_radius, 7, false]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), _M0FP36vectie14moontown_2dweb6bridge4text(v_paint))]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_tube]);
      return v_tube;
    };
    const v_cable = _p$6;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$7 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_station, _p$7, 0, 0.061, 0.016, 2.43, 0.127, 0.7]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$8 = "white";
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.115);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_station, _p$8, 0, 0.11, _p$9, 2.44, 0.052, 0.6]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$10 = "AD830Plus enclosed dual-fan supply";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_supply = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_station, _p$10, _p$11, 0.431]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$12 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_supply, _p$12, 0, 0, 0, 1.13, 0.535, 0.61]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$13 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_supply, _p$13, 0, 0.272, 0, 1.135, 0.028, 0.612]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$14 = "amber";
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_supply, _p$14, _p$15, 0.292, 0.037, 0.262, 0.014, 0.097]);
    const v_grille_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CylinderGeometry"), [0.107, 0.107, 0.015, 8]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 0.225]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$2) {
        const item_7324 = _bind$3[_];
        const v_grille = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_grille_geometry, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "charcoal")]);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_grille, "rotation");
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "x", _p$17);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_grille, "rotation");
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(8);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$10, "y", _p$18);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_grille, "position");
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.314);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "set", [item_7324, 0.028, _p$19]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_supply, "add", [v_grille]);
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
        let v_row = _p$20;
        let first_7561 = true;
        while (true) {
          if (first_7561) {
            first_7561 = false;
          } else {
            v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_row, 1);
            v_row;
          }
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row, 2, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
            break;
          }
          const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$22 = "steelDark";
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.031);
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(0.028, _p$23);
          const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.324);
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge6number(0.154);
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(0.012) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_row]));
          const _p$26 = _tmp$14 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$25);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_supply, _p$22, item_7324, _tmp$13, _p$24, _p$26, 0.006, 0.012]);
          continue;
        }
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.103);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 0.103]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$12 = 0;
        while (true) {
          const _$2 = _tmp$12;
          if (_$2 < _bind$5) {
            const item_7694 = _bind$6[_$2];
            const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.097);
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 0.097]));
            const _bind$8 = _bind$7.len;
            const _bind$9 = _bind$7.buf;
            let _tmp$13 = 0;
            while (true) {
              const _$3 = _tmp$13;
              if (_$3 < _bind$8) {
                const item_7723 = _bind$9[_$3];
                const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
                const _p$23 = "steelDark";
                const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(item_7324, item_7694);
                const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(0.028, item_7723);
                const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.315);
                const _p$25 = "z";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_supply, _p$23, _tmp$15, _tmp$16, _p$24, 0.022, 0.017, _p$25]);
                _tmp$13 = _$3 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$12 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$17, 12]);
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.419);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$18, 12]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.305);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 8]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.239);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 8]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.173);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$10, _tmp$11, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 8])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$5) {
        const item_7835 = _bind$6[_];
        const v_x_vent = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_7835, "0");
        const v_count = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_7835, "1");
        let v_slot = 0;
        let first_7923 = true;
        while (true) {
          if (first_7923) {
            first_7923 = false;
          } else {
            v_slot = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 1);
            v_slot;
          }
          const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_slot, v_count, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
            break;
          }
          const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$23 = "charcoal";
          const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.085);
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot) * _M0FP36vectie14moontown_2dweb6bridge6number(0.017);
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$24, _p$25);
          const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.313);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_supply, _p$23, v_x_vent, _tmp$15, _p$26, 0.041, 0.009, 0.015]);
          continue;
        }
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.015);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 0.015]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$8) {
        const item_8046 = _bind$9[_];
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$23 = "charcoal";
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.364);
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.171);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, item_8046);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.316);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_supply, _p$23, _p$24, _tmp$16, _p$26, 0.062, 0.022, 0.023]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_i = 0;
    let first_8158 = true;
    while (true) {
      if (first_8158) {
        first_8158 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        break;
      }
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$24 = "steelDark";
      const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.506);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _p$26);
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.209);
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.317);
      const _p$29 = "z";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_supply, _p$24, _tmp$16, _p$27, _p$28, 0.014, 0.016, _p$29]);
      continue;
    }
    const v_drives = _M0FP36vectie14moontown_2dweb6bridge4list([0.036, 0.191, 0.346, 0.594, 0.754, 0.914]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const v_handles = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 0.29]), _M0FP36vectie14moontown_2dweb6bridge4list([0.191, 0.211]), _M0FP36vectie14moontown_2dweb6bridge4list([0.754, 0.214])]);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_handles);
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$11) {
        const item_8349 = _bind$12[_];
        const v_handle_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_8349, "0");
        const v_span = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_8349, "1");
        const _p$24 = "steel";
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_handle_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_span);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.282);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 0.205, _p$26]);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_handle_x) - _M0FP36vectie14moontown_2dweb6bridge6number(v_span);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.358);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.155, _p$28]);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(v_handle_x, v_span);
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.358);
        const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$18, 0.155, _p$29]);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(v_handle_x, v_span);
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.282);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cable, [v_station, _p$24, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$16, _tmp$17, _tmp$19, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, 0.205, _p$30])]), 0.016]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_drives);
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$14) {
        const item_8540 = _bind$15[_];
        const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _p$24 = "AD830Plus slotted vertical drive";
        const v_drive = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_station, _p$24, item_8540, 0.468]);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$25 = "steelDark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_drive, _p$25, 0, 0, 0, 0.139, 0.593, 0.451]);
        const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$26 = "steel";
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.234);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_drive, _p$26, 0, 0, _p$27, 0.132, 0.581, 0.03]);
        const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$28 = "charcoal";
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.254);
        const _p$30 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_drive, _p$28, 0, 0.211, _p$29, 0.112, 0.016, _p$30]);
        let v_spoke = 0;
        let first_8810 = true;
        while (true) {
          if (first_8810) {
            first_8810 = false;
          } else {
            v_spoke = _M0FP36vectie14moontown_2dweb6bridge3add(v_spoke, 1);
            v_spoke;
          }
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_spoke, 3, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
            break;
          }
          const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$32 = "steel";
          const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.266);
          const v_guard = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_drive, _p$32, 0, 0.211, _p$33, 0.088, 0.008, 0.012]);
          const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_guard, "rotation");
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_spoke) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "z", _p$35);
          continue;
        }
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.145);
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, _p$32, _p$33, 0.005, 0.08]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$21 = 0;
        while (true) {
          const _$2 = _tmp$21;
          if (_$2 < _bind$17) {
            const item_8963 = _bind$18[_$2];
            const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$34 = "frame";
            const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.255);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_drive, _p$34, 0.02, item_8963, _p$35, 0.085, 0.048, 0.016]);
            const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$36 = "white";
            const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.266);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_drive, _p$36, 0.02, item_8963, _p$37, 0.058, 0.038, 0.025]);
            _tmp$21 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$24 = "AD830Plus open upper wiring comb";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.215);
    const v_comb = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_station, _p$24, 0.499, 0.867, _p$25]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$26 = "frame";
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.056);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_comb, _p$26, 0, _p$27, 0.014, 1.215, 0.051, 0.225]);
    let v_slot = 0;
    let first_9277 = true;
    while (true) {
      if (first_9277) {
        first_9277 = false;
      } else {
        v_slot = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 1);
        v_slot;
      }
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_slot, 13, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        break;
      }
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$29 = "steelDark";
      const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.57);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot) * _M0FP36vectie14moontown_2dweb6bridge6number(0.094);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, _p$31);
      const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.088);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_comb, _p$29, _tmp$20, 0.013, _p$32, 0.043, 0.135, 0.07]);
      continue;
    }
    const _p$28 = (v_drive_x, v_index) => {
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$29 = "AD830Plus service cable bundle ";
      const v_harness = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_station, _M0FP36vectie14moontown_2dweb6bridge3add(_p$29, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1))]);
      const v_branch = _M0FP36vectie14moontown_2dweb6bridge3add(v_drive_x, 0.019);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(0.178);
      const v_cross = _M0FP36vectie14moontown_2dweb6bridge3add(0.023, _p$30);
      const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.275);
      const v_port = _M0FP36vectie14moontown_2dweb6bridge4list([v_branch, 0.323, _p$31]);
      const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.267);
      const v_terminal = _M0FP36vectie14moontown_2dweb6bridge4list([v_cross, 0.888, _p$32]);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([v_harness]);
      const _p$33 = "white";
      const v_from = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$21, _M0FP36vectie14moontown_2dweb6bridge4list([_p$33]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_port]), _M0FP36vectie14moontown_2dweb6bridge4list([0.058]), _M0FP36vectie14moontown_2dweb6bridge4list([0.056]), _M0FP36vectie14moontown_2dweb6bridge4list([0.047])]));
      const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([v_harness]);
      const _p$34 = "steel";
      const v_to = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([_p$34]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_terminal]), _M0FP36vectie14moontown_2dweb6bridge4list([0.065]), _M0FP36vectie14moontown_2dweb6bridge4list([0.05]), _M0FP36vectie14moontown_2dweb6bridge4list([0.06])]));
      const _p$35 = "Drive-side plug";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_from, "name", _p$35);
      const _p$36 = "Terminal-bank plug";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_to, "name", _p$36);
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_branch) - _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.336);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0.265, _p$38]);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(v_cross, 0.059);
      const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.412);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, 0.49, _p$39]);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3add(v_cross, 0.038);
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.386);
      const v_sweep = _M0FP36vectie14moontown_2dweb6bridge4list([v_port, _tmp$24, _tmp$26, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, 0.726, _p$40]), v_terminal]);
      const _p$41 = "white";
      const v_tube = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cable, [v_harness, _p$41, v_sweep, 0.019]);
      const _p$42 = "Visible joined wiring bundle";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_tube, "name", _p$42);
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 1]));
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$28 = 0;
      while (true) {
        const _ = _tmp$28;
        if (_ < _bind$17) {
          const item_10050 = _bind$18[_];
          const _p$44 = (arg_0, v_i$2) => {
            const v_a = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
            const v_b = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
            const v_c = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "2");
            const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6number(item_10050);
            let _tmp$30;
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i$2, 0);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$45, () => {
              const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i$2, 4);
              return _p$46;
            }))) {
              _tmp$30 = 0.008;
            } else {
              _tmp$30 = 0.024;
            }
            const _p$46 = _tmp$29 * _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$30);
            return _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_a, _p$46), v_b, _M0FP36vectie14moontown_2dweb6bridge3add(v_c, 0.008)]);
          };
          const v_offset = _M0FP36vectie14moontown_2dweb6bridge4call(v_sweep, "map", [_p$44]);
          const _p$45 = "white";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cable, [v_harness, _p$45, v_offset, 0.014]);
          _tmp$28 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const v_curve = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tube, "geometry"), "parameters"), "path");
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.4, 0.67]));
      const _bind$20 = _bind$19.len;
      const _bind$21 = _bind$19.buf;
      let _tmp$29 = 0;
      while (true) {
        const _ = _tmp$29;
        if (_ < _bind$20) {
          const item_10264 = _bind$21[_];
          const v_tie_spot = _M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(v_curve, "getPointAt", [item_10264]);
          const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "mesh");
          const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([v_harness]);
          const _p$44 = "torus";
          const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$44]);
          const _p$45 = "white";
          const v_tie = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$31, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([_p$45]), _M0FP36vectie14moontown_2dweb6bridge4call(v_tie_spot, "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4list([0.076]), _M0FP36vectie14moontown_2dweb6bridge4list([0.054]), _M0FP36vectie14moontown_2dweb6bridge4list([0.076])]));
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tie, "quaternion"), "setFromUnitVectors", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0, 0, 1]), _M0FP36vectie14moontown_2dweb17equipment__shapes26dispatch__get__tangent__at(v_curve, "getTangentAt", [item_10264])]);
          _tmp$29 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_curve;
    };
    const v_harnesses = _M0FP36vectie14moontown_2dweb6bridge4call(v_drives, "map", [_p$28]);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$29 = "AD830Plus four upper metal plugs";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const v_top = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_station, _p$29, 0.56, 1.03, _p$30]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$31 = "charcoal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_top, _p$31, 0, 0.082, 0, 0.64, 0.328, 0.118]);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.025]), _M0FP36vectie14moontown_2dweb6bridge4list([1, 0.175])]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$17) {
        const item_10653 = _bind$18[_];
        const v_row = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_10653, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_10653, "1");
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.133);
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 0.03]));
        const _bind$20 = _bind$19.len;
        const _bind$21 = _bind$19.buf;
        let _tmp$22 = 0;
        while (true) {
          const _$2 = _tmp$22;
          if (_$2 < _bind$20) {
            const item_10694 = _bind$21[_$2];
            const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$33 = "steel";
            const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.079);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_top, _p$33, item_10694, v_y, _p$34, 0.122, 0.104, 0.073]);
            const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$35 = "steelDark";
            const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.123);
            const _p$37 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_top, _p$35, item_10694, v_y, _p$36, 0.055, 0.031, _p$37]);
            const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$38 = "gold";
            const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.048);
            const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.106);
            const _p$40 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_top, _p$38, item_10694, _tmp$26, _p$39, 0.025, 0.024, _p$40]);
            const _p$41 = "white";
            const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.136);
            const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([item_10694, v_y, _p$42]);
            const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3add(item_10694, 0.038);
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
            const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.222);
            const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$28, _p$43, _p$44]);
            const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.076);
            const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3add(0.214, _p$45);
            const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.101);
            const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.228);
            const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$30, _p$46, _p$47]);
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
            const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3add(0.3, _p$48);
            const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.161);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cable, [v_top, _p$41, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, _tmp$29, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$32, 0.272, _p$49])]), 0.016]);
            _tmp$22 = _$2 + 1 | 0;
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
    const _p$32 = "steel";
    const _p$33 = "blue";
    const _p$34 = "cyan";
    const _p$35 = "blue";
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, _p$33, _p$34, _p$35]), "entries", []));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$20) {
        const item_11039 = _bind$21[_];
        const v_i$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_11039, "0");
        const v_paint = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_11039, "1");
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.024);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(0.07, _p$36);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.138);
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$23, 1.316, _p$37]);
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.024);
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge3add(0.085, _p$38);
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.178);
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, 1.097, _p$39]);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.026);
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3add(0.127, _p$40);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.272);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, 0.911, _p$41]);
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.024);
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3add(0.256, _p$42);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.261);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cable, [v_station, v_paint, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$24, _tmp$26, _tmp$28, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$29, 0.854, _p$43])]), 0.013]);
        _tmp$22 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$36 = "steelDark";
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.425);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_station, _p$36, 0.487, 0.137, _p$37, 0.682, 0.059, 0.091]);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.021);
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 0.021]));
    const _bind$23 = _bind$22.len;
    const _bind$24 = _bind$22.buf;
    let _tmp$24 = 0;
    while (true) {
      const _ = _tmp$24;
      if (_ < _bind$23) {
        const item_11315 = _bind$24[_];
        const _p$39 = "copper";
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.321);
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0.076, 0.236, _p$40]);
        const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.443);
        const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([0.069, 0.151, _M0FP36vectie14moontown_2dweb6bridge3add(_p$41, item_11315)]);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.456);
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([0.192, 0.123, _M0FP36vectie14moontown_2dweb6bridge3add(_p$42, item_11315)]);
        const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.456);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([0.791, 0.123, _M0FP36vectie14moontown_2dweb6bridge3add(_p$43, item_11315)]);
        const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.444);
        const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([0.914, 0.158, _M0FP36vectie14moontown_2dweb6bridge3add(_p$44, item_11315)]);
        const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.307);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_cable, [v_station, _p$39, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$25, _tmp$26, _tmp$27, _tmp$28, _tmp$29, _M0FP36vectie14moontown_2dweb6bridge4list([0.923, 0.264, _p$45])]), 0.011]);
        _tmp$24 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$39 = "amber";
    const _p$40 = "z";
    const v_witness = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_station, _p$39, 0, 0, 0, 0.075, 0.025, _p$40])]);
    const _p$41 = "AD830Plus visible harness inspection mark";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_witness, "name", _p$41);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_witness, "visible", false);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$42 = "AD830 Plus 维修舱";
    const _p$43 = "按同型号开舱照片查看双风扇模块、两组抽屉、插头与线槽。标记依次沿六束可见线缆移动。";
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 1.16, _p$44]);
    const _p$45 = (v_t, _v__running, v_selected) => {
      const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_station, "position");
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seated_z);
      let _tmp$31;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$47 = _tmp$32 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$46);
        _tmp$31 = _p$47;
      } else {
        _tmp$31 = 0;
      }
      const _p$46 = _tmp$30 - _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$31);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$29, "z", _p$46);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_witness, "visible", false);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_witness, "position"), "set", [0, 0, 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$46 = (v_p) => {
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(6);
      const v_progress = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "min", [_p$47, 5.999]);
      const v_index = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "floor", [v_progress]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_witness, "visible", true);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_witness, "position");
      const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_harnesses, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_progress) - _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "copy", [_M0FP36vectie14moontown_2dweb17equipment__shapes24dispatch__get__point__at(_tmp$31, "getPointAt", [_p$48])]);
      const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_witness, "position");
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_witness, "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.043);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$32, "z", _p$49);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(4.36);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_p$42, _p$43, _tmp$28, _p$45, _p$46, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [0.19, 0.96, _p$47])]);
  };
  v_ad830_plus_controller.val = _p$3;
  const _p$4 = (v_root, v_x) => {
    const v_cassette = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_align = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_spinner = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cut = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_film_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_place_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_stops = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_spin_chuck = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pedestal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_heads = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_plate = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_place_arm = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_run = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$5 = (v_target, v_y) => {
      const v_frame = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_film_frame.val, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel")]);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame, "rotation");
      const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$6) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$7);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame, "position"), "y", v_y);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_target, "add", [v_frame]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_place_frame.val = _p$5;
    const _p$6 = (v_index, v_target) => {
      const group_15820 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_heads.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      const v_head = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_15820, "head");
      const v_boom = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_15820, "boom");
      const v_fork = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_15820, "fork");
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pedestal.val, "position"), "x");
      const _p$7 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.012);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "set", [_tmp$2, _p$7, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pedestal.val, "position"), "z")]);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position"), "x"));
      const v_dx = _p$8;
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_target, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position"), "z"));
      const v_dz = _p$9;
      const v_distance = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dx, v_dz]);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "rotation");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_dx);
      const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_dz);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$4, "atan2", [_p$10, _p$11]));
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_distance) - _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      const v_reach = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "max", [0.12, _p$12]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_boom, "position");
      const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$13) * _M0FP36vectie14moontown_2dweb6bridge6number(v_reach);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "z", _p$14);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_boom, "scale"), "z", v_reach);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fork, "position");
      const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_distance);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "z", _p$15);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_place_arm.val = _p$6;
    const _p$7 = (v_p) => {
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.01, 0.12])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.92, 1]));
      const v_elevator = _p$8;
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cassette.val, "position");
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(0.22) * _M0FP36vectie14moontown_2dweb6bridge6number(v_elevator);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.73, _p$9));
      const v_origin = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cassette.val, "position"), "clone", []), "add", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0, 0.017, 0])]);
      const v_at = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate.val, "position"), "copy", [v_origin]);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.33, 0.39])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.43, 0.49]));
      const v_approach = _p$10;
      const _tmp$2 = v_stops.val;
      const _p$11 = (v_jaw, v_index) => {
        const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_jaw, "position");
        let _tmp$4;
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
          _tmp$4 = 0.543;
        } else {
          const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.543);
          _tmp$4 = _p$12;
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$4);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(0.11) * _M0FP36vectie14moontown_2dweb6bridge6number(v_approach);
        const _p$13 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
        const _p$14 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "x", _p$14);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "forEach", [_p$11]);
      const v_spinning = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.72, 0.89]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spin_chuck.val, "rotation"), "y", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate.val, "rotation"), "y", 0));
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
      const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.45);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [0.9, 1.07, _p$12]);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
      const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const v_parked = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$4, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [0.92, 1.54, _p$13])]);
      const v_steps = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.13, 0.29, v_origin, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_align.val, "position"), 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0.45, 0.58, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_align.val, "position"), v_cut.val, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0.61, 0.72, v_cut.val, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spinner.val, "position"), 1]), _M0FP36vectie14moontown_2dweb6bridge4list([0.89, 0.97, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spinner.val, "position"), v_origin, 0])]);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_steps);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$6 = 0;
      while (true) {
        const _ = _tmp$6;
        if (_ < _bind$2) {
          const item_16965 = _bind$3[_];
          const v_start = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_16965, "0");
          const v_end = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_16965, "1");
          const v_from = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_16965, "2");
          const v_to = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_16965, "3");
          const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_16965, "4");
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, v_start, "<");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
            break;
          }
          const v_t = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, v_start, v_end]);
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(v_at, "copy", [v_from]), "lerp", [v_to, v_t]);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_at, "y");
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6number(0.25);
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_t) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$16 = _tmp$8 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "sin", [_p$15]));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_at, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$7, _p$16));
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, v_end, "<=");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
            _M0FP36vectie14moontown_2dweb6bridge3put(v_parked, _M0FP36vectie14moontown_2dweb6bridge4text(v_index), v_at);
          }
          _tmp$6 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.72, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$14, () => {
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.89, "<=");
        return _p$15;
      }))) {
        const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spin_chuck.val, "rotation");
        const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate.val, "rotation");
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_spinning) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) * _M0FP36vectie14moontown_2dweb6bridge6number(6);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "y", _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$8, "y", _p$16));
      }
      const _p$15 = (v_target, v_index) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place_arm.val, [v_index, v_target]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parked, "forEach", [_p$15]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_run.val = _p$7;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$8 = "DFD6363 stacked frame handling";
    const v_module = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$8, v_x]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$9 = "DFD6363 cassette elevator";
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.55);
    v_cassette.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_module, _p$9, _p$10, 0.73, 1.62]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$11 = "DFD6363 pre-alignment table";
    v_align.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_module, _p$11, 0.91, 0.84, 1.2]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$12 = "DFD6363 spinner and drain";
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.73);
    v_spinner.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_module, _p$12, 1.025, 1.035, _p$13]);
    v_cut.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0, 1.215, 0.28]);
    const v_frame_outer = 0.47;
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_frame_outer) * _M0FP36vectie14moontown_2dweb6bridge6number(380);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) / _M0FP36vectie14moontown_2dweb6bridge6number(400);
    const v_frame_flat = _p$15;
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_frame_outer) * _M0FP36vectie14moontown_2dweb6bridge6number(350);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$16) / _M0FP36vectie14moontown_2dweb6bridge6number(400);
    const v_frame_inner = _p$17;
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 64 }], 1));
    const _p$18 = (_v__, v_index) => {
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) / _M0FP36vectie14moontown_2dweb6bridge6number(64);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const v_a = _p$21;
      const v_x$2 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]);
      const v_z = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_frame_flat) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_x$2]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_z])]));
      const v_radius = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "min", [v_frame_outer, _p$22]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2");
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(v_x$2);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(v_z);
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$9, [_p$23, _p$24]);
    };
    const v_frame_shape = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$5, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "from", [_tmp$7, _p$18])]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame_shape, "holes");
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$9, "absarc", [0, 0, v_frame_inner, 0, _p$19, true])]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry");
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_frame_outer) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) / _M0FP36vectie14moontown_2dweb6bridge6number(400);
    v_film_frame.val = _M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_tmp$10, [v_frame_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: _p$22 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 24 }], 3))]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_13647 = _bind$3[_];
        const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$24 = "frame";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cassette.val, "position"), "x");
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(item_13647) * _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$25);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cassette.val, "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.41);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_module, _p$24, _tmp$14, 0.63, _p$26, 0.14, 0.98, 0.14]);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$27 = "steel";
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cassette.val, "position"), "x");
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(item_13647) * _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$16, _p$28);
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cassette.val, "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.369);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_module, _p$27, _tmp$17, 0.69, _p$29, 0.073, 0.94, 0.074]);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$19 = v_cassette.val;
        const _p$30 = "steelDark";
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(item_13647) * _M0FP36vectie14moontown_2dweb6bridge6number(0.51);
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.14);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _p$30, _p$31, _p$32, 0, 0.15, 0.22, 0.91]);
        let v_tier = 0;
        let first_13936 = true;
        while (true) {
          if (first_13936) {
            first_13936 = false;
          } else {
            v_tier = _M0FP36vectie14moontown_2dweb6bridge3add(v_tier, 1);
            v_tier;
          }
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_tier, 5, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
            break;
          }
          const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _tmp$21 = v_cassette.val;
          const _p$34 = "steel";
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(item_13647) * _M0FP36vectie14moontown_2dweb6bridge6number(0.447);
          const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.094);
          const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36);
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tier) * _M0FP36vectie14moontown_2dweb6bridge6number(0.057);
          const _p$38 = _tmp$22 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$37);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_tmp$21, _p$34, _p$35, _p$38, 0, 0.127, 0.029, 0.91]);
          continue;
        }
        const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$21 = v_cassette.val;
        const _p$33 = "steel";
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(item_13647) * _M0FP36vectie14moontown_2dweb6bridge6number(0.444);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.005);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_tmp$21, _p$33, _p$34, _p$35, 0, 0.084, 0.029, 0.91]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$13 = v_cassette.val;
    const _p$24 = "frame";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.398);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_tmp$13, _p$24, 0, _p$25, 0, 1.11, 0.105, 1.07]);
    let v_tier = 0;
    let first_14167 = true;
    while (true) {
      if (first_14167) {
        first_14167 = false;
      } else {
        v_tier = _M0FP36vectie14moontown_2dweb6bridge3add(v_tier, 1);
        v_tier;
      }
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_tier, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$26)) {
        break;
      }
      const _tmp$14 = v_place_frame.val;
      const _tmp$15 = v_cassette.val;
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0795);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tier) * _M0FP36vectie14moontown_2dweb6bridge6number(0.057);
      const _p$29 = _tmp$16 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _p$29]);
      continue;
    }
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$15 = v_align.val;
    const _p$26 = "frame";
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _p$26, 0, _p$27, 0, 1.13, 0.37, 1.1]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$17 = v_align.val;
    const _p$28 = "steelDark";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0525);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_tmp$17, _p$28, 0, _p$29, 0, 1.05, 0.09]);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 1]);
    const _p$31 = (v_side) => {
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _tmp$20 = v_align.val;
      const _p$32 = "DFD6363 edge-centering finger";
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.53);
      const v_jaw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _p$32, _p$33, 0, 0]);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$34 = "steel";
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.013);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_jaw, _p$34, 0, _p$35, 0, 0.105, 0.09, 0.27]);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$36 = "charcoal";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_jaw, _p$36, 0, 0.035, 0, 0.073, 0.088]);
      return v_jaw;
    };
    v_stops.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "map", [_p$31]);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$20 = v_spinner.val;
    const _p$32 = "frame";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_tmp$20, _p$32, 0, _p$33, 0, 1.17, 0.4]);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
    const _tmp$22 = v_spinner.val;
    const _p$34 = "steel";
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$22, _p$34, 0, _p$35, 0, 1.1]);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$24 = v_spinner.val;
    const _p$36 = "DFD6363 spinner spindle";
    v_spin_chuck.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$36]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$26 = v_spin_chuck.val;
    const _p$37 = "steelDark";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0485);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_tmp$26, _p$37, 0, _p$38, 0, 0.78, 0.082]);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$28 = v_spin_chuck.val;
    const _p$39 = "cyan";
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.009);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_tmp$28, _p$39, 0.28, _p$40, 0, 0.112, 0.027, 0.115]);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _tmp$30 = v_spinner.val;
    const _p$41 = "blue";
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.27);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([0.43, _p$42, _p$43]);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.67);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [_tmp$30, _p$41, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([0.43, _p$44, _p$45]), 0.086]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$46 = "Stacked handling arm pivots";
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    v_pedestal.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_module, _p$46, 1.49, 0, _p$47]);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$34 = v_pedestal.val;
    const _p$48 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [_tmp$34, _p$48, 0, 0.85, 0, 0.34, 1.04]);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1]);
    const _p$49 = (v_index) => {
      const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      let _tmp$37;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const _p$50 = "DFD6363 upper frame handling arm";
        _tmp$37 = _p$50;
      } else {
        const _p$50 = "DFD6363 lower frame handling arm";
        _tmp$37 = _p$50;
      }
      const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_module, _tmp$37]);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$39 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$50 = "steelDark";
      const v_boom = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_head, _p$50, 0, 0, 0, 0.19, 0.1, 1])]);
      const _tmp$40 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$51 = "Frame support fork";
      const v_fork = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_head, _p$51]);
      const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$52 = "steel";
      const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.029);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [v_fork, _p$52, 0, _p$53, 0.365, 0.96, 0.057, 0.11]);
      const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$54, 1]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$42 = 0;
      while (true) {
        const _ = _tmp$42;
        if (_ < _bind$5) {
          const item_15311 = _bind$6[_];
          const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$55 = "steel";
          const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(item_15311) * _M0FP36vectie14moontown_2dweb6bridge6number(0.423);
          const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_fork, _p$55, _p$56, _p$57, 0.065, 0.13, 0.056, 0.6]);
          const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$58 = "charcoal";
          const _p$59 = _M0FP36vectie14moontown_2dweb6bridge6number(item_15311) * _M0FP36vectie14moontown_2dweb6bridge6number(0.423);
          const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.001);
          const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.159);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_fork, _p$58, _p$59, _p$60, _p$61, 0.041, 0.011, 0.058]);
          _tmp$42 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "head", _1: v_head }, { _0: "boom", _1: v_boom }, { _0: "fork", _1: v_fork }], 3));
    };
    v_heads.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$35, "map", [_p$49]);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$50 = "DFD6363 handler wafer in film frame";
    v_plate.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_module, _p$50]);
    const _tmp$37 = v_place_frame.val;
    const _tmp$38 = v_plate.val;
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0075);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_tmp$38, _p$51]);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$40 = v_plate.val;
    const _p$52 = "blue";
    const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(v_frame_outer) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$53) * _M0FP36vectie14moontown_2dweb6bridge6number(0.975);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_tmp$40, _p$52, 0, 0.001, 0, _p$54, 0.006]);
    const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$42 = v_plate.val;
    const _p$55 = "steel";
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_frame_outer) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$56) * _M0FP36vectie14moontown_2dweb6bridge6number(300);
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$57) / _M0FP36vectie14moontown_2dweb6bridge6number(400);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_tmp$42, _p$55, 0, 0.013, 0, _p$58, 0.024]);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$44 = v_plate.val;
    const _p$59 = "charcoal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_tmp$44, _p$59, 0.327, 0.027, 0, 0.043, 0.008, 0.086]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "module", _1: v_module }, { _0: "run", _1: v_run.val }], 2));
  };
  v_dfd_frame_handling.val = _p$4;
  const _p$5 = (v_root, v_shell) => {
    const v_travel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_stroke = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_blade = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_wafer_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_table = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_rotary = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cutters = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pose = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$6 = (v_feed, v_indexed, v_penetration, v_angle, arg_4) => {
      const v_lift = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_table.val, "position");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp");
      const _p$7 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_travel.val);
      const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$7) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_travel.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "z", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$8, _p$9, v_feed]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rotary.val, "rotation"), "y", v_angle);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_cutters.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$2) {
          const item_19351 = _bind$3[_];
          const v_indexing = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_19351, "indexing");
          const v_vertical = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_19351, "vertical");
          const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_19351, "side");
          const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_indexing, "position");
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
          const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp");
          const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_travel.val);
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$10) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_travel.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$13 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_p$11, _p$12, v_indexed]));
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "x", _p$13);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_vertical, "position");
          const _tmp$8 = v_wafer_y.val;
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_blade.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$8, _p$14);
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stroke.val);
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_penetration);
          const _p$16 = _tmp$10 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$15);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$7, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$9, _p$16), v_lift));
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_pose.val = _p$6;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$7 = "DFD6363 rated axis travel";
    const v_station = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$7]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_station, "visible", false);
    const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
    v_travel.val = _p$8;
    const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(0.0147) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
    v_stroke.val = _p$9;
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(0.0508) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
    v_blade.val = _p$10;
    v_wafer_y.val = 0.779;
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "bench"), [v_station, 0, 0, 2.44, 2.43]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "railPair"), [v_station, 0, 0.58, 0, 0.82, 1.88]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$11 = "DFD6363 X cutting table";
    v_table.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_station, _p$11, 0, 0.704]);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.41);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$12, 0.41]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_17846 = _bind$3[_];
        const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$5 = v_table.val;
        const _p$13 = "steelDark";
        const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_tmp$5, _p$13, item_17846, _p$14, 0, 0.213, 0.067, 0.44]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$5 = v_table.val;
    const _p$13 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_tmp$5, _p$13, 0, 0.019, 0, 1.31, 0.073]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$7 = v_table.val;
    const _p$14 = "DFD6363 theta table";
    v_rotary.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$7, _p$14]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$9 = v_rotary.val;
    const _p$15 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _p$15, 0, 0.062, 0, 1.2, 0.026]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$11 = v_rotary.val;
    const _p$16 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$16, 0.35, 0.076, 0, 0.155, 0.007, 0.048]);
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_travel.val);
    const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$17) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_travel.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$18, _p$19]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$5) {
        const item_18114 = _bind$6[_];
        const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$20 = "amber";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_station, _p$20, 0.66, 0.539, item_18114, 0.096, 0.016, 0.026]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.05);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 1.05]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$8) {
        const item_18202 = _bind$9[_];
        const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$21 = "frame";
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_station, _p$21, item_18202, 0.974, _p$22, 0.123, 0.79, 0.89]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$21 = "frame";
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_station, _p$21, 0, 1.382, _p$22, 2.22, 0.138, 0.747]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1]);
    const _p$24 = (v_side, v_index) => {
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.152);
      const v_station_z = _p$25;
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "railPair");
      const _p$26 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_station, 0, 1.267, v_station_z, 0.174, 1.87, _p$26]);
      const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_travel.val);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_travel.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, _p$29]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$17 = 0;
      while (true) {
        const _ = _tmp$17;
        if (_ < _bind$11) {
          const item_18464 = _bind$12[_];
          const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$30 = "amber";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_station, _p$30, item_18464, 1.323, v_station_z, 0.022, 0.018, 0.079]);
          _tmp$17 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$30 = "DFD6363 Y";
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1));
      const _p$31 = " indexing head";
      const v_indexing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_station, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$19, _p$31), 0, 0, v_station_z]);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$32 = "steelDark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_indexing, _p$32, 0, 1.204, 0, 0.176, 0.148, 0.27]);
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.062);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.062]));
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$21 = 0;
      while (true) {
        const _ = _tmp$21;
        if (_ < _bind$14) {
          const item_18704 = _bind$15[_];
          const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$34 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_indexing, _p$34, item_18704, 1.063, 0, 0.035, 0.188, 0.071]);
          _tmp$21 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$34 = "DFD6363 Z";
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$34, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1));
      const _p$35 = " spindle carriage";
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$23, _p$35);
      const _tmp$25 = v_wafer_y.val;
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_blade.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_vertical = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_indexing, _tmp$24, 0, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$25, _p$36), v_stroke.val), 0]);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$37 = "frame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_vertical, _p$37, 0, 0.142, 0, 0.173, 0.176, 0.174]);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$38 = "steel";
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.083);
      const _p$40 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_vertical, _p$38, _p$39, 0, 0, 0.133, 0.2, _p$40]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$41 = "charcoal";
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.206);
      const _tmp$30 = v_blade.val;
      const _p$43 = "x";
      const v_wheel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_vertical, _p$41, _p$42, 0, 0, _tmp$30, 0.01, _p$43])]);
      const _p$44 = "DFD6363 2-inch dicing wheel ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_wheel, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$44, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)));
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "indexing", _1: v_indexing }, { _0: "vertical", _1: v_vertical }, { _0: "side", _1: v_side }], 3));
    };
    v_cutters.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "map", [_p$24]);
    const v_view = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [1.6, 2.66, 4.5]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$25 = "DFD6363 标称轴行程";
    const _p$26 = "按厂商尺寸比较 300 mm 晶圆、310 mm 切削轴行程和 2 英寸刀轮。双头各自横向走位，Z 轴 14.7 mm 示范从抬起到晶圆面。";
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.96, 0]);
    const _p$27 = (v_t, _v__running, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_station, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
        const _p$28 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "visible"));
        return _p$28;
      }));
      const _tmp$18 = v_pose.val;
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(0.4);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$29 = _tmp$19 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [0.52, 0.66, 0, 0, _p$29]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$28 = (v_p) => {
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.06, 0.3]));
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.32, 0.45])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$30 = _tmp$18 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
      const v_feed = _p$30;
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.38, 0.59]));
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.61, 0.72])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
      const _p$32 = _tmp$19 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
      const v_indexed = _p$32;
      const v_penetration = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.73, 0.89]);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.45, 0.69])) * _M0FP36vectie14moontown_2dweb6bridge6number(380);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) / _M0FP36vectie14moontown_2dweb6bridge6number(180);
      const v_turn = _p$35;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pose.val, [v_feed, v_indexed, v_penetration, v_turn]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$25, _p$26, _tmp$17, _p$27, _p$28, v_view]);
  };
  v_dfd_rated_axes.val = _p$5;
  const _p$6 = (v_parent) => {
    const v_station = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_home_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_stocker_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pocket_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_step = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_thickness = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_hole = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_blade_radius$2 = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_spindle = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_indexer = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_make_blade = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pockets = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_used = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fresh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_beam = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_seat = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pose = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$7 = (v_name, v_color) => {
      const v_blade = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group"), [v_station.val, v_name]);
      const _tmp = v_spindle_ring.val;
      const _p$8 = "charcoal";
      const _tmp$2 = v_thickness.val;
      const _tmp$3 = v_blade_radius$2.val;
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_blade, _p$8, 0, _tmp$2, 0.184, _tmp$3, 0, _p$9]);
      const _p$10 = "ABC blade edge";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "name", _p$10);
      const _tmp$5 = v_spindle_ring.val;
      const _p$11 = "steel";
      const _tmp$6 = v_thickness.val;
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_blade, _p$11, 0, _tmp$6, 0.118, 0.184, 0, _p$12]);
      const _tmp$7 = v_spindle_ring.val;
      const _tmp$8 = v_thickness.val;
      const _tmp$9 = v_hole.val;
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_blade, v_color, 0, _tmp$8, _tmp$9, 0.118, 0, _p$13]);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.14, 0.055]);
      const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$14, 0.14])]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$2) {
          const item_22974 = _bind$3[_];
          const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_22974, "0");
          const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_22974, "1");
          const _p$15 = "1110";
          const _p$16 = "1011";
          const _p$17 = "1110";
          const _p$18 = "0101";
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _p$16, _p$17, _p$18]), "entries", []));
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$12 = 0;
          while (true) {
            const _$2 = _tmp$12;
            if (_$2 < _bind$5) {
              const item_23027 = _bind$6[_$2];
              const v_row = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_23027, "0");
              const v_bits = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_23027, "1");
              const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_bits])])), "entries", []));
              const _bind$8 = _bind$7.len;
              const _bind$9 = _bind$7.buf;
              let _tmp$13 = 0;
              while (true) {
                const _$3 = _tmp$13;
                if (_$3 < _bind$8) {
                  const item_23103 = _bind$9[_$3];
                  const v_col = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_23103, "0");
                  const v_bit = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_23103, "1");
                  const _p$19 = "1";
                  const _p$20 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_bit, _p$19);
                  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
                    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
                    const _p$21 = "charcoal";
                    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.013);
                    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.004);
                    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, _p$23);
                    const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_col) * _M0FP36vectie14moontown_2dweb6bridge6number(0.004);
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_blade, _p$21, _p$22, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$24), 0.001, 0.0036, 0.0036]);
                  }
                  _tmp$13 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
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
      return v_blade;
    };
    v_make_blade.val = _p$7;
    const _p$8 = (v_blade, v_host, v_x) => {
      const _p$9 = !_M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "parent"), v_host);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$9)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_host, "add", [v_blade]);
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "position"), "set", [v_x, 0, 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_seat.val = _p$8;
    const _p$9 = (v_p, arg_1) => {
      const v_disassembly = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => 0);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.04, 0.18])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.26, 0.36]));
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$10, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.57, 0.69]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.77, 0.89]));
      const v_travel = _p$11;
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spindle.val, "position");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp");
      const _tmp$3 = v_home_x.val;
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_stocker_x.val, v_pocket_x.val)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_thickness.val);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$12, v_travel]));
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16) * _M0FP36vectie14moontown_2dweb6bridge6number(v_disassembly);
      const _p$14 = _tmp$4 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$13);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _p$14);
      const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_indexer.val, "rotation");
      const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.39, 0.56]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "x", _p$16);
      const _tmp$6 = v_seat.val;
      const _tmp$7 = v_used.val;
      let _tmp$8;
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.22, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        _tmp$8 = v_spindle.val;
      } else {
        _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pockets.val, _M0FP36vectie14moontown_2dweb6bridge4text(0));
      }
      const _tmp$9 = _tmp$8;
      let _tmp$10;
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.22, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_thickness.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _tmp$10 = _p$19;
      } else {
        const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_thickness.val);
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _tmp$10 = _p$20;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$7, _tmp$9, _tmp$10]);
      const _tmp$11 = v_seat.val;
      const _tmp$12 = v_fresh.val;
      let _tmp$13;
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.73, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
        _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pockets.val, _M0FP36vectie14moontown_2dweb6bridge4text(1));
      } else {
        _tmp$13 = v_spindle.val;
      }
      const _tmp$14 = _tmp$13;
      let _tmp$15;
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.73, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$20)) {
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_thickness.val);
        const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$21) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _tmp$15 = _p$22;
      } else {
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_thickness.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _tmp$15 = _p$21;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _tmp$14, _tmp$15]);
      const _tmp$16 = v_beam.val;
      const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.96, ">=");
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "visible", _p$21);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_pose.val = _p$9;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$10 = "DFD6363 ABC one-axis cutaway";
    v_station.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$10]);
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.77);
    v_home_x.val = _p$11;
    const v_spindle_y = 1.82;
    const v_radius = 0.52;
    v_stocker_x.val = 0.26;
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
    v_pocket_x.val = _p$12;
    const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
    v_step.val = _p$13;
    v_thickness.val = 0.026;
    v_hole.val = 0.064;
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(50.8) * _M0FP36vectie14moontown_2dweb6bridge6number(0.008);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$14) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    v_blade_radius$2.val = _p$15;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "bench");
    const _tmp$3 = v_station.val;
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_tmp$3, _p$16, 0.08, 2.88, 2.32]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$5 = v_station.val;
    const _p$17 = "ABC spindle guide and guard";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.82);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    const v_holder = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [_tmp$5, _p$17, _p$18, v_spindle_y, _p$19]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$20 = "frame";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_holder, _p$20, _p$21, _p$22, _p$23, 0.25, 1.48, 0.58]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$24 = "steel";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_holder, _p$24, _p$25, 0.25, _p$26, 0.93, 0.15, 0.6]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 0.22]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$2) {
        const item_20774 = _bind$3[_];
        const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$28 = "steelDark";
        const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.03);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_holder, _p$28, _p$29, item_20774, 0, 1.34, 0.046, 0.073]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$10 = v_station.val;
    const _p$28 = "ABC exchange spindle";
    v_spindle.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$28, v_home_x.val, v_spindle_y, 0]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$12 = v_spindle.val;
    const _p$29 = "frame";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_tmp$12, _p$29, _p$30, 0, _p$31, 0.28, 0.44, 0.28]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$14 = v_spindle.val;
    const _p$32 = "steel";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _p$34 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$32, _p$33, 0, 0, 0.33, 0.57, _p$34]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$16 = v_spindle.val;
    const _p$35 = "steelDark";
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.128);
    const _p$37 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _p$35, _p$36, 0, 0, 0.27, 0.12, _p$37]);
    const _tmp$17 = v_spindle_ring.val;
    const _tmp$18 = v_spindle.val;
    const _p$38 = "steel";
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
    const _tmp$19 = v_hole.val;
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_tmp$18, _p$38, _p$39, 0.074, _tmp$19, 0.173, 0, _p$40]);
    const _p$41 = "ABC spindle seating face";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "name", _p$41);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$22 = v_spindle.val;
    const _p$42 = "steelDark";
    const _p$43 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$22, _p$42, 0.036, 0, 0, 0.119, 0.13, _p$43]);
    let v_i = 0;
    let first_21226 = true;
    while (true) {
      if (first_21226) {
        first_21226 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$44)) {
        break;
      }
      const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _tmp$24 = v_spindle.val;
      const _p$45 = "ABC exchange head tab";
      const v_tab = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$45]);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tab, "rotation");
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$25, "x", _p$47);
      const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$48 = "steel";
      const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.09);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_tab, _p$48, _p$49, 0.126, 0, 0.19, 0.058, 0.084]);
      continue;
    }
    const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$24 = v_station.val;
    const _p$44 = "ABC side panel and stocker bracket";
    const v_side = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$44, 0.48, 0.515, 1.02]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$45 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_side, _p$45, 0.08, 0.89, 0.2, 0.72, 1.78, 0.13]);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$46 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_side, _p$46, 0.33, 0.76, 0.01, 0.22, 1.51, 0.33]);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$47 = "steelDark";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_side, _p$47, 0.04, 0.38, _p$48, 0.3, 0.24, 0.8]);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$49 = "charcoal";
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.291);
    const _p$51 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_side, _p$49, _p$50, 1.21, 0.21, 0.1, 0.023, _p$51]);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$52 = "amber";
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.307);
    const _p$54 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_side, _p$52, _p$53, 1.21, 0.21, 0.067, 0.024, _p$54]);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$55 = "ABC lower flanged fixture";
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    const v_lower_fixture = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_side, _p$55, _p$56, 0.22, _p$57]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$58 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_lower_fixture, _p$58, 0.03, 0, 0, 0.27, 0.36, 0.31]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$59 = "steelDark";
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.167);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_lower_fixture, _p$59, _p$60, _p$61, 0, 0.34, 0.056, 0.36]);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$62 = "steelDark";
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
    const _p$64 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_lower_fixture, _p$62, _p$63, 0, 0, 0.186, 0.18, _p$64]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.149);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.181);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.213);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _p$66, _p$67]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$34 = 0;
    while (true) {
      const _ = _tmp$34;
      if (_ < _bind$5) {
        const item_21974 = _bind$6[_];
        const _tmp$35 = v_spindle_ring.val;
        const _p$68 = "steel";
        const _p$69 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_lower_fixture, _p$68, item_21974, 0.024, 0.061, 0.139, 0, _p$69]);
        _tmp$34 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$68 = "steel";
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.259);
    const _p$70 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_lower_fixture, _p$68, _p$69, 0, 0, 0.077, 0.075, _p$70]);
    const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_spindle_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
    const v_stocker_y = _p$71;
    const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$37 = v_station.val;
    const _p$72 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_tmp$37, _p$72, 0.72, v_stocker_y, 0.49, 0.22, 0.22, 1.01]);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$39 = v_station.val;
    const _p$73 = "steelDark";
    const _p$74 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_tmp$39, _p$73, 0.53, v_stocker_y, 0, 0.24, 0.17, _p$74]);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$41 = v_station.val;
    const _p$75 = "ABC six-position hub-blade stocker";
    v_indexer.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [_tmp$41, _p$75, v_stocker_x.val, v_stocker_y, 0]);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$43 = v_indexer.val;
    const _p$76 = "frame";
    const _p$77 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_tmp$43, _p$76, 0.19, 0, 0, 1.3, 0.084, _p$77]);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _tmp$45 = v_indexer.val;
    const _p$78 = "charcoal";
    const _p$79 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [_tmp$45, _p$78, 0.139, 0, 0, 0.48, 0.028, _p$79]);
    const _tmp$46 = v_spindle_ring.val;
    const _tmp$47 = v_indexer.val;
    const _p$80 = "steelDark";
    const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [_tmp$47, _p$80, 0.122, 0.019, 0.181, 0.216, 0, _p$81]);
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.059);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$82, 0.059]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$48 = 0;
    while (true) {
      const _ = _tmp$48;
      if (_ < _bind$8) {
        const item_22550 = _bind$9[_];
        const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.059);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$83, 0.059]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$49 = 0;
        while (true) {
          const _$2 = _tmp$49;
          if (_$2 < _bind$11) {
            const item_22580 = _bind$12[_$2];
            const _tmp$50 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _tmp$51 = v_indexer.val;
            const _p$84 = "steel";
            const _p$85 = "x";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [_tmp$51, _p$84, 0.09, item_22550, item_22580, 0.045, 0.056, _p$85]);
            _tmp$49 = _$2 + 1 | 0;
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
    v_pockets.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    let v_i$2 = 0;
    let first_23315 = true;
    while (true) {
      if (first_23315) {
        first_23315 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$83 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$83)) {
        break;
      }
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _tmp$50 = v_indexer.val;
      const _p$84 = "ABC stocker mount ";
      const v_spoke = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_tmp$50, _M0FP36vectie14moontown_2dweb6bridge3add(_p$84, _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1))]);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spoke, "rotation");
      const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_step.val);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "x", _p$85);
      const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$86 = "steelDark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_spoke, _p$86, 0.089, 0.373, 0, 0.105, 0.32, 0.16]);
      const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$87 = "ABC spare blade nest";
      const v_pocket = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [v_spoke, _p$87, v_pocket_x.val, v_radius, 0]);
      const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$88 = "steelDark";
      const _p$89 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_pocket, _p$88, 0.158, 0, 0, 0.19, 0.156, _p$89]);
      const _tmp$55 = v_spindle_ring.val;
      const _p$90 = "steel";
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [v_pocket, _p$90, 0.058, 0.115, 0.069, 0.178, 0, _p$91]);
      const _tmp$56 = v_spindle_ring.val;
      const _p$92 = "steel";
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [v_pocket, _p$92, 0.012, 0.024, 0.154, 0.178, 0, _p$93]);
      const _p$94 = "ABC stocker face ";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$94, _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1)));
      const _tmp$58 = v_spindle_ring.val;
      const _p$95 = "charcoal";
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [v_pocket, _p$95, 0.044, 0.031, 0.061, 0.075, 0, _p$96]);
      const _tmp$59 = v_spindle_ring.val;
      const _p$97 = "steelDark";
      const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.012);
      const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_pocket, _p$97, _p$98, 0.098, 0.06, 0.063, 0, _p$99]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_pockets.val, "push", [v_pocket]);
      const _p$100 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 2, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$100)) {
        const _tmp$60 = v_seat.val;
        const _tmp$61 = v_make_blade.val;
        const _p$101 = "ABC stocked blade ";
        const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$101, _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1));
        const _p$102 = "steelDark";
        const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_tmp$62, _p$102]);
        const _p$103 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_thickness.val);
        const _p$104 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$103) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [_tmp$63, v_pocket, _p$104]);
      }
      continue;
    }
    const _tmp$49 = v_make_blade.val;
    const _p$83 = "ABC tracked used blade";
    const _p$84 = "copper";
    v_used.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_p$83, _p$84]);
    const _tmp$50 = v_make_blade.val;
    const _p$85 = "ABC tracked replacement blade";
    const _p$86 = "green";
    v_fresh.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [_p$85, _p$86]);
    const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_spindle_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_radius$2.val);
    const v_beam_y = _M0FP36vectie14moontown_2dweb6bridge3add(_p$87, 0.018);
    const _tmp$51 = v_home_x.val;
    const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_thickness.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_beam_x = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$51, _p$88);
    const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$53 = v_station.val;
    const _p$89 = "Post-exchange optical tool check";
    const v_tool_check = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_tmp$53, _p$89]);
    const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(v_beam_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.061);
    const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$90) - _M0FP36vectie14moontown_2dweb6bridge6number(0.515);
    const v_post_height = _p$91;
    const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.265);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$92, 0.265]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$54 = 0;
    while (true) {
      const _ = _tmp$54;
      if (_ < _bind$11) {
        const item_24352 = _bind$12[_];
        const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$93 = "frame";
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(v_post_height) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [v_tool_check, _p$93, v_beam_x, _M0FP36vectie14moontown_2dweb6bridge3add(0.515, _p$94), item_24352, 0.1, v_post_height, 0.075]);
        const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$95 = "steelDark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [v_tool_check, _p$95, v_beam_x, v_beam_y, item_24352, 0.11, 0.125, 0.07]);
        const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$96 = "amber";
        const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6number(item_24352);
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [item_24352])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.041);
        const _p$98 = _tmp$58 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$97);
        const _p$99 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [v_tool_check, _p$96, v_beam_x, v_beam_y, _p$98, 0.032, 0.014, _p$99]);
        _tmp$54 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_blade_radius$2.val, 2]));
    const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_radius$2.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.018);
    const _p$94 = _tmp$56 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$57, "pow", [_p$93, 2]));
    const v_edge = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "sqrt", [_p$94]);
    const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$95 = "amber";
    const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.22);
    const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge4list([v_beam_x, v_beam_y, _p$96]);
    const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_edge);
    v_beam.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$58, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [v_tool_check, _p$95, _tmp$60, _M0FP36vectie14moontown_2dweb6bridge4list([v_beam_x, v_beam_y, _p$97]), 0.01])]);
    const _tmp$61 = v_beam.val;
    const _p$98 = "ABC tool-check blocked ray";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$61, "name", _p$98);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "batchRigidParts"), [v_station.val]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "station", _1: v_station.val }, { _0: "pose", _1: v_pose.val }], 2));
  };
  v_make_blade_changer.val = _p$6;
  const _p$7 = (v_root, v_shell) => {
    const v_model = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$8 = "DFD6363 自动换刀";
    const _p$9 = "六个备刀位围绕水平轴排列。剖视示意刀片沿主轴退出、换位、回装和透射光检查。";
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1.23, 0]);
    const _p$10 = (v_t, _v__running, v_selected) => {
      const v_show = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
        const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "visible"));
        return _p$11;
      });
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_show)) {
        v_model.val = _M0FP36vectie14moontown_2dweb6bridge8or__else(v_model.val, () => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_make_blade_changer.val, [v_root]));
        v_model.val;
      }
      const _p$11 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_model.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_model.val, "station"), "visible", v_show);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_show)) {
        const _tmp$3 = v_model.val;
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "pose", [0, _p$12]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$11 = (v_p) => {
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(v_model.val, "station"), "visible"))) {
        _M0FP36vectie14moontown_2dweb6bridge4call(v_model.val, "pose", [v_p]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(3.4);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_p$8, _p$9, _tmp$2, _p$10, _p$11, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$12, 2.64, 3.76])]);
  };
  v_dfd_blade_changer.val = _p$7;
  const _p$8 = (v_parent, v_height, arg_2, arg_3) => {
    const v_radii = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_2, () => _M0FP36vectie14moontown_2dweb6bridge4list([0.045, 0.085, 0.1, 0.118, 0.144, 0.205, 0.275, 0.345, 0.39]));
    const v_name = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_3, () => {
      const _p$9 = "Flexible dicing tape";
      return _p$9;
    });
    const v_sectors = 40;
    const v_positions = _M0FP36vectie14moontown_2dweb6bridge4list([0, v_height, 0]);
    const v_weights = _M0FP36vectie14moontown_2dweb6bridge4list([1]);
    const v_indices = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_radii, "entries", []));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const item_26053 = _bind$3[_];
        const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26053, "0");
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26053, "1");
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_r, 0.085, 0.118]));
        const v_weight = _p$9;
        let v_j = 0;
        let first_26136 = true;
        while (true) {
          if (first_26136) {
            first_26136 = false;
          } else {
            v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
            v_j;
          }
          const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, v_sectors, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
            break;
          }
          const _p$11 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11) * _M0FP36vectie14moontown_2dweb6bridge6number(v_j);
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) / _M0FP36vectie14moontown_2dweb6bridge6number(v_sectors);
          const v_angle = _p$13;
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_r) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
          _M0FP36vectie14moontown_2dweb6bridge4call(v_positions, "push", [_p$14, v_height, _p$15]);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_weights, "push", [v_weight]);
          const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_sectors);
          const v_current = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(1, _p$16), v_j);
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_sectors);
          const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3add(1, _p$17);
          const _p$18 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1)), _M0FP36vectie14moontown_2dweb6bridge6number(v_sectors));
          const v_next = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$18);
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_indices, "push", [0, v_next, v_current]);
          } else {
            const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_current) - _M0FP36vectie14moontown_2dweb6bridge6number(v_sectors);
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_next) - _M0FP36vectie14moontown_2dweb6bridge6number(v_sectors);
            const _p$22 = _M0FP36vectie14moontown_2dweb6bridge6number(v_current) - _M0FP36vectie14moontown_2dweb6bridge6number(v_sectors);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_indices, "push", [_p$20, v_next, v_current, _p$21, v_next, _p$22]);
          }
          continue;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_surface_geometry = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferGeometry"), []);
    const v_vertices = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Float32BufferAttribute"), [v_positions, 3]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_vertices, "setUsage", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DynamicDrawUsage")]);
    const _p$9 = "position";
    _M0FP36vectie14moontown_2dweb6bridge4call(v_surface_geometry, "setAttribute", [_p$9, v_vertices]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_surface_geometry, "setIndex", [v_indices]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_surface_geometry, "computeVertexNormals", []);
    const v_material = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "blue"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "opacity", 0.79);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "depthWrite", false);
    const v_tape = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_surface_geometry, v_material]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_tape, "name", v_name);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_tape]);
    const v_last = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
    const _p$10 = (v_lift) => {
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_lift, v_last.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      v_last.val = v_lift;
      v_last.val;
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_weights, "entries", []));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$5) {
          const item_27175 = _bind$6[_];
          const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_27175, "0");
          const v_weight = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_27175, "1");
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lift) * _M0FP36vectie14moontown_2dweb6bridge6number(v_weight);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_vertices, "setY", [v_index, _M0FP36vectie14moontown_2dweb6bridge3add(v_height, _p$12)]);
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_vertices, "needsUpdate", true);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_surface_geometry, "computeVertexNormals", []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$10;
  };
  v_die_tape.val = _p$8;
  const _p$9 = (v_parent, v_material, v_x, v_width, v_inner, v_outer, arg_6, arg_7) => {
    const v_start = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_6, () => 0);
    const v_sweep = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_7, () => {
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(1.5) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      return _p$10;
    });
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
    const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$11 = _tmp - _M0FP36vectie14moontown_2dweb6bridge6number(_p$10);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge4list([v_inner, _p$11]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$13 = _tmp$3 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([v_outer, _p$13]);
    const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([v_outer, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$14)]);
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([v_inner, _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$15)]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
    const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$17 = _tmp$7 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$2, _tmp$4, _tmp$5, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([v_inner, _p$17])]);
    const _p$18 = (v_pair) => _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_pair])]));
    const v_profile = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$18]);
    const v_ring = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), v_profile, 32, v_start, v_sweep]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), _M0FP36vectie14moontown_2dweb6bridge4text(v_material))]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_ring, "rotation");
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$9, "z", _p$20);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_ring]);
    const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$22 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_sweep, _p$21, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$22)) {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_start, _M0FP36vectie14moontown_2dweb6bridge3add(v_start, v_sweep)]));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$10 = 0;
      while (true) {
        const _ = _tmp$10;
        if (_ < _bind$2) {
          const item_27877 = _bind$3[_];
          const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_inner, v_outer));
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [item_27877]));
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_inner, v_outer)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$26) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [item_27877]));
          const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_outer) - _M0FP36vectie14moontown_2dweb6bridge6number(v_inner);
          const v_cap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_parent, v_material, v_x, _p$25, _p$27, v_width, 0.002, _p$28]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cap, "rotation"), "x", item_27877);
          _tmp$10 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return v_ring;
  };
  v_spindle_ring.val = _p$9;
  const _p$10 = (v_parent, v_side) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$11 = "Dicing spindle stationary hardware ";
    const v_barrel = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _M0FP36vectie14moontown_2dweb6bridge3add(_p$11, v_side)]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_barrel, "scale"), "x", v_side);
    const _tmp$2 = v_spindle_ring.val;
    const _p$12 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_barrel, _p$12, 0.085, 0.87, 0.228, 0.256]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.265);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 0.389]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_28306 = _bind$3[_];
        const _tmp$4 = v_spindle_ring.val;
        const _p$14 = "steelDark";
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_barrel, _p$14, item_28306, 0.126, 0.092, 0.226]);
        const _p$15 = "Dicing radial bearing ";
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$15, v_side);
        const _p$16 = " ";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$6, _p$16), item_28306));
        const _tmp$7 = v_spindle_ring.val;
        const _p$17 = "cyan";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_barrel, _p$17, item_28306, 0.112, 0.085, 0.091]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.143);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.042);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, _p$15]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$5) {
        const item_28490 = _bind$6[_];
        const _tmp$5 = v_spindle_ring.val;
        const _p$16 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_barrel, _p$16, item_28490, 0.025, 0.091, 0.225]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = v_spindle_ring.val;
    const _p$16 = "charcoal";
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_barrel, _p$16, 0.157, 0.252, 0.145, 0.223]);
    const _p$17 = "Dicing motor stator ";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$6, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$17, v_side));
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.02, 0.294]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$7 = 0;
    while (true) {
      const _ = _tmp$7;
      if (_ < _bind$8) {
        const item_28668 = _bind$9[_];
        const _tmp$8 = v_spindle_ring.val;
        const _p$18 = "copper";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_barrel, _p$18, item_28668, 0.034, 0.143, 0.217]);
        _tmp$7 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$8 = v_spindle_ring.val;
    const _p$18 = "blue";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.345);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_barrel, _p$18, _p$19, 0.037, 0.096, 0.226]);
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.265);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, 2.4]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([0.389, 2.4]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.345);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 1.24])]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$11) {
        const item_28797 = _bind$12[_];
        const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_28797, "0");
        const v_angle = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_28797, "1");
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.256);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$22) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
        const v_y = _p$23;
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(0.256) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
        const v_z = _p$24;
        const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$25 = "blue";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_y, v_z]);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) * _M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_barrel, _p$25, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _p$26, _p$27]), 0.046]);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$28 = "cyan";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) * _M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _p$29, _p$30]);
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) * _M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) * _M0FP36vectie14moontown_2dweb6bridge6number(1.3);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_barrel, _p$28, _tmp$15, _M0FP36vectie14moontown_2dweb6bridge4list([0.54, _p$31, _p$32]), 0.022]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$22 = "Dicing rotating shaft ";
    const v_spindle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_barrel, _M0FP36vectie14moontown_2dweb6bridge3add(_p$22, v_side)]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$23 = "steel";
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
    const _p$25 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_spindle, _p$23, _p$24, 0, 0, 0.164, 1.02, _p$25]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$26 = "purple";
    const _p$27 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_spindle, _p$26, 0.155, 0, 0, 0.267, 0.285, _p$27]);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$28 = "steel";
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.094);
    const _p$30 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_spindle, _p$28, _p$29, 0, 0, 0.308, 0.052, _p$30]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$31, 1]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$14) {
        const item_29272 = _bind$15[_];
        const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$32 = "gold";
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(item_29272) * _M0FP36vectie14moontown_2dweb6bridge6number(0.102);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_spindle, _p$32, 0.101, _p$33, 0.055, 0.238, 0.024, 0.036]);
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_blade_offset.val);
    const v_blade_x = _p$32;
    const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$33 = "Dicing blade ";
    const v_blade = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_spindle, _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, v_side), v_blade_x, 0, 0]);
    const _tmp$18 = v_spindle_ring.val;
    const _p$34 = "steel";
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_face.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_blade, _p$34, 0, _p$35, 0.147, 0.336, 0, _p$36]);
    const _tmp$19 = v_spindle_ring.val;
    const _p$37 = "steelDark";
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_face.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$20 = v_blade_radius.val;
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_cutting_rim = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_blade, _p$37, 0, _p$38, 0.336, _tmp$20, 0, _p$39]);
    const _p$40 = "Dicing cutting rim ";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_cutting_rim, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$40, v_side));
    const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$41 = "charcoal";
    const _p$42 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_blade, _p$41, 0.043, 0, 0, 0.344, 0.05, _p$42]);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$43 = "steel";
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.041);
    const _p$45 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_blade, _p$43, _p$44, 0, 0, 0.327, 0.048, _p$45]);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$46 = "gold";
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.078);
    const _p$48 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_blade, _p$46, _p$47, 0, 0, 0.143, 0.047, _p$48]);
    let v_i = 0;
    let first_29814 = true;
    while (true) {
      if (first_29814) {
        first_29814 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$49)) {
        break;
      }
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$50) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_a = _p$51;
      const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$52 = "charcoal";
      const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.068);
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(0.105) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(0.105) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _p$56 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_blade, _p$52, _p$53, _p$54, _p$55, 0.026, 0.008, _p$56]);
      continue;
    }
    const _tmp$24 = v_spindle_ring.val;
    const _p$49 = "steelDark";
    const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.04);
    const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.53);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_barrel, _p$49, v_blade_x, 0.219, 0.369, 0.406, _p$50, _p$51]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$52 = "Dicing coolant jets ";
    const v_flow = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_barrel, _M0FP36vectie14moontown_2dweb6bridge3add(_p$52, v_side), v_blade_x, 0, 0]);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$53 = "copper";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_barrel, _p$53, 0.425, 0.105, 0.271, 0.133, 0.135, 0.1]);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.172);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.095);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _p$55, 0.384]);
    const _p$56 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_blade_face.val);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$27, _M0FP36vectie14moontown_2dweb6bridge4list([_p$56, _p$57, 0.176])]);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.083);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([0.15, _p$58, 0.401]);
    const _tmp$30 = v_blade_face.val;
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$29, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$30, _p$59, 0.176])]);
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.135);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$60, 0.456]);
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.278);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_blade_radius.val, 2])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [0.278, 2]));
    const v_destinations = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$28, _tmp$31, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$61, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$33, "sqrt", [_p$62])])])]);
    const _p$63 = (arg_0, v_i$2) => {
      const v_from = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_to = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const v_inlet = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, _M0FP36vectie14moontown_2dweb6bridge4text(0)), v_blade_x), 0.026, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, _M0FP36vectie14moontown_2dweb6bridge4text(2)), 0.049)]);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
      const _p$64 = "blue";
      const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge6number(0.145);
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.037);
      const _p$66 = _tmp$35 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$65);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_barrel, _p$64, _M0FP36vectie14moontown_2dweb6bridge4list([0.422, _p$66, 0.321]), v_inlet, 0.028]);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
      const _p$67 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_barrel, _p$67, v_inlet, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, _M0FP36vectie14moontown_2dweb6bridge4text(0)), v_blade_x), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, _M0FP36vectie14moontown_2dweb6bridge4text(1)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, _M0FP36vectie14moontown_2dweb6bridge4text(2))]), 0.043]);
      const _tmp$37 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
      const _p$68 = "cyan";
      const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_flow, _p$68, v_from, v_to, 0.014])]);
      const _p$69 = "Dicing coolant stream ";
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$69, v_side);
      const _p$70 = " ";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$39, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$40, _p$70), v_i$2));
      const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([v_flow]);
      const _p$71 = "white";
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$71]);
      const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_from]);
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([0.024]);
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge4list([0.026]);
      const _p$72 = "x";
      const v_drop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, _M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$43, _tmp$44, _tmp$45, _tmp$46, _tmp$47, _M0FP36vectie14moontown_2dweb6bridge4list([_p$72])]))]);
      const _p$73 = "Dicing coolant tracer ";
      const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$73, v_side);
      const _p$74 = " ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$48, _p$74), v_i$2));
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "drop", _1: v_drop }, { _0: "from", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_from])])) }, { _0: "to", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_to])])) }], 3));
    };
    const v_tracer = _M0FP36vectie14moontown_2dweb6bridge4call(v_destinations, "map", [_p$63]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_flow, "visible", false);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "spindle", _1: v_spindle }, { _0: "blade", _1: v_blade }, { _0: "cuttingRim", _1: v_cutting_rim }, { _0: "flow", _1: v_flow }, { _0: "tracer", _1: v_tracer }], 5));
  };
  v_dicing_spindle.val = _p$10;
  const _p$11 = (v_stage, v_side, v_z) => {
    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
    const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_spindle_spacing.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_offset.val);
    const _p$13 = _tmp * _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
    const v_x = _p$13;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$14 = "Non-contact blade tip setup ";
    const v_setup = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_stage, _M0FP36vectie14moontown_2dweb6bridge3add(_p$14, v_side), v_x, 0.36, v_z]);
    const v_beam_height = 0.014;
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$15 = "frame";
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.048);
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z) - _M0FP36vectie14moontown_2dweb6bridge6number(0.236);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_stage, _p$15, v_x, _p$16, _p$17, 0.56, 0.12, 0.64]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$18 = "charcoal";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_setup, _p$18, 0, _p$19, 0, 0.49, 0.11, 0.25]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$20 = "steelDark";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.259);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_setup, _p$20, 0, _p$21, 0, 0.47, 0.028, 0.23]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$2) {
        const item_31278 = _bind$3[_];
        const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$23 = "steel";
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_setup, _p$23, _p$24, _p$25, 0, 0.109, 0.28, 0.094]);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$26 = "frame";
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.188);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_setup, _p$26, _p$27, v_beam_height, 0, 0.095, 0.13, 0.15]);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$28 = "steelDark";
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.135);
        const _p$30 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_setup, _p$28, _p$29, v_beam_height, 0, 0.075, 0.025, _p$30]);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        let _tmp$11;
        const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(item_31278, 0, "<");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
          const _p$32 = "amber";
          _tmp$11 = _p$32;
        } else {
          const _p$32 = "cyan";
          _tmp$11 = _p$32;
        }
        const _tmp$12 = _tmp$11;
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.119);
        const _p$33 = "x";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_setup, _tmp$12, _p$32, v_beam_height, 0, 0.048, 0.019, _p$33]);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$34 = "blue";
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.246);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.249);
        const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36, _p$37]);
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.181);
        const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_setup, _p$34, _tmp$14, _M0FP36vectie14moontown_2dweb6bridge4list([_p$38, _p$39, 0.05]), 0.026]);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$40 = "cyan";
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.211);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.249);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, _p$42, 0.085]);
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.133);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_setup, _p$40, _tmp$16, _M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 0.064, 0.048]), 0.021]);
        const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$44 = "steel";
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.187);
        const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.085);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$45, _p$46, 0.056]);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31278) * _M0FP36vectie14moontown_2dweb6bridge6number(0.145);
        const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_setup, _p$44, _tmp$18, _M0FP36vectie14moontown_2dweb6bridge4list([_p$47, _p$48, 0.01]), 0.025]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_suffix;
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_side, 0, "<");
    if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
      const _p$24 = "";
      v_suffix = _p$24;
    } else {
      const _p$24 = " right";
      v_suffix = _p$24;
    }
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$24 = "gold";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.061);
    const v_sent = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_setup, _p$24, _p$25, v_beam_height, 0, 0.116, 0.011, 0.015])]);
    const _p$26 = "Blade setup emitter path";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sent, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$26, v_suffix));
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$27 = "gold";
    const v_received = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_setup, _p$27, 0.061, v_beam_height, 0, 0.116, 0.011, 0.015])]);
    const _p$28 = "Blade setup receiver path";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_received, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$28, v_suffix));
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$29 = "green";
    const v_signal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_setup, _p$29, 0.2, 0.087, 0.025, 0.054, 0.026, 0.066])]);
    const _p$30 = "Blade setup receiver indicator";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_signal, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, v_suffix));
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "setup", _1: v_setup }, { _0: "beamHeight", _1: v_beam_height }, { _0: "sent", _1: v_sent }, { _0: "received", _1: v_received }, { _0: "signal", _1: v_signal }], 5));
  };
  v_blade_setup.val = _p$11;
  const _p$12 = (v_stage, v_wafer_radius, v_aperture_x) => {
    const v_turn = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_section = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_ring = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_clamps = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_state = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_markers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_porosity = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_traces = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_fixed_dots = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_hose = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_show_suction = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lock = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$13 = (v_parent, v_name, v_color, v_profile, arg_4, arg_5) => {
      const v_start = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_4, () => 0);
      const v_length = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_5, () => v_turn.val);
      const v_material = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), _M0FP36vectie14moontown_2dweb6bridge4text(v_color)), "clone", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_material, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
      const _p$14 = (arg_0) => {
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
      };
      const v_piece = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$2, _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$14]), 48, v_start, v_length]), v_material]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_piece, "name", v_name);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_parent, "add", [v_piece]);
      return v_piece;
    };
    v_section.val = _p$13;
    const _p$14 = (v_parent, v_name, v_color, v_inner, v_outer, v_lower, v_upper, v_start, v_length) => _M0FP36vectie14moontown_2dweb6bridge6invoke(v_section.val, [v_parent, v_name, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_inner, v_lower]), _M0FP36vectie14moontown_2dweb6bridge4list([v_outer, v_lower]), _M0FP36vectie14moontown_2dweb6bridge4list([v_outer, v_upper]), _M0FP36vectie14moontown_2dweb6bridge4list([v_inner, v_upper]), _M0FP36vectie14moontown_2dweb6bridge4list([v_inner, v_lower])]), v_start, v_length]);
    v_ring.val = _p$14;
    const _p$15 = (v_active, v_p) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_porosity.val, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_markers.val, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_state.val, "visible", v_active)));
      const _tmp = v_traces.val;
      const _p$16 = (arg_0, v_i) => {
        const v_dots = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "dots");
        const v_path = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "path");
        const _p$17 = (v_dot, v_j) => {
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(2.8);
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j) * _M0FP36vectie14moontown_2dweb6bridge6number(3);
            const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, _p$19)) / _M0FP36vectie14moontown_2dweb6bridge6number(6);
            const _p$21 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$18, _p$20)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
            _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "getPoint", [_p$21, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
          } else {
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
          }
          return _M0FP36vectie14moontown_2dweb6bridge7missing;
        };
        return _M0FP36vectie14moontown_2dweb6bridge4call(v_dots, "forEach", [_p$17]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "forEach", [_p$16]);
      const _tmp$2 = v_fixed_dots.val;
      const _p$17 = (v_dot, v_i) => {
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_active)) {
          const _tmp$3 = v_hose.val;
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(3.3);
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_fixed_dots.val, "length"));
          const _p$20 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$18, _p$19)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "getPoint", [_p$20, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
        }
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "forEach", [_p$17]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_show_suction.val = _p$15;
    const _p$16 = (v_swing, v_pressure) => {
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_clamps.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const item_41067 = _bind$3[_];
          const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_41067, "rotation");
          const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6number(1.52);
          const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_swing);
          const _p$18 = _tmp$3 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$17);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$2, "y", _p$18);
          const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_41067, "position");
          const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(0.072);
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pressure);
          const _p$20 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$19);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$4, "y", _p$20);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_lock.val = _p$16;
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    v_turn.val = _p$17;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$18 = "Dicing stationary vacuum shaft";
    const v_stationary = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_stage, _p$18]);
    const _tmp$2 = v_ring.val;
    const _p$19 = "Bored fixed vacuum shaft";
    const _p$20 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_stationary, _p$19, _p$20, 0.041, 0.126, 0.045, 0.217]);
    const _tmp$3 = v_ring.val;
    const _p$21 = "Fixed shaft support flange";
    const _p$22 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_stationary, _p$21, _p$22, 0.041, 0.176, 0.047, 0.07]);
    const _tmp$4 = v_ring.val;
    const _p$23 = "Fixed bearing inner race";
    const _p$24 = "charcoal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_stationary, _p$23, _p$24, 0.126, 0.165, 0.119, 0.191]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
    const _p$25 = "charcoal";
    const v_seal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_stationary, _p$25, 0, 0.218, 0, 0.188]);
    const _p$26 = "Rotary face seal on fixed shaft";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_seal, "name", _p$26);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$27 = "Dicing rotary bearing cage";
    const v_bearing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_stage, _p$27]);
    const v_steel_ball = _M0FP36vectie14moontown_2dweb17equipment__shapes6sphere(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "SphereGeometry"), [0.021, 10, 8]);
    let v_i = 0;
    let first_33516 = true;
    while (true) {
      if (first_33516) {
        first_33516 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 16, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        break;
      }
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_turn.val);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) / _M0FP36vectie14moontown_2dweb6bridge6number(16);
      const v_angle = _p$30;
      const v_ball = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_steel_ball, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel")]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_ball, "position");
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(0.185) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(0.185) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "set", [_p$31, 0.155, _p$32]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_bearing, "add", [v_ball]);
      continue;
    }
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$28 = "Dicing theta rotor";
    const v_rotor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_stage, _p$28]);
    const _tmp$8 = v_ring.val;
    const _p$29 = "Dicing outer bearing race";
    const _p$30 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_rotor, _p$29, _p$30, 0.206, 0.23, 0.119, 0.191]);
    const _tmp$9 = v_ring.val;
    const _p$31 = "Sectioned rotary sleeve";
    const _p$32 = "frame";
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.42);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_rotor, _p$31, _p$32, 0.23, 0.325, 0.088, 0.226, _p$33, _p$34]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$35 = "Dicing sightline cover";
    const v_shield = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_rotor, _p$35]);
    const _tmp$11 = v_ring.val;
    const _p$36 = "Service cover segment";
    const _p$37 = "frame";
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38) * _M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_shield, _p$36, _p$37, 0.23, 0.325, 0.088, 0.226, _p$39, _p$40]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$41 = "Dicing stationary torque motor stator";
    const v_stator = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_stationary, _p$41]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$42 = "Dicing rotating torque motor magnets";
    const v_magnets = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_rotor, _p$42]);
    const _tmp$14 = v_ring.val;
    const _p$43 = "Torque motor stator core";
    const _p$44 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_stator, _p$43, _p$44, 0.126, 0.174, 0.073, 0.115]);
    let v_i$2 = 0;
    let first_34320 = true;
    while (true) {
      if (first_34320) {
        first_34320 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 16, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
        break;
      }
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_turn.val);
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) / _M0FP36vectie14moontown_2dweb6bridge6number(16);
      const v_angle = _p$47;
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$48 = "copper";
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(0.195) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(0.195) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
      const v_coil = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_stator, _p$48, _p$49, 0.093, _p$50, 0.045, 0.038, 0.045]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coil, "rotation"), "y", v_angle);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      let _tmp$17;
      const _p$51 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i$2), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$51)) {
        const _p$52 = "purple";
        _tmp$17 = _p$52;
      } else {
        const _p$52 = "cyan";
        _tmp$17 = _p$52;
      }
      const _tmp$18 = _tmp$17;
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.238) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.238) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
      const v_magnet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_magnets, _tmp$18, _p$52, 0.093, _p$53, 0.053, 0.04, 0.026]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_magnet, "rotation"), "y", v_angle);
      continue;
    }
    const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$45 = "Removable rotary seal plate";
    const v_cap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_rotor, _p$45]);
    const _tmp$16 = v_ring.val;
    const _p$46 = "Seal plate through port";
    const _p$47 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_cap, _p$46, _p$47, 0.041, 0.36, 0.223, 0.256]);
    let v_i$3 = 0;
    let first_34785 = true;
    while (true) {
      if (first_34785) {
        first_34785 = false;
      } else {
        v_i$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$3, 1);
        v_i$3;
      }
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$3, 8, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$48)) {
        break;
      }
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) * _M0FP36vectie14moontown_2dweb6bridge6number(v_turn.val);
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$49) / _M0FP36vectie14moontown_2dweb6bridge6number(8);
      const v_angle = _p$50;
      const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$51 = "frame";
      const _p$52 = _M0FP36vectie14moontown_2dweb6bridge6number(0.319) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.319) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_cap, _p$51, _p$52, 0.26, _p$53, 0.046, 0.019]);
      continue;
    }
    const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$48 = "Dicing vacuum plenum";
    const v_plenum = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_rotor, _p$48]);
    const _tmp$18 = v_ring.val;
    const _p$49 = "Manifold floor with shaft port";
    const _p$50 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_plenum, _p$49, _p$50, 0.041, 0.633, 0.258, 0.283]);
    const _tmp$19 = v_ring.val;
    const _p$51 = "Machined porous plate recess";
    const _p$52 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_plenum, _p$51, _p$52, 0.598, 0.638, 0.283, 0.36]);
    let v_i$4 = 0;
    let first_35133 = true;
    while (true) {
      if (first_35133) {
        first_35133 = false;
      } else {
        v_i$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$4, 1);
        v_i$4;
      }
      const _p$53 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$4, 6, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$53)) {
        break;
      }
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$54 = "Vacuum plenum support rib";
      const v_support = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_plenum, _p$54]);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_support, "rotation");
      const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_i$4, 0.5)) * _M0FP36vectie14moontown_2dweb6bridge6number(v_turn.val);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$55) / _M0FP36vectie14moontown_2dweb6bridge6number(6);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "y", _p$56);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$57 = "frame";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_support, _p$57, 0, 0.296, 0.355, 0.048, 0.026, 0.45]);
      continue;
    }
    const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$53 = "Dicing porous ceramic insert";
    const v_ceramic = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_rotor, _p$53]);
    const v_face_y = 0.36;
    const v_face = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "absarc", [0, 0, 0.598, 0, v_turn.val]);
    const v_sites = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 1]), _M0FP36vectie14moontown_2dweb6bridge4list([0.18, 6]), _M0FP36vectie14moontown_2dweb6bridge4list([0.34, 12]), _M0FP36vectie14moontown_2dweb6bridge4list([0.51, 18])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$2) {
        const item_35482 = _bind$3[_];
        const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_35482, "0");
        const v_count = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_35482, "1");
        const v_i$5 = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(0);
        let first_35552 = true;
        while (true) {
          if (first_35552) {
            first_35552 = false;
          } else {
            v_i$5.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$5.val, 1);
            v_i$5.val;
          }
          const _p$54 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$5.val, v_count, "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$54)) {
            break;
          }
          const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$5.val) * _M0FP36vectie14moontown_2dweb6bridge6number(v_turn.val);
          const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$55) / _M0FP36vectie14moontown_2dweb6bridge6number(v_count);
          const v_angle = _p$56;
          const _p$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
          const v_x = _p$57;
          const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
          const v_z = _p$58;
          const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_face, "holes");
          const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
          const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$22, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$23, "absarc", [v_x, _p$59, 0.012, 0, v_turn.val, true])]);
          const _p$60 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_radius, 0.51);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$60, () => {
            const _p$61 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i$5.val), _M0FP36vectie14moontown_2dweb6bridge6number(3));
            const _p$62 = _M0FP36vectie14moontown_2dweb6bridge5equal(_p$61, 0);
            return _p$62;
          }))) {
            _M0FP36vectie14moontown_2dweb6bridge4call(v_sites, "push", [_M0FP36vectie14moontown_2dweb6bridge4list([v_x, v_z])]);
          }
          continue;
        }
        _tmp$21 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_plate = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_face, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.054 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 14 }], 3))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "skin")]);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "rotation");
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$54) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "x", _p$55);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "position");
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_face_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.054);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "y", _p$56);
    const _p$57 = "Dicing ceramic face with open pores";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_plate, "name", _p$57);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ceramic, "add", [v_plate]);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$58 = "Dicing film-frame carrier";
    const v_carrier = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_rotor, _p$58]);
    const _tmp$25 = v_ring.val;
    const _p$59 = "Stainless dicing frame";
    const _p$60 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_carrier, _p$59, _p$60, 0.699, 0.804, 0.306, 0.344]);
    const _tmp$26 = v_section.val;
    const _p$61 = "Dicing tape on frame";
    const _p$62 = "cyan";
    const v_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_carrier, _p$61, _p$62, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.36]), _M0FP36vectie14moontown_2dweb6bridge4list([0.596, 0.36]), _M0FP36vectie14moontown_2dweb6bridge4list([0.704, 0.326]), _M0FP36vectie14moontown_2dweb6bridge4list([0.704, 0.337]), _M0FP36vectie14moontown_2dweb6bridge4list([0.598, 0.373]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.373]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.36])])]);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$63) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$64, 0.04);
    const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.5);
    const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$65) - _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "absarc", [0, 0, v_wafer_radius, _tmp$28, _p$66]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_wafer_radius);
    const v_wafer_shape = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "lineTo", [0, _M0FP36vectie14moontown_2dweb6bridge3add(_p$67, 0.02)]), "closePath", []);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_wafer_shape, "holes");
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_aperture_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.063);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "moveTo", [_p$68, _p$69]);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge3add(v_aperture_x, 0.063);
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "lineTo", [_tmp$33, _p$70]), "lineTo", [_M0FP36vectie14moontown_2dweb6bridge3add(v_aperture_x, 0.063), 0.063]);
    const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_aperture_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.063);
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$34, "lineTo", [_p$71, 0.063]), "closePath", [])]);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$72 = "PK-11 reference die aperture";
    const v_aperture = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_carrier, _p$72, v_aperture_x, 0.373, 0]);
    const _tmp$36 = v_die_tape.val;
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([0.045, 0.063, 0.085, 0.1, 0.118]);
    const _p$73 = "PK-11 tracked wafer tape window";
    const v_deform_witness_tape = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_aperture, 0.0004, _tmp$37, _p$73]);
    const v_sample = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_wafer_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.038 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 36 }], 3))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "blue")]);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "rotation");
    const _p$74 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$74) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$38, "x", _p$75);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "position"), "y", 0.373);
    const _p$76 = "Dicing indexed wafer";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "name", _p$76);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_carrier, "add", [v_sample]);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$77 = "Dicing street grid";
    const v_wafer_grid = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [v_carrier, _p$77]);
    const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(4);
    let v_i$5 = _p$78;
    let first_37213 = true;
    while (true) {
      if (first_37213) {
        first_37213 = false;
      } else {
        v_i$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$5, 1);
        v_i$5;
      }
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$5, 4, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$79)) {
        break;
      }
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$5) * _M0FP36vectie14moontown_2dweb6bridge6number(0.12);
      const v_offset = _p$80;
      const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [0.54, 2])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_offset, 2]));
      const _p$82 = _tmp$40 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "sqrt", [_p$81]));
      const v_chord = _p$82;
      const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$83 = "steel";
      const v_street = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_wafer_grid, _p$83, v_offset, 0.413, 0, 0.009, 0.004, v_chord]);
      const _p$84 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_i$5]), 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$84)) {
        const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving"), [v_street]);
        const _p$85 = "Dicing coupon street ";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$43, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$85, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sign", [v_i$5])));
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i$5)) {
        const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$85 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_wafer_grid, _p$85, 0, 0.413, v_offset, v_chord, 0.004, 0.009]);
      }
      continue;
    }
    const _p$79 = (v_material, v_opacity) => {
      const v_tint = _M0FP36vectie14moontown_2dweb6bridge4call(v_material, "clone", []);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_tint, "transparent", true);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_tint, "opacity", v_opacity);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_tint, "depthWrite", false);
      return v_tint;
    };
    const v_traceable = _p$79;
    const v_clear_sample = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_traceable, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "material"), 0.33]);
    const v_clear_film = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_traceable, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "material"), 0.47]);
    const v_film_material = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_film, "material");
    const _tmp$40 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$80 = "PK-11 film-frame transfer datum";
    const v_pickup_datum = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$40, [v_carrier, _p$80, 0, 0.344, 0]);
    const _p$81 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$81, 1]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$41 = 0;
    while (true) {
      const _ = _tmp$41;
      if (_ < _bind$5) {
        const item_37956 = _bind$6[_];
        const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
        const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$82 = "gold";
        const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(item_37956) * _M0FP36vectie14moontown_2dweb6bridge6number(0.752);
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_pickup_datum, _p$82, _p$83, 0.002, 0, 0.071, 0.015, 0.095])]);
        const _p$84 = "PK-11 frame handling lug ";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$84, item_37956));
        _tmp$41 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, 1]);
    const _p$83 = (v_side) => {
      const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$84 = "steelDark";
      const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.526);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_rotor, _p$84, _p$85, 0.2, 0, 0.447, 0.058, 0.194]);
      const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$86, 0.063]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$44 = 0;
      while (true) {
        const _ = _tmp$44;
        if (_ < _bind$8) {
          const item_38192 = _bind$9[_];
          const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
          const _p$87 = "steel";
          const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.435);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_rotor, _p$87, _p$88, 0.234, item_38192, 0.046, 0.016]);
          _tmp$44 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$87 = "Pneumatic dicing clamp ";
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$87, v_side);
      const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.895);
      const v_base = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_rotor, _tmp$46, _p$88, 0.272, 0]);
      const _tmp$47 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_base, "rotation");
      let _tmp$48;
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_side, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$89)) {
        _tmp$48 = 0;
      } else {
        _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI");
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$47, "y", _tmp$48);
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$90 = "frame";
      const _p$91 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.075);
      const _p$92 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.083);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_base, _p$90, _p$91, _p$92, 0, 0.36, 0.065, 0.218]);
      const _tmp$50 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$93 = "steel";
      const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_base, _p$93, _p$94, 0.0225, 0, 0.084, 0.023, 0.18]);
      const _tmp$51 = v_ring.val;
      const _p$95 = "Clamp actuator wall";
      const _p$96 = "steelDark";
      const _p$97 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.051);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_base, _p$95, _p$96, 0.026, 0.078, _p$97, 0.045]);
      const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$98 = "copper";
      const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.026);
      const _p$100 = "z";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [v_base, _p$98, 0.063, _p$99, 0.074, 0.062, 0.051, _p$100]);
      const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$101 = "Swing clamp jaw ";
      const v_jaw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [v_base, _M0FP36vectie14moontown_2dweb6bridge3add(_p$101, v_side)]);
      const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$102 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [v_jaw, _p$102, 0, 0.05, 0, 0.048, 0.135]);
      const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$103 = "gold";
      const _p$104 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.083);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [v_jaw, _p$103, _p$104, 0.091, 0, 0.218, 0.028, 0.079]);
      const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$105 = "charcoal";
      const _p$106 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
      const v_foot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [v_jaw, _p$105, _p$106, 0.083, 0, 0.063, 0.022, 0.084])]);
      const _p$107 = "Dicing frame contact pad ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_foot, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$107, v_side));
      return v_jaw;
    };
    v_clamps.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$42, "map", [_p$83]);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$84 = "Fixed rotary vacuum feed";
    const v_valve = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_stage, _p$84, 0.58, 0.111, 0.68]);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$85 = "charcoal";
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_valve, _p$85, 0.068, _p$86, 0, 0.196, 0.106, 0.166]);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$87 = "steel";
    const _p$88 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_valve, _p$87, 0, 0, 0, 0.104, 0.084, _p$88]);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$47 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$89 = "green";
    v_state.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_valve, _p$89, 0.093, 0.037, 0.079, 0.057, 0.024, 0.016])]);
    const v_corners = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0, 0.074, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.03, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.03, 0.56]), _M0FP36vectie14moontown_2dweb6bridge4list([0.23, 0.03, 0.66]), _M0FP36vectie14moontown_2dweb6bridge4list([0.54, 0.111, 0.68])]);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge4call(v_corners, "slice", [1]);
    const _p$90 = (v_end, v_i$6) => _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_corners, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$6)), v_end]);
    const v_routes = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "map", [_p$90]);
    const v_air = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 10415859 }], 1))]);
    const v_pipe = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_traceable, [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "blue"), 0.42]);
    const _p$91 = (arg_0) => {
      const v_start = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_end = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
      const _p$92 = "blue";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_stage, _p$92, v_start, v_end, 0.038]), "material", v_pipe);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_routes, "forEach", [_p$91]);
    const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$92 = "Dicing suction paths";
    v_markers.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_stage, _p$92]);
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferGeometry"), []);
    const _p$93 = (v_coordinates) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_coordinates])]));
    const v_flow = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$50, "setFromPoints", [_M0FP36vectie14moontown_2dweb6bridge4call(v_corners, "map", [_p$93])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_markers.val, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Line"), [v_flow, _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: _M0FP36vectie14moontown_2dweb18equipment__support8required(v_air, "color") }], 1))])])]);
    const _p$94 = (v_coordinates) => {
      const v_path = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CurvePath"), []);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge4call(v_coordinates, "slice", [1]);
      const _p$95 = (v_end, v_i$6) => _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineCurve3"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coordinates, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$6))])])), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_end])]))])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "forEach", [_p$95]);
      return v_path;
    };
    const v_line_path = _p$94;
    const _tmp$51 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$95 = "Dicing rotating suction paths";
    v_porosity.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [v_rotor, _p$95]);
    const _p$96 = (arg_0) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _tmp$54 = v_porosity.val;
      const _p$97 = "cyan";
      const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$52, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$53, [_tmp$54, _p$97, 0, 0, 0, 0.022, 0.016])]);
      const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _tmp$58 = v_porosity.val;
      const _p$98 = "cyan";
      const v_dots = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$55, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$57, [_tmp$58, _p$98, 0, 0, 0, 0.022, 0.016])])]);
      const _p$99 = (v_dot) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "material", v_air);
        const _p$100 = "Dicing suction tracer";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", _p$100);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_dots, "forEach", [_p$99]);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "dots", _1: v_dots }, { _0: "path", _1: _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line_path, [_M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.36, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_x, 0.291, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.291, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.074, 0])])]) }], 2));
    };
    v_traces.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_sites, "map", [_p$96]);
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 7 }], 1));
    const _p$97 = () => {
      const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _tmp$56 = v_markers.val;
      const _p$98 = "cyan";
      const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$55, [_tmp$56, _p$98, 0, 0, 0, 0.025, 0.025])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "material", v_air);
      const _p$99 = "Dicing fixed suction tracer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", _p$99);
      return v_dot;
    };
    v_fixed_dots.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$52, "from", [_tmp$53, _p$97]);
    v_hose.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_line_path, [v_corners]);
    const _tmp$54 = { _0: "carrier", _1: v_carrier };
    const _tmp$55 = { _0: "aperture", _1: v_aperture };
    const _tmp$56 = { _0: "pickupDatum", _1: v_pickup_datum };
    const _tmp$57 = { _0: "deformWitnessTape", _1: v_deform_witness_tape };
    const _p$98 = (v_t, v_selected) => {
      const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const v_gap = _p$99;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rotor, "rotation"), "y", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bearing, "rotation"), "y", 0));
      const _p$100 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_shield, "visible", _p$100);
      const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cap, "position");
      const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(0.102) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "y", _p$101);
      const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plenum, "position");
      const _p$102 = _M0FP36vectie14moontown_2dweb6bridge6number(0.228) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "y", _p$102);
      const _tmp$60 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_ceramic, "position");
      const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(0.406) * _M0FP36vectie14moontown_2dweb6bridge6number(v_gap);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$60, "y", _p$103);
      const _tmp$61 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_carrier, "position");
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6number(0.622);
      const _p$104 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_t, 0, 0.73]));
      const _p$105 = _tmp$62 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$104);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$61, "set", [0, _p$105, 0]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_deform_witness_tape, [0]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "blue"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "material", v_film_material);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lock.val, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_t, 0.73, 0.9]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_t, 0.9, 1])]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_suction.val, [false, 0]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$58 = { _0: "mount", _1: _p$98 };
    const _p$99 = (v_p) => {
      const _p$100 = (v_start, v_peak, v_back, v_end) => {
        const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, v_start, v_peak])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, v_back, v_end]));
        return _p$101;
      };
      const v_sweep = _p$100;
      const _p$101 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.225, ">");
      const v_hold = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$101, () => {
        const _p$102 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.858, "<");
        return _p$102;
      });
      const v_rotation = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.468, 0.565]);
      const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rotor, "rotation");
      const _p$102 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$102) * _M0FP36vectie14moontown_2dweb6bridge6number(v_rotation);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$59, "y", _p$103);
      const _tmp$60 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bearing, "rotation");
      const _p$104 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rotor, "rotation"), "y")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$60, "y", _p$104);
      const _p$105 = _M0FP36vectie14moontown_2dweb6bridge6number(0.58) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_sweep, [0.25, 0.34, 0.38, 0.452]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_sweep, [0.59, 0.69, 0.734, 0.82])));
      const v_travel = _p$105;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "z", _M0FP36vectie14moontown_2dweb6bridge3add(0.28, v_travel));
      const _tmp$61 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_carrier, "position");
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6number(0.079);
      const _p$106 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.014, 0.113]));
      const _p$107 = _tmp$62 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$106, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.949, 1])));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$61, "y", _p$107);
      const _tmp$63 = v_lock.val;
      const _p$108 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.113, 0.172])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.907, 0.946]));
      const _p$109 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.174, 0.219])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.862, 0.903]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_p$108, _p$109]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_sample, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_hold) ? v_clear_sample : _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "blue"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_film, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_hold) ? v_clear_film : v_film_material);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_show_suction.val, [v_hold, v_p]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$54, _tmp$55, _tmp$56, _tmp$57, _tmp$58, { _0: "run", _1: _p$99 }], 6));
  };
  v_dicing_chuck.val = _p$12;
  const _p$13 = (v_root, v_left, v_right, v_z, v_seat_height) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$14 = "PK-11 film-frame transfer bridge";
    const v_bridge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$14]);
    const v_beam_y = 3.24;
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.24, 0.89]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_42564 = _bind$3[_];
        const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$15 = "frame";
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_left, v_right)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(v_left);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_bridge, _p$15, _p$16, v_beam_y, item_42564, _M0FP36vectie14moontown_2dweb6bridge3add(_p$17, 0.78), 0.13, 0.12]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$18 = "steel";
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_left, v_right)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3add(v_beam_y, 0.083);
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(v_left);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_bridge, _p$18, _p$19, _tmp$5, item_42564, _M0FP36vectie14moontown_2dweb6bridge3add(_p$20, 0.68), 0.045, 0.055]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_left) - _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.39)]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$5) {
        const item_42768 = _bind$6[_];
        const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$16 = "frame";
        const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_bridge, _p$16, item_42768, 1.89, _p$17, 0.14, 2.81, 0.18]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$16 = "PK-11 bridge carriage";
    const v_trolley = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_bridge, _p$16]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$17 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_trolley, _p$17, 0, v_beam_y, 0.54, 0.43, 0.19, 0.86]);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.24, 0.89]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$8) {
        const item_42967 = _bind$9[_];
        const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$18 = "steel";
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3add(v_beam_y, 0.09);
        const _p$19 = "z";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_trolley, _p$18, 0, _tmp$8, item_42967, 0.13, 0.26, _p$19]);
        _tmp$6 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$18 = "PK-11 frame gripper";
    const v_grip = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_trolley, _p$18]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$19 = "steel";
    const v_stem = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_grip, _p$19, 0, 0, 0, 0.11, 1])]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$20 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_grip, _p$20, 0, 0.18, 0, 1.65, 0.086, 0.23]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 1]);
    const _p$22 = (v_side) => {
      const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$23 = "PK-11 gripping pad ";
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$23, v_side);
      const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.752);
      const v_jaw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_grip, _tmp$13, _p$24, 0.02, 0]);
      const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$25 = "amber";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_jaw, _p$25, 0, 0.063, 0, 0.1, 0.126, 0.105]);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$26 = "steel";
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_jaw, _p$26, 0, 0, 0, 0.095, 0.021, 0.095]);
      const _p$27 = "PK-11 grip shoe ";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$16, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$27, v_side));
      const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$28 = "steelDark";
      const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_jaw, _p$28, 0, _p$29, 0, 0.095, 0.01, 0.095]);
      return v_jaw;
    };
    const v_jaws = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$22]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$23 = "PK-11 frame receiver socket";
    const v_seat = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_bridge, _p$23, v_right, v_seat_height, v_z]);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$24, 1]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$13 = 0;
    while (true) {
      const _ = _tmp$13;
      if (_ < _bind$11) {
        const item_43588 = _bind$12[_];
        const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$25 = "frame";
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(item_43588) * _M0FP36vectie14moontown_2dweb6bridge6number(0.752);
        const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.087);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_seat, _p$25, _p$26, _p$27, 0, 0.14, 0.15, 0.14]);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.125);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.125]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$15 = 0;
        while (true) {
          const _$2 = _tmp$15;
          if (_$2 < _bind$14) {
            const item_43676 = _bind$15[_$2];
            const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$29 = "steel";
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(item_43588) * _M0FP36vectie14moontown_2dweb6bridge6number(0.752);
            const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.013);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_seat, _p$29, _p$30, _p$31, item_43676, 0.128, 0.026, 0.09]);
            _tmp$15 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$29 = "gold";
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(item_43588) * _M0FP36vectie14moontown_2dweb6bridge6number(0.806);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_seat, _p$29, _p$30, 0.017, 0, 0.026, 0.061, 0.126]);
        _tmp$13 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$14 = { _0: "bridge", _1: v_bridge };
    const _tmp$15 = { _0: "seat", _1: v_seat };
    const _tmp$16 = { _0: "grip", _1: v_grip };
    const _p$25 = (v_t) => {
      const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_trolley, "position");
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
      const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$27 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$26);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "y", _p$27);
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_trolley, "position");
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$30 = _tmp$20 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "z", _p$30);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$17 = { _0: "mount", _1: _p$25 };
    const _p$26 = (v_x, v_y, v_z$2, v_clamp, v_park) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_trolley, "position"), "x", v_x);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_grip, "position");
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.344);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) * _M0FP36vectie14moontown_2dweb6bridge6number(v_park);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "set", [0, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$19, _p$27), v_z$2]);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_stem, "position");
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_beam_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_grip, "position"), "y"));
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$20, "y", _p$29);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_stem, "scale");
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_beam_y) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_grip, "position"), "y"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "y", _p$30);
      const _p$31 = (v_jaw, v_i) => {
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_jaw, "position");
        let _tmp$23;
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$32)) {
          const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          _tmp$23 = _p$33;
        } else {
          _tmp$23 = 1;
        }
        const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_tmp$23);
        const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_clamp);
        const _p$34 = _tmp$25 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$33);
        const _p$35 = _tmp$24 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.752, _p$34));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$22, "x", _p$35);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(v_jaws, "forEach", [_p$31]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, _tmp$17, { _0: "run", _1: _p$26 }], 5));
  };
  v_frame_transfer.val = _p$13;
  const _p$14 = (v_root, v_carrier, v_left) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$15 = "PK-11 groove inspection microscope";
    const v_root_gauge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$15, v_left, 0, 0]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.93);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 0.93]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_44335 = _bind$3[_];
        const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$17 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_root_gauge, _p$17, item_44335, 1.56, 0.68, 0.15, 1.99, 0.18]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$17 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_root_gauge, _p$17, 0, 2.46, 0.68, 2.13, 0.23, 0.2]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$18 = "PK-11 groove profiler head";
    const v_optics = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_root_gauge, _p$18, 0, 2.15, 0.68]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$19 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_optics, _p$19, 0, 0.24, 0, 0.38, 0.25, 0.31]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$20 = "charcoal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_optics, _p$20, 0, 0, 0, 0.22, 0.37]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$21 = "cyan";
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.201);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_optics, _p$21, 0, _p$22, 0, 0.14, 0.042]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$23 = "cyan";
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
    const v_beam = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_optics, _p$23, 0, _p$24, 0, 0.019, 0.7, 0.019]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_beam, "material", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 7796191 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.55 }], 3))]));
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$25 = "PK-11 cut profiles";
    const v_readings = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_carrier, _p$25]);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 1]);
    const _p$27 = (v_side) => {
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0, 0.2]);
      const _p$29 = (v_z, v_i) => {
        const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _p$30 = "PK-11 cut section ";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, v_side);
        const _p$31 = " ";
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$13, _p$31), v_i);
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.24);
        const v_slice = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_readings, _tmp$14, _p$32, 0.411, v_z]);
        const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 1]);
        const _p$34 = (v_direction) => {
          const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
          const _p$35 = "PK-11 groove wall ";
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, v_side);
          const _p$36 = " ";
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$36), v_i);
          const _p$37 = " ";
          return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_slice, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$18, _p$37), v_direction)]);
        };
        const v_walls = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "map", [_p$34]);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _p$35 = "PK-11 groove floor ";
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, v_side);
        const _p$36 = " ";
        const v_floor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_slice, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$17, _p$36), v_i)]);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_walls, _M0FP36vectie14moontown_2dweb6bridge4text(1));
        const _p$37 = "PK-11 chip boundary ";
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$37, v_side);
        const _p$38 = " ";
        const v_chip = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$20, _p$38), v_i), 0.0025, 0, 0]);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_walls);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$21 = 0;
        while (true) {
          const _ = _tmp$21;
          if (_ < _bind$5) {
            const item_45259 = _bind$6[_];
            const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$39 = "gold";
            const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.004);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [item_45259, _p$39, 0, _p$40, 0, 0.005, 0.007, 0.026]);
            _tmp$21 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$39 = "purple";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_floor, _p$39, 0, 0, 0, 0.025, 0.002, 0.021]);
        const v_notch = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), "moveTo", [0, 0]), "lineTo", [0.007, 0.008]), "lineTo", [0, 0.015]), "closePath", []);
        const v_edge = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_notch, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.002 }, { _0: "bevelEnabled", _1: false }], 2))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "charcoal")]);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_edge, "rotation");
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$23, "x", _p$41);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_chip, "add", [v_edge]);
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "slice", _1: v_slice }, { _0: "walls", _1: v_walls }, { _0: "floor", _1: v_floor }], 3));
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "map", [_p$29]);
    };
    const v_sites = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$10, "map", [_p$27]);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "rootGauge", _1: v_root_gauge }, { _0: "optics", _1: v_optics }, { _0: "readings", _1: v_readings }, { _0: "sites", _1: v_sites }], 4));
  };
  v_groove_profiler.val = _p$14;
  const _p$15 = (v_root, v_shell) => {
    const v_chuck = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_setup_travel = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_die = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_follow_coupon = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$16 = () => {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_die.val, "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(v_root, "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck.val, "aperture"), "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0, 0.02, 0])])])]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_die.val, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck.val, "carrier"), "parent"), "rotation"), "y"));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_follow_coupon.val = _p$16;
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
    const v_left = _p$17;
    const v_right = 1.96;
    const v_wafer_radius = 0.575;
    const v_aperture_x = 0.4;
    const v_inspecting_chuck = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(false);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "bench"), [v_root, v_left, 0, 3.35, 3.65]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "bench"), [v_root, v_right, 0, 3.35, 2.13]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dfd6363_cover.val, [v_shell, v_left]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ad830_plus_cover.val, [v_shell, v_right]);
    const v_controller_inspection = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_ad830_plus_controller.val, [v_root, v_right]);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$18 = "真空走台";
    const v_stage = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$18, v_left, 0.8, 0.28]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "railPair"), [v_root, v_left, 0.62, 0.02, 1.13, 3.65]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_46254 = _bind$3[_];
        const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$20 = "steelDark";
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(item_46254) * _M0FP36vectie14moontown_2dweb6bridge6number(0.477);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.07);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_stage, _p$20, _p$21, 0, _p$22, 0.48, 0.14, 1.3]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$20 = "frame";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_stage, _p$20, 0, 0.019, _p$21, 0.67, 0.096, 0.141]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.565);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 0.565]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$5) {
        const item_46390 = _bind$6[_];
        const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 0.51]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$5 = 0;
        while (true) {
          const _$2 = _tmp$5;
          if (_$2 < _bind$8) {
            const item_46420 = _bind$9[_$2];
            const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$24 = "frame";
            const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.062);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_stage, _p$24, item_46390, _p$25, item_46420, 0.171, 0.037, 0.28]);
            _tmp$5 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    v_chuck.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dicing_chuck.val, [v_stage, v_wafer_radius, v_aperture_x]);
    const v_profiler = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_groove_profiler.val, [v_root, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck.val, "carrier"), v_left]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_wafer_radius, 2]));
    const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
    const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_spindle_spacing.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_offset.val);
    const _p$24 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$7, "pow", [_p$23, 2]));
    const v_cut_length = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "sqrt", [_p$24]);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 1]);
    const _p$26 = (v_side) => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck.val, "carrier");
      const _p$27 = "charcoal";
      const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_spindle_spacing.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_offset.val);
      const _p$29 = _tmp$12 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_face.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_mark = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$27, _p$29, 0.416, 0, _p$30, 0.006, 1])]);
      const _p$31 = "Dicing kerf witness ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_mark, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$31, v_side));
      return v_mark;
    };
    const v_kerfs = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$8, "map", [_p$26]);
    const _p$27 = (v_p) => {
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(v_setup_travel.val);
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.01, 0.085])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.23, 0.31]));
      const _p$29 = _tmp$9 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge3add(0.28, _p$29);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.36, 0.98])) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "sin", [_p$31])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.98);
      return _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$10, _p$32);
    };
    const v_stage_at = _p$27;
    const _p$28 = (v_p, v_offset) => {
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.355, 0.42])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.92, 0.97]));
      const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_offset, _M0FP36vectie14moontown_2dweb6bridge3add(v_cut_length, 0.024), _M0FP36vectie14moontown_2dweb6bridge3add(v_cut_length, 0.15)]));
      const _p$31 = _tmp$9 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
      return _p$31;
    };
    const v_lowered = _p$28;
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.35);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 1.35]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$8) {
        const item_47239 = _bind$9[_];
        const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$30 = "frame";
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left, item_47239);
        const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.8);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_root, _p$30, _tmp$11, 1.5, _p$31, 0.25, 2, 0.31]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$30 = "steelDark";
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.81);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_root, _p$30, v_left, 2.35, _p$31, 2.64, 0.28, 0.28]);
    const v_saws = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 1]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$11) {
        const item_47419 = _bind$12[_];
        const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _p$33 = "Dicing opposed spindle ";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, item_47419);
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(item_47419) * _M0FP36vectie14moontown_2dweb6bridge6number(v_spindle_spacing.val);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left, _p$34);
        const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(item_47419) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        const v_saw = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_root, _tmp$13, _tmp$14, 1.56, _p$35]);
        const object_47572 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
        _M0FP36vectie14moontown_2dweb6bridge3put(object_47572, "saw", v_saw);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_47572, "side", item_47419);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_47572, _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dicing_spindle.val, [v_saw, item_47419])]);
        const _tmp$15 = v_blade_setup.val;
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(item_47419) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
        _M0FP36vectie14moontown_2dweb6bridge3put(object_47572, "sensor", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_stage, item_47419, _M0FP36vectie14moontown_2dweb6bridge3add(1.226, _p$36)]));
        _M0FP36vectie14moontown_2dweb6bridge4call(v_saws, "push", [object_47572]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_handler = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dfd_frame_handling.val, [v_root, v_left]);
    const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_saws, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "saw"), "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_saws, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "sensor"), "setup"), "position"), "z"));
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) - _M0FP36vectie14moontown_2dweb6bridge6number(0.28);
    v_setup_travel.val = _p$34;
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$35 = "供料转盘";
    const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    const v_frame = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_root, _p$35, _p$36, 0.99, 0.63]);
    const v_tape_height = 0.12;
    const v_tape_y = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame, "position"), "y"), v_tape_height);
    const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) - _M0FP36vectie14moontown_2dweb6bridge6number(v_aperture_x);
    const v_receiver_x = _p$38;
    const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_tape_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.373);
    const v_receiver_y = _p$39;
    const v_transfer = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_frame_transfer.val, [v_root, v_left, v_receiver_x, 0.63, _M0FP36vectie14moontown_2dweb6bridge3add(v_receiver_y, 0.306)]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.386, 0.073]), _M0FP36vectie14moontown_2dweb6bridge4list([0.454, 0.073]), _M0FP36vectie14moontown_2dweb6bridge4list([0.454, 0.124]), _M0FP36vectie14moontown_2dweb6bridge4list([0.386, 0.124]), _M0FP36vectie14moontown_2dweb6bridge4list([0.386, 0.073])]);
    const _p$40 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const v_ring_profile = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "map", [_p$40]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_frame, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), v_ring_profile, 48]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steelDark")])]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
    const _p$41 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_frame, _p$41, 0, 0.124, 0, 0.864]);
    const v_deform_tape = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_die_tape.val, [v_frame, v_tape_height]);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_x = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$42);
    let first_48374 = true;
    while (true) {
      if (first_48374) {
        first_48374 = false;
      } else {
        v_x.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_x.val, 1);
        v_x.val;
      }
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x.val, 2, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
        break;
      }
      const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
      const v_z = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$44);
      let first_48410 = true;
      while (true) {
        if (first_48410) {
          first_48410 = false;
        } else {
          v_z.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_z.val, 1);
          v_z.val;
        }
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_z.val, 2, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
          break;
        }
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_x.val]), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_z.val])), 3, ">");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$46, () => {
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_x.val, 0);
          return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$47, () => {
            const _p$48 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_z.val, 0);
            return _p$48;
          });
        }))) {
          continue;
        }
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$47 = "gold";
        const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.153);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3add(v_tape_height, 0.011);
        const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.153);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_frame, _p$47, _p$48, _tmp$16, _p$49, 0.066, 0.022, 0.066]);
        continue;
      }
      continue;
    }
    const v_die_y = _M0FP36vectie14moontown_2dweb6bridge3add(v_tape_y, 0.02);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$43 = "gold";
    const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    v_die.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_root, _p$43, _p$44, v_die_y, 0.63, 0.12, 0.04, 0.12])]);
    const _tmp$17 = v_die.val;
    const _p$45 = "Tracked picked bare die";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "name", _p$45);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 1]);
    const _p$47 = (v_side, v_index) => {
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _tmp$21 = v_die.val;
      const _p$48 = "white";
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.365);
      const _p$50 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.365);
      const v_fiducial = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [_tmp$21, _p$48, _p$49, 0.515, _p$50, 0.1, 0.03, 0.1])]);
      const _p$51 = "PK-11 die corner ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_fiducial, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$51, v_index));
      return _M0FP36vectie14moontown_2dweb6bridge4list([v_side, v_index]);
    };
    const v_receiver_corners = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "map", [_p$47]);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$48 = "Tape underside ejector";
    const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
    const v_ejector = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_root, _p$48, _p$49, 0.84, 0.63]);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([0.122, _p$50]);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([0.182, _p$51]);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([0.182, 0.202]);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([0.122, 0.202]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, _tmp$21, _tmp$22, _tmp$23, _M0FP36vectie14moontown_2dweb6bridge4list([0.122, _p$52])]);
    const _p$53 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const v_barrel_profile = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "map", [_p$53]);
    const v_barrel_material = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "charcoal"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_barrel_material, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
    const _p$55 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.12);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ejector, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$25, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$26, v_barrel_profile, 26, _p$54, _p$55]), v_barrel_material])]);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$56 = "steel";
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.17);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_ejector, _p$56, 0, _p$57, 0, 0.365, 0.043]);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_cap_shape = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "absarc", [0, 0, 0.178, 0, _p$58, false]);
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.041);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$59, 0.041]);
    const _p$60 = (v_x$2) => {
      const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.041);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$61, 0.041]);
      const _p$62 = (v_z) => _M0FP36vectie14moontown_2dweb6bridge4list([v_x$2, v_z]);
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$30, "map", [_p$62]);
    };
    const v_pin_positions = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "flatMap", [_p$60]);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pin_positions);
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$30 = 0;
    while (true) {
      const _ = _tmp$30;
      if (_ < _bind$14) {
        const item_49576 = _bind$15[_];
        const v_x$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_49576, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_49576, "1");
        const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cap_shape, "holes");
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
        const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
        const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "absarc", [v_x$2, _p$61, 0.014, 0, _p$62, true])]);
        _tmp$30 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let v_i = 0;
    let first_49685 = true;
    while (true) {
      if (first_49685) {
        first_49685 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$61 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 12, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$61)) {
        break;
      }
      const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$63 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$62) / _M0FP36vectie14moontown_2dweb6bridge6number(6);
      const v_a = _p$63;
      const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cap_shape, "holes");
      const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
      const _p$64 = _M0FP36vectie14moontown_2dweb6bridge6number(0.132) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_a]));
      const _p$65 = _M0FP36vectie14moontown_2dweb6bridge6number(0.132) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_a]));
      const _p$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$31, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$32, "absarc", [_p$64, _p$65, 0.009, 0, _p$66, true])]);
      continue;
    }
    const v_cap = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_cap_shape, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.036 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 8 }], 3))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel")]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cap, "rotation");
    const _p$61 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$61) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$31, "x", _p$62);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cap, "position"), "y", 0.233);
    const _p$63 = "Vacuum ejector cap with real bores";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_cap, "name", _p$63);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_ejector, "add", [v_cap]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
    const _p$64 = "cyan";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_ejector, _p$64, 0, 0.265, 0, 0.267]);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$65 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_ejector, _p$65, _M0FP36vectie14moontown_2dweb6bridge4list([0.145, 0.154, 0.04]), _M0FP36vectie14moontown_2dweb6bridge4list([0.335, 0.075, 0.23]), 0.055]);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$66 = "blue";
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([0.335, 0.075, 0.23]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.18);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_ejector, _p$66, _tmp$35, _M0FP36vectie14moontown_2dweb6bridge4list([0.5, _p$67, 0.39]), 0.055]);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$68 = "Ejector pin carrier";
    const v_needle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_ejector, _p$68, 0, 0.19, 0]);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$69 = "copper";
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.096);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_needle, _p$69, 0, _p$70, 0, 0.173, 0.064]);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$71 = "steelDark";
    const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.183);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [v_needle, _p$71, 0, _p$72, 0, 0.075, 0.154]);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.0094, 0.138]), _M0FP36vectie14moontown_2dweb6bridge4list([0.0145, 0.138]), _M0FP36vectie14moontown_2dweb6bridge4list([0.0145, 0.182]), _M0FP36vectie14moontown_2dweb6bridge4list([0.0094, 0.182]), _M0FP36vectie14moontown_2dweb6bridge4list([0.0094, 0.138])]);
    const _p$73 = (arg_0) => {
      const v_radius = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_radius, v_y]);
    };
    const v_sleeve = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$39, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$40, "map", [_p$73]), 16]);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_pin_positions, "entries", []));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$41 = 0;
    while (true) {
      const _ = _tmp$41;
      if (_ < _bind$17) {
        const item_50584 = _bind$18[_];
        const v_i$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_50584, "0");
        const group_50598 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_50584, "1");
        const v_x$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_50598, "0");
        const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_50598, "1");
        const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
        const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$74 = "steel";
        const _p$75 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.018);
        const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_needle, _p$74, v_x$2, _p$75, v_z, 0.018, 0.178])]);
        const _p$76 = "Tape ejector pin ";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$44, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$76, v_i$2));
        const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$77 = "gold";
        const _p$78 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.061);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [v_needle, _p$77, v_x$2, _p$78, v_z, 0.033, 0.038]);
        const v_guide = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_sleeve, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steelDark")]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_guide, "position"), "set", [v_x$2, 0, v_z]);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_ejector, "add", [v_guide]);
        _tmp$41 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$74 = "封装基板导轨";
    const v_substrate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [v_root, _p$74, _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.68), 1.11, 0.63]);
    const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31) / _M0FP36vectie14moontown_2dweb6bridge6number(0.102);
    const v_specimen_scale = _p$75;
    const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(0.102) * _M0FP36vectie14moontown_2dweb6bridge6number(v_specimen_scale);
    const v_leadframe_width = _p$76;
    const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(0.3) * _M0FP36vectie14moontown_2dweb6bridge6number(v_specimen_scale);
    const v_leadframe_length = _p$77;
    const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(0.00076) * _M0FP36vectie14moontown_2dweb6bridge6number(v_specimen_scale);
    const v_leadframe_thickness = _p$78;
    const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(0.04) - _M0FP36vectie14moontown_2dweb6bridge6number(v_leadframe_thickness);
    const v_leadframe_bottom = _p$79;
    const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(v_leadframe_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const v_guide_offset = _M0FP36vectie14moontown_2dweb6bridge3add(_p$80, 0.027);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$81 = "AD830Plus leadframe guide rails";
    const v_substrate_guides = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [v_root, _p$81]);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "railPair");
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.46);
    const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_guide_offset);
    const _p$83 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [v_substrate_guides, _tmp$45, 0.71, 0.63, _p$82, 1.58, _p$83]);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$84 = "AD830Plus magnetic anvil support";
    const v_anvil = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$46, [v_substrate, _p$84]);
    const _tmp$47 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$85 = "AD830Plus replaceable anvil insert";
    const v_insert = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$47, [v_anvil, _p$85]);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$86 = "steelDark";
    const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(v_leadframe_bottom) - _M0FP36vectie14moontown_2dweb6bridge6number(0.056);
    const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(v_leadframe_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.87);
    const v_bearing_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [v_insert, _p$86, 0, _p$87, 0, _p$88, 0.112, v_leadframe_width])]);
    const _p$89 = "AD830Plus anvil bearing face";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_bearing_face, "name", _p$89);
    const _p$90 = _M0FP36vectie14moontown_2dweb6bridge6number(v_leadframe_bottom) - _M0FP36vectie14moontown_2dweb6bridge6number(0.112);
    const v_insert_bottom = _p$90;
    const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_leadframe_length) * _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    const v_half_length = _p$91;
    const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(v_leadframe_width) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const v_half_width = _p$92;
    const _tmp$50 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape");
    const _p$93 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half_length);
    const _p$94 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half_width);
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$93, _p$94]);
    const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half_width);
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([v_half_length, _p$95]);
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge4list([v_half_length, v_half_width]);
    const _p$96 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_half_length);
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$51, _tmp$52, _tmp$53, _M0FP36vectie14moontown_2dweb6bridge4list([_p$96, v_half_width])]);
    const _p$97 = (arg_0) => {
      const v_x$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_x$2, v_z]);
    };
    const v_cradle_outline = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$50, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$54, "map", [_p$97])]);
    const _p$98 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.182);
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$98, 0.182]));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$55 = 0;
    while (true) {
      const _ = _tmp$55;
      if (_ < _bind$20) {
        const item_52096 = _bind$21[_];
        const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.072);
        const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$99, 0.072]));
        const _bind$23 = _bind$22.len;
        const _bind$24 = _bind$22.buf;
        let _tmp$56 = 0;
        while (true) {
          const _$2 = _tmp$56;
          if (_$2 < _bind$23) {
            const item_52124 = _bind$24[_$2];
            const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cradle_outline, "holes");
            const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
            const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$57, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$58, "absarc", [item_52096, item_52124, 0.031, 0, _p$100, true])]);
            _tmp$56 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$55 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v_cradle = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_cradle_outline, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.048 }, { _0: "bevelEnabled", _1: false }, { _0: "curveSegments", _1: 16 }], 3))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel")]);
    const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cradle, "rotation");
    const _p$99 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$99) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$56, "x", _p$100);
    const _tmp$57 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cradle, "position");
    const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(v_insert_bottom) - _M0FP36vectie14moontown_2dweb6bridge6number(0.048);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$57, "y", _p$101);
    const _p$102 = "AD830Plus insert receiving face";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_cradle, "name", _p$102);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_anvil, "add", [v_cradle]);
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge3add(0.71, 0.08);
    const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(0.045) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$104 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$58, _p$103)) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_substrate, "position"), "y"));
    const v_guide_top = _p$104;
    const _p$105 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.182);
    const _bind$22 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$105, 0.182]));
    const _bind$23 = _bind$22.len;
    const _bind$24 = _bind$22.buf;
    let _tmp$59 = 0;
    while (true) {
      const _ = _tmp$59;
      if (_ < _bind$23) {
        const item_52572 = _bind$24[_];
        const _p$106 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$106, 1]));
        const _bind$26 = _bind$25.len;
        const _bind$27 = _bind$25.buf;
        let _tmp$60 = 0;
        while (true) {
          const _$2 = _tmp$60;
          if (_$2 < _bind$26) {
            const item_52601 = _bind$27[_$2];
            const _tmp$61 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
            const _p$107 = "AD830Plus rail contact shoe";
            const _p$108 = _M0FP36vectie14moontown_2dweb6bridge6number(item_52601) * _M0FP36vectie14moontown_2dweb6bridge6number(v_guide_offset);
            const v_shoe = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [v_anvil, _p$107, item_52572, v_guide_top, _p$108]);
            const _p$109 = _M0FP36vectie14moontown_2dweb6bridge6number(v_insert_bottom) - _M0FP36vectie14moontown_2dweb6bridge6number(0.048);
            const _p$110 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$109) - _M0FP36vectie14moontown_2dweb6bridge6number(v_guide_top);
            const v_shoe_height = _p$110;
            const _tmp$62 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$111 = "steel";
            const _p$112 = _M0FP36vectie14moontown_2dweb6bridge6number(v_shoe_height) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [v_shoe, _p$111, 0, _p$112, 0, 0.095, v_shoe_height, 0.082]);
            const _tmp$63 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$113 = "charcoal";
            const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(v_insert_bottom) - _M0FP36vectie14moontown_2dweb6bridge6number(0.008);
            const _p$115 = _M0FP36vectie14moontown_2dweb6bridge6number(item_52601) * _M0FP36vectie14moontown_2dweb6bridge6number(0.072);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [v_anvil, _p$113, item_52572, _p$114, _p$115, 0.062, 0.016]);
            const _tmp$64 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$116 = "steel";
            const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge6number(item_52601);
            const _p$117 = _M0FP36vectie14moontown_2dweb6bridge6number(v_leadframe_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
            const _p$118 = _tmp$65 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$117, 0.015));
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [v_anvil, _p$116, item_52572, 0.011, _p$118, 0.11, 0.071, 0.03]);
            _tmp$60 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$59 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$60 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$106 = "AD830Plus removable leadframe witness assembly";
    const v_leadframe_assembly = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$60, [v_substrate, _p$106]);
    const _tmp$61 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$62 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$107 = "board";
    const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    const _p$108 = _M0FP36vectie14moontown_2dweb6bridge6number(v_leadframe_thickness) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    const _p$109 = _tmp$63 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$108);
    const v_leadframe = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$61, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [v_leadframe_assembly, _p$107, 0, _p$109, 0, v_leadframe_length, v_leadframe_thickness, v_leadframe_width])]);
    const _p$110 = "AD830Plus 300×102×0.76 leadframe";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_leadframe, "name", _p$110);
    const _p$111 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    let v_x$2 = _p$111;
    let first_53263 = true;
    while (true) {
      if (first_53263) {
        first_53263 = false;
      } else {
        v_x$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x$2, 1);
        v_x$2;
      }
      const _p$112 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_x$2, 2, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$112)) {
        break;
      }
      const _tmp$64 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$113 = "gold";
      const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.081);
      const v_pad = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$64, [v_leadframe_assembly, _p$113, _p$114, 0.047, 0, 0.065, 0.015, 0.121]);
      const _p$115 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_x$2, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$115)) {
        const _tmp$65 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving"), [v_pad]);
        const _p$116 = "Die attach witness pad";
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$65, "name", _p$116);
      }
      continue;
    }
    const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_receiver_corners);
    const _bind$26 = _bind$25.len;
    const _bind$27 = _bind$25.buf;
    let _tmp$64 = 0;
    while (true) {
      const _ = _tmp$64;
      if (_ < _bind$26) {
        const item_53448 = _bind$27[_];
        const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_53448, "0");
        const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_53448, "1");
        const _tmp$65 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
        const _tmp$66 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$112 = "copper";
        const _p$113 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0438);
        const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0438);
        const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$66, [v_leadframe_assembly, _p$112, _p$113, 0.0545, _p$114, 0.018, 0.005, 0.018])]);
        const _p$115 = "PK-11 placement fiducial ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_target, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$115, v_index));
        _tmp$64 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$65 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$112 = "视觉定位模组";
    const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.52);
    const _p$113 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    const v_alignment = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [v_root, _p$112, _tmp$66, 2.23, _p$113]);
    const _tmp$67 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$68 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$114 = "frame";
    const _p$115 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.88);
    const v_vision_backplate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$67, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$68, [v_root, _p$114, v_right, 1.92, _p$115, 2.68, 0.8, 0.43])]);
    const _p$116 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$116, 1]));
    const _bind$29 = _bind$28.len;
    const _bind$30 = _bind$28.buf;
    let _tmp$69 = 0;
    while (true) {
      const _ = _tmp$69;
      if (_ < _bind$29) {
        const item_53808 = _bind$30[_];
        const _tmp$70 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$117 = "frame";
        const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(item_53808) * _M0FP36vectie14moontown_2dweb6bridge6number(1.29);
        const _tmp$71 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, _p$118);
        const _p$119 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.88);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [v_root, _p$117, _tmp$71, 1.005, _p$119, 0.13, 1.03, 0.43]);
        _tmp$69 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$70 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$117 = "charcoal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [v_alignment, _p$117, 0, 0, 0, 0.47, 0.34, 0.43]);
    const _tmp$71 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$118 = "steel";
    const _p$119 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$71, [v_alignment, _p$118, 0, _p$119, 0.09, 0.31, 0.17]);
    const _tmp$72 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$120 = "cyan";
    const _p$121 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.345);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$72, [v_alignment, _p$120, 0, _p$121, 0.09, 0.22, 0.045]);
    let v_i$2 = 0;
    let first_54057 = true;
    while (true) {
      if (first_54057) {
        first_54057 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$122 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 5, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$122)) {
        break;
      }
      const _tmp$73 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$123 = "blue";
      const _p$124 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const _p$125 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.08);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [v_alignment, _p$123, _M0FP36vectie14moontown_2dweb6bridge3add(_p$124, _p$125), 0.185, 0.03, 0.04, 0.04, 0.26]);
      continue;
    }
    const _tmp$73 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$122 = "frame";
    const _p$123 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$73, [v_alignment, _p$122, _p$123, 0.048, 0.61, 1.56, 0.128, 0.093]);
    const _p$124 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
    const _p$125 = "pre-bond";
    const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$124, _p$125]);
    const _p$126 = "post-bond";
    const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$74, _M0FP36vectie14moontown_2dweb6bridge4list([0.16, _p$126])]));
    const _bind$32 = _bind$31.len;
    const _bind$33 = _bind$31.buf;
    let _tmp$75 = 0;
    while (true) {
      const _ = _tmp$75;
      if (_ < _bind$32) {
        const item_54212 = _bind$33[_];
        const v_x$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_54212, "0");
        const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_54212, "1");
        const _tmp$76 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _p$127 = "AD830Plus fixed ";
        const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$127, v_name);
        const _p$128 = " optical port";
        const v_relay = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [v_alignment, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$77, _p$128), v_x$3, 0.022, 1.12]);
        const _tmp$78 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$129 = "steelDark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [v_alignment, _p$129, v_x$3, 0.062, 0.766, 0.082, 0.083, 0.66]);
        const _tmp$79 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$130 = "steelDark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [v_relay, _p$130, 0, 0, 0, 0.168, 0.094]);
        const _tmp$80 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$131 = "cyan";
        const _p$132 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.056);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [v_relay, _p$131, 0, _p$132, 0, 0.128, 0.027]);
        _tmp$75 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$76 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$127 = "AD830Plus dual dispense heads";
    const _p$128 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.31);
    const v_dispenser = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$76, [v_root, _p$127, v_right, 1.32, _p$128]);
    const _p$129 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.275);
    const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$129, 0.275]));
    const _bind$35 = _bind$34.len;
    const _bind$36 = _bind$34.buf;
    let _tmp$77 = 0;
    while (true) {
      const _ = _tmp$77;
      if (_ < _bind$35) {
        const item_54597 = _bind$36[_];
        const _tmp$78 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$130 = "frame";
        const _p$131 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.062);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [v_dispenser, _p$130, item_54597, 0.51, _p$131, 0.164, 0.6, 0.19]);
        const _tmp$79 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$132 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [v_dispenser, _p$132, item_54597, 0.408, 0, 0.12, 0.29]);
        const _tmp$80 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$133 = "charcoal";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$80, [v_dispenser, _p$133, item_54597, 0.218, 0, 0.072, 0.11]);
        const _tmp$81 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$134 = "gold";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [v_dispenser, _p$134, item_54597, 0.155, 0, 0.026, 0.055]);
        const _tmp$82 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$135 = "blue";
        const _tmp$83 = _M0FP36vectie14moontown_2dweb6bridge4list([item_54597, 0.54, 0]);
        const _p$136 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [v_dispenser, _p$135, _tmp$83, _M0FP36vectie14moontown_2dweb6bridge4list([item_54597, 0.67, _p$136]), 0.026]);
        _tmp$77 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$78 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$130 = "旋转吸嘴臂";
    const v_arm = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$78, [v_root, _p$130, _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.05), 1.81, 0.63]);
    const _tmp$79 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "motor");
    const _tmp$80 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.05);
    const _p$131 = "y";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$79, [v_root, _tmp$80, 1.31, 0.63, 0.33, 0.99, _p$131]);
    const _tmp$81 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$132 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$81, [v_arm, _p$132, 0, 0.022, 0, 0.45, 0.17]);
    const _tmp$82 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$133 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$82, [v_arm, _p$133, 0.32, 0.04, 0, 0.64, 0.14, 0.29]);
    const _tmp$83 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$134 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$83, [v_arm, _p$134, 0.58, 0.036, 0, 0.32, 0.128, 0.27]);
    const _bind$37 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.485, 0.71]));
    const _bind$38 = _bind$37.len;
    const _bind$39 = _bind$37.buf;
    let _tmp$84 = 0;
    while (true) {
      const _ = _tmp$84;
      if (_ < _bind$38) {
        const item_55145 = _bind$39[_];
        const _p$135 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.098);
        const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$135, 0.098]));
        const _bind$41 = _bind$40.len;
        const _bind$42 = _bind$40.buf;
        let _tmp$85 = 0;
        while (true) {
          const _$2 = _tmp$85;
          if (_$2 < _bind$41) {
            const item_55172 = _bind$42[_$2];
            const _tmp$86 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$136 = "charcoal";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$86, [v_arm, _p$136, item_55145, 0.105, item_55172, 0.044, 0.014]);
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
    const _tmp$85 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$135 = "AD830Plus approach axis carriage";
    const v_approach = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$85, [v_arm, _p$135, 0.63, 0.082]);
    const _p$136 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$136, 0.12]));
    const _bind$41 = _bind$40.len;
    const _bind$42 = _bind$40.buf;
    let _tmp$86 = 0;
    while (true) {
      const _ = _tmp$86;
      if (_ < _bind$41) {
        const item_55464 = _bind$42[_];
        const _tmp$87 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$137 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$87, [v_arm, _p$137, _M0FP36vectie14moontown_2dweb6bridge3add(0.63, item_55464), 0.088, 0.029, 0.029, 0.37, 0.052]);
        const _tmp$88 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$138 = "steelDark";
        const _p$139 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.019);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [v_approach, _p$138, item_55464, _p$139, 0.029, 0.067, 0.107, 0.113]);
        _tmp$86 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$87 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$137 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$87, [v_approach, _p$137, 0, 0.015, 0.122, 0.259, 0.132, 0.068]);
    const _tmp$88 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$138 = "真空吸针";
    const _p$139 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
    const v_nozzle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$88, [v_arm, _p$138, 0.63, _p$139, 0]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "userData"), "angularBias", 0);
    const _tmp$89 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$140 = "AD830Plus independent load shaft collar";
    const v_force = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$89, [v_arm, _p$140, 0.63, 0.206]);
    const _tmp$90 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
    const _p$141 = "copper";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$90, [v_force, _p$141, 0, 0, 0, 0.123]);
    const _tmp$91 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$142 = "amber";
    const _p$143 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.04);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$91, [v_force, _p$142, 0, 0.013, _p$143, 0.065, 0.036, 0.064]);
    const _p$144 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.285);
    const v_collet_face = _p$144;
    const _tmp$92 = _M0FP36vectie14moontown_2dweb6bridge4list([0.01, v_collet_face]);
    const _tmp$93 = _M0FP36vectie14moontown_2dweb6bridge4list([0.034, v_collet_face]);
    const _p$145 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.258);
    const _tmp$94 = _M0FP36vectie14moontown_2dweb6bridge4list([0.034, _p$145]);
    const _p$146 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.23);
    const _tmp$95 = _M0FP36vectie14moontown_2dweb6bridge4list([0.021, _p$146]);
    const _p$147 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.167);
    const _tmp$96 = _M0FP36vectie14moontown_2dweb6bridge4list([0.021, _p$147]);
    const _p$148 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.144);
    const _tmp$97 = _M0FP36vectie14moontown_2dweb6bridge4list([0.037, _p$148]);
    const _p$149 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.086);
    const _tmp$98 = _M0FP36vectie14moontown_2dweb6bridge4list([0.037, _p$149]);
    const _p$150 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.076);
    const _tmp$99 = _M0FP36vectie14moontown_2dweb6bridge4list([0.054, _p$150]);
    const _p$151 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.031);
    const _tmp$100 = _M0FP36vectie14moontown_2dweb6bridge4list([0.054, _p$151]);
    const _p$152 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.024);
    const v_profile = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$92, _tmp$93, _tmp$94, _tmp$95, _tmp$96, _tmp$97, _tmp$98, _tmp$99, _tmp$100, _M0FP36vectie14moontown_2dweb6bridge4list([0.036, _p$152]), _M0FP36vectie14moontown_2dweb6bridge4list([0.036, 0.267]), _M0FP36vectie14moontown_2dweb6bridge4list([0.01, 0.267]), _M0FP36vectie14moontown_2dweb6bridge4list([0.01, v_collet_face])]);
    const _tmp$101 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
    const _tmp$102 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _p$153 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const v_collet = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$101, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$102, _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$153]), 32]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel")]);
    const _p$154 = "AD830Plus through-bored rotary collet";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_collet, "name", _p$154);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_nozzle, "add", [v_collet]);
    const _tmp$103 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
    const _p$155 = "gold";
    const _p$156 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.133);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$103, [v_nozzle, _p$155, 0, _p$156, 0, 0.08]);
    const _tmp$104 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$105 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$157 = "cyan";
    const _p$158 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.164);
    const v_suction = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$104, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$105, [v_nozzle, _p$157, 0, _p$158, 0, 0.012, 0.18])]);
    const _p$159 = "Die pickup vacuum witness";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_suction, "name", _p$159);
    const _tmp$106 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$160 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$106, [v_arm, _p$160, _M0FP36vectie14moontown_2dweb6bridge4list([0.04, 0.145, 0.04]), _M0FP36vectie14moontown_2dweb6bridge4list([0.54, 0.145, 0.04]), 0.035]);
    const _tmp$107 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$161 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$107, [v_arm, _p$161, _M0FP36vectie14moontown_2dweb6bridge4list([0.54, 0.145, 0.04]), _M0FP36vectie14moontown_2dweb6bridge4list([0.64, 0.047, 0.04]), 0.035]);
    const _tmp$108 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$162 = "真空歧管";
    const _tmp$109 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 1.17);
    const _p$163 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    const v_vacuum = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$108, [v_root, _p$162, _tmp$109, 0.79, _p$163]);
    const _tmp$110 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$164 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$110, [v_vacuum, _p$164, 0, 0, 0, 0.6, 0.18, 0.29]);
    let v_i$3 = 0;
    let first_56882 = true;
    while (true) {
      if (first_56882) {
        first_56882 = false;
      } else {
        v_i$3 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$3, 1);
        v_i$3;
      }
      const _p$165 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$3, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$165)) {
        break;
      }
      const _tmp$111 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$166 = "copper";
      const _p$167 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
      const _p$168 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) * _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$111, [v_vacuum, _p$166, _M0FP36vectie14moontown_2dweb6bridge3add(_p$167, _p$168), 0.12, 0, 0.075, 0.11]);
      continue;
    }
    const _tmp$111 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$165 = "blue";
    const _tmp$112 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.05), 0.92, 0.6]);
    const _tmp$113 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 1.17);
    const _p$166 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.4);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$111, [v_root, _p$165, _tmp$112, _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$113, 0.9, _p$166]), 0.055]);
    const _tmp$114 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$167 = "真空走台与旋转接头";
    const _p$168 = "压爪锁住贴膜框架，多孔陶瓷盘吸住贴膜。走台回到导轨起点后转 90°，固定气路继续保持吸附。";
    const _tmp$115 = _M0FP36vectie14moontown_2dweb6bridge4list([v_left, 1.05, 0.44]);
    const _p$169 = (v_t, _v__running, v_selected) => {
      v_inspecting_chuck.val = v_selected;
      v_inspecting_chuck.val;
      const _tmp$116 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position");
      const _tmp$117 = _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
      const _p$170 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$171 = _tmp$117 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$170);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$116, "z", _M0FP36vectie14moontown_2dweb6bridge3add(0.28, _p$171));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_chuck.val, "mount", [v_t, v_selected]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$170 = (v_p) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_chuck.val, "run", [v_p]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_follow_coupon.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$116 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$114, [_p$167, _p$168, _tmp$115, _p$169, _p$170, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [1.47, 1.87, 4.52])]);
    const _tmp$117 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$171 = "相向气浮主轴与刀片";
    const _p$172 = "两刀分别通过对射测高。抬刀回位后开启主轴和供液，再沿切割道进给。停液前先让刀刃退出晶圆。";
    const _p$173 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.1);
    const _tmp$118 = _M0FP36vectie14moontown_2dweb6bridge4list([v_left, 1.38, _p$173]);
    const _p$174 = (v_t) => {
      const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_saws);
      const _bind$44 = _bind$43.len;
      const _bind$45 = _bind$43.buf;
      let _tmp$119 = 0;
      while (true) {
        const _ = _tmp$119;
        if (_ < _bind$44) {
          const item_57661 = _bind$45[_];
          const v_saw = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_57661, "saw");
          const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_57661, "side");
          const v_spindle = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_57661, "spindle");
          const v_flow = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_57661, "flow");
          const v_tracer = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_57661, "tracer");
          const v_sensor = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_57661, "sensor");
          let v_height;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_inspecting_chuck.val)) {
            v_height = 2.26;
          } else {
            const _tmp$120 = _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
            const _p$175 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
            const _p$176 = _tmp$120 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$175);
            v_height = _M0FP36vectie14moontown_2dweb6bridge3add(1.74, _p$176);
          }
          const _tmp$120 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_saw, "position");
          const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
          const _tmp$122 = v_spindle_spacing.val;
          const _tmp$123 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
          const _p$175 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
          const _p$176 = _tmp$123 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$175);
          const _p$177 = _tmp$121 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$122, _p$176));
          const _tmp$124 = _M0FP36vectie14moontown_2dweb6bridge3add(v_left, _p$177);
          const _p$178 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$120, "set", [_tmp$124, v_height, _p$178]);
          const _tmp$125 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spindle, "position");
          const _p$179 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.7);
          const _tmp$126 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$179);
          const _p$180 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
          const _p$181 = _tmp$126 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$180);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$125, "x", _p$181);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spindle, "rotation"), "x", 0);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_flow, "visible", false);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "sent"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "received"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "signal"), "visible", false)));
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "signal"), "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "green"));
          const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_tracer);
          const _bind$47 = _bind$46.len;
          const _bind$48 = _bind$46.buf;
          let _tmp$127 = 0;
          while (true) {
            const _$2 = _tmp$127;
            if (_$2 < _bind$47) {
              const item_58149 = _bind$48[_$2];
              const v_drop = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_58149, "drop");
              const v_from = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_58149, "from");
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), "copy", [v_from]);
              _tmp$127 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$119 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_kerfs);
      const _bind$47 = _bind$46.len;
      const _bind$48 = _bind$46.buf;
      let _tmp$120 = 0;
      while (true) {
        const _ = _tmp$120;
        if (_ < _bind$47) {
          const item_58227 = _bind$48[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(item_58227, "visible", false);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_58227, "position"), "z", 0);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_58227, "scale"), "z", 1);
          _tmp$120 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$175 = (v_p) => {
      const _p$176 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.106, 0.169])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.185, 0.223]));
      const v_plunge = _p$176;
      const _p$177 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.075, 0.098])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.212, 0.23]));
      const v_measuring = _p$177;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "z", _M0FP36vectie14moontown_2dweb6bridge6invoke(v_stage_at, [v_p]));
      const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_saws, "entries", []));
      const _bind$44 = _bind$43.len;
      const _bind$45 = _bind$43.buf;
      let _tmp$119 = 0;
      while (true) {
        const _ = _tmp$119;
        if (_ < _bind$44) {
          const item_58548 = _bind$45[_];
          const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_58548, "0");
          const group_58566 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_58548, "1");
          const v_saw = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58566, "saw");
          const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58566, "side");
          const v_spindle = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58566, "spindle");
          const v_blade = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58566, "blade");
          const v_cutting_rim = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58566, "cuttingRim");
          const v_flow = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58566, "flow");
          const v_tracer = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58566, "tracer");
          const v_sensor = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_58566, "sensor");
          const _tmp$120 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$178 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_saw, "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "z"));
          const v_offset = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$120, "abs", [_p$178]);
          const v_pass = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_lowered, [v_p, v_offset]);
          const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _tmp$122 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
          const _tmp$123 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cutting_rim, "geometry"), "parameters"), "points");
          const _p$179 = (arg_0) => _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "x");
          const _p$180 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$121, "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$122, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$123, "map", [_p$179])])]))) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cutting_rim, "scale"), "x"));
          const v_radius = _p$180;
          const _p$181 = _M0FP36vectie14moontown_2dweb6bridge6number(v_radius) - _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_radius.val);
          const v_correction = _p$181;
          const _tmp$124 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cutting_rim, "userData");
          const _p$182 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.23, 0.31])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_correction);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$124, "appliedZeroOffset", _p$182);
          const _tmp$125 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_saw, "position");
          const _tmp$126 = _M0FP36vectie14moontown_2dweb6bridge6number(1.74);
          const _p$183 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pass);
          const _p$184 = _tmp$126 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$183);
          const _tmp$127 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$184);
          const _p$185 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18) * _M0FP36vectie14moontown_2dweb6bridge6number(v_measuring);
          const _p$186 = _tmp$127 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$185);
          const _tmp$128 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$186);
          const _p$187 = _M0FP36vectie14moontown_2dweb6bridge6number(0.065) * _M0FP36vectie14moontown_2dweb6bridge6number(v_plunge);
          const _p$188 = _tmp$128 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$187);
          const _p$189 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.23, 0.31])) * _M0FP36vectie14moontown_2dweb6bridge6number(v_correction);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$125, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$188, _p$189));
          const _tmp$129 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spindle, "rotation");
          const _p$190 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
          const _p$191 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$190) * _M0FP36vectie14moontown_2dweb6bridge6number(12);
          const _p$192 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$191) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.3, 0.99]));
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$129, "x", _p$192);
          const _p$193 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.32, ">");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_flow, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$193, () => {
            const _p$194 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.975, "<");
            return _p$194;
          }), () => {
            const _p$194 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.43, "<");
            return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$194, () => {
              const _p$195 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_offset, _M0FP36vectie14moontown_2dweb6bridge3add(v_cut_length, 0.075), "<");
              return _p$195;
            });
          }));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_flow, "visible"))) {
            const _p$194 = (arg_0, v_i$4) => {
              const v_drop = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "drop");
              const v_from = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "from");
              const v_to = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "to");
              const _tmp$130 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), "copy", [v_from]);
              const _p$195 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(10);
              const _p$196 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$4) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
              const _p$197 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$195, _p$196)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
              return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$130, "lerp", [v_to, _p$197]);
            };
            _M0FP36vectie14moontown_2dweb6bridge4call(v_tracer, "forEach", [_p$194]);
          }
          const v_mark = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_kerfs, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
          const _tmp$130 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_saw, "position"), "x");
          const _p$194 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spindle, "position"), "x"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_blade, "position"), "x")));
          const v_blade_x = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$130, _p$194);
          const _tmp$131 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mark, "position");
          const _p$195 = _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "x"));
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$131, "x", _p$195);
          const v_profiles = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "sites"), _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "readings"), "visible"))) {
            const _tmp$132 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cutting_rim, "geometry"), "parameters"), "points");
            const _p$196 = (arg_0) => _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "y");
            const v_axial = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$132, "map", [_p$196]);
            const _p$197 = (arg_0) => {
              const v_slice = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "slice");
              const v_walls = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "walls");
              const v_floor = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "floor");
              _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_slice, "position"), "x", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mark, "position"), "x"));
              _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_walls, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position"), "x", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_axial])])));
              _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_walls, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "position"), "x", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_axial])])));
              _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_floor, "position"), "y", 0);
              return _M0FP36vectie14moontown_2dweb6bridge7missing;
            };
            _M0FP36vectie14moontown_2dweb6bridge4call(v_profiles, "forEach", [_p$197]);
          }
          const _p$196 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.355, ">");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$196)) {
            let v_first = v_cut_length;
            const _p$197 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_cut_length);
            let v_last = _p$197;
            const _tmp$132 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
            const _p$198 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_p, 0.97])) - _M0FP36vectie14moontown_2dweb6bridge6number(0.355);
            const _p$199 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$198) * _M0FP36vectie14moontown_2dweb6bridge6number(200);
            const v_samples = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$132, "floor", [_p$199]);
            let v_i$4 = 0;
            let first_60312 = true;
            while (true) {
              if (first_60312) {
                first_60312 = false;
              } else {
                v_i$4 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$4, 1);
                v_i$4;
              }
              const _p$200 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$4, v_samples, "<=");
              if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$200)) {
                break;
              }
              const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
              const _p$201 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$4) / _M0FP36vectie14moontown_2dweb6bridge6number(200);
              const v_at = _M0FP36vectie14moontown_2dweb6bridge3add(0.355, _p$201);
              const _p$202 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_saw, "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_stage_at, [v_at]));
              v_z.val = _p$202;
              const _tmp$133 = _M0FP36vectie14moontown_2dweb6bridge6number(1.74);
              const _p$203 = _M0FP36vectie14moontown_2dweb6bridge6number(0.18) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_lowered, [v_at, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_z.val])]));
              const _p$204 = _tmp$133 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$203);
              const v_center_y = _M0FP36vectie14moontown_2dweb6bridge3add(_p$204, v_correction);
              const _p$205 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [v_z.val]), v_cut_length, "<");
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$205, () => {
                const _p$206 = _M0FP36vectie14moontown_2dweb6bridge6number(v_center_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_radius);
                const _p$207 = _M0FP36vectie14moontown_2dweb6bridge7compare(_p$206, 1.211, "<");
                return _p$207;
              }))) {
                const _tmp$134 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                const _tmp$135 = v_first;
                const _p$206 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.009);
                v_first = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$134, "min", [_tmp$135, _p$206]);
                v_first;
                v_last = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "max", [v_last, _M0FP36vectie14moontown_2dweb6bridge3add(v_z.val, 0.009)]);
                v_last;
                if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "readings"), "visible"))) {
                  const _bind$46 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_profiles);
                  const _bind$47 = _bind$46.len;
                  const _bind$48 = _bind$46.buf;
                  let _tmp$136 = 0;
                  while (true) {
                    const _$2 = _tmp$136;
                    if (_$2 < _bind$47) {
                      const item_60712 = _bind$48[_$2];
                      _L: {
                        const v_slice = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_60712, "slice");
                        const v_floor = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_60712, "floor");
                        const _tmp$137 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                        const _p$207 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_slice, "position"), "z"));
                        const v_offset_z = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$137, "abs", [_p$207]);
                        const _p$208 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_offset_z, v_radius, ">=");
                        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$208)) {
                          break _L;
                        }
                        const _tmp$138 = _M0FP36vectie14moontown_2dweb6bridge6number(v_center_y);
                        const _tmp$139 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
                        const _p$209 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_radius, 2])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "pow", [v_offset_z, 2]));
                        const _p$210 = _tmp$138 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$139, "sqrt", [_p$209]));
                        const _p$211 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$210) - _M0FP36vectie14moontown_2dweb6bridge6number(1.211);
                        const v_bottom = _p$211;
                        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_floor, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "min", [v_bottom, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_floor, "position"), "y")]));
                        break _L;
                      }
                      _tmp$136 = _$2 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                }
              }
              continue;
            }
            const _p$200 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_last, v_first, ">");
            _M0FP36vectie14moontown_2dweb6bridge3put(v_mark, "visible", _p$200);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_mark, "visible"))) {
              const _tmp$133 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mark, "scale");
              const _p$201 = _M0FP36vectie14moontown_2dweb6bridge6number(v_last) - _M0FP36vectie14moontown_2dweb6bridge6number(v_first);
              _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$133, "z", _p$201);
              const _tmp$134 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_mark, "position");
              const _p$202 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_first, v_last)) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
              _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$134, "z", _p$202);
            }
          }
          const v_setup = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "setup");
          const v_beam_height = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "beamHeight");
          const v_sent = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "sent");
          const v_received = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "received");
          const v_signal = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sensor, "signal");
          const _p$197 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_saw, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_setup, "position"), "y")), v_beam_height));
          const v_dy = _p$197;
          const _p$198 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_saw, "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_setup, "position"), "z")));
          const v_dz = _p$198;
          const _tmp$132 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
          const _p$199 = _M0FP36vectie14moontown_2dweb6bridge6number(v_blade_x) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "x"));
          const _p$200 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$199) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_setup, "position"), "x"));
          const _p$201 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$132, "abs", [_p$200]), 0.115, "<");
          const v_centered = _p$201;
          const v_blocked = _M0FP36vectie14moontown_2dweb6bridge9and__then(v_centered, () => {
            const _p$202 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "hypot", [v_dy, v_dz]), v_radius, "<=");
            return _p$202;
          });
          const _p$202 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.086, ">");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_sent, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_signal, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$202, () => {
            const _p$203 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.225, "<");
            return _p$203;
          })));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_received, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sent, "visible"), () => {
            const _p$203 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_blocked);
            return _p$203;
          }));
          _M0FP36vectie14moontown_2dweb6bridge3put(v_signal, "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_blocked) ? _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "amber") : _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "green"));
          _tmp$119 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_follow_coupon.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$119 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$117, [_p$171, _p$172, _tmp$118, _p$174, _p$175, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0.74, 1.95, 5.35])]);
    const _tmp$120 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$176 = "固定镜组与基板定位";
    const _p$177 = "双视口固定在机架上。可换磁吸砧块独立落入砧座，滑靴留在导轨上。300 × 102 × 0.76 mm 引线框在砧块就位后落座。";
    const _tmp$121 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.14), 1.37, 0.45]);
    const _p$178 = (v_t) => {
      const _tmp$122 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_alignment, "position");
      const _tmp$123 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.52);
      const _p$179 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$180 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$179) * _M0FP36vectie14moontown_2dweb6bridge6number(0.75);
      const _tmp$124 = _M0FP36vectie14moontown_2dweb6bridge3add(2.23, _p$180);
      const _p$181 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$122, "set", [_tmp$123, _tmp$124, _p$181]);
      const _tmp$125 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_insert, "position");
      const _tmp$126 = _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const _p$182 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$183 = _tmp$126 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$182);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$125, "y", _p$183);
      const _tmp$127 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_leadframe_assembly, "position");
      const _tmp$128 = _M0FP36vectie14moontown_2dweb6bridge6number(0.52);
      const _p$184 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$185 = _tmp$128 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$184);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$127, "y", _p$185);
      const _tmp$129 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame, "position");
      const _p$186 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
      const _tmp$130 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const _p$187 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$188 = _tmp$130 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$187);
      const _tmp$131 = _M0FP36vectie14moontown_2dweb6bridge3add(0.99, _p$188);
      const _tmp$132 = _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      const _p$189 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$190 = _tmp$132 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$189);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$129, "set", [_p$186, _tmp$131, _M0FP36vectie14moontown_2dweb6bridge3add(0.63, _p$190)]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame, "rotation"), "y", 0);
      const _tmp$133 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_substrate, "position");
      const _tmp$134 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.68);
      const _tmp$135 = _M0FP36vectie14moontown_2dweb6bridge6number(0.6);
      const _p$191 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$192 = _tmp$135 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$191);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$133, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$134, _p$192));
      const _tmp$136 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_die.val, "position");
      const _p$193 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
      const _tmp$137 = _M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const _p$194 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$195 = _tmp$137 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$194);
      const _tmp$138 = _M0FP36vectie14moontown_2dweb6bridge3add(v_die_y, _p$195);
      const _tmp$139 = _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      const _p$196 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$197 = _tmp$139 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$196);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$136, "set", [_p$193, _tmp$138, _M0FP36vectie14moontown_2dweb6bridge3add(0.63, _p$197)]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_die.val, "rotation"), "y", 0);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$179 = (v_p) => {
      const _tmp$122 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame, "rotation");
      const _p$180 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$122, "y", _p$180);
      const _tmp$123 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_substrate, "position");
      const _tmp$124 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.68);
      const _p$181 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.3, 0.74])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.36);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$123, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$124, _p$181));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$122 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$120, [_p$176, _p$177, _tmp$121, _p$178, _p$179]);
    const _tmp$123 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$180 = "胶带分离与贴装头";
    const _p$181 = "真空把胶带外圈压在托台上。四角顶针顶起裸片下的胶带，吸嘴接走同一颗裸片，再转向基板。";
    const _p$182 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(0.14);
    const _tmp$124 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$182, 1.23, 0.69]);
    const _p$183 = (v_t, v_running) => {
      const _tmp$125 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "position");
      const _tmp$126 = _M0FP36vectie14moontown_2dweb6bridge6number(0.65);
      const _p$184 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$185 = _tmp$126 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$184);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$125, "y", _M0FP36vectie14moontown_2dweb6bridge3add(1.81, _p$185));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "rotation"), "y", 0);
      const _tmp$127 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "position");
      const _p$186 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const _tmp$128 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$186);
      const _tmp$129 = _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _p$187 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$188 = _tmp$129 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$187);
      const _p$189 = _tmp$128 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$188);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$127, "y", _p$189);
      const _tmp$130 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_approach, "position");
      const _tmp$131 = _M0FP36vectie14moontown_2dweb6bridge6number(0.33);
      const _p$190 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$191 = _tmp$131 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$190);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$130, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.082, _p$191));
      const _tmp$132 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_force, "position");
      const _tmp$133 = _M0FP36vectie14moontown_2dweb6bridge6number(0.206);
      const _tmp$134 = _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const _p$192 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$193 = _tmp$134 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$192);
      const _p$194 = _tmp$133 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$193);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$132, "y", _p$194);
      const _tmp$135 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_ejector, "position");
      const _p$195 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
      const _tmp$136 = _M0FP36vectie14moontown_2dweb6bridge6number(0.84);
      const _tmp$137 = _M0FP36vectie14moontown_2dweb6bridge6number(0.33);
      const _p$196 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$197 = _tmp$137 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$196);
      const _p$198 = _tmp$136 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$197);
      const _tmp$138 = _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
      const _p$199 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$200 = _tmp$138 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$199);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$135, "set", [_p$195, _p$198, _M0FP36vectie14moontown_2dweb6bridge3add(0.63, _p$200)]);
      const _tmp$139 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cap, "position");
      const _tmp$140 = _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _p$201 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$202 = _tmp$140 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$201);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$139, "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.233, _p$202));
      const _tmp$141 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_needle, "position");
      const _tmp$142 = _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _tmp$143 = _M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      const _p$203 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$204 = _tmp$143 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$203);
      const _p$205 = _tmp$142 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$204);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$141, "y", _p$205);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_suction, "visible", false);
      const _p$206 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_running);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$206)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_deform_tape, [0]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$184 = (v_p) => {
      const v_sweep = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.38, 0.66]);
      const _tmp$125 = _M0FP36vectie14moontown_2dweb6bridge6number(0.095);
      const _p$185 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.035, 0.15])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.245, 0.36]));
      const _p$186 = _tmp$125 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$185);
      const v_pin_travel = _p$186;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_needle, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.19, v_pin_travel));
      const v_pin_top = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_ejector, "position"), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_needle, "position"), "y")), 0.071);
      const _tmp$126 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$187 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pin_top) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tape_y);
      const v_film_lift = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$126, "max", [0, _p$187]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_deform_tape, [v_film_lift]);
      const v_raised_y = _M0FP36vectie14moontown_2dweb6bridge3add(v_die_y, v_film_lift);
      const v_hold_y = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(v_tape_y, 0.02), 0.086);
      const v_seated = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_substrate, "position"), "y"), 0.047), 0.0075), 0.02);
      const _p$188 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "position"), "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const _p$189 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$188, v_collet_face)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      const v_nozzle_die_y = _p$189;
      const _p$190 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.092, 0.225])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.225, 0.36]));
      const v_pickup = _p$190;
      const _p$191 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.68, 0.8])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.83, 0.97]));
      const v_place = _p$191;
      const _p$192 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nozzle_die_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_hold_y);
      const _p$193 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$192) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pickup);
      const v_pickup_stroke = _p$193;
      const _p$194 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nozzle_die_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_seated);
      const v_seat_stroke = _p$194;
      const _p$195 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seat_stroke) * _M0FP36vectie14moontown_2dweb6bridge6number(v_place);
      const v_pressing = _p$195;
      const v_dip = _M0FP36vectie14moontown_2dweb6bridge3add(v_pickup_stroke, v_pressing);
      const _tmp$127 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation");
      const _tmp$128 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$196 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_sweep);
      const _p$197 = _tmp$128 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$196);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$127, "y", _p$197);
      const _tmp$129 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "position");
      const _p$198 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const _p$199 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$198) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dip);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$129, "y", _p$199);
      const _tmp$130 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_approach, "position");
      const _p$200 = _M0FP36vectie14moontown_2dweb6bridge6number(0.082) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pickup_stroke);
      const _tmp$131 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$200);
      const _tmp$132 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _tmp$133 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$201 = _M0FP36vectie14moontown_2dweb6bridge6number(v_seat_stroke) - _M0FP36vectie14moontown_2dweb6bridge6number(0.038);
      const _p$202 = _tmp$131 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$132, "min", [v_pressing, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$133, "max", [0, _p$201])]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$130, "y", _p$202);
      const _tmp$134 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_force, "position");
      const _p$203 = _M0FP36vectie14moontown_2dweb6bridge6number(0.206) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dip);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$134, "y", _p$203);
      const _tmp$135 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "rotation");
      const _p$204 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation"), "y"));
      const _p$205 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$204, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "userData"), "angularBias"))) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.6, 0.74]));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$135, "y", _p$205);
      const _tmp$136 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_die.val, "position");
      const _p$206 = _M0FP36vectie14moontown_2dweb6bridge6number(v_right) - _M0FP36vectie14moontown_2dweb6bridge6number(0.58);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$136, "set", [_p$206, v_raised_y, 0.63]);
      const _p$207 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.225, ">=");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_suction, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$207, () => {
        const _p$208 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.82, "<");
        return _p$208;
      }));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_suction, "visible"))) {
        const _tmp$137 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_die.val, "position");
        const _tmp$138 = _M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.05);
        const _p$208 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation"), "y")])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        const _tmp$139 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$138, _p$208);
        const _p$209 = _M0FP36vectie14moontown_2dweb6bridge6number(v_nozzle_die_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dip);
        const _tmp$140 = _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        const _p$210 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation"), "y")])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.63);
        const _p$211 = _tmp$140 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$210);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$137, "set", [_tmp$139, _p$209, _p$211]);
        const _tmp$141 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_die.val, "rotation");
        const _p$212 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_arm, "rotation"), "y"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "rotation"), "y"))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$141, "y", _p$212);
      } else {
        const _p$208 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.82, ">=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$208)) {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_die.val, "position"), "set", [_M0FP36vectie14moontown_2dweb6bridge3add(v_right, 0.68), v_seated, 0.63]);
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_die.val, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_nozzle, "userData"), "angularBias"));
        }
      }
      return v_film_lift;
    };
    const v_parts = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$116, _tmp$119, _tmp$122, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$123, [_p$180, _p$181, _tmp$124, _p$183, _p$184, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0.2, 2.15, 4.15])])]);
    const _tmp$125 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$185 = "同框转运与落片";
    const _p$186 = "同一贴膜框携带见证晶圆和已分离的参考裸片。搬运夹具先抬离走台，再送往贴装座，吸嘴从同框取片并校正方向。";
    const _tmp$126 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1.92, 0.49]);
    const _p$187 = (v_t, _v__running, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_transfer, "bridge"), "visible", v_selected);
      const _p$188 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_frame, "visible", _p$188);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_transfer, "mount", [v_t]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_transfer, "run", [v_left, 0.8, 0.28, 0, 1]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$188 = (v_p) => {
      const v_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "run", [0.94]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "z", 0.28);
      const v_sideways = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.28, 0.52]);
      const _p$189 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.11, 0.25])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.52, 0.66]));
      const v_lift = _p$189;
      const v_x$3 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [v_left, v_receiver_x, v_sideways]);
      const _tmp$127 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "y"), v_receiver_y, v_sideways]);
      const _p$190 = _M0FP36vectie14moontown_2dweb6bridge6number(1.85) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
      v_y.val = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$127, _p$190);
      v_z.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "z"), 0.63, v_sideways]);
      const _p$191 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.03, 0.1])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.66, 0.71]));
      const v_clamp = _p$191;
      const v_park = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.67, 0.73]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_transfer, "run", [v_x$3, v_y.val, v_z.val, v_clamp, v_park]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck.val, "carrier"), "position"), "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck.val, "carrier"), "parent"), "worldToLocal", [_M0FP36vectie14moontown_2dweb6bridge4call(v_root, "localToWorld", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [v_x$3, v_y.val, v_z.val])])])]);
      const _p$192 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.68, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$192)) {
        _M0FP36vectie14moontown_2dweb6bridge6invoke(v_follow_coupon.val, []);
      } else {
        const _tmp$128 = v_chuck.val;
        const _tmp$129 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, _M0FP36vectie14moontown_2dweb6bridge4text(3));
        const _p$193 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) - _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
        const _p$194 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$193) / _M0FP36vectie14moontown_2dweb6bridge6number(0.32);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$128, "deformWitnessTape", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$129, "run", [_p$194])]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$125, [_p$185, _p$186, _tmp$126, _p$187, _p$188, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0.6, 3.3, 9.2])])]);
    const _tmp$127 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$189 = "切槽轮廓与崩边";
    const _p$190 = "光学头移到两条试切切槽上方，分别检查三处槽截面。读出实际切槽的开口、槽底、边缘和崩口位置。";
    const _tmp$128 = _M0FP36vectie14moontown_2dweb6bridge4list([v_left, 1.47, 0.44]);
    const _p$191 = (v_t, _v__running, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "rootGauge"), "visible", _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "readings"), "visible", v_selected));
      const _tmp$129 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "optics"), "position");
      const _p$192 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$129, "x", _p$192);
      const _tmp$130 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "optics"), "position");
      const _tmp$131 = _M0FP36vectie14moontown_2dweb6bridge6number(0.46);
      const _p$193 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$194 = _tmp$131 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$193);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$130, "y", _M0FP36vectie14moontown_2dweb6bridge3add(2.15, _p$194));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$192 = (v_p) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "run", [0.94]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_stage, "position"), "z", 0.28);
      let v_side;
      const _p$193 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.5, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$193)) {
        v_side = 1;
      } else {
        const _p$194 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_side = _p$194;
      }
      const _p$194 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$195 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_p$194), _M0FP36vectie14moontown_2dweb6bridge6number(1));
      const v_travel = _p$195;
      const _tmp$129 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp");
      const _p$196 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      const v_along = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$129, [_p$196, 0.2, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_travel, 0.2, 0.8])]);
      const _tmp$130 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "optics"), "position");
      const _p$197 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$130, "x", _p$197);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "optics"), "position"), "z", _M0FP36vectie14moontown_2dweb6bridge3add(0.28, v_along));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "optics"), "userData"), "activeSide", v_side);
      const _tmp$131 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_profiler, "optics"), "userData");
      const _tmp$132 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$198 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_along, 0.2)) / _M0FP36vectie14moontown_2dweb6bridge6number(0.2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$131, "activeSection", _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$132, "round", [_p$198]));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$127, [_p$189, _p$190, _tmp$128, _p$191, _p$192, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0.44, 1.95, 4.62])])]);
    const _tmp$129 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$193 = "料匣升降与上下搬送臂";
    const _p$194 = "实机剖视图中的升降料匣、预对准台、洗片转台和上下搬送臂各自展开。双臂按各自高度接触和托住贴膜框。";
    const _tmp$130 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(v_left, 0.1), 1.17, 0.7]);
    const _p$195 = (v_t, _v__running, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_handler, "module"), "visible", v_selected);
      const _tmp$131 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_handler, "module"), "position");
      const _tmp$132 = _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
      const _p$196 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$197 = _tmp$132 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$196);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$131, "z", _p$197);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_handler, "run", [0]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_die.val, "visible", false);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck.val, "carrier"), "visible", false);
        const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_saws);
        const _bind$44 = _bind$43.len;
        const _bind$45 = _bind$43.buf;
        let _tmp$133 = 0;
        while (true) {
          const _ = _tmp$133;
          if (_ < _bind$44) {
            const item_66813 = _bind$45[_];
            const v_saw = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_66813, "saw");
            _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_saw, "position"), "y", 2.26);
            _tmp$133 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_die.val, "visible", true);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_chuck.val, "carrier"), "visible", true);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$129, [_p$193, _p$194, _tmp$130, _p$195, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_handler, "run"), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [1.14, 2.58, 5.95])])]);
    const object_67001 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0));
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "assign", [object_67001, v_controller_inspection]);
    const _p$196 = (v_t, v_running, v_selected) => {
      const _p$197 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_vision_backplate, "visible", _p$197);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_controller_inspection, "mount", [v_t, v_running, v_selected]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge3put(object_67001, "mount", _p$196);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "push", [object_67001]);
    return v_parts;
  };
  v_dicing.val = _p$15;
  const _p$16 = (v_id) => {
    const v_root = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_root, "name", v_id);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$17 = "面板和上盖";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$17]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_shell, "visible", false);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$18 = "PK-11 dicer and bonder trainer";
    const v_trainer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$18]);
    const v_parts = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dicing.val, [v_trainer, v_shell]);
    const v_precision_start = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_parts, "length");
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_dfd_rated_axes.val, [v_root, v_shell]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_dfd_blade_changer.val, [v_root, v_shell])]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "makeInspection");
    const _p$19 = (v_index) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_trainer, "visible", _M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "visible"), () => {
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, v_precision_start, "<");
        return _p$20;
      }));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_root, v_shell, v_parts, _p$19]);
  };
  v_build_cutaway.val = _p$16;
  v_blade_radius.val = 0.36;
  v_blade_face.val = 0.018;
  v_blade_offset.val = 0.54;
  v_spindle_spacing.val = 0.78;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildCutaway", _1: v_build_cutaway.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb31equipment__cutaway__package__js10initialize({"Rend": townImport0, "materials": townImport1["materials"], "point": townImport1["point"], "ease": townImport1["ease"], "lerp": townImport1["lerp"], "group": townImport1["group"], "mesh": townImport1["mesh"], "block": townImport1["block"], "moving": townImport1["moving"], "batchRigidParts": townImport1["batchRigidParts"], "drum": townImport1["drum"], "rim": townImport1["rim"], "conduit": townImport1["conduit"], "railPair": townImport1["railPair"], "motor": townImport1["motor"], "bench": townImport1["bench"], "glazing": townImport1["glazing"], "signalTower": townImport1["signalTower"], "emergencyStop": townImport1["emergencyStop"], "operatorScreen": townImport1["operatorScreen"], "part": townImport1["part"], "makeInspection": townImport1["makeInspection"]});
export const buildCutaway = townModule["buildCutaway"];
