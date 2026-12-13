// Generated from src/ui/town-web/compact_web_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "acorn"
import * as townImport1 from "esbuild"
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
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
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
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
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP36vectie14moontown_2dweb17compact__web__mjs10UnitSource(param0) {
  this.code = param0;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb17compact__web__mjs9argumentsN6recordS312 = new _M0TPC16string10StringView("[", 0, 1);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs9argumentsN6recordS313 = new _M0TPC16string10StringView("]", 0, 1);
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS329 = new _M0TPC16string10StringView("_M0TP36vectie14moontown_2dweb", 0, 29);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS330 = new _M0TPC16string10StringView("9HallState", 0, 10);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS331 = new _M0TPC16string10StringView("9TourState", 0, 10);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS352 = new _M0TPC16string10StringView("_M0FP36vectie14moontown_2dweb6bridge", 0, 36);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literalN6recordS315 = new _M0TPC16string10StringView("_M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE", 0, 58);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literalN6recordS316 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS370 = new _M0TPC16string10StringView("// Generated from src/ui/town-web/", 0, 34);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len) {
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
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len) {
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
function _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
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
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, len);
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
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, len, src_offset, dst_offset) {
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
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(src, allocate_len, src_offset, dst_offset, len);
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
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView13strip__prefix(self, prefix) {
  const prefix_len = prefix.end - prefix.start | 0;
  return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
}
function _M0MPC16string6String13strip__prefix(self, prefix) {
  return _M0MPC16string10StringView13strip__prefix(new _M0TPC16string10StringView(self, 0, self.length), prefix);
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
function _M0MPC15array5Array8capacityGsE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGsE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGsE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGsE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGsE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_cap);
}
function _M0MPC15array5Array4pushGsE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGsE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0MPC16option6Option10unwrap__orGsE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC15array5Array3getGsE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? self.buf[index] : undefined;
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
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
function _M0FP36vectie14moontown_2dweb6bridge7present(item) {
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) && !_M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null(item);
}
function _M0FP36vectie14moontown_2dweb6bridge3get(target, key) {
  return _M0FP36vectie14moontown_2dweb6bridge7present(target) ? _M0MP319moonbit_2dcommunity7rabbita2js5Value17get__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValueE(target, key) : _M0FP36vectie14moontown_2dweb6bridge7missing;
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
function _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, key) {
  return _M0FP36vectie14moontown_2dweb6bridge3get(node, key);
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node) {
  return _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "type"));
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(node) {
  return _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "name"));
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, key) {
  return _M0MPC16double6Double7to__int(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, key)));
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, node) {
  return _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(self.code, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, "start"), _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, "end")));
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs5nodes(node) {
  const children = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
  const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Object"), "values", [node]));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const part = _bind$3[_];
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "isArray", [part]))) {
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(part);
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const item = _bind$6[_$2];
            if (_M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(item, "type"))) {
              _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(children, item);
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        if (_M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(part, "type"))) {
          _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(children, part);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return children;
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs9arguments(text) {
  return _M0MPC16string6String11has__prefix(text, _M0FP36vectie14moontown_2dweb17compact__web__mjs9argumentsN6recordS312) && _M0MPC16string6String11has__suffix(text, _M0FP36vectie14moontown_2dweb17compact__web__mjs9argumentsN6recordS313) ? _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(text, 1, text.length - 1 | 0)) : `...${text}`;
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literal(self, node) {
  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node) === "NewExpression" && _M0MPC16string6String11has__prefix(_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "callee")), _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literalN6recordS315)) {
    const array = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "arguments"), "0");
    if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(array) === "ArrayExpression") {
      const fields = new _M0TPB5ArrayGsE([], 0);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(array, "elements"));
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const field = _bind$3[_];
          if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(field) === "ObjectExpression") {
            const pair = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(field, "properties");
            if (_M0MPC16double6Double7to__int(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(pair, "length"))) === 2 && (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(pair, "0"), "key")) === "_0" && _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(pair, "1"), "key")) === "_1")) {
              const key = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(pair, "0"), "value");
              let _tmp$2;
              if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(key) === "Literal") {
                const _p = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(key, "value"));
                const _p$2 = "__proto__";
                _tmp$2 = !(_p === _p$2);
              } else {
                _tmp$2 = false;
              }
              if (_tmp$2) {
                _M0MPC15array5Array4pushGsE(fields, `${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, key)}:${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(pair, "1"), "value"))}`);
              } else {
                return undefined;
              }
            } else {
              return undefined;
            }
          } else {
            return undefined;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return `({${_M0MPC15array5Array4joinGsE(fields, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literalN6recordS316)}})`;
    } else {
      return undefined;
    }
  } else {
    return undefined;
  }
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, node) {
  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node) === "NewExpression") {
    const ctor = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "callee"));
    let _tmp;
    if (_M0MPC16string6String11has__prefix(ctor, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS329)) {
      let _tmp$2;
      if (_M0MPC16string6String11has__suffix(ctor, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS330) || _M0MPC16string6String11has__suffix(ctor, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS331)) {
        const _p = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "arguments"));
        let _tmp$3;
        let _p$2;
        _L: {
          _L$2: {
            const _p$3 = _p.len;
            const _p$4 = _p.buf;
            let _tmp$4 = 0;
            while (true) {
              const _p$5 = _tmp$4;
              if (_p$5 < _p$3) {
                const _p$6 = _p$4[_p$5];
                if (!(_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_p$6) === "_M0FP36vectie14moontown_2dweb6bridge7missing")) {
                  _p$2 = false;
                  break _L$2;
                }
                _tmp$4 = _p$5 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            _tmp$3 = true;
            break _L;
          }
          _tmp$3 = _p$2;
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
      return "({})";
    }
  }
  const children = _M0FP36vectie14moontown_2dweb17compact__web__mjs5nodes(node);
  const output = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const parts = new _M0TPB5ArrayGsE([], 0);
  let cursor = _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, "start");
  const _bind = children.len;
  const _bind$2 = children.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const item = _bind$2[_];
      _L: {
        const start = _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(item, "start");
        if (start < cursor) {
          break _L;
        }
        const raw = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, item);
        const next = _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["ConditionalExpression", "LogicalExpression", "AssignmentExpression", "BinaryExpression", "SequenceExpression"], 5), _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(item)) && _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node) === "CallExpression" ? `(${raw})` : raw;
        const _p = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(self.code, cursor, start));
        output.val = `${output.val}${_p}`;
        output.val = `${output.val}${next}`;
        if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node) === "CallExpression") {
          _M0MPC15array5Array4pushGsE(parts, next);
        }
        cursor = _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(item, "end");
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node) === "CallExpression") {
    const _bind$3 = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specialize(self, node, parts);
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _value = _Some;
      return _value;
    }
  }
  const _p = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(self.code, cursor, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, "end")));
  output.val = `${output.val}${_p}`;
  return output.val;
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specialize(self, node, parts) {
  const name = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "callee"));
  const _bind = _M0MPC16string6String13strip__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS352);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _op = _Some;
    const args = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "arguments");
    const first = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(args, "0");
    const second = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(args, "1");
    const a = _M0MPC16option6Option10unwrap__orGsE(_M0MPC15array5Array3getGsE(parts, 1), "");
    const b = _M0MPC16option6Option10unwrap__orGsE(_M0MPC15array5Array3getGsE(parts, 2), "");
    const c = _M0MPC16option6Option10unwrap__orGsE(_M0MPC15array5Array3getGsE(parts, 3), "");
    _L: {
      const _bind$2 = _M0MPC16string10StringView9to__owned(_op);
      switch (_bind$2) {
        case "3get": {
          if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(second) === "Literal" || _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(second) === "Identifier") {
            return `(${a}?.[${b}])`;
          } else {
            break _L;
          }
        }
        case "3put": {
          return `(${a}[${b}]=${c})`;
        }
        case "4call": {
          return `(${a})[${b}](${_M0FP36vectie14moontown_2dweb17compact__web__mjs9arguments(c)})`;
        }
        case "6invoke": {
          const fn_ref = _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(first) === "Identifier" ? a : `(0,${a})`;
          return `${fn_ref}(${_M0FP36vectie14moontown_2dweb17compact__web__mjs9arguments(b)})`;
        }
        case "9construct": {
          return `new (${a})(${_M0FP36vectie14moontown_2dweb17compact__web__mjs9arguments(b)})`;
        }
        case "6global": {
          if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(first) === "Literal") {
            const key = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(first, "value"));
            return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["undefined", "String", "Number", "Boolean", "Object", "Array", "Promise", "Error", "Proxy", "Reflect", "JSON", "Set", "Math", "Map", "Infinity", "RegExp", "Int32Array", "Float64Array", "Uint8Array", "Float32Array", "Date", "Blob", "URL", "URLSearchParams", "window", "document", "requestAnimationFrame", "setTimeout", "clearTimeout", "performance"], 30), key) ? key : undefined;
          } else {
            break _L;
          }
        }
        case "6number": {
          return `(+${a})`;
        }
        case "5truth": {
          return `(!!${a})`;
        }
        case "4text": {
          return `String(${a})`;
        }
        case "4list": {
          return a;
        }
        case "6object": {
          return _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literal(self, first);
        }
        case "7compare": {
          if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["\"<\"", "\">\"", "\"<=\"", "\">=\""], 4), c)) {
            return `(${a}${_M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(c, 1, c.length - 1 | 0))}${b})`;
          } else {
            break _L;
          }
        }
        case "5equal": {
          return `(${a}===${b})`;
        }
        case "3add": {
          return `(${a} + ${b})`;
        }
        case "11alternative": {
          return `(${a}||(${b})())`;
        }
        case "8or__else": {
          return `(${a}??(${b})())`;
        }
        case "9and__then": {
          return `(${a}&&(${b})())`;
        }
        default: {
          break _L;
        }
      }
    }
    return undefined;
  }
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs10initialize(bindings) {
  const compact = (code) => {
    if (_M0MPC16string6String11has__prefix(code, _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS370)) {
      const _tmp = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(bindings, "parse");
      const _p = "module";
      const _tmp$2 = { _0: "sourceType", _1: _p };
      const _p$2 = "latest";
      const tree = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [code, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "ecmaVersion", _1: _p$2 }], 2))]);
      const src = new _M0TP36vectie14moontown_2dweb17compact__web__mjs10UnitSource(code);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(bindings, "transformSync");
      const _p$3 = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(src, tree);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6global("RegExp");
      const _p$4 = "^slot_";
      const _tmp$5 = { _0: "mangleProps", _1: _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$4, [_p$4]) };
      const _tmp$6 = { _0: "minify", _1: true };
      const _tmp$7 = { _0: "treeShaking", _1: true };
      const _p$5 = "utf8";
      const _tmp$8 = { _0: "charset", _1: _p$5 };
      const _p$6 = "es2022";
      const _tmp$9 = { _0: "target", _1: _p$6 };
      const _p$7 = "esm";
      const _tmp$10 = { _0: "format", _1: _p$7 };
      const _p$8 = "none";
      const result = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_p$3, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$5, _tmp$6, _tmp$7, _tmp$8, _tmp$9, _tmp$10, { _0: "legalComments", _1: _p$8 }], 7))]);
      return _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(result, "code"));
    } else {
      return $panic("Expected linked MoonBit browser entry");
    }
  };
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "compact", _1: compact }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb17compact__web__mjs10initialize({"parse": townImport0["parse"], "transformSync": townImport1["transformSync"]});
export const compact = townModule["compact"];
