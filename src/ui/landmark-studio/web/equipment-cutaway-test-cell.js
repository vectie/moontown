// Generated from src/ui/town-web/equipment_cutaway_test_cell_js/module.mbt by scripts/build-web.mbtx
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
function _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS297(_env, key, data, width) {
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
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS297(_env, "position", self.positions, 3);
  _M0MP36vectie14moontown_2dweb17equipment__shapes7Surface6finishN9attributeS297(_env, "uv", self.uv, 2);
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
function _M0FP36vectie14moontown_2dweb34equipment__cutaway__test__cell__js10initialize(bindings) {
  const v_m4871_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tester_cover = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_tray_singulator = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_thermal_pusher = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_instrument_rack = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_alignment_camera = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_kelvin_fixture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_at93000_dock = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_test_cell = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_m4871_parallel_bench = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const v_build_cutaway = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
  const _p$2 = (v_parent, v_x) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$3 = "M4871 handler inspection windows and service doors";
    const _p$4 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$3, v_x, 0, _p$4]);
    const v_face = 1.827;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$5 = "skin";
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.751);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_shell, _p$5, 0, 1.575, _p$6, 4.59, 3, 0.11]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$7 = "skin";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _p$7, 0, 3.04, 0, 4.59, 0.15, 3.62]);
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$8, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind$2) {
        const item_544 = _bind$3[_];
        const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$9 = "skin";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(item_544) * _M0FP36vectie14moontown_2dweb6bridge6number(2.249);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_shell, _p$9, _p$10, 1.562, 0, 0.097, 2.94, 3.612]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$11 = "skin";
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(item_544) * _M0FP36vectie14moontown_2dweb6bridge6number(1.147);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$11, _p$12, 0.413, v_face, 2.251, 0.65, 0.1]);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$13 = "skin";
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(item_544) * _M0FP36vectie14moontown_2dweb6bridge6number(1.147);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$13, _p$14, 1.093, v_face, 2.251, 0.64, 0.1]);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "vents");
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(item_544) * _M0FP36vectie14moontown_2dweb6bridge6number(1.147);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shell, _p$15, 1.093, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.061), 1.835, 0.41]);
        const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "vents");
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(item_544) * _M0FP36vectie14moontown_2dweb6bridge6number(1.147);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_shell, _p$16, 0.561, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.062), 1.85, 0.11]);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$17 = "charcoal";
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(item_544) * _M0FP36vectie14moontown_2dweb6bridge6number(0.088);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_shell, _p$17, _p$18, 1.389, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.067), 0.11, 0.029, 0.04]);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$9 = "skin";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_shell, _p$9, 0, 1.583, v_face, 4.57, 0.325, 0.102]);
    let v_i = 0;
    let first_988 = true;
    while (true) {
      if (first_988) {
        first_988 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 11, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$10)) {
        break;
      }
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$11 = "frame";
      const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.96);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.385);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$11, _M0FP36vectie14moontown_2dweb6bridge3add(_p$12, _p$13), 1.615, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.062), 0.05, 0.052, 0.027]);
      continue;
    }
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$10 = "skin";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.64);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$10, _p$11, 2.351, v_face, 1.273, 1.209, 0.105]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "operatorScreen");
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.65);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$12, 2.188, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.067), 0.76, 0.49]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "emergencyStop");
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.1);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shell, _p$13, 2.573, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.055)]);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, 1.265]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$9 = 0;
    while (true) {
      const _ = _tmp$9;
      if (_ < _bind$5) {
        const item_1239 = _bind$6[_];
        const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, 1]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$10 = 0;
        while (true) {
          const _$2 = _tmp$10;
          if (_$2 < _bind$8) {
            const item_1275 = _bind$9[_$2];
            const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$16 = "steelDark";
            const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1275) * _M0FP36vectie14moontown_2dweb6bridge6number(0.744);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_shell, _p$16, _M0FP36vectie14moontown_2dweb6bridge3add(item_1239, _p$17), 2.373, v_face, 0.083, 1.214, 0.08]);
            const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$18 = "steelDark";
            const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1275) * _M0FP36vectie14moontown_2dweb6bridge6number(0.565);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_shell, _p$18, item_1239, _M0FP36vectie14moontown_2dweb6bridge3add(2.373, _p$19), v_face, 1.57, 0.084, 0.08]);
            _tmp$10 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "glazing"), [v_shell, item_1239, 2.373, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.022), 1.438, 1.092, 0.02]);
        _tmp$9 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$15 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_shell, _p$15, 0.483, 2.421, _M0FP36vectie14moontown_2dweb6bridge3add(v_face, 0.098), 0.084, 0.51, 0.075]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "signalTower"), [v_shell, 1.98, 3.108, 1.23]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_m4871_cover.val = _p$2;
  const _p$3 = (v_parent, v_x) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$4 = "Water-cooled tester service enclosure";
    const _p$5 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_parent, _p$4, v_x, 0, _p$5]);
    const _p$6 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$6, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const item_1725 = _bind$3[_];
        const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$7 = "white";
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1725) * _M0FP36vectie14moontown_2dweb6bridge6number(0.872);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _p$7, _p$8, 1.66, 0, 0.112, 2.39, 3.11]);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$9 = "steelDark";
        const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(item_1725) * _M0FP36vectie14moontown_2dweb6bridge6number(0.879);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_shell, _p$9, _p$10, 0.405, 0, 0.126, 0.201, 3.16]);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$7 = "white";
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.567);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shell, _p$7, 0, 1.66, _p$8, 1.851, 2.39, 0.113]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$9 = "white";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_shell, _p$9, 0, 2.894, 0, 1.95, 0.112, 3.18]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$10 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_shell, _p$10, 0, 1.63, 1.55, 1.8, 2.3, 0.083]);
    let v_index = 0;
    let first_2033 = true;
    while (true) {
      if (first_2033) {
        first_2033 = false;
      } else {
        v_index = _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1);
        v_index;
      }
      const _p$11 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_index, 4, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$11)) {
        break;
      }
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(0.47);
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3add(0.74, _p$12);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$13 = "steel";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$13, 0, v_y, 1.605, 1.66, 0.429, 0.06]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$14 = "charcoal";
      const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.51);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$14, _p$15, v_y, 1.652, 0.168, 0.064, 0.072]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$16 = "green";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_shell, _p$16, 0.655, v_y, 1.654, 0.068, 0.058, 0.035]);
      continue;
    }
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$11 = "white";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_shell, _p$11, 0, 2.721, 1.618, 1.79, 0.254, 0.099]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$12 = "red";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_shell, _p$12, 0, 2.746, 1.677, 1.19, 0.054, 0.024]);
    return _M0FP36vectie14moontown_2dweb6bridge7missing;
  };
  v_tester_cover.val = _p$3;
  const _p$4 = (v_root, v_tray) => {
    const group_2415 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_tray, "position");
    const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_2415, "x");
    const v_feed_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_2415, "y");
    const v_feed_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_2415, "z");
    const v_magazine_z = 0.23;
    const v_stack_y = 1.417;
    const v_pitch = 0.154;
    const v_tray_bottom = 0.055;
    const _p$5 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stack_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tray_bottom);
    const _p$6 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$5) - _M0FP36vectie14moontown_2dweb6bridge6number(0.023);
    const v_finger_y = _p$6;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$7 = "Input tray singulator";
    const v_machine = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$7, v_x, 0, v_magazine_z]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$8 = "Sectioned JEDEC magazine";
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_machine, _p$8]);
    const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$9, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$2) {
        const item_2721 = _bind$3[_];
        const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.36);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$10, 0.36]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$4 = 0;
        while (true) {
          const _$2 = _tmp$4;
          if (_$2 < _bind$5) {
            const item_2754 = _bind$6[_$2];
            const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$11 = "frame";
            const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2721) * _M0FP36vectie14moontown_2dweb6bridge6number(0.5);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_rack, _p$11, _p$12, 1.58, item_2754, 0.066, 0.76, 0.12]);
            const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$13 = "steel";
            const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2721) * _M0FP36vectie14moontown_2dweb6bridge6number(0.466);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_rack, _p$13, _p$14, 1.59, item_2754, 0.027, 0.76, 0.066]);
            _tmp$4 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$11 = "frame";
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2721) * _M0FP36vectie14moontown_2dweb6bridge6number(0.514);
        const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_rack, _p$11, _p$12, 1.875, _p$13, 0.061, 0.092, 0.74]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$14 = "steel";
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(item_2721) * _M0FP36vectie14moontown_2dweb6bridge6number(0.523);
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.04);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_rack, _p$14, _p$15, 1.226, _p$16, 0.096, 0.09, 0.79]);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$10 = "steel";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.39);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_rack, _p$10, 0, 1.944, _p$11, 1.06, 0.088, 0.079]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$12 = "Retained device trays";
    const v_loaded = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_machine, _p$12]);
    let v_i = 1;
    let first_3138 = true;
    while (true) {
      if (first_3138) {
        first_3138 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 3, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
        break;
      }
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$14 = "Upper JEDEC tray";
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
      const v_level = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_loaded, _p$14, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_stack_y, _p$15), 0]);
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$16 = "blue";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_level, _p$16, 0, 0, 0, 0.87, 0.11, 0.74]);
      const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$17, 1]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$8 = 0;
      while (true) {
        const _ = _tmp$8;
        if (_ < _bind$5) {
          const item_3282 = _bind$6[_];
          const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$18 = "steelDark";
          const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3282) * _M0FP36vectie14moontown_2dweb6bridge6number(0.389);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_level, _p$18, _p$19, 0.038, 0, 0.077, 0.052, 0.7]);
          const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$20 = "charcoal";
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3282) * _M0FP36vectie14moontown_2dweb6bridge6number(0.328);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_level, _p$20, 0, 0.062, _p$21, 0.67, 0.037, 0.054]);
          _tmp$8 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      let v_row = _p$18;
      let first_3446 = true;
      while (true) {
        if (first_3446) {
          first_3446 = false;
        } else {
          v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_row, 1);
          v_row;
        }
        const _p$19 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row, 1, "<=");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$19)) {
          break;
        }
        const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        let v_col = _p$20;
        let first_3476 = true;
        while (true) {
          if (first_3476) {
            first_3476 = false;
          } else {
            v_col = _M0FP36vectie14moontown_2dweb6bridge3add(v_col, 1);
            v_col;
          }
          const _p$21 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_col, 1, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$21)) {
            break;
          }
          const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$22 = "charcoal";
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_col) * _M0FP36vectie14moontown_2dweb6bridge6number(0.228);
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.204);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_level, _p$22, _p$23, 0.064, _p$24, 0.136, 0.034, 0.139]);
          const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$25 = "board";
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_col) * _M0FP36vectie14moontown_2dweb6bridge6number(0.228);
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) * _M0FP36vectie14moontown_2dweb6bridge6number(0.204);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_level, _p$25, _p$26, 0.092, _p$27, 0.115, 0.029, 0.111]);
          continue;
        }
        continue;
      }
      continue;
    }
    const v_fingers = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$13, 1]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$6 = 0;
    while (true) {
      const _ = _tmp$6;
      if (_ < _bind$5) {
        const item_3677 = _bind$6[_];
        const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.25);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$14, 0.25]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$7 = 0;
        while (true) {
          const _$2 = _tmp$7;
          if (_$2 < _bind$8) {
            const item_3704 = _bind$9[_$2];
            const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$15 = "steelDark";
            const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3677) * _M0FP36vectie14moontown_2dweb6bridge6number(0.584);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_machine, _p$15, _p$16, v_finger_y, item_3704, 0.164, 0.114, 0.145]);
            const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
            const _p$17 = "Tray singulator finger";
            const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3677) * _M0FP36vectie14moontown_2dweb6bridge6number(0.507);
            const v_slide = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_machine, _p$17, _p$18, v_finger_y, item_3704]);
            const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$19 = "amber";
            const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(item_3677);
            const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$20) * _M0FP36vectie14moontown_2dweb6bridge6number(0.042);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_slide, _p$19, _p$21, 0, 0, 0.166, 0.046, 0.102]);
            const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$22 = "steel";
            const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(item_3677) * _M0FP36vectie14moontown_2dweb6bridge6number(0.1);
            const _p$24 = "x";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_slide, _p$22, _p$23, 0, 0, 0.045, 0.152, _p$24]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_fingers, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "side", _1: item_3677 }, { _0: "slide", _1: v_slide }], 2))]);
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
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$14 = "Input tray elevator";
    const v_elevator = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_machine, _p$14]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$15 = "steel";
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.034);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_elevator, _p$15, 0, _p$16, 0, 0.522, 0.068, 0.6]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$17 = "charcoal";
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.112);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_elevator, _p$17, 0, _p$18, 0, 0.29, 0.1, 0.46]);
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$19, 0.26]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$8) {
        const item_4186 = _bind$9[_];
        const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$20 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_machine, _p$20, 0, 0.971, item_4186, 0.047, 0.72]);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$21 = "frame";
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.091);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_elevator, _p$21, 0, _p$22, item_4186, 0.139, 0.12, 0.114]);
        _tmp$10 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$20 = "copper";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_machine, _p$20, 0, 0.91, 0, 0.063, 0.68]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "motor");
    const _p$21 = "y";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_machine, 0, 0.533, 0, 0.145, 0.179, _p$21]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$22 = "Infeed rollers";
    const v_conveyor = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_root, _p$22, v_x, 0, v_magazine_z]);
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 1]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$11) {
        const item_4467 = _bind$12[_];
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(item_4467) * _M0FP36vectie14moontown_2dweb6bridge6number(0.35);
        const v_x_rail = _p$24;
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_feed_z) - _M0FP36vectie14moontown_2dweb6bridge6number(v_magazine_z);
        const v_length = _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, 0.67);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$26 = "charcoal";
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_feed_z) - _M0FP36vectie14moontown_2dweb6bridge6number(v_magazine_z);
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$27) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_conveyor, _p$26, v_x_rail, 0.855, _p$28, 0.078, 0.081, v_length]);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$29 = "frame";
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_feed_z) - _M0FP36vectie14moontown_2dweb6bridge6number(v_magazine_z);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_conveyor, _p$29, v_x_rail, 0.66, _p$30, 0.105, 0.33, 0.21]);
        let v_i$2 = 0;
        let first_4716 = true;
        while (true) {
          if (first_4716) {
            first_4716 = false;
          } else {
            v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
            v_i$2;
          }
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 10, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$31)) {
            break;
          }
          const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
          const _p$32 = "steel";
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(v_feed_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tray_bottom);
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) - _M0FP36vectie14moontown_2dweb6bridge6number(0.026);
          const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.3);
          const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_length) - _M0FP36vectie14moontown_2dweb6bridge6number(0.056);
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$36) * _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2);
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) / _M0FP36vectie14moontown_2dweb6bridge6number(10);
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, _p$38);
          const _p$39 = "x";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_conveyor, _p$32, v_x_rail, _p$34, _tmp$18, 0.052, 0.079, _p$39]);
          continue;
        }
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$24 = (v_phase, v_seated, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_machine, "visible", v_selected);
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_rack, "position");
      const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
      const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_seated);
      const _p$26 = _tmp$16 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$25);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$15, "y", _p$26);
      const v_catch_stack = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.04, 0.19]);
      const v_index_stack = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.34, 0.49]);
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.24, 0.32])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.51, 0.62]));
      const v_release = _p$27;
      const v_descend = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.65, 0.79]);
      const v_feed = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.83, 0.995]);
      const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_loaded, "position");
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
      const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28) * _M0FP36vectie14moontown_2dweb6bridge6number(v_index_stack);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(0.38);
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_seated);
      const _p$31 = _tmp$18 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$17, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_p$29, _p$31));
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stack_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$32) - _M0FP36vectie14moontown_2dweb6bridge6number(v_feed_y);
      const v_separation = _p$33;
      const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_stack_y);
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch) * _M0FP36vectie14moontown_2dweb6bridge6number(v_index_stack);
      const _p$35 = _tmp$19 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$34);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35);
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_separation) * _M0FP36vectie14moontown_2dweb6bridge6number(v_descend);
      const _p$37 = _tmp$20 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$36);
      const v_magazine_height = _p$37;
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tray, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge5truth(v_selected) ? v_magazine_height : v_feed_y);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tray, "position"), "z", _M0FP36vectie14moontown_2dweb6bridge5truth(v_selected) ? _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [v_magazine_z, v_feed_z, v_feed]) : v_feed_z);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_elevator, "position");
      const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(v_magazine_height) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tray_bottom);
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$38);
      const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_catch_stack);
      const _p$40 = _tmp$23 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$39);
      const _p$41 = _tmp$22 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$40);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(0.055) * _M0FP36vectie14moontown_2dweb6bridge6number(v_feed);
      const _p$43 = _tmp$24 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$42);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$21, "y", _p$43);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_fingers);
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$25 = 0;
      while (true) {
        const _ = _tmp$25;
        if (_ < _bind$14) {
          const item_5569 = _bind$15[_];
          const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_5569, "side");
          const v_slide = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_5569, "slide");
          const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_slide, "position");
          const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side);
          const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(0.188) * _M0FP36vectie14moontown_2dweb6bridge6number(v_release);
          const _p$45 = _tmp$27 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(0.507, _p$44));
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$26, "x", _p$45);
          _tmp$25 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _p$24;
  };
  v_tray_singulator.val = _p$4;
  const _p$5 = (v_lid) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$6 = "Thermal contact shoe";
    const v_shoe = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_lid, _p$6]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$7 = "copper";
    const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.054);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_shoe, _p$7, 0, _p$8, 0, 0.177, 0.022, 0.177]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$9 = "FT-12 RTD sensor";
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.065);
    const v_rtd = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_shoe, _p$9, 0.054, _p$10, 0.049]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_rtd, "userData"), "offsetC", 0);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$11 = "purple";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_rtd, _p$11, 0, 0.006, 0, 0.036, 0.012, 0.022]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$12 = "purple";
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.059);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.054, _p$13, 0.055]);
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.031);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_shoe, _p$12, _tmp$6, _M0FP36vectie14moontown_2dweb6bridge4list([0.109, _p$14, 0.113]), 0.008]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$15 = "Ceramic heater and RTD";
    const v_heater = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_lid, _p$15]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$16 = "skin";
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_heater, _p$16, 0, _p$17, 0, 0.204, 0.012, 0.188]);
    let v_i = 0;
    let first_6092 = true;
    while (true) {
      if (first_6092) {
        first_6092 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 7, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        break;
      }
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$19) * _M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      const v_z = _p$20;
      const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$21 = "copper";
      const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.043);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_heater, _p$21, 0, _p$22, v_z, 0.149, 0.003, 0.006]);
      const _p$23 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 6, "<");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$23)) {
        const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$24 = "copper";
        let _tmp$11;
        const _p$25 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_i), _M0FP36vectie14moontown_2dweb6bridge6number(2));
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$25)) {
          const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.073);
          _tmp$11 = _p$26;
        } else {
          _tmp$11 = 0.073;
        }
        const _tmp$12 = _tmp$11;
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.043);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_heater, _p$24, _tmp$12, _p$26, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, 0.01), 0.006, 0.003, 0.02]);
      }
      continue;
    }
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$18 = "gold";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.043);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_heater, _p$18, 0.083, _p$19, 0.07, 0.017, 0.004, 0.024]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$20 = "purple";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.045);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([0.083, _p$21, 0.073]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.029);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_heater, _p$20, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([0.135, _p$22, 0.115]), 0.009]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$23 = "Counterflow cold block";
    const v_core = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_lid, _p$23]);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.184);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.141);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "moveTo", [_p$24, _p$25]);
    const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.141);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$14, "lineTo", [0.184, _p$26]), "lineTo", [0.184, 0.141]);
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.184);
    const v_floor = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$15, "lineTo", [_p$27, 0.141]), "closePath", []);
    const v_channel_pitch = 0.032;
    const v_channel_height = 0.07;
    let v_i$2 = 0;
    let first_6647 = true;
    while (true) {
      if (first_6647) {
        first_6647 = false;
      } else {
        v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
        v_i$2;
      }
      const _p$28 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, 8, "<=");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$28)) {
        break;
      }
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$29 = "copper";
      const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) - _M0FP36vectie14moontown_2dweb6bridge6number(4);
      const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$30) * _M0FP36vectie14moontown_2dweb6bridge6number(v_channel_pitch);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_core, _p$29, 0, 0.058, _p$31, 0.352, 0.047, 0.009]);
      continue;
    }
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.168);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.168]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$16 = 0;
    while (true) {
      const _ = _tmp$16;
      if (_ < _bind$2) {
        const item_6735 = _bind$3[_];
        const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$29 = "copper";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_core, _p$29, item_6735, 0.058, 0, 0.024, 0.047, 0.265]);
        _tmp$16 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$29 = "copper";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_core, _p$29, 0, 0.005, 0, 0.155, 0.072, 0.183]);
    const _p$30 = "cyan";
    const _p$31 = "purple";
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, _p$31]);
    const _p$32 = (v_color, v_index) => {
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$33 = "Independent coolant circuit ";
      const v_circuit = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_core, _M0FP36vectie14moontown_2dweb6bridge3add(_p$33, v_index)]);
      let v_direction;
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        v_direction = 1;
      } else {
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        v_direction = _p$35;
      }
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.147);
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$35) * _M0FP36vectie14moontown_2dweb6bridge6number(v_direction);
      const v_inlet = _p$36;
      const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(0.106) * _M0FP36vectie14moontown_2dweb6bridge6number(v_direction);
      const v_outlet = _p$37;
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_inlet, v_outlet]));
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$20 = 0;
      while (true) {
        const _ = _tmp$20;
        if (_ < _bind$5) {
          const item_7111 = _bind$6[_];
          const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
          const _p$38 = "frame";
          const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.128);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_circuit, _p$38, _M0FP36vectie14moontown_2dweb6bridge4list([item_7111, 0.012, _p$39]), _M0FP36vectie14moontown_2dweb6bridge4list([item_7111, 0.012, 0.159]), 0.028]);
          const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
          const _p$40 = "steel";
          const _p$41 = "z";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_circuit, _p$40, item_7111, 0.012, 0.155, 0.04, 0.032, _p$41]);
          const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
          const _p$42 = "z";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_circuit, v_color, item_7111, 0.012, 0.174, 0.022, 0.009, _p$42]);
          _tmp$20 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
      const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
      const _p$38 = (_v__, v_i$3) => {
        const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$39, v_index)) - _M0FP36vectie14moontown_2dweb6bridge6number(3.5);
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$40) * _M0FP36vectie14moontown_2dweb6bridge6number(v_channel_pitch);
        const v_z = _p$41;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([v_inlet, v_outlet]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$23 = 0;
        while (true) {
          const _ = _tmp$23;
          if (_ < _bind$8) {
            const item_7419 = _bind$9[_];
            const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_floor, "holes");
            const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []);
            const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$24, "push", [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "absarc", [item_7419, _p$42, 0.009, 0, _p$43, true])]);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit"), [v_circuit, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([item_7419, 0.018, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([item_7419, v_channel_height, v_z]), 0.015]);
            _tmp$23 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit"), [v_circuit, v_color, _M0FP36vectie14moontown_2dweb6bridge4list([v_inlet, v_channel_height, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_outlet, v_channel_height, v_z]), 0.017]);
        const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
        const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        let _tmp$26;
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
          const _p$43 = "white";
          _tmp$26 = _p$43;
        } else {
          const _p$43 = "gold";
          _tmp$26 = _p$43;
        }
        const v_drop = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_circuit, _tmp$26, v_inlet, 0.012, 0.159, 0.021, 0.018])]);
        const _p$43 = "Counterflow tracer ";
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$43, v_index);
        const _p$44 = " ";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$27, _p$44), v_i$3));
        const v_route = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CurvePath"), []);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([v_inlet, 0.012, 0.159]), _M0FP36vectie14moontown_2dweb6bridge4list([v_inlet, 0.012, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_inlet, v_channel_height, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_outlet, v_channel_height, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_outlet, 0.012, v_z]), _M0FP36vectie14moontown_2dweb6bridge4list([v_outlet, 0.012, 0.159])]);
        const _p$45 = (v_v) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_v])]));
        const v_points = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$28, "map", [_p$45]);
        let v_j = 1;
        let first_8061 = true;
        while (true) {
          if (first_8061) {
            first_8061 = false;
          } else {
            v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
            v_j;
          }
          const _p$46 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, "length"), "<");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
            break;
          }
          const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineCurve3");
          const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
          _M0FP36vectie14moontown_2dweb6bridge4call(v_route, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$29, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(_p$47)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_j))])]);
          continue;
        }
        return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "drop", _1: v_drop }, { _0: "route", _1: v_route }, { _0: "home", _1: _M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(0)) }], 3));
      };
      return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "from", [_tmp$22, _p$38]);
    };
    const v_tracers = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$18, "flatMap", [_p$32]);
    const v_channel_floor = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_floor, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.016 }, { _0: "steps", _1: 1 }, { _0: "curveSegments", _1: 8 }, { _0: "bevelEnabled", _1: false }], 4))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "copper")]);
    const _p$33 = "Perforated cold block floor";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_channel_floor, "name", _p$33);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_channel_floor, "rotation");
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
    const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$34) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "x", _p$35);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_channel_floor, "position"), "y", 0.019);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_core, "add", [v_channel_floor]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$36 = "Sealed coolant cover";
    const v_cover = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_lid, _p$36]);
    const v_window = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "geometry"), "box"), _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshStandardMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 8828599 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.16 }, { _0: "roughness", _1: 0.29 }, { _0: "depthWrite", _1: false }], 5))])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_window, "scale"), "set", [0.354, 0.018, 0.258]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_window, "position"), "y", 0.0905);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_cover, "add", [v_window]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.132);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0.132]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$5) {
        const item_8814 = _bind$6[_];
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$38 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_cover, _p$38, 0, 0.092, item_8814, 0.369, 0.021, 0.013]);
        _tmp$21 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.177);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 0.177]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$8) {
        const item_8892 = _bind$9[_];
        const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$39 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_cover, _p$39, item_8892, 0.092, 0, 0.017, 0.021, 0.264]);
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.116);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 0.116]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$24 = 0;
        while (true) {
          const _$2 = _tmp$24;
          if (_$2 < _bind$11) {
            const item_8978 = _bind$12[_$2];
            const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$41 = "steelDark";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_cover, _p$41, item_8892, 0.108, item_8978, 0.028, 0.015]);
            _tmp$24 = _$2 + 1 | 0;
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
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.227);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 0.227]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$23 = 0;
    while (true) {
      const _ = _tmp$23;
      if (_ < _bind$11) {
        const item_9058 = _bind$12[_];
        const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$40 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_lid, _p$40, item_9058, 0.064, 0, 0.059, 0.231]);
        _tmp$23 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$24 = { _0: "rtd", _1: v_rtd };
    const _p$40 = (v_t) => {
      const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_cover, "position");
      const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge6number(0.26);
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$42 = _tmp$26 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$41);
      const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$44 = _tmp$27 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$43);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$25, "set", [0, _p$42, _p$44]);
      const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_heater, "position");
      const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.092);
      const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$45);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$47 = _tmp$29 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$46);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "y", _p$47);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_shoe, "position");
      const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.168);
      const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48);
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$50 = _tmp$31 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$49);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$30, "y", _p$50);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_tracers);
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$32 = 0;
      while (true) {
        const _ = _tmp$32;
        if (_ < _bind$14) {
          const item_9293 = _bind$15[_];
          const v_drop = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_9293, "drop");
          const v_home = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_9293, "home");
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position"), "copy", [v_home]);
          _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "visible", false);
          _tmp$32 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$25 = { _0: "mount", _1: _p$40 };
    const _p$41 = (v_p, v_in_contact) => {
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(v_tracers, "entries", []));
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$26 = 0;
      while (true) {
        const _ = _tmp$26;
        if (_ < _bind$14) {
          const item_9438 = _bind$15[_];
          const v_i$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_9438, "0");
          const group_9452 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_9438, "1");
          const v_drop = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_9452, "drop");
          const v_route = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_9452, "route");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_drop, "visible", v_in_contact);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_in_contact)) {
            const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_drop, "position");
            const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
            const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$3) * _M0FP36vectie14moontown_2dweb6bridge6number(0.027);
            const _p$44 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$42, _p$43)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
            _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$27, "copy", [_M0FP36vectie14moontown_2dweb6bridge4call(v_route, "getPoint", [_p$44])]);
          }
          _tmp$26 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$24, _tmp$25, { _0: "run", _1: _p$41 }], 3));
  };
  v_thermal_pusher.val = _p$5;
  const _p$6 = (v_root, v_rack_x, v_socket, v_ball, v_pin_y) => {
    const v_seated = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_capture = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cut_metal = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_spring_mesh = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_coupling = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_join_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_active = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_slides = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_valves = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_coolant_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_coolant = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_route = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_trace = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pulse = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_connect = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_activity = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$7 = (v_parent, v_x, v_y, v_z, v_rear, v_name) => {
      const v_fitting = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group"), [v_parent, v_name, v_x, v_y, v_z]);
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_fitting, "rotation");
      let _tmp$2;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_rear)) {
        const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$8) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _tmp$2 = _p$9;
      } else {
        const _p$8 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _tmp$2 = _p$8;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "x", _tmp$2);
      let v_profile;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_rear)) {
        const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([0.049, _p$8]);
        const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.075, _p$9]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0.075, 0.093]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.062, 0.126]);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.039, 0.126]);
        const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
        v_profile = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _M0FP36vectie14moontown_2dweb6bridge4list([0.049, _p$10])]);
      } else {
        const _p$8 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([0.035, _p$8]);
        const _p$9 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([0.046, _p$9]);
        const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4list([0.046, 0.039]);
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0.062, 0.047]);
        const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge4list([0.062, 0.136]);
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge4list([0.044, 0.136]);
        const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
        v_profile = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, _tmp$8, _M0FP36vectie14moontown_2dweb6bridge4list([0.035, _p$10])]);
      }
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
      const _p$8 = (arg_0) => {
        const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
        const v_h = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
        return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_h]);
      };
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge4call(v_profile, "map", [_p$8]);
      const _p$9 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(0.3);
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI")) * _M0FP36vectie14moontown_2dweb6bridge6number(1.4);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_fitting, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$3, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$4, _tmp$5, 32, _p$9, _p$10]), v_cut_metal.val])]);
      const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
      const _p$11 = "charcoal";
      let _tmp$7;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_rear)) {
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.034);
        _tmp$7 = _p$12;
      } else {
        _tmp$7 = 0.019;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_fitting, _p$11, 0, _tmp$7, 0, _M0FP36vectie14moontown_2dweb6bridge5truth(v_rear) ? 0.094 : 0.074]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
      const _p$12 = "steelDark";
      const v_seal = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_fitting, _p$12, 0, 0.009, 0, 0.065]);
      const _p$13 = " valve seat";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_seal, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$13));
      const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$14 = " poppet";
      const v_poppet = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_fitting, _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$14)]);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$15 = "gold";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_poppet, _p$15, 0, 0, 0, 0.062, 0.018]);
      const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$16 = "steelDark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_poppet, _p$16, 0, 0.037, 0, 0.024, 0.073]);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$17 = "steel";
      const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.0275);
      const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_poppet, _p$17, 0, _p$18, 0, 0.018, 0.055]);
      const _p$19 = " pusher";
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "name", _M0FP36vectie14moontown_2dweb6bridge3add(v_name, _p$19));
      const v_spring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_spring_mesh.val, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel")])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_fitting, "add", [v_spring]);
      const _p$20 = (v_lift) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_poppet, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.011, v_lift));
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spring, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.028, v_lift));
        const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_spring, "scale");
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
        const _p$21 = _M0FP36vectie14moontown_2dweb6bridge6number(v_lift) / _M0FP36vectie14moontown_2dweb6bridge6number(0.078);
        const _p$22 = _tmp$15 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$21);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$14, "y", _p$22);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      return _p$20;
    };
    v_coupling.val = _p$7;
    const _p$8 = (v_points) => {
      const v_route$2 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CurvePath"), []);
      const _tmp = _M0FP36vectie14moontown_2dweb6bridge4call(v_points, "slice", [1]);
      const _p$9 = (v_end, v_i) => _M0FP36vectie14moontown_2dweb6bridge4call(v_route$2, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineCurve3"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i))])])), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_end])]))])]);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "forEach", [_p$9]);
      return v_route$2;
    };
    v_join_path.val = _p$8;
    const _p$9 = (v_offset, v_locked) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active.val, "board"), "position"), "z", _M0FP36vectie14moontown_2dweb6bridge3add(v_seated.val, v_offset));
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_slides.val, "position");
      const _tmp$2 = v_seated.val;
      const _p$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_offset) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "z", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$2, _p$10));
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active.val, "handle"), "rotation");
      const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.88);
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$11);
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_locked);
      const _p$13 = _tmp$4 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$12);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "x", _p$13);
      const _tmp$5 = v_valves.val;
      const _p$14 = (v_move) => {
        const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_capture.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_offset);
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        return _M0FP36vectie14moontown_2dweb6bridge6invoke(v_move, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "max", [0, _p$16])]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$5, "forEach", [_p$14]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_connect.val = _p$9;
    const _p$10 = (v_flowing, v_p, v_signal) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active.val, "led"), "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_flowing) ? _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "green") : _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "amber"));
      const _tmp = v_coolant.val;
      const _p$11 = (v_dot, v_i) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "visible", v_flowing);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_flowing)) {
          const _tmp$2 = v_coolant_path.val;
          const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(3.5);
          const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_coolant.val, "length"));
          const _p$14 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$12, _p$13)), _M0FP36vectie14moontown_2dweb6bridge6number(1));
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getPoint", [_p$14, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position")]);
        } else {
          _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "set", [0, 0, 0]);
        }
        const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "z");
        const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.136);
        const _p$13 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$2, _p$12, ">");
        const v_bore = _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$13, () => {
          const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "position"), "z");
          const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.951);
          const _p$15 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$3, _p$14, "<");
          return _p$15;
        });
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_dot, "scale"), "set", [_M0FP36vectie14moontown_2dweb6bridge5truth(v_bore) ? 0.007 : 0.025, _M0FP36vectie14moontown_2dweb6bridge5truth(v_bore) ? 0.012 : 0.03, _M0FP36vectie14moontown_2dweb6bridge5truth(v_bore) ? 0.007 : 0.025]);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "forEach", [_p$11]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_trace.val, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_pulse.val, "visible", v_signal));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_signal)) {
        const _tmp$2 = v_route.val;
        const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.555, 0.655])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.674, 0.78]));
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "getPoint", [_p$12, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pulse.val, "position")]);
      } else {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pulse.val, "position"), "set", [0, 0, 0]);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_activity.val = _p$10;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$11 = "FT-12 automatic test instrument rack";
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$11, v_rack_x]);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
    v_seated.val = _p$12;
    const _p$13 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.044);
    const v_mate = _p$13;
    v_capture.val = 0.088;
    const v_travel = 1.24;
    const v_slot = 1.75;
    v_cut_metal.val = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_cut_metal.val, "side", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "DoubleSide"));
    const v_window = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "cyan"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_window, "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_window, "opacity", 0.29);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_window, "depthWrite", false);
    const v_pipe = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "blue"), "clone", []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pipe, "transparent", true);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pipe, "opacity", 0.4);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pipe, "depthWrite", false);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 31 }], 1));
    const _p$14 = (_v__, v_i) => {
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) / _M0FP36vectie14moontown_2dweb6bridge6number(3);
      const v_angle = _p$16;
      const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
      const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(0.022) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle]));
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.0026);
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(0.022) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle]));
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [_p$17, _p$18, _p$19]);
    };
    const v_spring_shape = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$3, "from", [_tmp$4, _p$14])]);
    v_spring_mesh.val = _M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry"), [v_spring_shape, 30, 0.0032, 5, false]);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.76);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$15, 0.76]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_11755 = _bind$3[_];
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 0.2]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$6 = 0;
        while (true) {
          const _$2 = _tmp$6;
          if (_$2 < _bind$5) {
            const item_11789 = _bind$6[_$2];
            const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$17 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_rack, _p$17, item_11755, 1.78, item_11789, 0.085, 2.48, 0.085]);
            _tmp$6 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$17 = "steel";
        const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.09);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_rack, _p$17, _M0FP36vectie14moontown_2dweb6bridge4list([item_11755, 0.57, _p$18]), _M0FP36vectie14moontown_2dweb6bridge4list([item_11755, 2.94, 0.2]), 0.041]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$16 = "steelDark";
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_rack, _p$16, 0, 0.57, _p$17, 1.59, 0.085, 1.45]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$18 = "frame";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_rack, _p$18, 0, 3.03, _p$19, 1.58, 0.09, 1.47]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$20 = "board";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.197);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_rack, _p$20, 0, 1.65, _p$21, 0.7, 2.11, 0.075]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _p$23 = "blue";
    const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$22, _p$23]);
    const _p$24 = "copper";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$9, _M0FP36vectie14moontown_2dweb6bridge4list([1, _p$24])]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$10 = 0;
    while (true) {
      const _ = _tmp$10;
      if (_ < _bind$5) {
        const item_12081 = _bind$6[_];
        const v_side = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_12081, "0");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_12081, "1");
        const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.489);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.302);
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 0.56, _p$26]);
        const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.489);
        const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.302);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_rack, v_color, _tmp$12, _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 2.49, _p$28]), 0.11]);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.64, 1.44, 2.39]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$13 = 0;
        while (true) {
          const _$2 = _tmp$13;
          if (_$2 < _bind$8) {
            const item_12218 = _bind$9[_$2];
            const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$29 = "steelDark";
            const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_side) * _M0FP36vectie14moontown_2dweb6bridge6number(0.489);
            const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.311);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_rack, _p$29, _p$30, item_12218, _p$31, 0.169, 0.065, 0.18]);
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
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$25 = "FT-12 instrument card guide";
    const v_deck = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_rack, _p$25]);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 4 }], 1));
    const _p$26 = (_v__, v_i) => {
      const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.48);
      const v_y = _M0FP36vectie14moontown_2dweb6bridge3add(0.79, _p$27);
      const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.648);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.648]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$14 = 0;
      while (true) {
        const _ = _tmp$14;
        if (_ < _bind$8) {
          const item_12449 = _bind$9[_];
          const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$29 = "steel";
          const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(v_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.032);
          const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_deck, _p$29, item_12449, _p$30, _p$31, 0.079, 0.046, 1.34]);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$32 = "charcoal";
          const _p$33 = _M0FP36vectie14moontown_2dweb6bridge6number(item_12449) * _M0FP36vectie14moontown_2dweb6bridge6number(1.065);
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.012);
          const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.44);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_deck, _p$32, _p$33, _tmp$17, _p$34, 0.027, 0.066, 1.34]);
          _tmp$14 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$29 = "FT-12 fixed electrical socket ";
      const v_receiver = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_rack, _M0FP36vectie14moontown_2dweb6bridge3add(_p$29, v_i), 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_y, 0.018), v_mate]);
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$30 = "charcoal";
      const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.041);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_receiver, _p$30, 0, 0.01, _p$31, 0.57, 0.097, 0.084]);
      const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 1]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$17 = 0;
      while (true) {
        const _ = _tmp$17;
        if (_ < _bind$11) {
          const item_12754 = _bind$12[_];
          const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$33 = "steelDark";
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(item_12754) * _M0FP36vectie14moontown_2dweb6bridge6number(0.285);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_receiver, _p$33, _p$34, 0.012, 0.009, 0.056, 0.079, 0.087]);
          _tmp$17 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let v_j = 0;
      let first_12849 = true;
      while (true) {
        if (first_12849) {
          first_12849 = false;
        } else {
          v_j = _M0FP36vectie14moontown_2dweb6bridge3add(v_j, 1);
          v_j;
        }
        const _p$33 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j, 12, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
          break;
        }
        const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$34 = "gold";
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j) * _M0FP36vectie14moontown_2dweb6bridge6number(0.043);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_receiver, _p$34, _M0FP36vectie14moontown_2dweb6bridge3add(_p$35, _p$36), 0.03, 0.007, 0.018, 0.012, 0.057]);
        continue;
      }
      const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      let _tmp$19;
      const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$33)) {
        const _p$34 = "FT-12 service cassette";
        _tmp$19 = _p$34;
      } else {
        const _p$34 = "FT-12 seated cassette";
        _tmp$19 = _p$34;
      }
      const v_board = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [v_rack, _tmp$19, 0, v_y, v_seated.val]);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$34 = "board";
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.007);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_board, _p$34, 0, 0, _p$35, 1.25, 0.043, 1.019]);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$36 = "steelDark";
      const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.005);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_board, _p$36, 0, _p$37, 0.52, 1.4, 0.276, 0.086]);
      let v_j$2 = 0;
      let first_13145 = true;
      while (true) {
        if (first_13145) {
          first_13145 = false;
        } else {
          v_j$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_j$2, 1);
          v_j$2;
        }
        const _p$38 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_j$2, 12, "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$38)) {
          break;
        }
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$39 = "gold";
        const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge6number(v_j$2) * _M0FP36vectie14moontown_2dweb6bridge6number(0.043);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$40, _p$41);
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.561);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_board, _p$39, _tmp$23, 0.029, _p$42, 0.016, 0.019, 0.111]);
        continue;
      }
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 1]));
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$22 = 0;
      while (true) {
        const _ = _tmp$22;
        if (_ < _bind$14) {
          const item_13232 = _bind$15[_];
          const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$39 = "steel";
          const _p$40 = _M0FP36vectie14moontown_2dweb6bridge6number(item_13232) * _M0FP36vectie14moontown_2dweb6bridge6number(0.613);
          const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.004);
          const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.016);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_board, _p$39, _p$40, _p$41, _p$42, 0.038, 0.048, 1.034]);
          _tmp$22 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      let _tmp$24;
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$39)) {
        const _p$40 = "FT-12 cassette cold plate lid";
        _tmp$24 = _p$40;
      } else {
        const _p$40 = "Installed cold plate lid";
        _tmp$24 = _p$40;
      }
      const v_cover = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_board, _tmp$24]);
      const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$40 = "steel";
      const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.022);
      const v_cap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_cover, _p$40, 0, 0.162, _p$41, 1.08, 0.031, 0.71])]);
      const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
      const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 0.49]));
      const _bind$17 = _bind$16.len;
      const _bind$18 = _bind$16.buf;
      let _tmp$27 = 0;
      while (true) {
        const _ = _tmp$27;
        if (_ < _bind$17) {
          const item_13497 = _bind$18[_];
          const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
          const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 0.3]));
          const _bind$20 = _bind$19.len;
          const _bind$21 = _bind$19.buf;
          let _tmp$28 = 0;
          while (true) {
            const _$2 = _tmp$28;
            if (_$2 < _bind$20) {
              const item_13525 = _bind$21[_$2];
              const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
              const _p$44 = "steelDark";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_cover, _p$44, item_13497, 0.178, item_13525, 0.057, 0.026]);
              _tmp$28 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$27 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.322);
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$43, 0, 0.322]));
      const _bind$20 = _bind$19.len;
      const _bind$21 = _bind$19.buf;
      let _tmp$28 = 0;
      while (true) {
        const _ = _tmp$28;
        if (_ < _bind$20) {
          const item_13615 = _bind$21[_];
          const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$44 = "charcoal";
          const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_board, _p$44, item_13615, 0.058, _p$45, 0.224, 0.072, 0.24]);
          const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$46 = "copper";
          const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.035);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_board, _p$46, item_13615, 0.102, _p$47, 0.231, 0.016, 0.248]);
          _tmp$28 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$44 = "steelDark";
      const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_board, _p$44, 0, 0.112, _p$45, 1.04, 0.018, 0.7]);
      const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      let _tmp$31;
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
        const _p$47 = "FT-12 cassette retaining lever";
        _tmp$31 = _p$47;
      } else {
        const _p$47 = "Installed retaining lever";
        _tmp$31 = _p$47;
      }
      const _tmp$32 = _tmp$31;
      const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.487);
      const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.037);
      const v_handle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_board, _tmp$32, _p$47, _p$48, 0.575]);
      const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$49 = "steel";
      const _p$50 = "x";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_handle, _p$49, 0, 0, 0, 0.07, 0.078, _p$50]);
      const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$51 = "steel";
      const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.027);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_handle, _p$51, 0, _p$52, 0.053, 0.086, 0.062, 0.156]);
      const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$53 = "charcoal";
      const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.027);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_handle, _p$53, 0, _p$54, 0.139, 0.1, 0.08, 0.056]);
      const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$37 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$55 = "green";
      const v_led = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_board, _p$55, 0.482, 0.035, 0.569, 0.063, 0.047, 0.03])]);
      let _tmp$38;
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 2);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$56)) {
        const _p$57 = "FT-12 cassette link witness";
        _tmp$38 = _p$57;
      } else {
        const _p$57 = "FT-12 slot witness";
        _tmp$38 = _p$57;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_led, "name", _tmp$38);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "board", _1: v_board }, { _0: "cover", _1: v_cover }, { _0: "cap", _1: v_cap }, { _0: "handle", _1: v_handle }, { _0: "led", _1: v_led }], 5));
    };
    const v_trays = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$12, "from", [_tmp$13, _p$26]);
    v_active.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_trays, _M0FP36vectie14moontown_2dweb6bridge4text(2));
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$27 = "FT-12 telescopic service guides";
    const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot) - _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    v_slides.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_rack, _p$27, 0, _p$28, v_seated.val]);
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.65);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$29, 0.65]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$15 = 0;
    while (true) {
      const _ = _tmp$15;
      if (_ < _bind$8) {
        const item_14415 = _bind$9[_];
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$17 = v_slides.val;
        const _p$30 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_tmp$17, _p$30, item_14415, 0, 0, 0.042, 0.035, 1.29]);
        _tmp$15 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.489);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$30, 0.489]);
    const _p$31 = (v_x, v_i) => {
      const _tmp$17 = v_coupling.val;
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.115);
      let _tmp$19;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$32 = "FT-12 rack return";
        _tmp$19 = _p$32;
      } else {
        const _p$32 = "FT-12 rack supply";
        _tmp$19 = _p$32;
      }
      const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [v_rack, v_x, _tmp$18, v_mate, true, _tmp$19]);
      const _tmp$21 = v_coupling.val;
      const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_active.val, "board");
      const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_mate) - _M0FP36vectie14moontown_2dweb6bridge6number(v_seated.val);
      let _tmp$23;
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
        const _p$33 = "FT-12 card return";
        _tmp$23 = _p$33;
      } else {
        const _p$33 = "FT-12 card supply";
        _tmp$23 = _p$33;
      }
      return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$20, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$22, v_x, 0.115, _p$32, false, _tmp$23])]);
    };
    v_valves.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "flatMap", [_p$31]);
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 1]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$11) {
        const item_14721 = _bind$12[_];
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([0.79, 1.27, 2.23]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$18 = 0;
        while (true) {
          const _$2 = _tmp$18;
          if (_$2 < _bind$14) {
            const item_14754 = _bind$15[_$2];
            const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$33 = "steel";
            const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(item_14721) * _M0FP36vectie14moontown_2dweb6bridge6number(0.489);
            const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge3add(item_14754, 0.115);
            const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.171);
            const _p$36 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_rack, _p$33, _p$34, _tmp$20, _p$35, 0.102, 0.211, _p$36]);
            const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$37 = "steelDark";
            const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(item_14721) * _M0FP36vectie14moontown_2dweb6bridge6number(0.489);
            const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3add(item_14754, 0.115);
            const _p$39 = "z";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_rack, _p$37, _p$38, _tmp$22, v_mate, 0.082, 0.084, _p$39]);
            _tmp$18 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.489);
    const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.448);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$33, 0.115, _p$34]);
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.489);
    const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.333);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 0.132, _p$36]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.379);
    const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.268);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0.132, _p$38]);
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.379);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$39, 0.132, 0.255]);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.218);
    const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 0.132, 0.255]);
    const _p$41 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.218);
    const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.255);
    const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$41, 0.132, _p$42]);
    const _p$43 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.255);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4list([0.004, 0.132, _p$43]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb6bridge4list([0.004, 0.132, 0.255]);
    const _tmp$26 = _M0FP36vectie14moontown_2dweb6bridge4list([0.226, 0.132, 0.255]);
    const _p$44 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.255);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4list([0.226, 0.132, _p$44]);
    const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.255);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4list([0.489, 0.132, _p$45]);
    const _p$46 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.448);
    const v_water_local = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$18, _tmp$19, _tmp$20, _tmp$21, _tmp$22, _tmp$23, _tmp$24, _tmp$25, _tmp$26, _tmp$27, _tmp$28, _M0FP36vectie14moontown_2dweb6bridge4list([0.489, 0.115, _p$46])]);
    const _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge4call(v_water_local, "slice", [1]);
    const _p$47 = (v_end, v_i) => {
      const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
      const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_active.val, "board");
      const _p$48 = "blue";
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [_tmp$31, _p$48, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_water_local, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), v_end, 0.024]), "material", v_pipe);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$29, "forEach", [_p$47]);
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.489);
    const _tmp$30 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.115);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.304);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$48, _tmp$30, _p$49])]);
    const _p$50 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.489);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.115);
    const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.169);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$50, _tmp$32, _p$51])]);
    const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.451);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.115);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.135);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$52, _tmp$34, _p$53])]);
    const _p$54 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.451);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.115);
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.953);
    const _tmp$37 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([_p$54, _tmp$36, _p$55])]);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _p$56 = (arg_0) => {
      const v_x = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "2");
      return _M0FP36vectie14moontown_2dweb6bridge4list([v_x, _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, v_y), _M0FP36vectie14moontown_2dweb6bridge3add(v_seated.val, v_z)]);
    };
    const _tmp$39 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$38, "from", [_M0FP36vectie14moontown_2dweb6bridge4call(v_water_local, "map", [_p$56])]);
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.115);
    const _p$57 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.953);
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.527, _tmp$40, _p$57])]);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.115);
    const _p$58 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.135);
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.527, _tmp$42, _p$58])]);
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.115);
    const _p$59 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.169);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.489, _tmp$44, _p$59])]);
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.115);
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.304);
    const v_cool_points = _M0FP36vectie14moontown_2dweb6bridge4list(_M0FP36vectie14moontown_2dweb6bridge6spread([_tmp$31, _tmp$33, _tmp$35, _tmp$37, _tmp$39, _tmp$41, _tmp$43, _tmp$45, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.489, _tmp$46, _p$60])])]));
    v_coolant_path.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_join_path.val, [v_cool_points]);
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$48 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 14 }], 1));
    const _p$61 = () => {
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$50 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
      const _p$62 = "cyan";
      const v_dot = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$49, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$50, [v_rack, _p$62, 0, 0, 0, 0.025, 0.03])]);
      const _p$63 = "FT-12 instrument coolant tracer";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_dot, "name", _p$63);
      return v_dot;
    };
    v_coolant.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$47, "from", [_tmp$48, _p$61]);
    const v_pcb = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_socket, "position");
    const _p$62 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pcb, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_rack_x);
    const v_terminal = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_p$62, v_ball), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pcb, "y"), v_pin_y), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pcb, "z"), v_ball)]);
    const _p$63 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
    const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.034);
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.24);
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$63, _tmp$49, _p$64]);
    const _p$65 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
    const _tmp$51 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.034);
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.544);
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$65, _tmp$51, _p$66]);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.031);
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_mate) - _M0FP36vectie14moontown_2dweb6bridge6number(0.049);
    const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$67, _tmp$53, _p$68]);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.031);
    const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$69, _tmp$55, _p$70]);
    const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge3add(v_slot, 0.031);
    const _p$71 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.36);
    const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge4list([0.742, _tmp$57, _p$71]);
    const _p$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_slot) - _M0FP36vectie14moontown_2dweb6bridge6number(0.07);
    const _p$73 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.49);
    const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge4list([1.12, _p$72, _p$73]);
    const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pcb, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_rack_x);
    const _p$75 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$74) - _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _p$76 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pcb, "y")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    const _p$77 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.49);
    const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$75, _p$76, _p$77]);
    const _p$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pcb, "x")) - _M0FP36vectie14moontown_2dweb6bridge6number(v_rack_x);
    const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$78) - _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _tmp$61 = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pcb, "y"), 0.02);
    const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pcb, "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(0.267);
    const v_signal_points = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$50, _tmp$52, _tmp$54, _tmp$56, _tmp$58, _tmp$59, _tmp$60, _M0FP36vectie14moontown_2dweb6bridge4list([_p$79, _tmp$61, _p$80]), _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(v_terminal, _M0FP36vectie14moontown_2dweb6bridge4text(0)), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pcb, "y"), 0.02), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_terminal, _M0FP36vectie14moontown_2dweb6bridge4text(2))]), v_terminal]);
    v_route.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_join_path.val, [v_signal_points]);
    let v_i = 3;
    let first_16245 = true;
    while (true) {
      if (first_16245) {
        first_16245 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _tmp$62 = v_i;
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_signal_points, "length")) - _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge7compare(_tmp$62, _p$81, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$82)) {
        break;
      }
      const _tmp$63 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
      const _p$83 = "blue";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [v_rack, _p$83, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_signal_points, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_signal_points, _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1))), 0.053]);
      continue;
    }
    const _tmp$62 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _tmp$63 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_active.val, "board");
    const _p$81 = "gold";
    const _p$82 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
    const _tmp$64 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$82, 0.034, 0.22]);
    const _p$83 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.236);
    const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.124);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$62, [_tmp$63, _p$81, _tmp$64, _M0FP36vectie14moontown_2dweb6bridge4list([_p$83, 0.034, _p$84]), 0.018]);
    const _tmp$65 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$85 = "gold";
    const _p$86 = -_M0FP36vectie14moontown_2dweb6bridge6number(3);
    const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge4call(v_signal_points, "at", [_p$86]);
    const _p$87 = -_M0FP36vectie14moontown_2dweb6bridge6number(2);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [v_rack, _p$85, _tmp$66, _M0FP36vectie14moontown_2dweb6bridge4call(v_signal_points, "at", [_p$87]), 0.015]);
    const _tmp$67 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Line");
    const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferGeometry"), []);
    const _p$88 = (v_coordinates) => _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Array"), "from", [v_coordinates])]));
    v_trace.val = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$67, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$68, "setFromPoints", [_M0FP36vectie14moontown_2dweb6bridge4call(v_signal_points, "map", [_p$88])]), _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16767368 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.48 }, { _0: "depthTest", _1: false }], 4))])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_rack, "add", [v_trace.val]);
    const _tmp$69 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$70 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$89 = "gold";
    v_pulse.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$69, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$70, [v_rack, _p$89, 0, 0, 0, 0.066, 0.066])]);
    const _tmp$71 = v_pulse.val;
    const _p$90 = "FT-12 BGA test pulse";
    _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$71, "name", _p$90);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_pulse.val, "material", _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 16764758 }], 1))]));
    const _p$91 = (v_t, _v__running, v_selected) => {
      const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$93 = _tmp$72 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$92);
      const v_offset = _p$93;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_connect.val, [v_offset, v_t]);
      const v_lid_gap = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_offset, 0.61, v_travel]);
      const _tmp$73 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active.val, "cover"), "position");
      const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(0.17) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lid_gap);
      const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.15);
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$95) * _M0FP36vectie14moontown_2dweb6bridge6number(v_lid_gap);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$73, "set", [0, _p$94, _p$96]);
      const _tmp$74 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_trays, _M0FP36vectie14moontown_2dweb6bridge4text(3)), "board");
      const _p$97 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$74, "visible", _p$97);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active.val, "cap"), "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_activity.val, [false, 0, false]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$72 = { _0: "mount", _1: _p$91 };
    const _p$92 = (v_p, v_contact) => {
      const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge6number(v_travel);
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.06, 0.31]));
      const _p$94 = _tmp$73 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$93, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.884, 0.997])));
      const v_offset = _p$94;
      const _tmp$74 = v_connect.val;
      const _p$95 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.289, 0.343])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.818, 0.875]));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$74, [v_offset, _p$95]);
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_offset, 0.002, "<");
      const v_flowing = _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$96, () => {
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.347, ">");
        return _p$97;
      }), () => {
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.815, "<");
        return _p$97;
      });
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_active.val, "cap"), "material", _M0FP36vectie14moontown_2dweb6bridge5truth(v_flowing) ? v_window : _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel"));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_activity.val, [v_flowing, v_p, _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_flowing, () => v_contact), () => {
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.555, ">");
        return _p$97;
      }), () => {
        const _p$97 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.78, "<");
        return _p$97;
      })]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$73 = { _0: "run", _1: _p$92 };
    const _p$93 = (v_p, v_contact) => {
      const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(0.225) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.605, 0.638]));
      const v_cycle = _M0FP36vectie14moontown_2dweb6bridge3add(0.555, _p$94);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_activity.val, [v_contact, v_cycle, _M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_contact, () => {
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.605, ">=");
        return _p$95;
      }), () => {
        const _p$95 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.638, "<=");
        return _p$95;
      })]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$72, _tmp$73, { _0: "test", _1: _p$93 }], 3));
  };
  v_instrument_rack.val = _p$6;
  const _p$7 = (v_root, v_x, v_z, v_ball) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$8 = "FT-12 upward alignment camera";
    const v_station = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$8, v_x, 0.98, v_z]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$9 = "frame";
    const _p$10 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.139);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_station, _p$9, 0, _p$10, 0, 0.32, 0.277, 0.28]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$11 = "steelDark";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_station, _p$11, 0, 0.029, 0, 0.29, 0.124, 0.247]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$12 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_station, _p$12, 0, 0.115, 0, 0.178, 0.057]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$13 = "charcoal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_station, _p$13, 0, 0.145, 0, 0.102, 0.025]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$14 = "cyan";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_station, _p$14, 0, 0.159, 0, 0.066, 0.014]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
    const _p$15 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_station, _p$15, 0, 0.133, 0, 0.194]);
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$8 = 0;
    while (true) {
      const _ = _tmp$8;
      if (_ < _bind$2) {
        const item_18981 = _bind$3[_];
        const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$17 = "amber";
        const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(item_18981) * _M0FP36vectie14moontown_2dweb6bridge6number(0.109);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_station, _p$17, _p$18, 0.103, 0, 0.018, 0.018, 0.173]);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$19 = "blue";
        const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(item_18981) * _M0FP36vectie14moontown_2dweb6bridge6number(0.1);
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.099);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.106);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$20, _p$21, _p$22]);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(item_18981) * _M0FP36vectie14moontown_2dweb6bridge6number(0.109);
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.109);
        const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.199);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_station, _p$19, _tmp$11, _M0FP36vectie14moontown_2dweb6bridge4list([_p$23, _p$24, _p$25]), 0.027]);
        _tmp$8 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$17 = "FT-12 package alignment reticle";
    const v_reticle = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_station, _p$17, 0, 0.542, 0]);
    const v_light = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 8972795 }], 1))]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineSegments");
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "BufferGeometry"), []);
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
    const _p$18 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.344);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [0, _p$18, 0]);
    const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.06);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [0, _p$19, 0]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
    const _p$20 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.123);
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_p$20, 0, 0]);
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0.123, 0, 0]);
    const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.123);
    const v_axis = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$10, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "setFromPoints", [_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$13, _tmp$15, _tmp$17, _tmp$18, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [0, 0, _p$21]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0, 0, 0.123])])]), _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineBasicMaterial"), [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: 8972795 }, { _0: "transparent", _1: true }, { _0: "opacity", _1: 0.72 }], 3))])]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_reticle, "add", [v_axis]);
    const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$22, 1]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$20 = 0;
    while (true) {
      const _ = _tmp$20;
      if (_ < _bind$5) {
        const item_19587 = _bind$6[_];
        const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _p$23 = "FT-12 fiducial ";
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$23, item_19587);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(item_19587) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ball);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(item_19587) * _M0FP36vectie14moontown_2dweb6bridge6number(v_ball);
        const v_target = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_reticle, _tmp$22, _p$24, 0, _p$25]);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "rim");
        const _p$26 = "cyan";
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_target, _p$26, 0, 0, 0, 0.038]), "material", v_light);
        _tmp$20 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0FP36vectie14moontown_2dweb6bridge3put(v_reticle, "visible", false);
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "station", _1: v_station }, { _0: "reticle", _1: v_reticle }], 2));
  };
  v_alignment_camera.val = _p$7;
  const _p$8 = (v_socket, v_channels) => {
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$9 = "FT-12 Kelvin reference load board";
    const v_board = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_socket, _p$9]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$10 = "board";
    const _p$11 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    const _p$12 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.37);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_board, _p$10, 0, _p$11, _p$12, 0.69, 0.068, 0.28]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$13 = "FT-12 Kelvin force source";
    const _p$14 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const v_source = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_board, _p$13, _p$14, 0.012, _p$15]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_source, "userData"), "current", 0.01);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$16 = "charcoal";
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.028);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_source, _p$16, 0, _p$17, 0, 0.18, 0.062, 0.09]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$18 = "FT-12 Kelvin sense amplifier";
    const _p$19 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.43);
    const v_sense = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_board, _p$18, 0.19, 0.012, _p$19]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sense, "userData"), "gain", 1);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$20 = "steelDark";
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.028);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_sense, _p$20, 0, _p$21, 0, 0.18, 0.062, 0.09]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$22 = "FT-12 contact force bridge";
    const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.131);
    const v_force = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_board, _p$22, 0, _p$23, 0.36]);
    _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_force, "userData"), "offsetN", 0);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$24 = "steelDark";
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.044);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_force, _p$24, 0, _p$25, 0, 0.36, 0.071, 0.25]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$26 = "FT-12 press force witness plate";
    const v_load_plate = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_force, _p$26, 0, 0.018, 0]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$27 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_load_plate, _p$27, 0, 0, 0, 0.34, 0.038, 0.23]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.103);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.103]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_20542 = _bind$3[_];
        const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$29 = "gold";
        const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.014);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_force, _p$29, item_20542, _p$30, 0, 0.07, 0.015, 0.21]);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$31 = "copper";
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.027);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_load_plate, _p$31, item_20542, _p$32, 0, 0.045, 0.014, 0.091]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
    const _p$29 = "purple";
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.022);
    const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4list([0.142, _p$30, 0.091]);
    const _p$31 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.022);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_force, _p$29, _tmp$13, _M0FP36vectie14moontown_2dweb6bridge4list([0.24, _p$31, 0.156]), 0.015]);
    const _p$32 = (arg_0, v_index) => {
      const v_tip = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "tip");
      const v_kind = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "kind");
      const v_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      let v_from;
      const _p$33 = "force";
      const _p$34 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$33);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$34)) {
        v_from = v_source;
      } else {
        v_from = v_sense;
      }
      v_x.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tip, "position"), "x");
      v_z.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tip, "position"), "z");
      let v_color;
      const _p$35 = "force";
      const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$35);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$36)) {
        const _p$37 = "copper";
        v_color = _p$37;
      } else {
        const _p$37 = "cyan";
        v_color = _p$37;
      }
      const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
      const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_from, "position"), "x");
      let _tmp$16;
      const _p$37 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(v_index), _M0FP36vectie14moontown_2dweb6bridge6number(2));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$37)) {
        _tmp$16 = 0.055;
      } else {
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
        _tmp$16 = _p$38;
      }
      const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$15, _tmp$16);
      const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.385);
      const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$17, 0.012, _p$38]);
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
      const _p$39 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x.val) * _M0FP36vectie14moontown_2dweb6bridge6number(2.4);
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.32);
      const v_path = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$18, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$39, 0.017, _p$40]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [v_x.val, 0.022, v_z.val]), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [v_x.val, 0.175, v_z.val])]);
      let v_i = 1;
      let first_21078 = true;
      while (true) {
        if (first_21078) {
          first_21078 = false;
        } else {
          v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
          v_i;
        }
        const _p$41 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
          break;
        }
        const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$42 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_board, v_color, _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_p$42)), "toArray", []), _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(v_i)), "toArray", []), 0.012]);
        continue;
      }
      const v_pulse = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum"), [v_board, v_color, 0, 0, 0, 0.024, 0.021])]);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "MeshBasicMaterial");
      let _tmp$21;
      const _p$41 = "force";
      const _p$42 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$41);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$42)) {
        _tmp$21 = 16759149;
      } else {
        _tmp$21 = 7137018;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_pulse, "material", _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$20, [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "color", _1: _tmp$21 }], 1))]));
      const v_route = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CurvePath"), []);
      let v_i$2 = 1;
      let first_21363 = true;
      while (true) {
        if (first_21363) {
          first_21363 = false;
        } else {
          v_i$2 = _M0FP36vectie14moontown_2dweb6bridge3add(v_i$2, 1);
          v_i$2;
        }
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i$2, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, "length"), "<");
        if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$43)) {
          break;
        }
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "LineCurve3");
        const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i$2) - _M0FP36vectie14moontown_2dweb6bridge6number(1);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_route, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$22, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(_p$44)), _M0FP36vectie14moontown_2dweb18equipment__support8required(v_path, _M0FP36vectie14moontown_2dweb6bridge4text(v_i$2))])]);
        continue;
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "pulse", _1: v_pulse }, { _0: "route", _1: v_route }, { _0: "kind", _1: v_kind }], 3));
    };
    const v_leads = _M0FP36vectie14moontown_2dweb6bridge4call(v_channels, "map", [_p$32]);
    const _tmp$14 = { _0: "board", _1: v_board };
    const _tmp$15 = { _0: "force", _1: v_force };
    const _tmp$16 = { _0: "loadPlate", _1: v_load_plate };
    const _p$33 = (v_p, v_contact) => {
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_leads);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$17 = 0;
      while (true) {
        const _ = _tmp$17;
        if (_ < _bind$5) {
          const item_21535 = _bind$6[_];
          const v_pulse = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21535, "pulse");
          const v_route = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21535, "route");
          const v_kind = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_21535, "kind");
          _M0FP36vectie14moontown_2dweb6bridge3put(v_pulse, "visible", v_contact);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_contact)) {
            let _tmp$18;
            const _p$34 = "force";
            const _p$35 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_kind, _p$34);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
              const _p$37 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_p$36), _M0FP36vectie14moontown_2dweb6bridge6number(1));
              _tmp$18 = _p$37;
            } else {
              const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_p) * _M0FP36vectie14moontown_2dweb6bridge6number(4);
              const _p$37 = _M0IPC16double6DoublePB3Mod3mod(_M0FP36vectie14moontown_2dweb6bridge6number(_p$36), _M0FP36vectie14moontown_2dweb6bridge6number(1));
              const _p$38 = _tmp$19 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$37);
              _tmp$18 = _p$38;
            }
            _M0FP36vectie14moontown_2dweb6bridge4call(v_route, "getPoint", [_tmp$18, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pulse, "position")]);
          }
          _tmp$17 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, _tmp$15, _tmp$16, { _0: "trace", _1: _p$33 }], 4));
  };
  v_kelvin_fixture.val = _p$8;
  const _p$9 = (v_root, v_teaching_model, v_shell) => {
    const v_mating_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_height = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_frame = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_cassettes = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_board = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pose = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$10 = (v_lift, v_board_gap, v_card_lift) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame.val, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(v_mating_y.val, v_lift));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_board.val, "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_frame.val, "position"), "y"), v_height.val), v_board_gap));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_cassettes.val, _M0FP36vectie14moontown_2dweb6bridge4text(2)), "position"), "y", _M0FP36vectie14moontown_2dweb6bridge3add(0.378, v_card_lift));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_pose.val = _p$10;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$11 = "AT93000 CTH docking station";
    const v_station = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$11]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_station, "visible", false);
    v_mating_y.val = 0.93;
    const v_width = 2.08;
    const v_depth = 1.52;
    v_height.val = 0.64;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$12 = "V93000 CTH testhead docking surface";
    const v_testhead = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_station, _p$12]);
    const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$13 = "frame";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [v_testhead, _p$13, 0, 0.24, 0.18, 1.82, 0.48, 1.93]);
    const _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$14 = "white";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$4, [v_testhead, _p$14, 0, 0.63, 0, 2.55, 0.53, 1.81]);
    const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$15 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$5, [v_testhead, _p$15, 0, 0.56, 0.917, 2.4, 0.24, 0.044]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$16 = "steel";
    const _p$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_mating_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.014);
    const v_landing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_testhead, _p$16, 0, _p$17, 0, _M0FP36vectie14moontown_2dweb6bridge3add(v_width, 0.12), 0.028, _M0FP36vectie14moontown_2dweb6bridge3add(v_depth, 0.09)])]);
    const _p$18 = "AT93000 lower docking datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_landing, "name", _p$18);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$19 = "AT93000 520×380×160 cage";
    v_frame.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_station, _p$19]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$10 = v_frame.val;
    const _p$20 = "AT93000 dimensioned cage enclosure";
    const v_casing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [_tmp$10, _p$20]);
    const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, 1]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$11 = 0;
    while (true) {
      const _ = _tmp$11;
      if (_ < _bind$2) {
        const item_22543 = _bind$3[_];
        const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$22 = "frame";
        const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge6number(item_22543);
        const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$23) - _M0FP36vectie14moontown_2dweb6bridge6number(0.045);
        const _p$25 = _tmp$13 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$24);
        const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [v_casing, _p$22, _p$25, _p$26, 0, 0.09, v_height.val, v_depth]);
        const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$27 = "steel";
        const _p$28 = _M0FP36vectie14moontown_2dweb6bridge6number(v_height.val) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(item_22543);
        const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_depth) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _p$30 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$29) - _M0FP36vectie14moontown_2dweb6bridge6number(0.037);
        const _p$31 = _tmp$15 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$30);
        const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) - _M0FP36vectie14moontown_2dweb6bridge6number(0.18);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_casing, _p$27, 0, _p$28, _p$31, _p$32, v_height.val, 0.074]);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$17 = v_frame.val;
        const _p$33 = "steelDark";
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(item_22543) * _M0FP36vectie14moontown_2dweb6bridge6number(0.91);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_tmp$17, _p$33, _p$34, 0.368, 0, 0.1, 0.23, 1.03]);
        const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$19 = v_frame.val;
        const _p$35 = "charcoal";
        const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(item_22543) * _M0FP36vectie14moontown_2dweb6bridge6number(0.925);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _p$35, _p$36, 0.425, 0, 0.049, 0.08, 0.75]);
        _tmp$11 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$14 = v_frame.val;
    const _p$22 = "steel";
    const v_mounting_shoe = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [_tmp$14, _p$22, 0, 0.014, 0, 1.71, 0.028, 1.3])]);
    const _p$23 = "AT93000 cage bottom datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_mounting_shoe, "name", _p$23);
    const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend");
    const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge4list([0.019, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0.033, 0]), _M0FP36vectie14moontown_2dweb6bridge4list([0.033, 0.076]), _M0FP36vectie14moontown_2dweb6bridge4list([0.019, 0.076]), _M0FP36vectie14moontown_2dweb6bridge4list([0.019, 0])]);
    const _p$24 = (arg_0) => {
      const v_r = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "0");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "1");
      return _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Vector2"), [v_r, v_y]);
    };
    const v_sleeve_geometry = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17equipment__shapes5lathe, [_tmp$15, _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "map", [_p$24]), 16]);
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.925);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$25, 0.925]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$17 = 0;
    while (true) {
      const _ = _tmp$17;
      if (_ < _bind$5) {
        const item_23121 = _bind$6[_];
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.58);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0.58]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$18 = 0;
        while (true) {
          const _$2 = _tmp$18;
          if (_$2 < _bind$8) {
            const item_23151 = _bind$9[_$2];
            const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
            const _p$27 = "CTH locating pin";
            const v_pin = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_testhead, _p$27, item_23121, v_mating_y.val, item_23151]);
            const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$28 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_pin, _p$28, 0, 0.041, 0, 0.031, 0.082]);
            const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
            const _tmp$22 = v_frame.val;
            const _p$29 = "AT93000 locating bore";
            const v_sleeve = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$22, _p$29, item_23121, 0, item_23151]);
            _M0FP36vectie14moontown_2dweb6bridge4call(v_sleeve, "add", [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_sleeve_geometry, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "charcoal")])]);
            _tmp$18 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$17 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$18 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$19 = v_frame.val;
    const _p$26 = "AT93000 family board";
    const v_family = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$18, [_tmp$19, _p$26]);
    const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$27 = "board";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_family, _p$27, 0, 0.076, 0, 1.88, 0.027, 1.29]);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.34);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$28, 0.34]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$21 = 0;
    while (true) {
      const _ = _tmp$21;
      if (_ < _bind$8) {
        const item_23525 = _bind$9[_];
        const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _tmp$23 = v_frame.val;
        const _p$29 = "AT93000 power, clock and Ethernet backplane";
        const v_backplane = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _p$29, 0, 0.304, item_23525]);
        const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$30 = "board";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_backplane, _p$30, 0, 0, 0, 1.64, 0.027, 0.142]);
        const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$31 = "copper";
        const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.47);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_backplane, _p$31, _p$32, 0.022, 0, 0.43, 0.009, 0.047]);
        const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$33 = "copper";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_backplane, _p$33, 0.47, 0.022, 0, 0.43, 0.009, 0.047]);
        const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$34 = "steelDark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_backplane, _p$34, 0.753, 0.043, 0, 0.078, 0.063, 0.073]);
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
        const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, _p$36, 0.49, 0.71]));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$28 = 0;
        while (true) {
          const _$2 = _tmp$28;
          if (_$2 < _bind$11) {
            const item_23873 = _bind$12[_$2];
            const _tmp$29 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$37 = "charcoal";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$29, [v_backplane, _p$37, item_23873, 0.043, 0, 0.085, 0.036, 0.061]);
            const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$38 = "gold";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_backplane, _p$38, item_23873, 0.063, 0, 0.068, 0.011, 0.038]);
            _tmp$28 = _$2 + 1 | 0;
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
    const _p$29 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.71);
    const _p$30 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.49);
    const v_cassette_offsets = _M0FP36vectie14moontown_2dweb6bridge4list([_p$29, _p$30, 0.49, 0.71]);
    const _p$31 = (v_x, v_index) => {
      const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _tmp$23 = v_frame.val;
      const _p$32 = "AT93000 cassette ";
      const v_cassette = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _M0FP36vectie14moontown_2dweb6bridge3add(_p$32, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)), v_x, 0.378, 0]);
      const _tmp$24 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$33 = "steelDark";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$24, [v_cassette, _p$33, 0, 0.097, 0, 0.155, 0.267, 0.54]);
      const _p$34 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.315);
      const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$34, 0.315]));
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$25 = 0;
      while (true) {
        const _ = _tmp$25;
        if (_ < _bind$11) {
          const item_24266 = _bind$12[_];
          const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$35 = "gold";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_cassette, _p$35, 0, 0.009, item_24266, 0.088, 0.029, 0.076]);
          _tmp$25 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$35 = "board";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_cassette, _p$35, 0.08, 0.093, 0, 0.025, 0.21, 0.479]);
      const _p$36 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.16);
      const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$36, 0, 0.16]));
      const _bind$14 = _bind$13.len;
      const _bind$15 = _bind$13.buf;
      let _tmp$27 = 0;
      while (true) {
        const _ = _tmp$27;
        if (_ < _bind$14) {
          const item_24404 = _bind$15[_];
          const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$37 = "charcoal";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_cassette, _p$37, 0.096, 0.091, item_24404, 0.02, 0.091, 0.075]);
          _tmp$27 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return v_cassette;
    };
    v_cassettes.val = _M0FP36vectie14moontown_2dweb6bridge4call(v_cassette_offsets, "map", [_p$31]);
    const v_pitch = 0.206;
    const _p$32 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$32, 1]));
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$22 = 0;
    while (true) {
      const _ = _tmp$22;
      if (_ < _bind$11) {
        const item_24538 = _bind$12[_];
        const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _tmp$24 = v_frame.val;
        const _p$33 = "AT93000 eight pogo segment cavities";
        const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(item_24538) * _M0FP36vectie14moontown_2dweb6bridge6number(0.521);
        const v_pockets = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$33, 0, 0, _p$34]);
        let v_row = 0;
        let first_24655 = true;
        while (true) {
          if (first_24655) {
            first_24655 = false;
          } else {
            v_row = _M0FP36vectie14moontown_2dweb6bridge3add(v_row, 1);
            v_row;
          }
          const _p$35 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row, 8, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$35)) {
            break;
          }
          const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$36 = "charcoal";
          const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row) - _M0FP36vectie14moontown_2dweb6bridge6number(4);
          const _p$38 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$37) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_pockets, _p$36, _p$38, 0.52, 0, 0.034, 0.24, 0.272]);
          continue;
        }
        const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.124);
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$35, 0.124]));
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$25 = 0;
        while (true) {
          const _$2 = _tmp$25;
          if (_$2 < _bind$14) {
            const item_24764 = _bind$15[_$2];
            const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$36 = "charcoal";
            const _p$37 = _M0FP36vectie14moontown_2dweb6bridge6number(8) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_pockets, _p$36, 0, 0.52, item_24764, _p$37, 0.24, 0.024]);
            _tmp$25 = _$2 + 1 | 0;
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
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.5);
    const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33) * _M0FP36vectie14moontown_2dweb6bridge6number(v_pitch);
    const v_pogo_x = _p$34;
    const v_pogo_z = 0.521;
    const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$24 = v_frame.val;
    const _p$35 = "E8028-PSD populated pogo segment";
    const v_pogo = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$35, v_pogo_x, 0.371, v_pogo_z]);
    const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$36 = "steel";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [v_pogo, _p$36, 0, 0.117, 0, 0.158, 0.237, 0.198]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.043);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0, 0.043]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$26 = 0;
    while (true) {
      const _ = _tmp$26;
      if (_ < _bind$14) {
        const item_25019 = _bind$15[_];
        const _p$38 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.055);
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$38, 0, 0.055]));
        const _bind$17 = _bind$16.len;
        const _bind$18 = _bind$16.buf;
        let _tmp$27 = 0;
        while (true) {
          const _$2 = _tmp$27;
          if (_$2 < _bind$17) {
            const item_25050 = _bind$18[_$2];
            const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$39 = "gold";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_pogo, _p$39, item_25019, 0.2395, item_25050, 0.015, 0.031]);
            _tmp$27 = _$2 + 1 | 0;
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
    const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _tmp$28 = v_frame.val;
    const _p$38 = "AT93000 utility inputs";
    const v_path = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [_tmp$28, _p$38]);
    const _p$39 = "blue";
    const _p$40 = "copper";
    const _p$41 = "green";
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$39, _p$40, _p$41]), "entries", []));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$29 = 0;
    while (true) {
      const _ = _tmp$29;
      if (_ < _bind$17) {
        const item_25183 = _bind$18[_];
        const v_index = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_25183, "0");
        const v_material = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_25183, "1");
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(0.19);
        const v_z = _M0FP36vectie14moontown_2dweb6bridge3add(_p$42, _p$43);
        const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$44 = "charcoal";
        const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_path, _p$44, _p$45, 0.19, v_z, 0.025, 0.077, 0.08]);
        const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        const _tmp$32 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$46, 0.19, v_z]);
        const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_width) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_path, v_material, _tmp$32, _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb6bridge3add(_p$47, 0.135), 0.19, v_z]), 0.036]);
        _tmp$29 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$42 = "AT93000 removable DUT loadboard";
    v_board.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_station, _p$42]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$33 = v_board.val;
    const _p$43 = "board";
    const v_board_face = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [_tmp$33, _p$43, 0, 0.023, 0, 1.91, 0.046, 1.35])]);
    const _p$44 = "AT93000 loadboard bottom datum";
    _M0FP36vectie14moontown_2dweb6bridge3put(v_board_face, "name", _p$44);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$35 = v_board.val;
    const _p$45 = "charcoal";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [_tmp$35, _p$45, 0, 0.104, 0, 0.291, 0.121, 0.26]);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$37 = v_board.val;
    const _p$46 = "white";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [_tmp$37, _p$46, 0, 0.172, 0, 0.209, 0.015, 0.198]);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _tmp$39 = v_board.val;
    const _p$47 = "gold";
    const _p$48 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.007);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$38, [_tmp$39, _p$47, v_pogo_x, _p$48, v_pogo_z, 0.13, 0.014, 0.147]);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 1]));
    const _bind$20 = _bind$19.len;
    const _bind$21 = _bind$19.buf;
    let _tmp$40 = 0;
    while (true) {
      const _ = _tmp$40;
      if (_ < _bind$20) {
        const item_25756 = _bind$21[_];
        const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$42 = v_board.val;
        const _p$50 = "gold";
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(item_25756) * _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_tmp$42, _p$50, 0, 0.049, _p$51, 1.41, 0.007, 0.029]);
        const _tmp$43 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "conduit");
        const _tmp$44 = v_board.val;
        const _p$52 = "copper";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_tmp$44, _p$52, _M0FP36vectie14moontown_2dweb6bridge4list([v_pogo_x, 0.052, v_pogo_z]), _M0FP36vectie14moontown_2dweb6bridge4list([0.18, 0.052, 0.14]), 0.012]);
        _tmp$40 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$50 = "AT93000 测试头对接";
    const _p$51 = "CTH 测试头托住四卡匣框，底部 Family Board 连到已装弹针段。框体沿定位销坐实，再让卡匣和上方 DUT 负载板落座。";
    const _tmp$42 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1.39, 0]);
    const _p$52 = (v_t, _v__running, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_station, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
        const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "visible"));
        return _p$53;
      }));
      const _p$53 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_station, "visible"));
      _M0FP36vectie14moontown_2dweb6bridge3put(v_teaching_model, "visible", _p$53);
      const _tmp$43 = v_pose.val;
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$55 = _tmp$44 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$54);
      const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge6number(0.67);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$57 = _tmp$45 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$56);
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$59 = _tmp$46 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$58);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$55, _p$57, _p$59]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$53 = (v_p) => {
      const _tmp$43 = v_pose.val;
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6number(0.68);
      const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.1, 0.37]));
      const _p$55 = _tmp$44 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$54);
      const _tmp$45 = _M0FP36vectie14moontown_2dweb6bridge6number(0.67);
      const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.66, 0.92]));
      const _p$57 = _tmp$45 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$56);
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _p$58 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.41, 0.62]));
      const _p$59 = _tmp$46 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$58);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$43, [_p$55, _p$57, _p$59]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$41, [_p$50, _p$51, _tmp$42, _p$52, _p$53, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [1.55, 2.72, 4.46])]);
  };
  v_at93000_dock.val = _p$9;
  const _p$10 = (v_root, v_shell) => {
    const v_trays = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_input_x = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_input_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_tray_chip_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_socket_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_contact_chip_y = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_packages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_plungers = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_springs = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_corrected_response = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_measured_bin = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_lid = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_indicator = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_press_socket = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_reset_packages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_place_infeed_packages = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_record_result = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$11 = (v_approach, v_compression) => {
      const _p$12 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_socket_y.val, 0.44)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.065);
      const _p$13 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$12) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_contact_chip_y.val, 0.028));
      const v_gap = _p$13;
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid.val, "position");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(0.44);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_gap) * _M0FP36vectie14moontown_2dweb6bridge6number(v_approach);
      const _p$15 = _tmp$2 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$15) - _M0FP36vectie14moontown_2dweb6bridge6number(v_compression);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "y", _p$16);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plungers.val, "position");
      const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_compression);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _p$17);
      const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(v_springs.val);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$2) {
          const item_32973 = _bind$3[_];
          const _tmp$5 = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_32973, "scale");
          const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
          const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(v_compression) / _M0FP36vectie14moontown_2dweb6bridge6number(0.098);
          const _p$19 = _tmp$6 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$18);
          _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "y", _p$19);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$5 = v_indicator.val;
      let _tmp$6;
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_compression, 0.03, ">");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$18)) {
        _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "green");
      } else {
        _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "amber");
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$5, "material", _tmp$6);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_press_socket.val = _p$11;
    const _p$12 = () => {
      const _tmp = v_packages.val;
      const _p$13 = (arg_0, v_i) => {
        const v_specimen = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "specimen");
        const v_result = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "result");
        const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "position");
        const _tmp$3 = v_input_x.val;
        const _tmp$4 = v_tray_chip_y.val;
        const _tmp$5 = v_input_z.val;
        const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$5, _p$14)]);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "rotation"), "y", 0);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "userData"), "testResult", _M0FP36vectie14moontown_2dweb6bridge11null__value);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "userData"), "appliedReferenceGain", _M0FP36vectie14moontown_2dweb6bridge11null__value);
        _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "visible", false);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "forEach", [_p$13]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_reset_packages.val = _p$12;
    const _p$13 = () => {
      const group_33481 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_trays.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position");
      const v_y = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_33481, "y");
      const v_z = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_33481, "z");
      const _tmp = v_packages.val;
      const _p$14 = (arg_0, v_i) => {
        const v_specimen = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "specimen");
        const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "position");
        const _tmp$3 = v_input_x.val;
        const _p$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_tray_chip_y.val, v_y)) - _M0FP36vectie14moontown_2dweb6bridge6number(0.96);
        const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
        return _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "set", [_tmp$3, _p$15, _M0FP36vectie14moontown_2dweb6bridge3add(v_z, _p$16)]);
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "forEach", [_p$14]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_place_infeed_packages.val = _p$13;
    const _p$14 = (v_sample) => {
      const v_bin = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_measured_bin.val, [v_sample]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "specimen"), "userData"), "appliedReferenceGain", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_corrected_response.val, [v_sample]), "gain"));
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "specimen"), "userData");
      let _tmp$2;
      const _p$15 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_bin, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$15)) {
        const _p$16 = "pass";
        _tmp$2 = _p$16;
      } else {
        const _p$16 = "review";
        _tmp$2 = _p$16;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "testResult", _tmp$2);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "result");
      let _tmp$4;
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_bin, 1);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$16)) {
        _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "green");
      } else {
        _tmp$4 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "amber");
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "material", _tmp$4);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "result"), "visible", true);
      return _M0FP36vectie14moontown_2dweb18equipment__support8required(v_trays.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_bin));
    };
    v_record_result.val = _p$14;
    const _p$15 = -_M0FP36vectie14moontown_2dweb6bridge6number(2.59);
    const v_rack_x = _p$15;
    const v_handler_x = 1.02;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "bench");
    const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, v_rack_x, _p$16, 1.89, 3.3]);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "bench");
    const _p$17 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.05);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, v_handler_x, _p$17, 4.6, 3.65]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_m4871_cover.val, [v_shell, v_handler_x]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tester_cover.val, [v_shell, v_rack_x]);
    v_trays.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _p$18 = "上料盘";
    const _p$19 = "blue";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([0, _p$18, _p$19]);
    const _p$20 = "合格盘";
    const _p$21 = "green";
    const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge4list([1, _p$20, _p$21]);
    const _p$22 = "复核盘";
    const _p$23 = "red";
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_tmp$3, _tmp$4, _M0FP36vectie14moontown_2dweb6bridge4list([2, _p$22, _p$23])]));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind$2) {
        const item_26745 = _bind$3[_];
        const v_i = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26745, "0");
        const v_name = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26745, "1");
        const v_color = _M0FP36vectie14moontown_2dweb18equipment__support8required(item_26745, "2");
        const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_handler_x) - _M0FP36vectie14moontown_2dweb6bridge6number(1.17);
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(1.17);
        const v_x = _M0FP36vectie14moontown_2dweb6bridge3add(_p$24, _p$25);
        const v_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group"), [v_root, v_name, v_x, 0.96, 0.96]);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_i)) {
          const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "motor");
          const _p$26 = "y";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_root, v_x, 0.69, 1.06, 0.14, 0.34, _p$26]);
          const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$27 = "frame";
          const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_lift, _p$27, 0, _p$28, 0, 0.97, 0.13, 0.84]);
        }
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block"), [v_lift, v_color, 0, 0, 0, 0.87, 0.11, 0.74]);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
        const v_col = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$26);
        let first_27114 = true;
        while (true) {
          if (first_27114) {
            first_27114 = false;
          } else {
            v_col.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_col.val, 1);
            v_col.val;
          }
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_col.val, 1, "<=");
          if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$27)) {
            break;
          }
          const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
          const v_row = new _M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE(_p$28);
          let first_27158 = true;
          while (true) {
            if (first_27158) {
              first_27158 = false;
            } else {
              v_row.val = _M0FP36vectie14moontown_2dweb6bridge3add(v_row.val, 1);
              v_row.val;
            }
            const _p$29 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_row.val, 1, "<=");
            if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$29)) {
              break;
            }
            const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$30 = "steelDark";
            const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_col.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.255);
            const _p$32 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [v_lift, _p$30, _p$31, 0.064, _p$32, 0.17, 0.025, 0.15]);
            const _p$33 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_i, 0);
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$33, () => {
              const _p$34 = !_M0FP36vectie14moontown_2dweb6bridge5equal(v_col.val, 0);
              return _M0FP36vectie14moontown_2dweb6bridge11alternative(_p$34, () => {
                const _tmp$7 = v_row.val;
                const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
                const _p$36 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$7, _p$35);
                return _p$36;
              });
            }))) {
              const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
              const _p$34 = "charcoal";
              const _p$35 = _M0FP36vectie14moontown_2dweb6bridge6number(v_col.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.255);
              const _p$36 = _M0FP36vectie14moontown_2dweb6bridge6number(v_row.val) * _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_lift, _p$34, _p$35, 0.1, _p$36, 0.12, 0.047, 0.12]);
            }
            continue;
          }
          continue;
        }
        _M0FP36vectie14moontown_2dweb6bridge4call(v_trays.val, "push", [v_lift]);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    v_input_x.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_trays.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position"), "x");
    v_input_z.val = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_trays.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "position"), "z");
    const v_singulate = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_tray_singulator.val, [v_root, _M0FP36vectie14moontown_2dweb18equipment__support8required(v_trays.val, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
    const v_socket_x = _M0FP36vectie14moontown_2dweb6bridge3add(v_handler_x, 0.14);
    const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.66);
    const v_socket_z = _p$24;
    v_tray_chip_y.val = 1.091;
    v_socket_y.val = 1.18;
    const v_probe_tip_y = 0.239;
    const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.054);
    const v_ball_bottom = _p$25;
    const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(v_socket_y.val, v_probe_tip_y)) - _M0FP36vectie14moontown_2dweb6bridge6number(v_ball_bottom);
    v_contact_chip_y.val = _p$26;
    const v_airborne_chip_y = 1.576;
    const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.063);
    const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.021);
    const v_pitch = _M0FP36vectie14moontown_2dweb6bridge4list([_p$27, _p$28, 0.021, 0.063]);
    const v_ball_geometry = _M0FP36vectie14moontown_2dweb17equipment__shapes6sphere(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "SphereGeometry"), [0.012, 12, 8]);
    const _tmp$6 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 0.22]);
    const _p$29 = (v_offset, v_index) => {
      const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$30 = "Tracked BGA ";
      const v_specimen = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_root, _M0FP36vectie14moontown_2dweb6bridge3add(_p$30, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)), v_input_x.val, v_tray_chip_y.val, _M0FP36vectie14moontown_2dweb6bridge3add(v_input_z.val, v_offset)]);
      const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$31 = "charcoal";
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_specimen, _p$31, 0, 0, 0, 0.168, 0.056, 0.168]);
      const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$32 = "board";
      const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.029);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_specimen, _p$32, 0, _p$33, 0, 0.168, 0.013, 0.168]);
      const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$34 = "white";
      const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.052);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_specimen, _p$34, _p$35, 0.029, 0.052, 0.025, 0.005, 0.025]);
      const v_balls = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "InstancedMesh"), [v_ball_geometry, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel"), 16]);
      const _p$36 = "BGA solder ball array";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_balls, "name", _p$36);
      const v_pose = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Matrix4"), []);
      let v_ball = 0;
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pitch);
      const _bind$5 = _bind$4.len;
      const _bind$6 = _bind$4.buf;
      let _tmp$11 = 0;
      while (true) {
        const _ = _tmp$11;
        if (_ < _bind$5) {
          const item_28412 = _bind$6[_];
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pitch);
          const _bind$8 = _bind$7.len;
          const _bind$9 = _bind$7.buf;
          let _tmp$12 = 0;
          while (true) {
            const _$2 = _tmp$12;
            if (_$2 < _bind$8) {
              const item_28435 = _bind$9[_$2];
              const prior = v_ball;
              v_ball = _M0FP36vectie14moontown_2dweb6bridge3add(v_ball, 1);
              v_ball;
              const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.042);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_balls, "setMatrixAt", [prior, _M0FP36vectie14moontown_2dweb6bridge4call(v_pose, "makeTranslation", [item_28412, _p$37, item_28435])]);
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
      _M0FP36vectie14moontown_2dweb6bridge4call(v_specimen, "add", [v_balls]);
      const _tmp$12 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
      const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$37 = "green";
      const v_result = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$12, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_specimen, _p$37, 0.047, 0.03, 0.046, 0.064, 0.006, 0.061])]);
      const _p$38 = "FT-12 package test result ";
      _M0FP36vectie14moontown_2dweb6bridge3put(v_result, "name", _M0FP36vectie14moontown_2dweb6bridge3add(_p$38, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1)));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "userData"), "simulatedReturn", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4list([0.86, 0.19]), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)));
      const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
      const _p$39 = "FT-12 reference resistor ";
      const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$39, _M0FP36vectie14moontown_2dweb6bridge3add(v_index, 1));
      const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.028);
      const v_standard = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [v_specimen, _tmp$15, 0, 0.032, _p$40]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_standard, "userData"), "ohms", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4list([10, 47]), _M0FP36vectie14moontown_2dweb6bridge4text(v_index)));
      const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      let _tmp$17;
      const _p$41 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$41)) {
        const _p$42 = "copper";
        _tmp$17 = _p$42;
      } else {
        const _p$42 = "purple";
        _tmp$17 = _p$42;
      }
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_standard, _tmp$17, 0, 0, 0, 0.061, 0.013, 0.024]);
      const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.031);
      const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$42, 0.031]));
      const _bind$8 = _bind$7.len;
      const _bind$9 = _bind$7.buf;
      let _tmp$18 = 0;
      while (true) {
        const _ = _tmp$18;
        if (_ < _bind$8) {
          const item_29015 = _bind$9[_];
          const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
          const _p$43 = "steel";
          _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [v_standard, _p$43, item_29015, 0, 0, 0.008, 0.014, 0.025]);
          _tmp$18 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "specimen", _1: v_specimen }, { _0: "result", _1: v_result }], 2));
    };
    v_packages.val = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$6, "map", [_p$29]);
    const _tmp$7 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$30 = "温控插座";
    const v_socket = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$7, [v_root, _p$30, v_socket_x, v_socket_y.val, v_socket_z]);
    const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$31 = "blue";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [v_root, _p$31, v_socket_x, 0.77, v_socket_z, 1.12, 0.48, 0.89]);
    const _tmp$9 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$32 = "steel";
    const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$9, [v_socket, _p$32, 0, _p$33, 0, 1.05, 0.17, 0.77]);
    const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$34 = "board";
    const _p$35 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.025);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [v_socket, _p$34, 0, _p$35, 0, 0.78, 0.082, 0.62]);
    const _tmp$11 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$36 = "Sectioned socket guide";
    const v_guide_frame = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [v_socket, _p$36]);
    const _p$37 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.218);
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$37, 0.218]));
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$12 = 0;
    while (true) {
      const _ = _tmp$12;
      if (_ < _bind$5) {
        const item_29424 = _bind$6[_];
        const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$38 = "charcoal";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_guide_frame, _p$38, item_29424, 0.104, 0, 0.088, 0.177, 0.42]);
        _tmp$12 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$38 = "charcoal";
    const _p$39 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.174);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$13, [v_guide_frame, _p$38, 0, 0.104, _p$39, 0.36, 0.177, 0.075]);
    const _p$40 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.175);
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$40, 0.175]));
    const _bind$8 = _bind$7.len;
    const _bind$9 = _bind$7.buf;
    let _tmp$14 = 0;
    while (true) {
      const _ = _tmp$14;
      if (_ < _bind$8) {
        const item_29568 = _bind$9[_];
        const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$41 = "steel";
        const _p$42 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.137);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_guide_frame, _p$41, item_29568, 0.199, _p$42, 0.052, 0.024]);
        const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
        const _p$43 = "steel";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [v_guide_frame, _p$43, item_29568, 0.199, 0.137, 0.052, 0.024]);
        _tmp$14 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$41 = "BGA upper plungers";
    v_plungers.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [v_socket, _p$41]);
    v_springs.val = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "CatmullRomCurve3");
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "length", _1: 33 }], 1));
    const _p$42 = (_v__, v_i) => {
      const _p$43 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) / _M0FP36vectie14moontown_2dweb6bridge6number(32);
      const v_fraction = _p$43;
      const _p$44 = _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction) * _M0FP36vectie14moontown_2dweb6bridge6number(8);
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$44) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
      const v_angle = _p$45;
      const _tmp$19 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point");
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "cos", [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.013);
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(v_fraction) * _M0FP36vectie14moontown_2dweb6bridge6number(0.098);
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "sin", [v_angle])) * _M0FP36vectie14moontown_2dweb6bridge6number(0.013);
      return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$19, [_p$46, _p$47, _p$48]);
    };
    const v_helix = _M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$16, [_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$17, "from", [_tmp$18, _p$42])]);
    const v_spring_geometry = _M0FP36vectie14moontown_2dweb17equipment__shapes4tube(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "TubeGeometry"), [v_helix, 32, 0.0032, 5, false]);
    const v_kelvin_channels = _M0FP36vectie14moontown_2dweb6bridge4list([]);
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pitch);
    const _bind$11 = _bind$10.len;
    const _bind$12 = _bind$10.buf;
    let _tmp$19 = 0;
    while (true) {
      const _ = _tmp$19;
      if (_ < _bind$11) {
        const item_30112 = _bind$12[_];
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_pitch);
        const _bind$14 = _bind$13.len;
        const _bind$15 = _bind$13.buf;
        let _tmp$20 = 0;
        while (true) {
          const _$2 = _tmp$20;
          if (_$2 < _bind$14) {
            const item_30135 = _bind$15[_$2];
            const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _p$43 = "gold";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [v_socket, _p$43, item_30112, 0.02, item_30135, 0.029, 0.008, 0.029]);
            const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _p$44 = "steelDark";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_socket, _p$44, item_30112, 0.047, item_30135, 0.025, 0.05]);
            const _p$45 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _p$46 = !_M0FP36vectie14moontown_2dweb6bridge5equal(item_30135, _M0FP36vectie14moontown_2dweb6bridge4call(v_pitch, "at", [_p$45]));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$46)) {
              const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
              const _p$47 = "steelDark";
              _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_socket, _p$47, item_30112, 0.124, item_30135, 0.027, 0.105]);
            } else {
              const v_spring = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving"), [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [v_spring_geometry, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "copper")])]);
              const _p$47 = "BGA witness spring";
              _M0FP36vectie14moontown_2dweb6bridge3put(v_spring, "name", _p$47);
              _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_spring, "position"), "set", [item_30112, 0.075, item_30135]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_springs.val, "push", [v_spring]);
              _M0FP36vectie14moontown_2dweb6bridge4call(v_socket, "add", [v_spring]);
            }
            const _tmp$23 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _tmp$24 = v_plungers.val;
            const _p$47 = "gold";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [_tmp$24, _p$47, item_30112, 0.185, item_30135, 0.019, 0.096]);
            const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _tmp$26 = v_plungers.val;
            const _p$48 = "gold";
            const v_tip = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_tmp$26, _p$48, item_30112, 0.234, item_30135, 0.023, 0.01]);
            const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [item_30112]);
            const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
            const _p$50 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$27, _M0FP36vectie14moontown_2dweb6bridge4call(v_pitch, "at", [_p$49]));
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$50, () => {
              const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "abs", [item_30135]);
              const _p$51 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
              const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(_tmp$28, _M0FP36vectie14moontown_2dweb6bridge4call(v_pitch, "at", [_p$51]));
              return _p$52;
            }))) {
              const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(v_pitch, "indexOf", [item_30112])) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pitch, "length"));
              const v_index = _M0FP36vectie14moontown_2dweb6bridge3add(_p$51, _M0FP36vectie14moontown_2dweb6bridge4call(v_pitch, "indexOf", [item_30135]));
              const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving"), [v_tip]);
              let _tmp$29;
              const _p$52 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 15);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$52)) {
                const _p$53 = "FT-12 reference pogo tip";
                _tmp$29 = _p$53;
              } else {
                const _p$53 = "FT-12 Kelvin pogo ";
                _tmp$29 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$53, v_index);
              }
              _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "name", _tmp$29);
              const _tmp$30 = { _0: "tip", _1: v_tip };
              let _tmp$31;
              const _p$53 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 0);
              if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$53, () => {
                const _p$54 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_index, 15);
                return _p$54;
              }))) {
                const _p$54 = "force";
                _tmp$31 = _p$54;
              } else {
                const _p$54 = "sense";
                _tmp$31 = _p$54;
              }
              _M0FP36vectie14moontown_2dweb6bridge4call(v_kelvin_channels, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$30, { _0: "kind", _1: _tmp$31 }], 2))]);
            }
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
    const v_kelvin = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_kelvin_fixture.val, [v_socket, v_kelvin_channels]);
    const _p$43 = (arg_0) => {
      const v_specimen = _M0FP36vectie14moontown_2dweb18equipment__support8required(arg_0, "specimen");
      const v_gain = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_kelvin, "board");
      const _p$44 = "FT-12 Kelvin sense amplifier";
      const v_amplifier = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$20, "getObjectByName", [_p$44]);
      const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_packages.val, _M0FP36vectie14moontown_2dweb6bridge4text(1)), "specimen");
      const _p$45 = "FT-12 reference resistor 2";
      const v_reference = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$21, "getObjectByName", [_p$45]);
      const _p$46 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_reference, "userData"), "ohms")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_amplifier, "userData"), "gain"));
      const _p$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$46) / _M0FP36vectie14moontown_2dweb6bridge6number(47);
      v_gain.val = _p$47;
      const _tmp$22 = { _0: "gain", _1: v_gain.val };
      const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "userData"), "simulatedReturn")) * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_amplifier, "userData"), "gain"));
      const _p$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$48) / _M0FP36vectie14moontown_2dweb6bridge6number(v_gain.val);
      return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$22, { _0: "value", _1: _p$49 }], 2));
    };
    v_corrected_response.val = _p$43;
    const _p$44 = (v_sample) => {
      const _p$45 = _M0FP36vectie14moontown_2dweb6bridge7compare(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_corrected_response.val, [v_sample]), "value"), 0.6, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$45)) {
        return 1;
      } else {
        return 2;
      }
    };
    v_measured_bin.val = _p$44;
    const _tmp$20 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$45 = "压接头";
    v_lid.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$20, [v_socket, _p$45, 0, 0.44, 0]);
    const v_thermal = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_thermal_pusher.val, [v_lid.val]);
    const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
    const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$46 = "amber";
    v_indicator.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [v_socket, _p$46, 0.37, 0.17, 0.26, 0.12, 0.1, 0.08])]);
    const _tmp$23 = v_instrument_rack.val;
    const _p$47 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge4call(v_pitch, "at", [_p$47]);
    const _p$48 = _M0FP36vectie14moontown_2dweb6bridge6number(v_probe_tip_y) - _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
    const v_rack = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$23, [v_root, v_rack_x, v_socket, _tmp$24, _p$48]);
    const _p$49 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$49, 1]));
    const _bind$14 = _bind$13.len;
    const _bind$15 = _bind$13.buf;
    let _tmp$25 = 0;
    while (true) {
      const _ = _tmp$25;
      if (_ < _bind$14) {
        const item_31719 = _bind$15[_];
        const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$50 = "frame";
        const _p$51 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31719) * _M0FP36vectie14moontown_2dweb6bridge6number(1.85);
        const _tmp$27 = _M0FP36vectie14moontown_2dweb6bridge3add(v_handler_x, _p$51);
        const _p$52 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_root, _p$50, _tmp$27, 1.47, _p$52, 0.19, 1.87, 0.25]);
        const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$53 = "frame";
        const _p$54 = _M0FP36vectie14moontown_2dweb6bridge6number(item_31719) * _M0FP36vectie14moontown_2dweb6bridge6number(1.85);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_root, _p$53, _M0FP36vectie14moontown_2dweb6bridge3add(v_handler_x, _p$54), 1.47, 1.38, 0.19, 1.87, 0.25]);
        _tmp$25 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$50 = "Handler gantry rails";
    const v_gantry_rails = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [v_root, _p$50]);
    const _tmp$27 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "railPair");
    const _p$51 = "x";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$27, [v_gantry_rails, v_handler_x, 2.36, 0.24, 2.21, 3.95, _p$51]);
    const _tmp$28 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$52 = "XY 取放桥";
    const v_bridge = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$28, [v_root, _p$52, v_input_x.val, 2.31, 0.21]);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "railPair"), [v_bridge, 0, 0.015, 0, 0.27, 2.48]);
    const _p$53 = -_M0FP36vectie14moontown_2dweb6bridge6number(1.1);
    const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$53, 1.1]));
    const _bind$17 = _bind$16.len;
    const _bind$18 = _bind$16.buf;
    let _tmp$29 = 0;
    while (true) {
      const _ = _tmp$29;
      if (_ < _bind$17) {
        const item_32134 = _bind$18[_];
        const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _p$54 = "steelDark";
        const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.017);
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_bridge, _p$54, 0, _p$55, item_32134, 0.5, 0.19, 0.32]);
        _tmp$29 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _tmp$30 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$54 = "取放滑块";
    const _p$55 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const _p$56 = _M0FP36vectie14moontown_2dweb6bridge6number(v_input_z.val) - _M0FP36vectie14moontown_2dweb6bridge6number(0.21);
    const v_head = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$30, [v_bridge, _p$54, 0, _p$55, _p$56]);
    const _tmp$31 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$57 = "purple";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$31, [v_head, _p$57, 0, 0, 0, 0.36, 0.27, 0.41]);
    const _tmp$32 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "motor");
    const _p$58 = "y";
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$32, [v_head, 0.18, 0.1, 0, 0.19, 0.24, _p$58]);
    const _tmp$33 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$59 = "Z 轴";
    const _p$60 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
    const v_pickup = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$33, [v_head, _p$59, 0, _p$60, 0]);
    const _tmp$34 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$61 = "steel";
    const _p$62 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.08);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$34, [v_pickup, _p$61, 0, _p$62, 0, 0.095, 0.28]);
    const _tmp$35 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
    const _p$63 = "charcoal";
    const _p$64 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.26);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$35, [v_pickup, _p$63, 0, _p$64, 0, 0.155, 0.091]);
    const _tmp$36 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
    const _p$65 = "cyan";
    const _p$66 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.12);
    const _p$67 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.02);
    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$36, [v_pickup, _p$65, _p$66, _p$67, 0, 0.062, 0.14, 0.13]);
    let v_i = 0;
    let first_32589 = true;
    while (true) {
      if (first_32589) {
        first_32589 = false;
      } else {
        v_i = _M0FP36vectie14moontown_2dweb6bridge3add(v_i, 1);
        v_i;
      }
      const _p$68 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_i, 7, "<");
      if (!_M0FP36vectie14moontown_2dweb6bridge5truth(_p$68)) {
        break;
      }
      const _tmp$37 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
      const _p$69 = "frame";
      const _p$70 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.13);
      const _p$71 = _M0FP36vectie14moontown_2dweb6bridge6number(v_i) * _M0FP36vectie14moontown_2dweb6bridge6number(0.04);
      const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3add(_p$70, _p$71);
      const _p$72 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.11);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_head, _p$69, _tmp$38, 0.149, _p$72, 0.028, 0.05, 0.09]);
      continue;
    }
    const _tmp$37 = v_alignment_camera.val;
    const _p$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_handler_x) - _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
    const _tmp$38 = _M0FP36vectie14moontown_2dweb6bridge3add(v_socket_z, 0.19);
    const _p$69 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
    const v_vision = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$37, [v_root, _p$68, _tmp$38, _M0FP36vectie14moontown_2dweb6bridge4call(v_pitch, "at", [_p$69])]);
    const _tmp$39 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$70 = "料盘堆栈与逐盘上料";
    const _p$71 = "升降台先托住整叠。挡爪退出让堆栈降一盘，再伸回托住倒数第二盘。最底一盘降到滚轮上，再送到取料位。";
    const _tmp$40 = _M0FP36vectie14moontown_2dweb6bridge4list([v_input_x.val, 1.31, 0.45]);
    const _p$72 = (v_t, _v__, v_selected) => {
      const _tmp$41 = v_trays.val;
      const _p$73 = (v_tray, _v_i) => {
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tray, "position"), "y", 0.96);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tray, "position"), "z", 0.96);
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      };
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$41, "forEach", [_p$73]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_singulate, [0, v_t, v_selected]);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place_infeed_packages.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$73 = (v_p) => {
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_singulate, [v_p, 1, true]);
      const _tmp$41 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position");
      const _tmp$42 = v_input_x.val;
      const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge6number(0.61);
      const _p$74 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.94, 1]));
      const _p$75 = _tmp$43 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$74);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$41, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$42, _p$75));
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_place_infeed_packages.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$39, [_p$70, _p$71, _tmp$40, _p$72, _p$73, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0.62, 0.91, 3.31])]);
    const _tmp$42 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$74 = "测试结果与分流";
    const _p$75 = "吸头把器件送入插座。演示回测完成后，器件亮起合格或复核标记，再进入对应料盘。";
    const _tmp$43 = _M0FP36vectie14moontown_2dweb6bridge4list([v_handler_x, 1.77, 0.32]);
    const _p$76 = (v_t) => {
      const _tmp$44 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position");
      const _tmp$45 = v_input_x.val;
      const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge6number(0.59);
      const _p$77 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$78 = _tmp$46 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$77);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$44, "set", [_tmp$45, _M0FP36vectie14moontown_2dweb6bridge3add(2.31, _p$78), 0.21]);
      const _tmp$47 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position");
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_input_z.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "z"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$47, "z", _p$79);
      const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "position");
      const _p$80 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "y", _p$80);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "rotation"), "y", 0);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_reset_packages.val, []);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$77 = (v_phase) => {
      const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _p$78 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_phase, 0.5, ">=");
      const v_index = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$44, [_p$78]);
      const _p$79 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) * _M0FP36vectie14moontown_2dweb6bridge6number(2);
      const _p$80 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$79) - _M0FP36vectie14moontown_2dweb6bridge6number(v_index);
      const v_p = _p$80;
      const v_sample = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_packages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_index));
      const v_specimen = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_sample, "specimen");
      let v_output;
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.638, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$81)) {
        v_output = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_record_result.val, [v_sample]);
      } else {
        v_output = v_socket;
      }
      const v_output_z = _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_output, "position"), "z"), _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_M0FP36vectie14moontown_2dweb6bridge9and__then(v_index, () => {
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.638, ">=");
        return _p$82;
      }), () => {
        const _p$82 = _M0FP36vectie14moontown_2dweb6bridge5equal(_M0FP36vectie14moontown_2dweb6bridge6invoke(v_measured_bin.val, [v_sample]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_measured_bin.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_packages.val, _M0FP36vectie14moontown_2dweb6bridge4text(0))]));
        return _p$82;
      })) ? 0.22 : 0);
      const _tmp$45 = v_input_z.val;
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(v_index) * _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
      const v_source_z = _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$45, _p$82);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_index)) {
        const v_first = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_record_result.val, [_M0FP36vectie14moontown_2dweb18equipment__support8required(v_packages.val, _M0FP36vectie14moontown_2dweb6bridge4text(0))]);
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_packages.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "specimen"), "position"), "set", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_first, "position"), "x"), v_tray_chip_y.val, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_first, "position"), "z")]);
      }
      const v_into_test = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.16, 0.33]);
      const v_to_output = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.84, 0.93]);
      const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.44, 0.49])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.72, 0.77]));
      const v_clearance = _p$83;
      const _tmp$46 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position");
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [v_input_x.val, v_socket_x, v_into_test]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_output, "position"), "x"), v_to_output]));
      const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(0.46) * _M0FP36vectie14moontown_2dweb6bridge6number(v_clearance);
      const _p$85 = _tmp$47 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$84);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$46, "x", _p$85);
      const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position");
      const _p$86 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [v_source_z, v_socket_z, v_into_test]), v_output_z, v_to_output])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "z"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$48, "z", _p$86);
      const _p$87 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.01, 0.08])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.09, 0.16]));
      const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$87, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.93, 0.97]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.97, 1]));
      const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$88);
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(v_airborne_chip_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tray_chip_y.val);
      const _p$90 = _tmp$49 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$89);
      const v_tray_stroke = _p$90;
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.33, 0.41])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.41, 0.44]));
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3add(_p$91, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.77, 0.81]))) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.81, 0.84]));
      const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$92);
      const _p$93 = _M0FP36vectie14moontown_2dweb6bridge6number(v_airborne_chip_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_contact_chip_y.val);
      const _p$94 = _tmp$50 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$93);
      const v_socket_stroke = _p$94;
      const v_dip = _M0FP36vectie14moontown_2dweb6bridge3add(v_tray_stroke, v_socket_stroke);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "position");
      const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$95) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dip);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$51, "y", _p$96);
      const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.49, 0.54])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.69, 0.72]));
      const v_lid_aligned = _p$97;
      const _tmp$52 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid.val, "position");
      const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6number(0.62);
      const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_lid_aligned);
      const _p$99 = _tmp$53 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$98);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$52, "z", _p$99);
      const _p$100 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.54, 0.575])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.665, 0.69]));
      const v_approach = _p$100;
      const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
      const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.575, 0.605])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.64, 0.665]));
      const _p$102 = _tmp$54 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$101);
      const v_compression = _p$102;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_press_socket.val, [v_approach, v_compression]);
      const _p$103 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_compression, 0, ">");
      _M0FP36vectie14moontown_2dweb6bridge4call(v_thermal, "run", [v_p, _p$103]);
      const _p$104 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_compression, 0.034, ">=");
      _M0FP36vectie14moontown_2dweb6bridge4call(v_rack, "test", [v_p, _p$104]);
      const _p$105 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.08, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$105, () => {
        const _p$106 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.41, "<");
        return _p$106;
      }), () => {
        const _p$106 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.81, ">=");
        return _M0FP36vectie14moontown_2dweb6bridge9and__then(_p$106, () => {
          const _p$107 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.97, "<");
          return _p$107;
        });
      }))) {
        const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "position");
        const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "x");
        const _p$106 = _M0FP36vectie14moontown_2dweb6bridge6number(v_airborne_chip_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_dip);
        _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "set", [_tmp$56, _p$106, _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position"), "z"))]);
      } else {
        const _p$106 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.41, ">=");
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge9and__then(_p$106, () => {
          const _p$107 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.81, "<");
          return _p$107;
        }))) {
          const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "position");
          const _p$107 = _M0FP36vectie14moontown_2dweb6bridge6number(v_contact_chip_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_compression);
          _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$55, "set", [v_socket_x, _p$107, v_socket_z]);
        } else {
          const _p$107 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.97, ">=");
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$107)) {
            _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "position"), "set", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_output, "position"), "x"), v_tray_chip_y.val, v_output_z]);
          }
        }
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$44 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$42, [_p$74, _p$75, _tmp$43, _p$76, _p$77, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0.69, 1.09, 4.57])]);
    const _tmp$45 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$78 = "温控压头与弹簧触针";
    const _p$79 = "压头贴合封装，焊球压缩触针。压头内两路冷却液沿交错槽逆向流过，陶瓷加热片靠近接触面。";
    const _tmp$46 = _M0FP36vectie14moontown_2dweb6bridge4list([v_socket_x, 1.67, v_socket_z]);
    const _p$80 = (v_t) => {
      const _tmp$47 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_socket, "position");
      const _tmp$48 = v_socket_y.val;
      const _p$81 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$81) * _M0FP36vectie14moontown_2dweb6bridge6number(0.39);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$47, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$48, _p$82));
      const _tmp$49 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid.val, "position");
      const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$84 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$83) * _M0FP36vectie14moontown_2dweb6bridge6number(0.39);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$49, "set", [0, _M0FP36vectie14moontown_2dweb6bridge3add(0.44, _p$84), 0]);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plungers.val, "position"), "y", 0);
      const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_springs.val);
      const _bind$20 = _bind$19.len;
      const _bind$21 = _bind$19.buf;
      let _tmp$50 = 0;
      while (true) {
        const _ = _tmp$50;
        if (_ < _bind$20) {
          const item_37163 = _bind$21[_];
          _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(item_37163, "scale"), "y", 1);
          _tmp$50 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0FP36vectie14moontown_2dweb6bridge4call(v_thermal, "mount", [v_t]);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_indicator.val, "material", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "amber"));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$81 = (v_p) => {
      const _p$82 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.09, 0.33])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.76, 0.95]));
      const v_approach = _p$82;
      const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
      const _p$83 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.33, 0.46])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.63, 0.76]));
      const _p$84 = _tmp$47 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$83);
      const v_compression = _p$84;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_press_socket.val, [v_approach, v_compression]);
      const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_packages.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "specimen"), "position");
      const _p$85 = _M0FP36vectie14moontown_2dweb6bridge6number(v_contact_chip_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_compression);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$48, "set", [v_socket_x, _p$85, v_socket_z]);
      const _p$86 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_compression, 0, ">");
      _M0FP36vectie14moontown_2dweb6bridge4call(v_thermal, "run", [v_p, _p$86]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$47 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$45, [_p$78, _p$79, _tmp$46, _p$80, _p$81, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [1.16, 1.61, 2.94])]);
    const _tmp$48 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$82 = "测试卡与液冷快接";
    const _p$83 = "测试卡沿导轨插入，供回液阀再开启。器件压接后，测试信号经背板和负载板到达焊球。";
    const _p$84 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.63);
    const _p$85 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.29);
    const _tmp$49 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$84, 1.67, _p$85]);
    const _p$86 = (v_t, v_running, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge4call(v_rack, "mount", [v_t, v_running, v_selected]);
      const _p$87 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_gantry_rails, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_bridge, "visible", _p$87));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$87 = (v_p) => {
      const _p$88 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.38, 0.48])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.807, 0.859]));
      const v_approach = _p$88;
      const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
      const _p$89 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.48, 0.55])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.782, 0.808]));
      const _p$90 = _tmp$50 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$89);
      const v_compression = _p$90;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_press_socket.val, [v_approach, v_compression]);
      const _tmp$51 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_packages.val, _M0FP36vectie14moontown_2dweb6bridge4text(0)), "specimen"), "position");
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(v_contact_chip_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_compression);
      _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$51, "set", [v_socket_x, _p$91, v_socket_z]);
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_compression, 0.034, ">=");
      _M0FP36vectie14moontown_2dweb6bridge4call(v_rack, "run", [v_p, _p$92]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$50 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$48, [_p$82, _p$83, _tmp$49, _p$86, _p$87, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [1.17, 2.76, 6.04])]);
    const _tmp$51 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$88 = "取放头与仰视标定相机";
    const _p$89 = "校准样件经过向上的照明与镜头。用两处焊球对准靶标，同时修正横向偏移与旋转误差。";
    const _tmp$52 = _M0FP36vectie14moontown_2dweb6bridge4list([_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_vision, "station"), "position"), "x"), 1.34, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_vision, "station"), "position"), "z")]);
    const _p$90 = (v_t, _v__running, v_selected) => {
      const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_vision, "station"), "position");
      const _tmp$54 = _M0FP36vectie14moontown_2dweb6bridge6number(0.98);
      const _p$91 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$91) * _M0FP36vectie14moontown_2dweb6bridge6number(0.31);
      const _p$93 = _tmp$54 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$92);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$53, "y", _p$93);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_vision, "reticle"), "visible", false);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        const _tmp$55 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position");
        const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_vision, "station"), "position"), "x");
        const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6number(0.15);
        const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
        const _p$95 = _tmp$57 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$94);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$55, "x", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$56, _p$95));
        const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position");
        const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_vision, "station"), "position"), "z")) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "z"));
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "z", _p$96);
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$91 = (v_p) => {
      const v_arrival = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.19, 0.52]);
      const v_correction = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.55, 0.88]);
      const v_station = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_vision, "station");
      const v_reticle = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_vision, "reticle");
      const _tmp$53 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position");
      const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp");
      const _tmp$55 = v_input_x.val;
      const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_station, "position"), "x");
      const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6number(0.103);
      const _p$92 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_correction);
      const _p$93 = _tmp$57 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$92);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$53, "x", _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_tmp$55, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$56, _p$93), v_arrival]));
      const _tmp$58 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position");
      const _tmp$59 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp");
      const _tmp$60 = v_input_z.val;
      const _tmp$61 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_station, "position"), "z");
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6number(0.063);
      const _p$94 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_correction);
      const _p$95 = _tmp$62 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$94);
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$59, [_tmp$60, _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$61, _p$95), v_arrival])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "z"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$58, "z", _p$96);
      const v_lift = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.09, 0.19]);
      const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.01, 0.09])) - _M0FP36vectie14moontown_2dweb6bridge6number(v_lift);
      const _tmp$63 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$97);
      const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(v_airborne_chip_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tray_chip_y.val);
      const _p$99 = _tmp$63 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$98);
      const v_reach = _p$99;
      const _tmp$64 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "position");
      const _p$100 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$100) - _M0FP36vectie14moontown_2dweb6bridge6number(v_reach);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$64, "y", _p$101);
      const _tmp$65 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "rotation");
      const _p$102 = _M0FP36vectie14moontown_2dweb6bridge6number(0.22) * _M0FP36vectie14moontown_2dweb6bridge6number(v_arrival);
      const _tmp$66 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$102);
      const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_correction);
      const _p$104 = _tmp$66 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$103);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$65, "y", _p$104);
      const group_39194 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_packages.val, _M0FP36vectie14moontown_2dweb6bridge4text(0));
      const v_specimen = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_39194, "specimen");
      const _p$105 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.09, ">=");
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$105)) {
        _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "position"), "set", [_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "x"), _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [v_tray_chip_y.val, v_airborne_chip_y, v_lift]), _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "z"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position"), "z"))]);
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "rotation"), "y", _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "rotation"), "y"));
      const _p$106 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_arrival, 0.8, ">");
      _M0FP36vectie14moontown_2dweb6bridge3put(v_reticle, "visible", _p$106);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _tmp$53 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$51, [_p$88, _p$89, _tmp$52, _p$90, _p$91, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [0.6, 1.03, 2.96])]);
    const _tmp$54 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$92 = "四线参考负载与温控读回";
    const _p$93 = "同一插座逐次压接两颗参考件。四条线路分开输送测试电流和读取电压，热靴内的 RTD 在保温阶段回读温度。";
    const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge4list([v_socket_x, 1.59, v_socket_z]);
    const _p$94 = (v_t, _v__running, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_kelvin, "board"), "visible", v_selected);
      const _tmp$56 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_kelvin, "board"), "position");
      const _p$95 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.46);
      const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$95);
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_t);
      const _p$97 = _tmp$57 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$96);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$56, "z", _p$97);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_kelvin, "loadPlate"), "position"), "y", 0.018);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_kelvin, "trace", [0, false]);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_selected)) {
        _M0FP36vectie14moontown_2dweb6bridge3put(v_gantry_rails, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_bridge, "visible", false));
      }
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$95 = (v_p) => {
      const v_z = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
      const _tmp$56 = _M0FP36vectie14moontown_2dweb6bridge6global("Number");
      const _p$96 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_p, 0.5, ">=");
      const v_sample_index = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$56, [_p$96]);
      const _p$97 = _M0FP36vectie14moontown_2dweb6bridge6number(2) * _M0FP36vectie14moontown_2dweb6bridge6number(v_p);
      const _p$98 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$97) - _M0FP36vectie14moontown_2dweb6bridge6number(v_sample_index);
      const v_phase = _p$98;
      const v_outgoing = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.15, 0.28]);
      const v_returning = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.89, 0.96]);
      const _tmp$57 = _M0FP36vectie14moontown_2dweb6bridge6number(v_outgoing);
      const _p$99 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_returning);
      const _p$100 = _tmp$57 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$99);
      const v_travel = _p$100;
      const _tmp$58 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.074, 0.15]));
      const _p$101 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.28, 0.37]));
      const _p$102 = _tmp$58 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$101);
      const v_first_lift = _p$102;
      const _tmp$59 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.83, 0.89]));
      const _p$103 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.96, 1]));
      const _p$104 = _tmp$59 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$103);
      const v_last_lift = _p$104;
      const v_lift = _M0FP36vectie14moontown_2dweb6bridge3add(v_first_lift, v_last_lift);
      const _p$105 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.37, 0.43])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.81, 0.84]));
      const v_away = _p$105;
      const _p$106 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.43, 0.49])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.81, 0.84]));
      const v_align = _p$106;
      const _p$107 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.49, 0.53])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.8, 0.81]));
      const v_approach = _p$107;
      const _tmp$60 = _M0FP36vectie14moontown_2dweb6bridge6number(0.035);
      const _p$108 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.53, 0.59])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.78, 0.8]));
      const _p$109 = _tmp$60 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$108);
      const v_compression = _p$109;
      const _tmp$61 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_lid.val, "position");
      const _tmp$62 = _M0FP36vectie14moontown_2dweb6bridge6number(0.62);
      const _p$110 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_align);
      const _p$111 = _tmp$62 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$110);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$61, "z", _p$111);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_press_socket.val, [v_approach, v_compression]);
      const group_40596 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_packages.val, _M0FP36vectie14moontown_2dweb6bridge4text(v_sample_index));
      const v_specimen = _M0FP36vectie14moontown_2dweb18equipment__support8required(group_40596, "specimen");
      const v_x = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [v_input_x.val, v_socket_x, v_travel]);
      const _tmp$63 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp");
      const _tmp$64 = v_input_z.val;
      const _p$112 = _M0FP36vectie14moontown_2dweb6bridge6number(v_sample_index) * _M0FP36vectie14moontown_2dweb6bridge6number(0.22);
      v_z.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$63, [_M0FP36vectie14moontown_2dweb6bridge3add(_tmp$64, _p$112), v_socket_z, v_travel]);
      const _tmp$65 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp");
      const _tmp$66 = v_tray_chip_y.val;
      const _p$113 = _M0FP36vectie14moontown_2dweb6bridge6number(v_contact_chip_y.val) - _M0FP36vectie14moontown_2dweb6bridge6number(v_compression);
      const v_seated_y = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$65, [_tmp$66, _p$113, v_travel]);
      const v_y = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "lerp"), [v_seated_y, v_airborne_chip_y, v_lift]);
      const _tmp$67 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position");
      const _tmp$68 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
      const _p$114 = _M0FP36vectie14moontown_2dweb6bridge6number(0.46) * _M0FP36vectie14moontown_2dweb6bridge6number(v_away);
      const _p$115 = _tmp$68 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$114);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$67, "x", _p$115);
      const _tmp$69 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head, "position");
      const _p$116 = _M0FP36vectie14moontown_2dweb6bridge6number(v_z.val) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_bridge, "position"), "z"));
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$69, "z", _p$116);
      const _p$117 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0, 0.074])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_phase, 0.074, 0.15]));
      const _tmp$70 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$117);
      const _p$118 = _M0FP36vectie14moontown_2dweb6bridge6number(v_airborne_chip_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_tray_chip_y.val);
      const _p$119 = _tmp$70 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$118);
      const v_dip = _p$119;
      const _tmp$71 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_pickup, "position");
      const _p$120 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.19);
      const _tmp$72 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$120);
      const _p$121 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_away);
      const _tmp$73 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$121);
      const _tmp$74 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$122 = _M0FP36vectie14moontown_2dweb6bridge6number(v_airborne_chip_y) - _M0FP36vectie14moontown_2dweb6bridge6number(v_y);
      const _p$123 = _tmp$73 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$74, "max", [v_dip, _p$122]));
      const _p$124 = _tmp$72 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$123);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$71, "y", _p$124);
      _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "position"), "set", [v_x, v_y, v_z.val]);
      const _p$125 = _M0FP36vectie14moontown_2dweb6bridge7compare(v_compression, 0.034, ">=");
      const v_contact = _p$125;
      const _p$126 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_contact);
      _M0FP36vectie14moontown_2dweb6bridge3put(v_gantry_rails, "visible", _M0FP36vectie14moontown_2dweb6bridge3put(v_bridge, "visible", _p$126));
      _M0FP36vectie14moontown_2dweb6bridge4call(v_thermal, "run", [v_phase, v_contact]);
      _M0FP36vectie14moontown_2dweb6bridge4call(v_kelvin, "trace", [v_phase, v_contact]);
      const v_setpoint = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge4list([36, 54]), _M0FP36vectie14moontown_2dweb6bridge4text(v_sample_index));
      const _p$127 = _M0FP36vectie14moontown_2dweb6bridge6number(v_setpoint) - _M0FP36vectie14moontown_2dweb6bridge6number(22);
      const _tmp$75 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$127);
      const _tmp$76 = _M0FP36vectie14moontown_2dweb6bridge6number(1);
      const _tmp$77 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$128 = -_M0FP36vectie14moontown_2dweb6bridge6number(28);
      const _tmp$78 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$128);
      const _tmp$79 = _M0FP36vectie14moontown_2dweb6bridge6global("Math");
      const _p$129 = _M0FP36vectie14moontown_2dweb6bridge6number(v_phase) - _M0FP36vectie14moontown_2dweb6bridge6number(0.56);
      const _p$130 = _tmp$78 * _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$79, "max", [0, _p$129]));
      const _p$131 = _tmp$76 - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$77, "exp", [_p$130]));
      const _p$132 = _tmp$75 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$131);
      const v_target = _M0FP36vectie14moontown_2dweb6bridge3add(22, _p$132);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_kelvin, "board"), "userData"), "sample", _M0FP36vectie14moontown_2dweb6bridge3add(v_sample_index, 1));
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_kelvin, "board"), "userData"), "contact", v_contact);
      const _tmp$80 = _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_kelvin, "loadPlate"), "position");
      const _tmp$81 = _M0FP36vectie14moontown_2dweb6bridge6number(0.018);
      const _p$133 = _M0FP36vectie14moontown_2dweb6bridge6number(0.24) * _M0FP36vectie14moontown_2dweb6bridge6number(v_compression);
      const _p$134 = _tmp$81 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$133);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$80, "y", _p$134);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "userData"), "witnessTemperature", _M0FP36vectie14moontown_2dweb6bridge5truth(v_contact) ? v_target : 22);
      _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_thermal, "rtd"), "userData"), "temperatureC", _M0FP36vectie14moontown_2dweb6bridge3add(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_specimen, "userData"), "witnessTemperature"), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_thermal, "rtd"), "userData"), "offsetC")));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$41, _tmp$44, _tmp$47, _tmp$50, _tmp$53, _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$54, [_p$92, _p$93, _tmp$55, _p$94, _p$95, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [2.05, 1.54, 3.42])])]);
  };
  v_test_cell.val = _p$10;
  const _p$11 = (v_root, v_trainer, v_shell) => {
    const v_station = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_head = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_carrier = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_pose = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p$12 = (v_attach, v_press) => {
      const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(v_head.val);
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
        const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$2 = v_station.val;
        const _p$14 = "frame";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [_tmp$2, _p$14, 0, 0.43, 0, 1.76, 0.24, 1.14]);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$4 = v_station.val;
        const _p$15 = "board";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$3, [_tmp$4, _p$15, 0, 1, 0, 1.58, 0.065, 0.94]);
        const _p$16 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.756);
        const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$16, 0.756]));
        const _bind$2 = _bind.len;
        const _bind$3 = _bind.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$2) {
            const item_42118 = _bind$3[_];
            const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
            const _tmp$7 = v_station.val;
            const _p$17 = "frame";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$7, _p$17, item_42118, 0.759, 0, 0.106, 0.419, 0.89]);
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _tmp$6 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _tmp$7 = v_station.val;
        const _p$17 = "M4871 eight-device carrier";
        v_carrier.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$6, [_tmp$7, _p$17]);
        v_carrier.val;
        const _tmp$8 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
        const _tmp$9 = v_station.val;
        const _p$18 = "M4871 common pressure head";
        v_head.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$8, [_tmp$9, _p$18]);
        v_head.val;
        const _p$19 = (v_path, v_x, v_z, v_w, v_d) => {
          const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
          const _p$20 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$21 = _tmp$10 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$20);
          const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          const _p$23 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge4call(v_path, "moveTo", [_p$21, _M0FP36vectie14moontown_2dweb6bridge3add(_p$22, _p$23)]);
          const _p$24 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$24);
          const _p$25 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          const _p$26 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$11, "lineTo", [_tmp$12, _M0FP36vectie14moontown_2dweb6bridge3add(_p$25, _p$26)]);
          const _p$27 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3add(v_x, _p$27);
          const _p$28 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$28);
          const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$30 = _tmp$15 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$29);
          const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$13, "lineTo", [_tmp$14, _p$30]);
          const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge6number(v_x);
          const _p$31 = _M0FP36vectie14moontown_2dweb6bridge6number(v_w) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$32 = _tmp$17 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$31);
          const _p$33 = -_M0FP36vectie14moontown_2dweb6bridge6number(v_z);
          const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$33);
          const _p$34 = _M0FP36vectie14moontown_2dweb6bridge6number(v_d) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
          const _p$35 = _tmp$18 - _M0FP36vectie14moontown_2dweb6bridge6number(_p$34);
          return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp$16, "lineTo", [_p$32, _p$35]), "closePath", []);
        };
        const v_rectangle = _p$19;
        const v_tray = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_rectangle, [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Shape"), []), 0, 0, 1.49, 0.82]);
        const _tmp$10 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
        const _tmp$11 = v_head.val;
        const _p$20 = "steelDark";
        _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$10, [_tmp$11, _p$20, 0, 0.185, 0, 1.64, 0.132, 0.88]);
        const _p$21 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.56);
        const _p$22 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.187);
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$21, _p$22, 0.187, 0.56]));
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$12 = 0;
        while (true) {
          const _ = _tmp$12;
          if (_ < _bind$5) {
            const item_42578 = _bind$6[_];
            const _p$23 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.205);
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$23, 0.205]));
            const _bind$8 = _bind$7.len;
            const _bind$9 = _bind$7.buf;
            let _tmp$13 = 0;
            while (true) {
              const _$2 = _tmp$13;
              if (_$2 < _bind$8) {
                const item_42617 = _bind$9[_$2];
                _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_tray, "holes"), "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_rectangle, [_M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Path"), []), item_42578, item_42617, 0.211, 0.2])]);
                const _tmp$14 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
                const _tmp$15 = v_station.val;
                const _p$24 = "steelDark";
                _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$14, [_tmp$15, _p$24, item_42578, 1.045, item_42617, 0.155, 0.025, 0.153]);
                const _tmp$16 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
                const _tmp$17 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
                const _tmp$18 = v_station.val;
                const _p$25 = "gold";
                const _tmp$19 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$16, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$17, [_tmp$18, _p$25, item_42578, 1.084, item_42617, 0.152, 0.052, 0.145])]);
                const _p$26 = "M4871 fixed socket contact";
                _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$19, "name", _p$26);
                const _p$27 = -_M0FP36vectie14moontown_2dweb6bridge6number(1);
                const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$27, 1]));
                const _bind$11 = _bind$10.len;
                const _bind$12 = _bind$10.buf;
                let _tmp$20 = 0;
                while (true) {
                  const _$3 = _tmp$20;
                  if (_$3 < _bind$11) {
                    const item_42883 = _bind$12[_$3];
                    const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
                    const _tmp$22 = v_carrier.val;
                    const _p$28 = "steel";
                    const _p$29 = _M0FP36vectie14moontown_2dweb6bridge6number(item_42883) * _M0FP36vectie14moontown_2dweb6bridge6number(0.091);
                    _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_tmp$22, _p$28, _M0FP36vectie14moontown_2dweb6bridge3add(item_42578, _p$29), 1.0875, item_42617, 0.024, 0.045, 0.12]);
                    _tmp$20 = _$3 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                const _tmp$21 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
                const _tmp$22 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
                const _tmp$23 = v_carrier.val;
                const _p$28 = "charcoal";
                const _tmp$24 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$21, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$22, [_tmp$23, _p$28, item_42578, 1.142, item_42617, 0.174, 0.064, 0.171])]);
                const _p$29 = "M4871 seated DUT";
                _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$24, "name", _p$29);
                const _tmp$25 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "moving");
                const _tmp$26 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "block");
                const _tmp$27 = v_head.val;
                const _p$30 = "copper";
                const _tmp$28 = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$25, [_M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$26, [_tmp$27, _p$30, item_42578, 0.055, item_42617, 0.169, 0.11, 0.165])]);
                const _p$31 = "M4871 pressure shoe";
                _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$28, "name", _p$31);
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
        const v_plate = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Mesh"), [_M0FP36vectie14moontown_2dweb17equipment__shapes7extrude(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "ExtrudeGeometry"), [v_tray, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "depth", _1: 0.028 }, { _0: "bevelEnabled", _1: false }], 2))]), _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "materials"), "steel")]);
        const _p$23 = "M4871 carrier with eight open socket bores";
        _M0FP36vectie14moontown_2dweb6bridge3put(v_plate, "name", _p$23);
        const _tmp$13 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "rotation");
        const _p$24 = -_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb6bridge6global("Math"), "PI"));
        const _p$25 = _M0FP36vectie14moontown_2dweb6bridge6number(_p$24) / _M0FP36vectie14moontown_2dweb6bridge6number(2);
        _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$13, "x", _p$25);
        _M0FP36vectie14moontown_2dweb6bridge3put(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_plate, "position"), "y", 1.065);
        _M0FP36vectie14moontown_2dweb6bridge4call(v_carrier.val, "add", [v_plate]);
        const _p$26 = -_M0FP36vectie14moontown_2dweb6bridge6number(0.83);
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb6bridge4list([_p$26, 0.83]));
        const _bind$8 = _bind$7.len;
        const _bind$9 = _bind$7.buf;
        let _tmp$14 = 0;
        while (true) {
          const _ = _tmp$14;
          if (_ < _bind$8) {
            const item_43432 = _bind$9[_];
            const _tmp$15 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "drum");
            const _tmp$16 = v_station.val;
            const _p$27 = "steel";
            _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$15, [_tmp$16, _p$27, item_43432, 0.956, 0, 0.055, 1.27]);
            _tmp$14 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_carrier.val, "position");
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6number(0.34);
      const _p$14 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_attach);
      const _p$15 = _tmp$2 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$14);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp, "y", _p$15);
      const _tmp$3 = _M0FP36vectie14moontown_2dweb18equipment__support8required(v_head.val, "position");
      const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3add(1.174, _M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_carrier.val, "position"), "y"));
      const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge6number(0.42);
      const _p$16 = _M0FP36vectie14moontown_2dweb6bridge6number(1) - _M0FP36vectie14moontown_2dweb6bridge6number(v_press);
      const _p$17 = _tmp$5 * _M0FP36vectie14moontown_2dweb6bridge6number(_p$16);
      _M0FP36vectie14moontown_2dweb6bridge3put(_tmp$3, "y", _M0FP36vectie14moontown_2dweb6bridge3add(_tmp$4, _p$17));
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    v_pose.val = _p$12;
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$13 = "M4871 basic eight-site inspection";
    v_station.val = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$13]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_station.val, "visible", false);
    v_head.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    v_carrier.val = _M0FP36vectie14moontown_2dweb6bridge7missing;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "part");
    const _p$14 = "M4871 基础八工位压接";
    const _p$15 = "按 Advantest 基础配置同时放置八颗器件。独立剖视展示载台和共用压头落座，工位排布为示意。";
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge4list([0, 1.17, 0]);
    const _p$16 = (v_t, _v__running, v_selected) => {
      _M0FP36vectie14moontown_2dweb6bridge3put(v_station.val, "visible", _M0FP36vectie14moontown_2dweb6bridge9and__then(v_selected, () => {
        const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_shell, "visible"));
        return _p$17;
      }));
      const _p$17 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb18equipment__support8required(v_station.val, "visible"));
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$17)) {
        return _M0FP36vectie14moontown_2dweb6bridge7missing;
      }
      _M0FP36vectie14moontown_2dweb6bridge3put(v_trainer, "visible", false);
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pose.val, [v_t, v_t]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    const _p$17 = (v_p) => {
      const _p$18 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.08, 0.42])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.82, 0.98]));
      const v_attach = _p$18;
      const _p$19 = _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.48, 0.64])) - _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "ease"), [v_p, 0.73, 0.81]));
      const v_press = _p$19;
      _M0FP36vectie14moontown_2dweb6bridge6invoke(v_pose.val, [v_attach, v_press]);
      return _M0FP36vectie14moontown_2dweb6bridge7missing;
    };
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [_p$14, _p$15, _tmp$3, _p$16, _p$17, _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "point"), [1.26, 1.83, 3.28])]);
  };
  v_m4871_parallel_bench.val = _p$11;
  const _p$12 = (v_id) => {
    const v_root = _M0FP36vectie14moontown_2dweb6bridge9construct(_M0FP36vectie14moontown_2dweb18equipment__support8required(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "Rend"), "Group"), []);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_root, "name", v_id);
    const _tmp = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$13 = "面板和上盖";
    const v_shell = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [v_root, _p$13]);
    _M0FP36vectie14moontown_2dweb6bridge3put(v_shell, "visible", false);
    const _tmp$2 = _M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "group");
    const _p$14 = "FT-12 handler and service trainer";
    const v_trainer = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$2, [v_root, _p$14]);
    const v_parts = _M0FP36vectie14moontown_2dweb6bridge6invoke(v_test_cell.val, [v_trainer, v_shell]);
    _M0FP36vectie14moontown_2dweb6bridge4call(v_parts, "push", [_M0FP36vectie14moontown_2dweb6bridge6invoke(v_at93000_dock.val, [v_root, v_trainer, v_shell]), _M0FP36vectie14moontown_2dweb6bridge6invoke(v_m4871_parallel_bench.val, [v_root, v_trainer, v_shell])]);
    return _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb18equipment__support8required(bindings, "makeInspection"), [v_root, v_shell, v_parts]);
  };
  v_build_cutaway.val = _p$12;
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "buildCutaway", _1: v_build_cutaway.val }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb34equipment__cutaway__test__cell__js10initialize({"Rend": townImport0, "geometry": townImport1["geometry"], "materials": townImport1["materials"], "point": townImport1["point"], "ease": townImport1["ease"], "lerp": townImport1["lerp"], "group": townImport1["group"], "block": townImport1["block"], "moving": townImport1["moving"], "drum": townImport1["drum"], "rim": townImport1["rim"], "conduit": townImport1["conduit"], "railPair": townImport1["railPair"], "motor": townImport1["motor"], "bench": townImport1["bench"], "glazing": townImport1["glazing"], "signalTower": townImport1["signalTower"], "emergencyStop": townImport1["emergencyStop"], "operatorScreen": townImport1["operatorScreen"], "vents": townImport1["vents"], "part": townImport1["part"], "makeInspection": townImport1["makeInspection"]});
export const buildCutaway = townModule["buildCutaway"];
