// Generated from src/ui/town-web/compact_web_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "acorn"
import * as townImport1 from "esbuild"
import * as townImport2 from "terser"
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
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGssE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGisE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGiRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGisE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGiRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
function _M0TPB8MutLocalGORPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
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
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol = (n) => Object.is(typeof n, "symbol");
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUiisEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUisEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUisEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUiRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP36vectie14moontown_2dweb17compact__web__mjs10UnitSource(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.code = param0;
  this.cells = param1;
  this.shared = param2;
  this.equipment = param3;
  this.field_keys = param4;
  this.field_values = param5;
  this.patches = param6;
  this.installers = param7;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPB4Iter4nextN6constrS164GUsRP319moonbit_2dcommunity7rabbita2js5ValueEE = 0;
var _M0MPB4Iter4nextN6constrS165GUsRP319moonbit_2dcommunity7rabbita2js5ValueEE = 0;
var _M0MPB4Iter4IterN6constrS174GUsRP319moonbit_2dcommunity7rabbita2js5ValueEE = 0;
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1011 = "batch_key";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1012 = "dispatch_add";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1013 = "dispatch_angle_to";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1014 = "dispatch_attach";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1015 = "dispatch_equals";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1016 = "dispatch_get_objects_by_property";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1017 = "dispatch_get_point_at";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1018 = "dispatch_get_style";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1019 = "dispatch_get_tangent_at";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1020 = "dispatch_get_world_quaternion";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1021 = "dispatch_length";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1022 = "dispatch_normalize";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1023 = "dispatch_set_z";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1024 = "dispatch_slerp";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1025 = "extrude";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1026 = "lathe";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1027 = "octahedron";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1028 = "plane";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1029 = "sphere";
var _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1030 = "tube";
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb17compact__web__mjs9argumentsN6recordS1163 = new _M0TPC16string10StringView("[", 0, 1);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs9argumentsN6recordS1164 = new _M0TPC16string10StringView("]", 0, 1);
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
var _M0FPB4seed = _M0FPB12random__seed();
var _M0MPC16string10StringView4findN6constrS300 = 0;
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource8defaultsN6recordS1139 = new _M0TPC16string10StringView("arg_", 0, 4);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource8defaultsN6recordS1140 = new _M0TPC16string10StringView("v_", 0, 2);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS1185 = new _M0TPC16string10StringView("_M0TP36vectie14moontown_2dweb", 0, 29);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS1186 = new _M0TPC16string10StringView("9HallState", 0, 10);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS1187 = new _M0TPC16string10StringView("9TourState", 0, 10);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1300 = new _M0TPC16string10StringView("_M0FP36vectie14moontown_2dweb6bridge", 0, 36);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1301 = new _M0TPC16string10StringView("_M0FP36vectie14moontown_2dweb18equipment__support", 0, 49);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1302 = new _M0TPC16string10StringView("8required", 0, 9);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6constrS1303 = "townImport0";
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1304 = new _M0TPC16string10StringView("\"Rend\": townImport0", 0, 19);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1305 = new _M0TPC16string10StringView("\"Rend\": townImport0", 0, 19);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1306 = new _M0TPC16string10StringView("[", 0, 1);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1307 = new _M0TPC16string10StringView("(Array)[\"from\"](", 0, 16);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1308 = new _M0TPC16string10StringView(")", 0, 1);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1309 = new _M0TPC16string10StringView(",", 0, 1);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literalN6recordS1166 = new _M0TPC16string10StringView("_M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE", 0, 58);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literalN6recordS1167 = new _M0TPC16string10StringView(",", 0, 1);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cellN6recordS1219 = new _M0TPC16string10StringView("_M0FP36vectie14moontown_2dweb17equipment__shapes", 0, 48);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cellN6recordS1220 = new _M0TPC16string10StringView("v_", 0, 2);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cellN6recordS1221 = new _M0TPC16string10StringView("v_", 0, 2);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cellN6recordS1222 = new _M0TPC16string10StringView("v_", 0, 2);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN6recordS1245 = new _M0TPC16string10StringView("item_", 0, 5);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7countedN6recordS1282 = new _M0TPC16string10StringView("first_", 0, 6);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6recordS1364 = new _M0TPC16string10StringView("\"", 0, 1);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6recordS1365 = new _M0TPC16string10StringView("_tmp$", 0, 5);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6recordS1366 = new _M0TPC16string10StringView("_tmp$", 0, 5);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6recordS1367 = new _M0TPC16string10StringView("_M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE", 0, 58);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6constrS1368 = 2;
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1342 = new _M0TPC16string10StringView("_M0FP36vectie14moontown_2dweb17equipment__shapes", 0, 48);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1343 = new _M0TPC16string10StringView("_M0FP36vectie14moontown_2dweb", 0, 29);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1344 = new _M0TPC16string10StringView("equipment__cutaway__", 0, 20);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1345 = new _M0TPC16string10StringView("__parts", 0, 7);
var _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1346 = new _M0TPC16string10StringView("install__", 0, 9);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs14pool__literalsN6recordS1053 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs16pool__propertiesN6recordS1095 = new _M0TPC16string10StringView(",", 0, 1);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1432 = new _M0TPC16string10StringView("// Generated from src/ui/town-web/", 0, 34);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1433 = new _M0TPC16string10StringView("// Generated from src/ui/town-web/equipment_", 0, 44);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1434 = new _M0TPC16string10StringView("// Generated from src/ui/town-web/equipment_rendering_js/", 0, 57);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1435 = new _M0TPC16string10StringView("_M0FP36vectie14moontown_2dweb17equipment__shapes", 0, 48);
var _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1436 = new _M0TPC16string10StringView("_State_0", 0, 8);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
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
function _M0MPB18UninitializedArray12unsafe__blitGUisEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGUisEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGUisEE(dst, dst_offset, src, src_offset, blit_len);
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
function _M0MPB18UninitializedArray23make__and__blit_2einnerGUisEE(src, allocate_len, len, src_offset, dst_offset) {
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
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGUisEE(src, allocate_len, src_offset, dst_offset, len);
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
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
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
function _M0MPB4Iter4nextGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS165GUsRP319moonbit_2dcommunity7rabbita2js5ValueEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS164GUsRP319moonbit_2dcommunity7rabbita2js5ValueEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS174GUsRP319moonbit_2dcommunity7rabbita2js5ValueEE;
  }
  return new _M0TPB4IterGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(f, size_hint$2);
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
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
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
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS300;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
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
function _M0MPC15array5Array8capacityGUisEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGUisEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUisEE(old_buf, new_capacity, copy_len, 0, 0);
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
function _M0MPC15array5Array7reallocGUisEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGUisEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGUisEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_cap);
}
function _M0MPC15array5Array4pushGUisEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGUisEE(self, self.len + 1 | 0);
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
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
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
function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
  return new _M0TPB5ArrayGsE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0IPC16option6OptionPB2Eq5equalGiE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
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
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGssE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGssE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGisE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGisE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGiRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGiRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGisE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGssE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGisE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGssE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGisE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGisE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGisE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGssE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGssE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGisE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGisE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGisE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGisE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGssE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGssE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGisE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGisE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGisE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGisE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGisE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGisE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGisE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGisE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGisE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGisE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGiRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGiRP319moonbit_2dcommunity7rabbita2js5ValueE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGssE(self, key, value) {
  _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGisE(self, key, value) {
  _M0MPB3Map15set__with__hashGisE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MPB3Map15set__with__hashGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3MapGssE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGssE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGisE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGisE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGisE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGiRP319moonbit_2dcommunity7rabbita2js5ValueE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGiRP319moonbit_2dcommunity7rabbita2js5ValueE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGiRP319moonbit_2dcommunity7rabbita2js5ValueE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGisE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_entry.value);
      }
      if (i > _entry.psl) {
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_entry.value);
      }
      if (i > _entry.psl) {
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map2atGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      $panic();
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i <= _entry.psl) {
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      } else {
        $panic();
      }
    }
    continue;
  }
}
function _M0MPB3Map2atGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      $panic();
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i <= _entry.psl) {
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      } else {
        $panic();
      }
    }
    continue;
  }
}
function _M0MPB3Map8containsGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4iterGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRP319moonbit_2dcommunity7rabbita2js5ValueEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return _M0MPB3Map4iterGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
}
function _M0MPB5Iter24nextGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return _M0MPB4Iter4nextGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(self);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC15array5Array3getGsE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? self.buf[index] : undefined;
}
function _M0IPC15array5ArrayPB2Eq5equalGsE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        if (self.buf[i] === other.buf[i]) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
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
function _M0FP36vectie14moontown_2dweb6bridge4kind(item) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string(item) ? "string" : _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool(item) ? "boolean" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number(item) ? "number" : _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? "undefined" : _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__symbol(item) ? "symbol" : _M0FP36vectie14moontown_2dweb6bridge7present(_M0FP36vectie14moontown_2dweb6bridge3get(item, "call")) ? "function" : "object";
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapter(tag) {
  switch (tag) {
    case "10batch__key": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1011;
    }
    case "13dispatch__add": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1012;
    }
    case "19dispatch__angle__to": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1013;
    }
    case "16dispatch__attach": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1014;
    }
    case "16dispatch__equals": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1015;
    }
    case "36dispatch__get__objects__by__property": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1016;
    }
    case "24dispatch__get__point__at": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1017;
    }
    case "20dispatch__get__style": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1018;
    }
    case "26dispatch__get__tangent__at": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1019;
    }
    case "32dispatch__get__world__quaternion": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1020;
    }
    case "16dispatch__length": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1021;
    }
    case "19dispatch__normalize": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1022;
    }
    case "16dispatch__set__z": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1023;
    }
    case "15dispatch__slerp": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1024;
    }
    case "7extrude": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1025;
    }
    case "5lathe": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1026;
    }
    case "10octahedron": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1027;
    }
    case "5plane": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1028;
    }
    case "6sphere": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1029;
    }
    case "4tube": {
      return _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapterN6constrS1030;
    }
    default: {
      return undefined;
    }
  }
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, key) {
  return _M0FP36vectie14moontown_2dweb6bridge3get(node, key);
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, key) {
  return _M0MPC16double6Double7to__int(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, key)));
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node) {
  return _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "type"));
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
function _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(node) {
  return _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "name"));
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs14pool__literalsN5visitS1052(_env, node, parent) {
  const counts = _env._2;
  const code = _env._1;
  const positions = _env._0;
  const type_ = _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node);
  const text = type_ === "Literal" && (_M0FP36vectie14moontown_2dweb6bridge4kind(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "value")) === "string" && _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["ArrayExpression", "ConditionalExpression", "CallExpression", "AssignmentExpression", "VariableDeclarator", "BinaryExpression", "NewExpression", "ReturnStatement"], 8), parent));
  const math = type_ === "MemberExpression" && (!_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "computed")) && _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "object")) === "Math");
  if (text || math) {
    const start = _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, "start");
    const end = _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, "end");
    if ((end - start | 0) >= 5) {
      const source = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(code, start, end));
      _M0MPB3Map3setGsiE(counts, source, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(counts, source), 0) + 1 | 0);
      _M0MPC15array5Array4pushGUisEE(positions, { _0: start, _1: end, _2: source });
      return;
    } else {
      return;
    }
  } else {
    const _bind = _M0FP36vectie14moontown_2dweb17compact__web__mjs5nodes(node);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const child = _bind$3[_];
        _M0FP36vectie14moontown_2dweb17compact__web__mjs14pool__literalsN5visitS1052(_env, child, type_);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs14pool__literals(code, parse) {
  const _p = "module";
  const _tmp = { _0: "sourceType", _1: _p };
  const _p$2 = "latest";
  const tree = _M0FP36vectie14moontown_2dweb6bridge6invoke(parse, [code, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "ecmaVersion", _1: _p$2 }], 2))]);
  const _bind = [];
  const counts = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const positions = new _M0TPB5ArrayGUiisEE([], 0);
  const _env = { _0: positions, _1: code, _2: counts };
  _M0FP36vectie14moontown_2dweb17compact__web__mjs14pool__literalsN5visitS1052(_env, tree, "");
  const _bind$2 = [];
  const names = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$2, 0, 0), undefined);
  const declarations = new _M0TPB5ArrayGsE([], 0);
  const output = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let offset = 0;
  const _bind$3 = positions.len;
  const _bind$4 = positions.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _start = _foreach_element._0;
      const _end = _foreach_element._1;
      const _source = _foreach_element._2;
      const uses = _M0MPB3Map2atGsiE(counts, _source);
      if (uses >= 7 && (Math.imul(_source.length - 2 | 0, uses - 1 | 0) | 0) > 6) {
        if (!_M0MPB3Map8containsGssE(names, _source)) {
          const id = `__town_constant_${_M0MPC13int3Int18to__string_2einner(names.size, 10)}`;
          _M0MPC15array5Array4pushGUisEE(declarations, `${id}=${_source}`);
          _M0MPB3Map3setGssE(names, _source, id);
        }
        const _p$3 = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(code, offset, _start));
        output.val = `${output.val}${_p$3}`;
        const _p$4 = _M0MPB3Map2atGssE(names, _source);
        output.val = `${output.val}${_p$4}`;
        offset = _end;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (declarations.len === 0) {
    return code;
  }
  const _p$3 = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(code, offset, undefined));
  output.val = `${output.val}${_p$3}`;
  return `var ${_M0MPC15array5Array4joinGsE(declarations, _M0FP36vectie14moontown_2dweb17compact__web__mjs14pool__literalsN6recordS1053)};${output.val}`;
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs16pool__propertiesN5visitS1094(_env, node) {
  const offsets = _env._2;
  const code = _env._1;
  const counts = _env._0;
  const _bind = _M0FP36vectie14moontown_2dweb17compact__web__mjs5nodes(node);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const child = _bind$3[_];
      _M0FP36vectie14moontown_2dweb17compact__web__mjs16pool__propertiesN5visitS1094(_env, child);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node) === "MemberExpression" && (!_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "computed")) && !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "optional")))) {
    const property = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "property");
    const name = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(property);
    if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(property) === "Identifier" && name.length > 4) {
      const start = _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(property, "start") - 1 | 0;
      if ((start >>> 0 < code.length ? code.charCodeAt(start) : $oob()) === 46) {
        _M0MPC15array5Array4pushGUisEE(offsets, { _0: start, _1: name });
        _M0MPB3Map3setGsiE(counts, name, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(counts, name), 0) + 1 | 0);
        return;
      } else {
        return;
      }
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs16pool__properties(code, parse) {
  const _p = "module";
  const _tmp = { _0: "sourceType", _1: _p };
  const _p$2 = "latest";
  const tree = _M0FP36vectie14moontown_2dweb6bridge6invoke(parse, [code, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp, { _0: "ecmaVersion", _1: _p$2 }], 2))]);
  const _bind = [];
  const counts = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const offsets = new _M0TPB5ArrayGUisEE([], 0);
  const _env = { _0: counts, _1: code, _2: offsets };
  _M0FP36vectie14moontown_2dweb17compact__web__mjs16pool__propertiesN5visitS1094(_env, tree);
  const _bind$2 = [];
  const names = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$2, 0, 0), undefined);
  const declarations = new _M0TPB5ArrayGsE([], 0);
  let _tmp$2 = offsets.len - 1 | 0;
  while (true) {
    const i = _tmp$2;
    if (i >= 0) {
      if (i < 0 || i >= offsets.len) {
        $panic();
      }
      const _bind$3 = offsets.buf[i];
      const _name = _bind$3._1;
      if (!_M0MPB3Map8containsGssE(names, _name) && (Math.imul(_name.length - 4 | 0, _M0MPB3Map2atGsiE(counts, _name)) | 0) > 28) {
        const variable = `__prop_${_name}`;
        _M0MPB3Map3setGssE(names, _name, variable);
        _M0MPC15array5Array4pushGUisEE(declarations, `${variable}=\"${_name}\"`);
      }
      _tmp$2 = i - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (names.size === 0) {
    return code;
  }
  const output = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$3 = `var ${_M0MPC15array5Array4joinGsE(declarations, _M0FP36vectie14moontown_2dweb17compact__web__mjs16pool__propertiesN6recordS1095)};`;
  output.val = `${output.val}${_p$3}`;
  let cursor = 0;
  const _bind$3 = offsets.len;
  const _bind$4 = offsets.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _start = _foreach_element._0;
      const _name = _foreach_element._1;
      const _bind$5 = _M0MPB3Map3getGssE(names, _name);
      if (_bind$5 === undefined) {
      } else {
        const _Some = _bind$5;
        const _variable = _Some;
        const _p$4 = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(code, cursor, _start));
        output.val = `${output.val}${_p$4}`;
        const _p$5 = `[${_variable}]`;
        output.val = `${output.val}${_p$5}`;
        cursor = (_start + 1 | 0) + _name.length | 0;
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$4 = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(code, cursor, undefined));
  output.val = `${output.val}${_p$4}`;
  return output.val;
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, node) {
  return _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(self.code, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, "start"), _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node, "end")));
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource8defaults(self, fn_) {
  const body = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(fn_, "body");
  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(body) === "BlockStatement") {
    const parameters = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(fn_, "params"));
    const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(body, "body"));
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const stmt = _bind$3[_];
        _L: {
          if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(stmt) === "VariableDeclaration") {
            const decl = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(stmt, "declarations"), "0");
            const init = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(decl, "init");
            if (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(init, "callee")) === "_M0FP36vectie14moontown_2dweb6bridge9defaulted") {
              const args = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(init, "arguments");
              const key = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(args, "0"));
              const name = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(decl, "id"));
              const value = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(args, "1"), "body");
              if (_M0MPC16string6String11has__prefix(key, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource8defaultsN6recordS1139) && (_M0MPC16string6String11has__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource8defaultsN6recordS1140) && _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(value) === "Literal")) {
                const _bind$4 = parameters.len;
                const _bind$5 = parameters.buf;
                let _tmp$2 = 0;
                while (true) {
                  const _$2 = _tmp$2;
                  if (_$2 < _bind$4) {
                    const p = _bind$5[_$2];
                    if (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(p) === key) {
                      _M0MPB3Map3setGisE(self.patches, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(p, "start"), `${name}=${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, value)}`);
                      _M0MPB3Map3setGisE(self.patches, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(stmt, "start"), "");
                    }
                    _tmp$2 = _$2 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          } else {
            return;
          }
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    return;
  }
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs9arguments(text) {
  return _M0MPC16string6String11has__prefix(text, _M0FP36vectie14moontown_2dweb17compact__web__mjs9argumentsN6recordS1163) && _M0MPC16string6String11has__suffix(text, _M0FP36vectie14moontown_2dweb17compact__web__mjs9argumentsN6recordS1164) ? _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(text, 1, text.length - 1 | 0)) : `...${text}`;
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literal(self, node) {
  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node) === "NewExpression" && _M0MPC16string6String11has__prefix(_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "callee")), _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literalN6recordS1166)) {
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
          _L: {
            if (self.equipment && _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(field) === "Identifier") {
              const binding = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(field);
              const _bind$4 = _M0MPB3Map3getGisE(self.field_keys, _M0MPC16double6Double7to__int(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(field, "start"))));
              if (_bind$4 === undefined) {
                _M0MPC15array5Array4pushGUisEE(fields, `[${binding}._0]:${binding}._1`);
              } else {
                const _Some = _bind$4;
                const _key = _Some;
                _M0MPC15array5Array4pushGUisEE(fields, `${_key}:${binding}`);
              }
              break _L;
            }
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
                  _M0MPC15array5Array4pushGUisEE(fields, `${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, key)}:${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(pair, "1"), "value"))}`);
                } else {
                  return undefined;
                }
              } else {
                return undefined;
              }
            } else {
              return undefined;
            }
            break _L;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return `({${_M0MPC15array5Array4joinGsE(fields, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7literalN6recordS1167)}})`;
    } else {
      return undefined;
    }
  } else {
    return undefined;
  }
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, node) {
  let _tmp = node;
  while (true) {
    const node$2 = _tmp;
    if (self.equipment) {
      const _bind = _M0MPB3Map3getGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self.field_values, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node$2, "start"));
      if (_bind.$tag === 1) {
        const _Some = _bind;
        const _value = _Some._0;
        _tmp = _value;
        continue;
      }
      const _bind$2 = _M0MPB3Map3getGisE(self.patches, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node$2, "start"));
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _code = _Some;
        return _code;
      }
      const _bind$3 = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cell(self, node$2);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _code = _Some;
        return _code;
      }
    }
    if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node$2) === "NewExpression") {
      const ctor = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node$2, "callee"));
      let _tmp$2;
      if (_M0MPC16string6String11has__prefix(ctor, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS1185)) {
        let _tmp$3;
        if (_M0MPC16string6String11has__suffix(ctor, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS1186) || _M0MPC16string6String11has__suffix(ctor, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewriteN6recordS1187)) {
          const _p = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node$2, "arguments"));
          let _tmp$4;
          let _p$2;
          _L: {
            _L$2: {
              const _p$3 = _p.len;
              const _p$4 = _p.buf;
              let _tmp$5 = 0;
              while (true) {
                const _p$5 = _tmp$5;
                if (_p$5 < _p$3) {
                  const _p$6 = _p$4[_p$5];
                  if (!(_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_p$6) === "_M0FP36vectie14moontown_2dweb6bridge7missing")) {
                    _p$2 = false;
                    break _L$2;
                  }
                  _tmp$5 = _p$5 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$4 = true;
              break _L;
            }
            _tmp$4 = _p$2;
          }
          _tmp$3 = _tmp$4;
        } else {
          _tmp$3 = false;
        }
        _tmp$2 = _tmp$3;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        return "({})";
      }
    }
    const children = _M0FP36vectie14moontown_2dweb17compact__web__mjs5nodes(node$2);
    const output = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const parts = new _M0TPB5ArrayGsE([], 0);
    let cursor = _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node$2, "start");
    const _bind = children.len;
    const _bind$2 = children.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind) {
        const item = _bind$2[_];
        _L: {
          const start = _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(item, "start");
          if (start < cursor) {
            break _L;
          }
          const raw = self.equipment && ((_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node$2) === "BinaryExpression" || _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node$2) === "UnaryExpression") && (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["-", "*", "/", "%", "**"], 5), _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node$2, "operator"))) && _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(item, "callee")) === "_M0FP36vectie14moontown_2dweb6bridge6number")) ? `(${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(item, "arguments"), "0"))})` : _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, item);
          const next = _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["ConditionalExpression", "LogicalExpression", "AssignmentExpression", "BinaryExpression", "SequenceExpression"], 5), _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(item)) && _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node$2) === "CallExpression" ? `(${raw})` : raw;
          const _p = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(self.code, cursor, start));
          output.val = `${output.val}${_p}`;
          output.val = `${output.val}${next}`;
          if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node$2) === "CallExpression") {
            _M0MPC15array5Array4pushGUisEE(parts, next);
          }
          cursor = _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(item, "end");
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node$2) === "CallExpression") {
      const _bind$3 = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specialize(self, node$2, parts);
      if (_bind$3 === undefined) {
      } else {
        const _Some = _bind$3;
        const _value = _Some;
        return _value;
      }
    }
    const _p = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(self.code, cursor, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(node$2, "end")));
    output.val = `${output.val}${_p}`;
    return output.val;
  }
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cell(self, node) {
  const _bind = _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node);
  switch (_bind) {
    case "Identifier": {
      if (self.shared) {
        const _bind$2 = _M0MPC16string6String13strip__prefix(_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(node), _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cellN6recordS1219);
        if (_bind$2 === undefined) {
        } else {
          const _Some = _bind$2;
          const _tag = _Some;
          const _bind$3 = _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapter(_M0MPC16string10StringView9to__owned(_tag));
          if (_bind$3 === undefined) {
          } else {
            const _Some$2 = _bind$3;
            const _adapter_name = _Some$2;
            return `equipmentRenderer.${_adapter_name}`;
          }
        }
      }
      break;
    }
    case "ArrowFunctionExpression": {
      _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource8defaults(self, node);
      break;
    }
    case "MemberExpression": {
      const receiver = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "object");
      if (self.cells && (_M0MPC16string6String11has__prefix(_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(receiver), _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cellN6recordS1220) && (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "property")) === "val" && !_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "computed"))))) {
        return _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(receiver);
      }
      break;
    }
    case "VariableDeclaration": {
      const decl = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "declarations"), "0");
      const init = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(decl, "init");
      const name = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(decl, "id"));
      if (self.cells && (_M0MPC16string6String11has__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cellN6recordS1221) && _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(init, "callee")) === "_M0TPB8MutLocalGRP319moonbit_2dcommunity7rabbita2js5ValueE")) {
        return `let ${name}=${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(init, "arguments"), "0"))};`;
      }
      if (self.cells && (_M0MPC16string6String11has__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource13special__cellN6recordS1222) && (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(init, "callee")) === "_M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE" && _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(init, "arguments"), "0")) === "_M0FP36vectie14moontown_2dweb6bridge7missing"))) {
        return `let ${name};`;
      }
      break;
    }
    case "BlockStatement": {
      _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loops(self, node);
      break;
    }
    case "ExpressionStatement": {
      const call = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "expression");
      const _bind$2 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self.installers, _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(call, "callee")));
      if (_bind$2.$tag === 1) {
        const _Some = _bind$2;
        const _fn_ = _Some._0;
        const _p = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(call, "arguments"));
        const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
        const _p$3 = _p.len;
        const _p$4 = _p.buf;
        let _tmp = 0;
        while (true) {
          const _p$5 = _tmp;
          if (_p$5 < _p$3) {
            const _p$6 = _p$4[_p$5];
            const _p$7 = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_p$6);
            _p$2.buf[_p$5] = _p$7;
            _tmp = _p$5 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const args = _p$2;
        const _p$5 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_fn_, "params"));
        const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p$5.len);
        const _p$7 = _p$5.len;
        const _p$8 = _p$5.buf;
        let _tmp$2 = 0;
        while (true) {
          const _p$9 = _tmp$2;
          if (_p$9 < _p$7) {
            const _p$10 = _p$8[_p$9];
            const _p$11 = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_p$10);
            _p$6.buf[_p$9] = _p$11;
            _tmp$2 = _p$9 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const params = _p$6;
        if (_M0IPC15array5ArrayPB2Eq5equalGsE(args, params)) {
          return _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_fn_, "body"));
        } else {
          $panic("Equipment installer parameters changed");
        }
      }
      break;
    }
  }
  return undefined;
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN11declarationS1242(n) {
  return _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(n, "declarations"), "0");
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(n) {
  return _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN11declarationS1242(n), "id"));
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4initS1244(n) {
  return _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN11declarationS1242(n), "init");
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loops(self, block) {
  const body = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(block, "body"));
  _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7counted(self, body);
  const _bind = body.len - 4 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      _L: {
        if (i < 0 || i >= body.len) {
          $panic();
        }
        const first = body.buf[i];
        const collect = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4initS1244(first);
        if (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(collect, "callee")) === "_M0FP36vectie14moontown_2dweb6bridge7entries") {
          const _bind$2 = i + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= body.len) {
            $panic();
          }
          const size = body.buf[_bind$2];
          const _bind$3 = i + 2 | 0;
          if (_bind$3 < 0 || _bind$3 >= body.len) {
            $panic();
          }
          const store = body.buf[_bind$3];
          const _bind$4 = i + 3 | 0;
          if (_bind$4 < 0 || _bind$4 >= body.len) {
            $panic();
          }
          const cursor = body.buf[_bind$4];
          const _bind$5 = i + 4 | 0;
          if (_bind$5 < 0 || _bind$5 >= body.len) {
            $panic();
          }
          const loop_ = body.buf[_bind$5];
          if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(loop_) === "WhileStatement" && (_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(loop_, "test")) === "true" && (_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4initS1244(size)) === `${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(first)}.len` && (_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4initS1244(store)) === `${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(first)}.buf` && _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4initS1244(cursor)) === "0")))) {
            const statements = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(loop_, "body"), "body"));
            if (statements.len === 2) {
              if (0 >= statements.len) {
                $panic();
              }
              const counter = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(statements.buf[0]);
              if (1 >= statements.len) {
                $panic();
              }
              const branch = statements.buf[1];
              let _tmp$2;
              if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(branch) === "IfStatement") {
                let _tmp$3;
                if (0 >= statements.len) {
                  $panic();
                }
                if (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4initS1244(statements.buf[0])) === _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(cursor)) {
                  _tmp$3 = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(branch, "test")) === `${counter} < ${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(size)}`;
                } else {
                  _tmp$3 = false;
                }
                _tmp$2 = _tmp$3;
              } else {
                _tmp$2 = false;
              }
              if (_tmp$2) {
                const yes = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(branch, "consequent"), "body"));
                const no = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(branch, "alternate"), "body"));
                const count = yes.len;
                let _tmp$3;
                if (count >= 3) {
                  let _tmp$4;
                  if (no.len === 1) {
                    let _tmp$5;
                    if (0 >= no.len) {
                      $panic();
                    }
                    if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(no.buf[0]) === "BreakStatement") {
                      let _tmp$6;
                      if (0 >= yes.len) {
                        $panic();
                      }
                      if (_M0MPC16string6String11has__prefix(_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(yes.buf[0]), _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN6recordS1245)) {
                        let _tmp$7;
                        if (0 >= yes.len) {
                          $panic();
                        }
                        if (_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4initS1244(yes.buf[0])) === `${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(store)}[${counter}]`) {
                          let _tmp$8;
                          const _bind$6 = count - 2 | 0;
                          if (_bind$6 < 0 || _bind$6 >= yes.len) {
                            $panic();
                          }
                          if (_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, yes.buf[_bind$6]) === `${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(cursor)} = ${counter} + 1 | 0;`) {
                            const _bind$7 = count - 1 | 0;
                            if (_bind$7 < 0 || _bind$7 >= yes.len) {
                              $panic();
                            }
                            _tmp$8 = _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(yes.buf[_bind$7]) === "ContinueStatement";
                          } else {
                            _tmp$8 = false;
                          }
                          _tmp$7 = _tmp$8;
                        } else {
                          _tmp$7 = false;
                        }
                        _tmp$6 = _tmp$7;
                      } else {
                        _tmp$6 = false;
                      }
                      _tmp$5 = _tmp$6;
                    } else {
                      _tmp$5 = false;
                    }
                    _tmp$4 = _tmp$5;
                  } else {
                    _tmp$4 = false;
                  }
                  _tmp$3 = _tmp$4;
                } else {
                  _tmp$3 = false;
                }
                if (_tmp$3) {
                  _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loops(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(branch, "consequent"));
                  const code = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  if (0 >= yes.len) {
                    $panic();
                  }
                  const _p = `for (const ${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource11scan__loopsN4nameS1243(yes.buf[0])} of (${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(collect, "arguments"), "0"))})) {`;
                  code.val = `${code.val}${_p}`;
                  const _bind$6 = count - 2 | 0;
                  let _tmp$4 = 1;
                  while (true) {
                    const j = _tmp$4;
                    if (j < _bind$6) {
                      if (j < 0 || j >= yes.len) {
                        $panic();
                      }
                      const _p$2 = `${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, yes.buf[j])}\n`;
                      code.val = `${code.val}${_p$2}`;
                      _tmp$4 = j + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  const _p$2 = "}";
                  code.val = `${code.val}${_p$2}`;
                  _M0MPB3Map3setGisE(self.patches, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(first, "start"), code.val);
                  let _tmp$5 = 1;
                  let _tmp$6 = true;
                  while (true) {
                    const j = _tmp$5;
                    const _more = _tmp$6;
                    if (_more) {
                      const _tmp$7 = self.patches;
                      const _bind$7 = i + j | 0;
                      if (_bind$7 < 0 || _bind$7 >= body.len) {
                        $panic();
                      }
                      _M0MPB3Map3setGisE(_tmp$7, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(body.buf[_bind$7], "start"), "");
                      _tmp$5 = j + 1 | 0;
                      _tmp$6 = j < 4;
                      continue;
                    } else {
                      break;
                    }
                  }
                } else {
                  break _L;
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          } else {
            break _L;
          }
        } else {
          break _L;
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7counted(self, body) {
  const _bind = body.len;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      _L: {
        if (i < 0 || i >= body.len) {
          $panic();
        }
        const loop_ = body.buf[i];
        if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(loop_) === "WhileStatement" && _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(loop_, "test")) === "true") {
          const _bind$2 = i - 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= body.len) {
            $panic();
          }
          const declaration = body.buf[_bind$2];
          const first = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(declaration, "declarations"), "0");
          const name = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(first, "id"));
          if (_M0MPC16string6String11has__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7countedN6recordS1282) && _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(first, "init")) === "true") {
            const statements = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(loop_, "body"), "body"));
            if (statements.len > 2) {
              if (0 >= statements.len) {
                $panic();
              }
              const branch = statements.buf[0];
              if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(branch) === "IfStatement" && _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(branch, "test")) === name) {
                const begin = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(branch, "consequent"), "body"));
                const advance = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(branch, "alternate"), "body"));
                let _tmp$2;
                if (begin.len === 1) {
                  let _tmp$3;
                  if (0 >= begin.len) {
                    $panic();
                  }
                  if (_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, begin.buf[0]) === `${name} = false;`) {
                    _tmp$3 = advance.len === 2;
                  } else {
                    _tmp$3 = false;
                  }
                  _tmp$2 = _tmp$3;
                } else {
                  _tmp$2 = false;
                }
                if (_tmp$2) {
                  if (0 >= advance.len) {
                    $panic();
                  }
                  const step = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(advance.buf[0], "expression");
                  let _tmp$3;
                  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(step) === "AssignmentExpression") {
                    const _tmp$4 = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(step, "left"));
                    if (1 >= advance.len) {
                      $panic();
                    }
                    _tmp$3 = _tmp$4 === _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(advance.buf[1], "expression"));
                  } else {
                    _tmp$3 = false;
                  }
                  if (_tmp$3) {
                    _M0MPB3Map3setGisE(self.patches, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(declaration, "start"), "");
                    _M0MPB3Map3setGisE(self.patches, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(branch, "start"), "");
                    const result = `for (;;${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, step)}) ${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(loop_, "body"))}`;
                    _M0MPB3Map3setGisE(self.patches, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(loop_, "start"), result);
                  } else {
                    break _L;
                  }
                } else {
                  break _L;
                }
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          } else {
            break _L;
          }
        } else {
          break _L;
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specialize(self, node, parts) {
  const name = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "callee"));
  const _bind = _M0MPC16string6String13strip__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1300);
  let tag;
  if (_bind === undefined) {
    tag = _M0MPC16string6String13strip__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1301);
  } else {
    const _Some = _bind;
    tag = _Some;
  }
  if (tag === undefined) {
    return undefined;
  } else {
    const _Some = tag;
    const _op = _Some;
    const args = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "arguments");
    const first = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(args, "0");
    const second = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(args, "1");
    const a = _M0MPC16option6Option10unwrap__orGsE(_M0MPC15array5Array3getGsE(parts, 1), "");
    const b = _M0MPC16option6Option10unwrap__orGsE(_M0MPC15array5Array3getGsE(parts, 2), "");
    const c = _M0MPC16option6Option10unwrap__orGsE(_M0MPC15array5Array3getGsE(parts, 3), "");
    if (self.equipment) {
      _L: {
        _L$2: {
          _L$3: {
            _L$4: {
              const _bind$2 = _M0MPC16string10StringView9to__owned(_op);
              switch (_bind$2) {
                case "3get": {
                  if (a === "bindings" && (b === "\"Rend\"" && _M0MPC16string6String8contains(self.code, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1304))) {
                    break _L$4;
                  } else {
                    break _L$2;
                  }
                }
                case "8required": {
                  if (a === "bindings" && (b === "\"Rend\"" && _M0MPC16string6String8contains(self.code, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1305))) {
                    break _L$4;
                  } else {
                    break _L$2;
                  }
                }
                case "7protect": {
                  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(first) === "ArrowFunctionExpression" && _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(second) === "ArrowFunctionExpression") {
                    return `(()=>{try{(${a})()}catch(cause){(${b})(cause)}})()`;
                  }
                  break;
                }
                case "4kind": {
                  return `(typeof ${a})`;
                }
                case "6spread": {
                  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(first) === "ArrayExpression") {
                    const pieces = new _M0TPB5ArrayGsE([], 0);
                    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(first, "elements"));
                    const _bind$4 = _bind$3.len;
                    const _bind$5 = _bind$3.buf;
                    let _tmp = 0;
                    while (true) {
                      const _ = _tmp;
                      if (_ < _bind$4) {
                        const chunk = _bind$5[_];
                        const expr = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, chunk);
                        if (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(chunk, "callee")) === "_M0FP36vectie14moontown_2dweb6bridge4list" && _M0MPC16string6String11has__prefix(expr, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1306)) {
                          const _p = "[]";
                          if (!(expr === _p)) {
                            _M0MPC15array5Array4pushGUisEE(pieces, _M0FP36vectie14moontown_2dweb17compact__web__mjs9arguments(expr));
                          }
                        } else {
                          if (_M0MPC16string6String11has__prefix(expr, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1307) && _M0MPC16string6String11has__suffix(expr, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1308)) {
                            _M0MPC15array5Array4pushGUisEE(pieces, `...(${_M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(expr, 16, expr.length - 1 | 0))})`);
                          } else {
                            _M0MPC15array5Array4pushGUisEE(pieces, `...(${expr})`);
                          }
                        }
                        _tmp = _ + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    return `[${_M0MPC15array5Array4joinGsE(pieces, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1309)}]`;
                  }
                  break;
                }
                case "9defaulted": {
                  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(first) === "Identifier") {
                    return `(${a}===void 0?(${b})():${a})`;
                  }
                  break;
                }
                case "4text": {
                  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(first) === "Literal") {
                    const _tmp = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
                    const _p = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(first, "value"));
                    return _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge4call(_tmp, "stringify", [_p]));
                  }
                  break;
                }
              }
              break _L$3;
            }
            return _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6constrS1303;
          }
          break _L;
        }
        const key = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(second, "callee")) === "_M0FP36vectie14moontown_2dweb6bridge4text" ? _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(self, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(second, "arguments"), "0")) : b;
        const access = _M0IPC16string10StringViewPB2Eq5equal(_op, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource10specializeN6recordS1302) || (a === "Math" || (a === "townImport0" || a === "bindings")) ? "[" : "?.[";
        return `(${a}${access}${key}])`;
      }
    }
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
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepare(self, tree) {
  const _bind = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(tree, "body"));
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const statement = _bind$3[_];
      _L: {
        const _p = _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(statement);
        const _p$2 = "FunctionDeclaration";
        if (!(_p === _p$2)) {
          break _L;
        }
        const name = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(statement, "id"));
        if (self.shared) {
          const _bind$4 = _M0MPC16string6String13strip__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1342);
          if (_bind$4 === undefined) {
          } else {
            const _Some = _bind$4;
            const _tag = _Some;
            const _bind$5 = _M0FP36vectie14moontown_2dweb17compact__web__mjs7adapter(_M0MPC16string10StringView9to__owned(_tag));
            if (_bind$5 === undefined) {
            } else {
              _M0MPB3Map3setGisE(self.patches, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(statement, "start"), "");
            }
          }
        }
        if (_M0MPC16string6String11has__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1343) && (_M0MPC16string6String8contains(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1344) && (_M0MPC16string6String11has__suffix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1345) && _M0MPC16string6String8contains(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepareN6recordS1346)))) {
          _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self.installers, name, statement);
          _M0MPB3Map3setGisE(self.patches, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(statement, "start"), "");
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN3keyS1361(self, pair) {
  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(pair) === "ObjectExpression") {
    const props = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(pair, "properties");
    if (_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(props, "length")) === 2 && (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(props, "0"), "key")) === "_0" && _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(props, "1"), "key")) === "_1")) {
      const name = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(props, "0"), "value");
      let _tmp;
      if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(name) === "Literal") {
        let _tmp$2;
        if (_M0MPC16string6String11has__prefix(_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, name), _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6recordS1364)) {
          const _p = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(name, "value"));
          const _p$2 = "__proto__";
          _tmp$2 = !(_p === _p$2);
        } else {
          _tmp$2 = false;
        }
        _tmp = _tmp$2;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(name);
      } else {
        return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
      }
    } else {
      return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
    }
  } else {
    return _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
  }
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN5visitS1362(_env, node) {
  const counts = _env._4;
  const self = _env._3;
  const uses = _env._2;
  const self$2 = _env._1;
  const declarations = _env._0;
  const _bind = _M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(node);
  switch (_bind) {
    case "BlockStatement": {
      _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN4scanS1363(self$2, node);
      return undefined;
    }
    case "Identifier": {
      const name = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(node);
      if (_M0MPC16string6String11has__prefix(name, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6recordS1365)) {
        _M0MPB3Map3setGsiE(counts, name, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGsiE(counts, name), 0) + 1 | 0);
      }
      break;
    }
    case "VariableDeclarator": {
      const name$2 = _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "id"));
      const init = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "init");
      if (_M0MPC16string6String11has__prefix(name$2, _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6recordS1366)) {
        const _bind$2 = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN3keyS1361(self, init);
        if (_bind$2.$tag === 1) {
          _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(declarations, name$2, init);
        }
      }
      break;
    }
    case "CallExpression": {
      if (_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "callee")) === "_M0FP36vectie14moontown_2dweb6bridge6object") {
        const arg = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(node, "arguments"), "0");
        if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(arg) === "NewExpression" && _M0MPC16string6String11has__prefix(_M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(arg, "callee")), _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6recordS1367)) {
          const items = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(arg, "arguments"), "0");
          if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(items) === "ArrayExpression") {
            const entries = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(items, "elements"));
            let _tmp;
            let _p;
            _L: {
              _L$2: {
                const _p$2 = entries.len;
                const _p$3 = entries.buf;
                let _tmp$2 = 0;
                while (true) {
                  const _p$4 = _tmp$2;
                  if (_p$4 < _p$2) {
                    const _p$5 = _p$3[_p$4];
                    let _tmp$3;
                    if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(_p$5) === "Identifier") {
                      _tmp$3 = true;
                    } else {
                      const _p$6 = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN3keyS1361(self, _p$5);
                      let _tmp$4;
                      if (_p$6.$tag === 1) {
                        _tmp$4 = true;
                      } else {
                        _tmp$4 = false;
                      }
                      _tmp$3 = _tmp$4;
                    }
                    if (!_tmp$3) {
                      _p = false;
                      break _L$2;
                    }
                    _tmp$2 = _p$4 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _tmp = true;
                break _L;
              }
              _tmp = _p;
            }
            if (_tmp) {
              const _bind$2 = entries.len;
              const _bind$3 = entries.buf;
              let _tmp$2 = 0;
              while (true) {
                const _ = _tmp$2;
                if (_ < _bind$2) {
                  const v = _bind$3[_];
                  if (_M0FP36vectie14moontown_2dweb17compact__web__mjs4kind(v) === "Identifier") {
                    _M0MPB3Map3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(uses, _M0FP36vectie14moontown_2dweb17compact__web__mjs6symbol(v), v);
                  }
                  _tmp$2 = _ + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
          }
        }
      }
      break;
    }
  }
  const _bind$2 = _M0FP36vectie14moontown_2dweb17compact__web__mjs5nodes(node);
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const child = _bind$4[_];
      _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN5visitS1362(_env, child);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN4scanS1363(self, block) {
  const _bind = [];
  const declarations = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const counts = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$2, 0, 0), undefined);
  const _bind$3 = [];
  const uses = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind$3, 0, 0), undefined);
  const _env = { _0: declarations, _1: self, _2: uses, _3: self, _4: counts };
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7entries(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(block, "body"));
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$5) {
      const statement = _bind$6[_];
      _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN5visitS1362(_env, statement);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _it = _M0MPB3Map5iter2GsRP319moonbit_2dcommunity7rabbita2js5ValueE(declarations);
  while (true) {
    const _bind$7 = _M0MPB5Iter24nextGsRP319moonbit_2dcommunity7rabbita2js5ValueE(_it);
    if (_bind$7 === undefined) {
      return;
    } else {
      const _Some = _bind$7;
      const _x = _Some;
      const _name = _x._0;
      const _pair = _x._1;
      _L: {
        _L$2: {
          if (_M0IPC16option6OptionPB2Eq5equalGiE(_M0MPB3Map3getGsiE(counts, _name), _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN6constrS1368)) {
            const _bind$8 = _M0MPB3Map3getGsRP319moonbit_2dcommunity7rabbita2js5ValueE(uses, _name);
            if (_bind$8.$tag === 1) {
              const _Some$2 = _bind$8;
              const _use_site = _Some$2._0;
              const _bind$9 = _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN3keyS1361(self, _pair);
              if (_bind$9.$tag === 1) {
                const _Some$3 = _bind$9;
                const _label = _Some$3._0;
                _M0MPB3Map3setGisE(self.field_keys, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(_use_site, "start"), _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource3raw(self, _label));
                _M0MPB3Map3setGiRP319moonbit_2dcommunity7rabbita2js5ValueE(self.field_values, _M0FP36vectie14moontown_2dweb17compact__web__mjs5field(_pair, "start"), _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(_pair, "properties"), "1"), "value"));
              } else {
                break _L$2;
              }
            } else {
              break _L$2;
            }
          } else {
            break _L$2;
          }
          break _L;
        }
        continue;
      }
      continue;
    }
  }
}
function _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fields(self, tree) {
  _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fieldsN4scanS1363(self, tree);
}
function _M0FP36vectie14moontown_2dweb17compact__web__mjs10initialize(bindings) {
  const compact = (code) => {
    if (_M0MPC16string6String11has__prefix(code, _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1432)) {
      const _tmp = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(bindings, "parse");
      const _p = "module";
      const _tmp$2 = { _0: "sourceType", _1: _p };
      const _p$2 = "latest";
      const tree = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp, [code, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$2, { _0: "ecmaVersion", _1: _p$2 }], 2))]);
      const equipment = _M0MPC16string6String11has__prefix(code, _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1433);
      const shared = equipment && (!_M0MPC16string6String11has__prefix(code, _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1434) && _M0MPC16string6String8contains(code, _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1435));
      const _bind = !_M0MPC16string6String8contains(code, _M0FP36vectie14moontown_2dweb17compact__web__mjs10initializeN6recordS1436);
      const _bind$2 = [];
      const _bind$3 = _M0MPB3Map3MapGisE(new _M0TPB9ArrayViewGUisEE(_bind$2, 0, 0), undefined);
      const _bind$4 = [];
      const _bind$5 = _M0MPB3Map3MapGiRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUiRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind$4, 0, 0), undefined);
      const _bind$6 = [];
      const _bind$7 = _M0MPB3Map3MapGisE(new _M0TPB9ArrayViewGUisEE(_bind$6, 0, 0), undefined);
      const _bind$8 = [];
      const _bind$9 = _M0MPB3Map3MapGsRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(_bind$8, 0, 0), undefined);
      const src = new _M0TP36vectie14moontown_2dweb17compact__web__mjs10UnitSource(code, _bind, shared, equipment, _bind$3, _bind$5, _bind$7, _bind$9);
      if (equipment) {
        _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource15prepare__fields(src, tree);
        _M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7prepare(src, tree);
      }
      const prefix = shared ? "import * as equipmentRenderer from './equipment-rendering.js'\n" : "";
      const _tmp$3 = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(bindings, "transformSync");
      const _p$3 = `${prefix}${_M0MP36vectie14moontown_2dweb17compact__web__mjs10UnitSource7rewrite(src, tree)}`;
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
      if (equipment) {
        const _tmp$11 = _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(bindings, "minify_sync");
        const _p$9 = _M0FP36vectie14moontown_2dweb17compact__web__mjs14pool__literals(_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(result, "code")), _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(bindings, "parse"));
        const minified = _M0FP36vectie14moontown_2dweb6bridge6invoke(_tmp$11, [_p$9, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "module", _1: true }, { _0: "ecma", _1: 2022 }, { _0: "compress", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passes", _1: 3 }], 1)) }], 3))]);
        const compacted = _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(minified, "code"));
        if (compacted.length < 3000) {
          return `${compacted}\n`;
        }
        const pooled = _M0FP36vectie14moontown_2dweb17compact__web__mjs16pool__properties(compacted, _M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(bindings, "parse"));
        if (pooled === compacted) {
          return `${compacted}\n`;
        }
        const final_form = _M0FP36vectie14moontown_2dweb6bridge6invoke(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(bindings, "minify_sync"), [pooled, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "module", _1: true }, { _0: "ecma", _1: 2022 }, { _0: "compress", _1: _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "passes", _1: 3 }], 1)) }], 3))]);
        return `${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(final_form, "code"))}\n`;
      }
      return _M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb17compact__web__mjs4prop(result, "code"));
    } else {
      return $panic("Expected linked MoonBit browser entry");
    }
  };
  return _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "compact", _1: compact }], 1));
}

const townModule = _M0FP36vectie14moontown_2dweb17compact__web__mjs10initialize({"parse": townImport0["parse"], "transformSync": townImport1["transformSync"], "minify_sync": townImport2["minify_sync"]});
export const compact = townModule["compact"];
