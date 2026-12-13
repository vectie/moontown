// Generated from src/ui/town-web/assemble_production_build_mjs/module.mbt by scripts/build-web.mbtx
import * as townImport0 from "@gfx/zopfli"
import * as townImport1 from "node:zlib"
import * as townImport2 from "./compact-web.mjs"
import * as townImport3 from "esbuild"
import * as townImport4 from "node:crypto"
import * as townImport5 from "./derive-wlxk.mjs"
import * as townImport6 from "node:fs/promises"
import * as townImport7 from "node:path"
import * as townImport8 from "node:child_process"
import * as townImport9 from "../runtime_asset_manifest.js"
function _M0TPC35async8internal9coroutine9Scheduler(param0, param1, param2, param3) {
  this.coro_id = param0;
  this.curr_coro = param1;
  this.run_later = param2;
  this.all_coros = param3;
}
function _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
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
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2) {
  this.buf = param0;
  this.len = param1;
  this.head = param2;
}
function _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
function _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0) {
  this.val = param0;
}
function _M0DTP411moonbitlang5async8internal9coroutine5State4Done() {}
_M0DTP411moonbitlang5async8internal9coroutine5State4Done.prototype.$tag = 0;
var _M0DTP411moonbitlang5async8internal9coroutine5State4Done__ = new _M0DTP411moonbitlang5async8internal9coroutine5State4Done();
function _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State4Fail.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled() {}
_M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled.prototype.$tag = 2;
var _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__ = new _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Running() {}
_M0DTP411moonbitlang5async8internal9coroutine5State7Running.prototype.$tag = 3;
var _M0DTP411moonbitlang5async8internal9coroutine5State7Running__ = new _M0DTP411moonbitlang5async8internal9coroutine5State7Running();
function _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine5State7Suspend.prototype.$tag = 4;
function _M0DTPC16result6ResultGOuRPB9CancelledE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPB9CancelledE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error52vectie_2fmoontown_2dweb_2fbridge_2eInvalid_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error52vectie_2fmoontown_2dweb_2fbridge_2eInvalid_2eInvalid.prototype.$tag = 3;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled() {}
_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled.prototype.$tag = 2;
var _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__ = new _M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled();
function _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__.prototype.$tag = 1;
function _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2.prototype.$tag = 2;
function _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101.prototype.$tag = 3;
function _M0TP411moonbitlang5async8internal9coroutine9Coroutine(param0, param1, param2, param3, param4, param5, param6) {
  this.coro_id = param0;
  this.state = param1;
  this.shielded = param2;
  this.cancelled = param3;
  this.ready = param4;
  this.downstream = param5;
  this.loc = param6;
}
function _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2.prototype.$tag = 2;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None() {}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__ = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None();
function _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some.prototype.$tag = 1;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176.prototype.$tag = 0;
function _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0) {
  this._0 = param0;
}
_M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
var _M0FP411moonbitlang5async8internal11event__loop12set__timeout = (duration, f) => setTimeout(f, duration);
var _M0MP311moonbitlang5async9js__async15AbortController5abort = (controller) => controller.abort();
var _M0MP311moonbitlang5async9js__async7JsValue4then = (p, resolve, reject) => p.then(resolve, reject);
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95.prototype.$tag = 2;
function _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2) {
  this.coro = param0;
  this.ret = param1;
  this.err = param2;
}
var _M0MP311moonbitlang5async9js__async11AbortSignal7aborted = (signal) => signal.aborted;
var _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort = (signal, f) => signal.addEventListener('abort', f, { once: true });
var _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener = (signal, f) => signal.removeEventListener('abort', f);
var _M0MP311moonbitlang5async9js__async7JsValue12abort__error = () => {
   const err = new Error()
   err.name = 'AbortError'
   return err
 };
var _M0MP311moonbitlang5async9js__async7JsValue12new__promise = (f) => new Promise(f);
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148.prototype.$tag = 0;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1.prototype.$tag = 1;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153.prototype.$tag = 2;
function _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3.prototype.$tag = 3;
var _M0MP311moonbitlang5async9js__async7JsValue10to__string = (v) => v.toString();
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string = (self) => self.toString();
var _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis = () => globalThis;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8get__ffi = (obj, key) => obj[key];
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi = (obj, key, value) => { obj[key] = value };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value16apply__self__ffi = (self, args) => self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi = (self, key, args) => self[key](...args);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi = (self, args) => new self(...args);
var _M0MP319moonbit_2dcommunity7rabbita2js6Object3new = () => new Object();
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi = (op, on_ok, on_error) => { try { on_ok(op()); } catch (e) { on_error(e); } };
var _M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined = () => undefined;
function _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(param0) {
  this.val = param0;
}
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok.prototype.$tag = 1;
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__bool = (value) => Object.is(typeof value, 'boolean');
var _M0MP319moonbit_2dcommunity7rabbita2js5Value8is__null = (n) => Object.is(n, null);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined = (n) => Object.is(n, undefined);
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__number = (n) => Object.is(typeof n, "number");
var _M0MP319moonbit_2dcommunity7rabbita2js5Value10is__string = (n) => Object.is(typeof n, "string");
var _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi = (self) => self.cause;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE2Ok.prototype.$tag = 1;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4Some.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187.prototype.$tag = 0;
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None() {}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__ = new _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None();
function _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4Some.prototype.$tag = 1;
function _M0TPB9ArrayViewGRP319moonbit_2dcommunity7rabbita2js5ValueE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__2(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__4(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__5(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__6(param0, param1, param2, param3) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__7(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__8(param0, param1, param2, param3, param4, param5, param6) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2219_2afor__1(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2219_2afor__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__2(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__4(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2999_2afor__2(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2999_2afor__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__3(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__9.prototype.$tag = 9;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2999State__10(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2999State__10.prototype.$tag = 10;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__0(param0) {
  this._0 = param0;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__0.prototype.$tag = 0;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__1(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__1.prototype.$tag = 1;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__2(param0, param1, param2, param3, param4, param5) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__2.prototype.$tag = 2;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__3(param0, param1, param2, param3, param4, param5, param6, param7) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__3.prototype.$tag = 3;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__4(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__4.prototype.$tag = 4;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829_2afor__5(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829_2afor__5.prototype.$tag = 5;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__6(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__6.prototype.$tag = 6;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__7(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__7.prototype.$tag = 7;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__8(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
  this._14 = param14;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__8.prototype.$tag = 8;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__9(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__9.prototype.$tag = 9;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__10(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__10.prototype.$tag = 10;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__11(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__11.prototype.$tag = 11;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__12(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__12.prototype.$tag = 12;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__13(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__13.prototype.$tag = 13;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS48210_2afor__14(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS48210_2afor__14.prototype.$tag = 14;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__15(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
  this._12 = param12;
  this._13 = param13;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__15.prototype.$tag = 15;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__16(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__16.prototype.$tag = 16;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__17(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
  this._3 = param3;
  this._4 = param4;
  this._5 = param5;
  this._6 = param6;
  this._7 = param7;
  this._8 = param8;
  this._9 = param9;
  this._10 = param10;
  this._11 = param11;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__17.prototype.$tag = 17;
function _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2838State__0(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2838State__0.prototype.$tag = 0;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
function _M0FP15Error22_2ato__string__default(_e) {
  return _M0FP15Error10_2amethods[_e.$tag]._0;
}
function _M0FP15Error10to__string(_e) {
  const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
  return _f(_e);
}
var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE };
var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E };
var _M0FP15Error13_2amethods__2 = { _0: "moonbitlang/core/builtin.Cancelled.Cancelled", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error13_2amethods__3 = { _0: "vectie/moontown-web/bridge.Invalid.Invalid", _1: _M0FP15Error22_2ato__string__default };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3];
var _M0MPB4Iter4nextN6constrS136GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4nextN6constrS137GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0MPB4Iter4IterN6constrS146GRP411moonbitlang5async8internal9coroutine9CoroutineE = 0;
var _M0FP319moonbit_2dcommunity7rabbita2js10globalThis = _M0FP319moonbit_2dcommunity7rabbita2js15get__globalThis();
var _M0FP36vectie14moontown_2dweb6bridge7missing = _M0FP36vectie14moontown_2dweb6bridge6global("undefined");
var _M0FPB4seed = _M0FPB12random__seed();
const _bind = [];
const _tmp = _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind, 0, 0), undefined);
const _bind$2 = [];
var _M0FPC35async8internal9coroutine9scheduler = new _M0TPC35async8internal9coroutine9Scheduler(0, undefined, _tmp, _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRPC35async8internal9coroutine9CoroutineE(_bind$2, 0, 0), undefined));
var _M0FP411moonbitlang5async8internal9coroutine9scheduler = _M0FPC35async8internal9coroutine9scheduler;
var _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS496 = 1;
var _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS931 = new _M0TPC16string10StringView(".js", 0, 3);
var _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS932 = new _M0TPC16string10StringView("tilemap/", 0, 8);
var _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS933 = new _M0TPC16string10StringView(".png", 0, 4);
var _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS934 = new _M0TPC16string10StringView("landmark-studio/equipment", 0, 25);
var _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS935 = new _M0TPC16string10StringView(".js", 0, 3);
var _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS936 = new _M0TPC16string10StringView(".js.gz", 0, 6);
var _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS937 = new _M0TPC16string10StringView("landmark-studio/equipment", 0, 25);
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, start, end) {
  const len = self.length;
  const lo = start < 0 ? 0 : start > len ? len : start;
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _end = _Some;
    hi = _end < 0 ? 0 : _end > len ? len : _end;
  }
  const hi$2 = hi > lo ? hi : lo;
  return new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, lo, hi$2);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2 = len - 1 | 0;
    let _tmp$3 = len > 0;
    while (true) {
      const i = _tmp$2;
      const _more = _tmp$3;
      if (_more) {
        const _tmp$4 = dst_offset + i | 0;
        const _tmp$5 = src_offset + i | 0;
        if (_tmp$4 >>> 0 < dst.length) {
          dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i - 1 | 0;
        _tmp$3 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < len) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp$2 = len - 1 | 0;
    let _tmp$3 = len > 0;
    while (true) {
      const i = _tmp$2;
      const _more = _tmp$3;
      if (_more) {
        const _tmp$4 = dst_offset + i | 0;
        const _tmp$5 = src_offset + i | 0;
        if (_tmp$4 >>> 0 < dst.length) {
          dst[_tmp$4] = _tmp$5 >>> 0 < src.length ? src[_tmp$5] : $oob();
        } else {
          $oob();
        }
        _tmp$2 = i - 1 | 0;
        _tmp$3 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411moonbitlang5async8internal9coroutine9CoroutineEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP319moonbit_2dcommunity7rabbita2js5ValueE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP319moonbit_2dcommunity7rabbita2js5ValueEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset, src, src_offset, blit_len);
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
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp$2;
  if (allocate_len >= 0) {
    let _tmp$3;
    if (len >= 0) {
      let _tmp$4;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$4 = false;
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
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(src, allocate_len, src_offset, dst_offset, len);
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
  let _tmp$2;
  if (allocate_len >= 0) {
    let _tmp$3;
    if (len >= 0) {
      let _tmp$4;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$4 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$4 = false;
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
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(self, value) {
  _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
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
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRPC35async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP411moonbitlang5async8internal9coroutine9CoroutineE(h, self);
  return _M0MPB6Hasher8finalize(h);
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
      let _tmp$2;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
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
        let _tmp$2;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp$2 = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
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
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP311moonbitlang5async9js__async7JsErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRP319moonbit_2dcommunity7rabbita2js7Error__E(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, obj) {
  _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(obj, self);
}
function _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _func = self.f;
  const result = _func();
  const _bind$3 = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS137GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  } else {
    if (_bind$3 === undefined) {
    } else {
      const _Some = _bind$3;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS136GRP411moonbitlang5async8internal9coroutine9CoroutineE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS146GRP411moonbitlang5async8internal9coroutine9CoroutineE;
  }
  return new _M0TPB4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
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
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp$2 = start;
  while (true) {
    const space = _tmp$2;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp$2 = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP319moonbit_2dcommunity7rabbita2js5ValueE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP319moonbit_2dcommunity7rabbita2js5ValueE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array10FixedArray11from__arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(array) {
  const _p = array.end - array.start | 0;
  if (_p <= 0) {
    return [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, array.buf[array.start + 0 | 0]);
    let _tmp$2 = 1;
    while (true) {
      const _p$3 = _tmp$2;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = array.buf[array.start + _p$3 | 0];
        } else {
          $oob();
        }
        _tmp$2 = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$2;
  }
}
function _M0MPC15array5Array20unsafe__make__uninitGRP319moonbit_2dcommunity7rabbita2js5ValueE(len) {
  return new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new Array(len), len);
}
function _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  if (self.$tag === 0) {
    return $panic();
  } else {
    const _Some = self;
    return _Some._0;
  }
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
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len !== 0) {
    const _buf = self.buf;
    const _head = self.head;
    const _len = self.len;
    const cap = _buf.length;
    const head_len = cap - _head | 0;
    if (head_len >= _len) {
      const _tmp$2 = _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, _head + _len | 0);
      const _bind$3 = [];
      return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0) };
    } else {
      return { _0: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, _head, cap), _1: _M0MPB18UninitializedArray21clamped__view_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(_buf, 0, _len - head_len | 0) };
    }
  } else {
    const _bind$3 = [];
    const _tmp$2 = new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, 0, 0);
    const _bind$4 = [];
    return { _0: _tmp$2, _1: new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0) };
  }
}
function _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, allocate_len, dst_offset) {
  if (self.len !== 0) {
    const _bind$3 = _M0MPC15deque5Deque9as__viewsGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
    const _front = _bind$3._0;
    const _back = _bind$3._1;
    const dst = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411moonbitlang5async8internal9coroutine9CoroutineE(self.buf, allocate_len, _front.end - _front.start | 0, _front.start, dst_offset);
    _M0MPB18UninitializedArray12unsafe__blitGRP411moonbitlang5async8internal9coroutine9CoroutineE(dst, dst_offset + (_front.end - _front.start | 0) | 0, self.buf, _back.start, _back.end - _back.start | 0);
    return dst;
  } else {
    return new Array(allocate_len);
  }
}
function _M0MPC15deque5Deque5DequeGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const len = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = len;
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? (_capacity > len ? _capacity : len) : $panic("capacity must be non-negative");
  }
  const buf = new Array(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const x = arr.buf[arr.start + i | 0];
      if (i >>> 0 < buf.length) {
        buf[i] = x;
      } else {
        $oob();
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TPC15deque5DequeGRPC35async8internal9coroutine9CoroutineE(buf, len, 0);
}
function _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const _p = self.buf;
  const old_cap = _p.length;
  const new_cap = old_cap === 0 ? 8 : Math.imul(old_cap, 2) | 0;
  const new_buf = _M0MPC15deque5Deque27unsafe__make__and__blit__toGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, new_cap, 0);
  self.head = 0;
  self.buf = new_buf;
}
function _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, value) {
  const _tmp$2 = self.len;
  const _p = self.buf;
  if (_tmp$2 === _p.length) {
    _M0MPC15deque5Deque7reallocGRP411moonbitlang5async8internal9coroutine9CoroutineE(self);
  }
  const _p$2 = self.buf;
  const cap = _p$2.length;
  const _p$3 = self.head + self.len | 0;
  const write_idx = _p$3 >= cap ? _p$3 - cap | 0 : _p$3;
  const _tmp$3 = self.buf;
  if (write_idx >>> 0 < _tmp$3.length) {
    _tmp$3[write_idx] = value;
  } else {
    $oob();
  }
  self.len = self.len + 1 | 0;
}
function _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  if (self.len > 0) {
    const _tmp$2 = self.buf;
    const _tmp$3 = self.head;
    const value = _tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob();
    const _p = self.head + 1 | 0;
    const _p$2 = self.buf;
    const _p$3 = _p$2.length;
    self.head = _p >= _p$3 ? _p - _p$3 | 0 : _p;
    self.len = self.len - 1 | 0;
    return value;
  } else {
    return undefined;
  }
}
function _M0FPC13set21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind$3 = capacity$2 - 1 | 0;
  const _bind$4 = _M0FPC13set21calc__grow__threshold(capacity$2);
  const _bind$5 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$6 = undefined;
  return new _M0TPC13set3SetGRPC35async8internal9coroutine9CoroutineE(_bind$5, 0, capacity$2, _bind$3, _bind$4, _bind$6, -1);
}
function _M0FPC13set21capacity__for__length(length) {
  if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  const _bind$3 = self.tail;
  if (_bind$3 === -1) {
    self.head = entry;
  } else {
    const _tmp$2 = self.entries;
    const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$3 = _p$2;
    }
    _tmp$3.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry, new_idx) {
  const _bind$3 = entry.next;
  if (_bind$3 === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind$3;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, entry) {
  let _tmp$2 = entry.psl + 1 | 0;
  let _tmp$3 = idx + 1 & self.capacity_mask;
  let _tmp$4 = entry;
  while (true) {
    const psl = _tmp$2;
    const idx$2 = _tmp$3;
    const entry$2 = _tmp$4;
    const _bind$3 = self.entries[idx$2];
    if (_bind$3 === undefined) {
      entry$2.psl = psl;
      _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind$3;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, entry$2, idx$2);
        _tmp$2 = _curr_entry.psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        _tmp$4 = _curr_entry;
        continue;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, outer) {
  const hash = outer.hash;
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind$3;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, outer);
        return undefined;
      } else {
        _tmp$2 = psl + 1 | 0;
        _tmp$3 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp$2 = old_head;
  while (true) {
    const x = _tmp$2;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPC13set3Set20rehash__place__entryGRPC35async8internal9coroutine9CoroutineE(self, _e);
      _tmp$2 = next_in_chain;
      continue;
    }
  }
}
function _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p = _curr_entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRPC35async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp$2 = 0;
    let _tmp$3 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp$2;
      const idx$2 = _tmp$3;
      const _bind$3 = self.entries[idx$2];
      if (_bind$3 === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
          _tmp$2 = 0;
          _tmp$3 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind$3;
        const _curr_entry = _Some;
        let _tmp$4;
        if (_curr_entry.hash === hash) {
          const _p = _curr_entry.key;
          _tmp$4 = _p.coro_id === key.coro_id;
        } else {
          _tmp$4 = false;
        }
        if (_tmp$4) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGRPC35async8internal9coroutine9CoroutineE(self);
            _tmp$2 = 0;
            _tmp$3 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGRPC35async8internal9coroutine9CoroutineE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp$2 = psl$2 + 1 | 0;
        _tmp$3 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind$3 = self.tail;
  const _bind$4 = undefined;
  const entry = new _M0TPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$3, _bind$4, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGRPC35async8internal9coroutine9CoroutineE(self, idx, entry);
}
function _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRPC35async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRPC35async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  _M0MPC13set3Set15add__with__hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key, _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key));
}
function _M0MPC13set3Set3SetGRPC35async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRPC35async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGRPC35async8internal9coroutine9CoroutineE(capacity$2);
  const _bind$3 = arr.end - arr.start | 0;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(m, e);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, entry) {
  const _bind$3 = entry.prev;
  if (_bind$3 === -1) {
    self.head = entry.next;
  } else {
    const _tmp$2 = self.entries;
    const _p = _bind$3 >>> 0 < _tmp$2.length ? _tmp$2[_bind$3] : $oob();
    let _tmp$3;
    if (_p === undefined) {
      _tmp$3 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$3 = _p$2;
    }
    _tmp$3.next = entry.next;
  }
  const _bind$4 = entry.next;
  if (_bind$4 === undefined) {
    self.tail = entry.prev;
    return;
  } else {
    const _Some = _bind$4;
    const _next = _Some;
    _next.prev = entry.prev;
    return;
  }
}
function _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx) {
  let _tmp$2 = idx;
  while (true) {
    const cur = _tmp$2;
    const next = cur + 1 & self.capacity_mask;
    _L: {
      const _bind$3 = self.entries[next];
      if (_bind$3 === undefined) {
        break _L;
      } else {
        const _Some = _bind$3;
        const _x = _Some;
        const _x$2 = _x.psl;
        if (_x$2 === 0) {
          break _L;
        } else {
          _x.psl = _x.psl - 1 | 0;
          _M0MPC13set3Set10set__entryGRPC35async8internal9coroutine9CoroutineE(self, _x, cur);
          _tmp$2 = next;
          continue;
        }
      }
    }
    self.entries[cur] = undefined;
    return;
  }
}
function _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP411moonbitlang5async8internal9coroutine9CoroutineE(key);
  let _tmp$2 = 0;
  let _tmp$3 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp$2;
    const idx = _tmp$3;
    const _bind$3 = self.entries[idx];
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _entry = _Some;
      let _tmp$4;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$4 = _p.coro_id === key.coro_id;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        _M0MPC13set3Set13remove__entryGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, _entry);
        _M0MPC13set3Set11shift__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(self, idx);
        self.size = self.size - 1 | 0;
        return;
      }
      if (i > _entry.psl) {
        return;
      }
      _tmp$2 = i + 1 | 0;
      _tmp$3 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPC13set5EntryGRP411moonbitlang5async8internal9coroutine9CoroutineEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGRP411moonbitlang5async8internal9coroutine9CoroutineE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind$3 = curr_entry.val;
        if (_bind$3 === undefined) {
          break _L;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0IPC35async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x) {
  return new _M0TPC13ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(x);
}
function _M0FP411moonbitlang5async8internal9coroutine18current__coroutine() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_p === undefined) {
    return $panic();
  } else {
    const _p$2 = _p;
    return _p$2;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  return !(_p.len === 0);
}
function _M0FP411moonbitlang5async8internal9coroutine10reschedule() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later;
  const n = _p.len;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < n) {
      const _bind$3 = _M0MPC15deque5Deque10pop__frontGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later);
      if (_bind$3 === undefined) {
        return;
      } else {
        const _Some = _bind$3;
        const _coro = _Some;
        _coro.ready = false;
        const _bind$4 = _coro.state;
        if (_bind$4.$tag === 4) {
          const _Suspend = _bind$4;
          const _cont = _Suspend._0;
          _coro.state = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
          const last_coro = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = _coro;
          if (_coro.cancelled && !_coro.shielded) {
            _cont(1);
          } else {
            _cont(0);
          }
          _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro = last_coro;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0IP411moonbitlang5async8internal9coroutine9CoroutinePB4Hash13hash__combine(self, hasher) {
  _M0IPC13int3IntPB4Hash13hash__combine(self.coro_id, hasher);
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self) {
  if (!self.ready) {
    const _bind$3 = self.state;
    if (_bind$3.$tag === 4) {
      self.ready = true;
      _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, self);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(self) {
  self.cancelled = true;
  if (!self.shielded) {
    _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(self);
    return;
  } else {
    return;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel(_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return $panic();
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.cancelled && !_coro.shielded) {
      return _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancelN6constrS496;
    }
    const _bind$4 = _coro.state;
    if (_bind$4.$tag === 3) {
      _coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(_cont);
    } else {
      $panic();
    }
    return undefined;
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS502(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_cont_param === 0) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(undefined);
  } else {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE3Err(_M0DTPC15error5Error52moonbitlang_2fcore_2fbuiltin_2eCancelled_2eCancelled__);
  }
}
function _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine22suspend__check__cancel((_cont_param) => {
    let _err;
    _L: {
      const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS502(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_cont_param));
      let _bind$5;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _bind$5 = _ok._0;
      } else {
        const _err$2 = _bind$4;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$5 === -1) {
        return;
      } else {
        const _Some = _bind$5;
        const _payload = _Some;
        _cont(_payload);
        return;
      }
    }
    _err_cont(_err);
  });
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPB9CancelledE2Ok(-1);
  } else {
    const _Some = _bind$3;
    const _payload = _Some;
    return _M0FP411moonbitlang5async8internal9coroutine7suspendN16_2aasync__driverS502(new _M0DTP411moonbitlang5async8internal9coroutine55_24moonbitlang_2fasync_2finternal_2fcoroutine_2esuspendL5StateS2378State__0(_payload));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS516(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const coro = _State_0._1;
        const _it = _M0MPC13set3Set4iterGRP411moonbitlang5async8internal9coroutine9CoroutineE(coro.downstream);
        while (true) {
          const _bind$3 = _M0MPB4Iter4nextGRP411moonbitlang5async8internal9coroutine9CoroutineE(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _coro = _Some;
            _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
            continue;
          }
        }
        return _M0MPC13set3Set6removeGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
      }
      case 1: {
        const _$42$try$47$98 = _state$2;
        const coro$2 = _$42$try$47$98._1;
        const _try_err = _$42$try$47$98._0;
        coro$2.state = new _M0DTP411moonbitlang5async8internal9coroutine5State4Fail(_try_err);
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$2);
        continue _L;
      }
      case 2: {
        const _State_2 = _state$2;
        const coro$3 = _State_2._1;
        const _bind$3 = coro$3.state;
        if (_bind$3.$tag === 3) {
          coro$3.state = _M0DTP411moonbitlang5async8internal9coroutine5State4Done__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__0(undefined, coro$3);
          continue _L;
        }
      }
      default: {
        const _$42$cancellation_handler$47$101 = _state$2;
        const coro$4 = _$42$cancellation_handler$47$101._1;
        const _err = _$42$cancellation_handler$47$101._0;
        if (_err.$tag === 2) {
          coro$4.state = _M0DTP411moonbitlang5async8internal9coroutine5State9Cancelled__;
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(undefined, coro$4);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27011_2atry_2f98(_err, coro$4);
          continue _L;
        }
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine5spawn(f, loc) {
  _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id + 1 | 0;
  const _bind$3 = _M0DTP411moonbitlang5async8internal9coroutine5State7Running__;
  const _bind$4 = [];
  const _bind$5 = _M0MPC13set3Set3SetGRP411moonbitlang5async8internal9coroutine9CoroutineE(new _M0TPB9ArrayViewGRP411moonbitlang5async8internal9coroutine9CoroutineE(_bind$4, 0, 0), undefined);
  const _bind$6 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.coro_id;
  const coro = new _M0TP411moonbitlang5async8internal9coroutine9Coroutine(_bind$6, _bind$3, false, false, true, _bind$5, loc);
  const run = (_discard_) => {
    let _err;
    _L: {
      _L$2: {
        const _bind$7 = f((_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS516(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        }, (_cont_param) => {
          const _bind$8 = _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS516(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_cont_param, coro));
          if (_bind$8 === -1) {
            return;
          } else {
            return;
          }
        });
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          const _err$2 = _bind$7;
          _err = _err$2._0;
          break _L$2;
        }
        if (_bind$8 === -1) {
        } else {
          const _Some = _bind$8;
          const _payload = _Some;
          _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS516(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS2708State__2(_payload, coro));
        }
        break _L;
      }
      _M0FP411moonbitlang5async8internal9coroutine5spawnN16_2aasync__driverS516(new _M0DTP411moonbitlang5async8internal9coroutine59_24moonbitlang_2fasync_2finternal_2fcoroutine_2espawn_2erunL5StateS27030_2acancellation__handler_2f101(_err, coro));
    }
  };
  coro.state = new _M0DTP411moonbitlang5async8internal9coroutine5State7Suspend(run);
  _M0MPC15deque5Deque10push__backGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.run_later, coro);
  _M0MPC13set3Set6insertGRP411moonbitlang5async8internal9coroutine9CoroutineE(_M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros, coro);
  return coro;
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS556GuE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$cancellation_handler$47$167 = _state$2;
        const _err = _$42$cancellation_handler$47$167._0;
        if (_err.$tag === 2) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
        } else {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
        }
      }
      case 1: {
        const _$42$defer_try$47$162 = _state$2;
        const _defer = _$42$defer_try$47$162._1;
        const _err$2 = _$42$defer_try$47$162._0;
        _defer();
        _tmp$2 = new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err$2);
        continue _L;
      }
      default: {
        const _State_2 = _state$2;
        const _defer$2 = _State_2._1;
        const _cont_param = _State_2._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE(f, _cont, _err_cont) {
  const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine9scheduler.curr_coro;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok($panic());
  } else {
    const _Some = _bind$3;
    const _coro = _Some;
    if (_coro.shielded) {
      let _err;
      _L: {
        const _bind$4 = f(_cont, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS556GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_cont_param));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_payload);
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS556GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE30_2acancellation__handler_2f167(_err));
    } else {
      _coro.shielded = true;
      const _defer = () => {
        _coro.shielded = false;
      };
      let _err;
      _L: {
        const _bind$4 = f((_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS556GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$5 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS556GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_cont_param, _defer));
            let _bind$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _bind$6 = _ok._0;
            } else {
              const _err$3 = _bind$5;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$6 === -1) {
              return;
            } else {
              const _Some$2 = _bind$6;
              const _payload = _Some$2;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$2 = _bind$4;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$5 === -1) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some$2 = _bind$5;
          const _payload = _Some$2;
          return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS556GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE8State__2(_payload, _defer));
        }
      }
      return _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelN16_2aasync__driverS556GuE(new _M0DTP411moonbitlang5async8internal9coroutine69_24moonbitlang_2fasync_2finternal_2fcoroutine_2eprotect__from__cancelL5StateS324GuE19_2adefer__try_2f162(_err, _defer));
    }
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS598GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  if (_state.$tag === 0) {
    const _$42$cancellation_handler$47$176 = _state;
    const _err = _$42$cancellation_handler$47$176._0;
    if (_err.$tag === 2) {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
    }
  } else {
    const _State_1 = _state;
    const _cont_param = _State_1._0;
    return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_cont_param));
  }
}
function _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, _cont, _err_cont) {
  let _err;
  _L: {
    const _bind$3 = f((_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS598GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    }, (_cont_param) => {
      let _err$2;
      _L$2: {
        const _bind$4 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS598GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_cont_param));
        let _bind$5;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _bind$5 = _ok._0;
        } else {
          const _err$3 = _bind$4;
          _err$2 = _err$3._0;
          break _L$2;
        }
        if (_bind$5 === undefined) {
          return;
        } else {
          const _Some = _bind$5;
          const _payload = _Some;
          _cont(_payload);
          return;
        }
      }
      _err_cont(_err$2);
    });
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      const _err$2 = _bind$3;
      _err = _err$2._0;
      break _L;
    }
    const _tmp$3 = _tmp$2;
    if (_tmp$3.$tag === 1) {
      const _Some = _tmp$3;
      const _payload = _Some._0;
      return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS598GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload));
    } else {
      return new _M0DTPC16result6ResultGOORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(undefined);
    }
  }
  return _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationN16_2aasync__driverS598GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP411moonbitlang5async8internal9coroutine68_24moonbitlang_2fasync_2finternal_2fcoroutine_2ehandle__cancellationL5StateS358GRP319moonbit_2dcommunity7rabbita2js5ValueE30_2acancellation__handler_2f176(_err));
}
function _M0FP411moonbitlang5async8internal11event__loop10reschedule() {
  const _p = _M0FP411moonbitlang5async8internal9coroutine9scheduler.all_coros;
  if (!(_p.size === 0)) {
    _M0FP411moonbitlang5async8internal9coroutine10reschedule();
    if (_M0FP411moonbitlang5async8internal9coroutine29has__immediately__ready__task()) {
      _M0FP411moonbitlang5async8internal11event__loop12set__timeout(0, _M0FP411moonbitlang5async8internal11event__loop10reschedule);
      return;
    } else {
      return;
    }
  } else {
    return;
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$94 = _state$2;
        const _defer = _$42$defer_try$47$94._1;
        const _err = _$42$defer_try$47$94._0;
        _defer();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._2;
        const waiter = _State_1._1;
        const _bind$3 = waiter.err;
        let _defer_result;
        if (_bind$3 === undefined) {
          _defer_result = _M0MPC16option6Option6unwrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(waiter.ret);
        } else {
          const _Some = _bind$3;
          const _err$2 = _Some;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$2);
          continue _L;
        }
        _defer$2();
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_defer_result));
      }
      default: {
        const _$42$defer_try$47$95 = _state$2;
        const _defer$3 = _$42$defer_try$47$95._2;
        const controller = _$42$defer_try$47$95._1;
        const _err$2 = _$42$defer_try$47$95._0;
        _M0MP311moonbitlang5async9js__async15AbortController5abort(controller);
        _tmp$2 = new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err$2, _defer$3);
        continue _L;
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(promise, abort_controller, _cont, _err_cont) {
  const waiter = new _M0TP311moonbitlang5async9js__async13PromiseWaiterGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP411moonbitlang5async8internal9coroutine18current__coroutine(), _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__, undefined);
  const resolve = (value) => {
    waiter.ret = new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(value);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  const reject = (err) => {
    waiter.err = new _M0DTPC15error5Error51moonbitlang_2fasync_2fjs__async_2eJsError_2eJsError(err);
    const _bind$3 = waiter.coro;
    if (_bind$3 === undefined) {
      return;
    } else {
      const _Some = _bind$3;
      const _coro = _Some;
      _M0MP411moonbitlang5async8internal9coroutine9Coroutine4wake(_coro);
      _M0FP411moonbitlang5async8internal11event__loop10reschedule();
      return;
    }
  };
  _M0MP311moonbitlang5async9js__async7JsValue4then(promise, resolve, reject);
  const _defer = () => {
    waiter.coro = undefined;
  };
  if (abort_controller.$tag === 1) {
    const _Some = abort_controller;
    const _controller = _Some._0;
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine7suspend((_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_cont_param, _controller, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some$2 = _tmp$3;
            const _payload = _Some$2._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some$2 = _bind$4;
        const _payload = _Some$2;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f95(_err, _controller, _defer));
  } else {
    let _err;
    _L: {
      const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine21protect__from__cancelGuE((_cont$2, _err_cont$2) => _M0FP411moonbitlang5async8internal9coroutine7suspend(_cont$2, _err_cont$2), (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_cont_param, waiter, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      }, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_cont_param, _defer));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _bind$4;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _bind$4 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      if (_bind$4 === -1) {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      } else {
        const _Some = _bind$4;
        const _payload = _Some;
        return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(_payload, waiter, _defer));
      }
    }
    return _M0MP311moonbitlang5async9js__async7Promise4waitN16_2aasync__driverS621GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async54_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3awaitL5StateS178GRP319moonbit_2dcommunity7rabbita2js5ValueE18_2adefer__try_2f94(_err, _defer));
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS687GRP319moonbit_2dcommunity7rabbita2js5ValueE(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _$42$defer_try$47$148 = _state$2;
        const _defer = _$42$defer_try$47$148._1;
        const _err = _$42$defer_try$47$148._0;
        _defer();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE3Err(_err);
      }
      case 1: {
        const _State_1 = _state$2;
        const _defer$2 = _State_1._1;
        const _cont_param = _State_1._0;
        _defer$2();
        return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(_cont_param);
      }
      case 2: {
        const _$42$try$47$153 = _state$2;
        const _defer$3 = _$42$try$47$153._2;
        const reject = _$42$try$47$153._1;
        const _try_err = _$42$try$47$153._0;
        if (_try_err.$tag === 2) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE19_2adefer__try_2f148(_try_err, _defer$3);
          continue _L;
        } else {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject(_M0FP15Error10to__string(_try_err)), _defer$3);
          continue _L;
        }
      }
      default: {
        const _State_3 = _state$2;
        const _defer$4 = _State_3._3;
        const reject$2 = _State_3._2;
        const resolve = _State_3._1;
        const _cont_param$2 = _State_3._0;
        if (_cont_param$2.$tag === 0) {
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(reject$2(_M0MP311moonbitlang5async9js__async7JsValue12abort__error()), _defer$4);
          continue _L;
        } else {
          const _Some = _cont_param$2;
          const _ret = _Some._0;
          _tmp$2 = new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__1(resolve(_ret), _defer$4);
          continue _L;
        }
      }
    }
  }
}
function _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, abort_signal) {
  const promise = _M0MP311moonbitlang5async9js__async7JsValue12new__promise((resolve, reject) => {
    _M0FP411moonbitlang5async8internal9coroutine5spawn((_cont, _err_cont) => {
      const coro = _M0FP411moonbitlang5async8internal9coroutine18current__coroutine();
      const abort_handler = () => {
        _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        _M0MP311moonbitlang5async9js__async11AbortSignal9on__abort(_signal, abort_handler);
      }
      const _defer = () => {
        if (abort_signal.$tag === 1) {
          const _Some = abort_signal;
          const _signal = _Some._0;
          _M0MP311moonbitlang5async9js__async11AbortSignal23remove__abort__listener(_signal, abort_handler);
          return;
        } else {
          return;
        }
      };
      if (abort_signal.$tag === 1) {
        const _Some = abort_signal;
        const _signal = _Some._0;
        if (_M0MP311moonbitlang5async9js__async11AbortSignal7aborted(_signal)) {
          _M0MP411moonbitlang5async8internal9coroutine9Coroutine6cancel(coro);
        }
      }
      let _err;
      _L: {
        const _bind$3 = _M0FP411moonbitlang5async8internal9coroutine20handle__cancellationGRP319moonbit_2dcommunity7rabbita2js5ValueE(f, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS687GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_cont_param, resolve, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        }, (_cont_param) => {
          let _err$2;
          _L$2: {
            const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS687GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_cont_param, reject, _defer));
            let _bind$5;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _bind$5 = _ok._0;
            } else {
              const _err$3 = _bind$4;
              _err$2 = _err$3._0;
              break _L$2;
            }
            if (_bind$5 === -1) {
              return;
            } else {
              const _Some = _bind$5;
              const _payload = _Some;
              _cont(_payload);
              return;
            }
          }
          _err_cont(_err$2);
        });
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          const _err$2 = _bind$3;
          _err = _err$2._0;
          break _L;
        }
        if (_bind$4 === undefined) {
          return new _M0DTPC16result6ResultGOuRPC15error5ErrorE2Ok(-1);
        } else {
          const _Some = _bind$4;
          const _payload = _Some;
          return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS687GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE8State__3(_payload, resolve, reject, _defer));
        }
      }
      return _M0MP311moonbitlang5async9js__async7Promise11from__asyncN16_2aasync__driverS687GRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0DTP311moonbitlang5async9js__async61_40moonbitlang_2fasync_2fjs__async_2ePromise_3a_3afrom__asyncL5StateS314GRP319moonbit_2dcommunity7rabbita2js5ValueE12_2atry_2f153(_err, reject, _defer));
    }, "src/js_async/js_async.mbt:215:13-239:7@moonbitlang/async");
  });
  _M0FP411moonbitlang5async8internal11event__loop10reschedule();
  return promise;
}
function _M0IP311moonbitlang5async9js__async7JsErrorPB4Show6output(self, logger) {
  const _JsError = self;
  const _value = _JsError._0;
  logger.method_table.method_4(logger.self, { self: _M0MP311moonbitlang5async9js__async7JsValue10to__string(_value), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE(self) {
  return self;
}
function _M0IP319moonbit_2dcommunity7rabbita2js5ValuePB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, _M0MP319moonbit_2dcommunity7rabbita2js5Value10to__string(self));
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
function _M0MP319moonbit_2dcommunity7rabbita2js5Value19apply__with__stringGRP319moonbit_2dcommunity7rabbita2js5ValuebE(self, key, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value10apply__ffi(self, key, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js5Value3newGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js5ValueE(self, args) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value14new__self__ffi(self, args);
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok) {
  const res = new _M0TPB8MutLocalGRPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__EE(new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(_M0MP319moonbit_2dcommunity7rabbita2js5Value9undefined()));
  _M0MP319moonbit_2dcommunity7rabbita2js7Error__9wrap__ffi(op, (v) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(v);
  }, (e) => {
    res.val = new _M0DTPB6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(new _M0DTPC15error5Error54moonbit_2dcommunity_2frabbita_2fjs_2eError___2eError__(e));
  });
  const _bind$3 = res.val;
  if (_bind$3.$tag === 1) {
    const _Ok = _bind$3;
    const _v = _Ok._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E2Ok(map_ok(_v));
  } else {
    const _Err = _bind$3;
    const _e = _Err._0;
    return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP319moonbit_2dcommunity7rabbita2js7Error__E3Err(_e);
  }
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok$46$opt) {
  let map_ok;
  if (map_ok$46$opt === undefined) {
    map_ok = _M0MP319moonbit_2dcommunity7rabbita2js5Value4castGRP319moonbit_2dcommunity7rabbita2js5ValueE;
  } else {
    const _Some = map_ok$46$opt;
    map_ok = _Some;
  }
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__12wrap_2einnerGRP319moonbit_2dcommunity7rabbita2js5ValueE(op, map_ok);
}
function _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(self, key, value) {
  _M0MP319moonbit_2dcommunity7rabbita2js5Value8set__ffi(self, key, value);
}
function _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self) {
  const _Error_ = self;
  const _inner = _Error_._0;
  const cause = _M0MP319moonbit_2dcommunity7rabbita2js7Error__10cause__ffi(_inner);
  return !_M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(cause) ? new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(cause) : _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__;
}
function _M0IP319moonbit_2dcommunity7rabbita2js7Error__PB4Show6output(self, logger) {
  logger.method_table.method_0(logger.self, "@js.Error: ");
  const _Error_ = self;
  const _inner = _Error_._0;
  _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _inner);
  const _bind$3 = _M0MP319moonbit_2dcommunity7rabbita2js7Error__5cause(self);
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    const _cause_inner = _Some._0;
    logger.method_table.method_0(logger.self, "\n  caused by:\n");
    _M0MPB6Logger13write__objectGRP319moonbit_2dcommunity7rabbita2js5ValueE(logger, _cause_inner);
    return;
  } else {
    return;
  }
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
    let _tmp$2 = 0;
    while (true) {
      const _p$3 = _tmp$2;
      if (_p$3 < _p) {
        const _p$4 = _M0MP319moonbit_2dcommunity7rabbita2js5Value16get__with__indexGRP319moonbit_2dcommunity7rabbita2js5ValueE(items, _p$3);
        _p$2.buf[_p$3] = _p$4;
        _tmp$2 = _p$3 + 1 | 0;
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
function _M0FP36vectie14moontown_2dweb6bridge9defaulted(item, f) {
  return _M0MP319moonbit_2dcommunity7rabbita2js5Value13is__undefined(item) ? f() : item;
}
function _M0FP36vectie14moontown_2dweb6bridge6object(items) {
  const obj = _M0MP319moonbit_2dcommunity7rabbita2js6Object3new();
  const _bind$3 = items.len;
  const _bind$4 = items.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const _foreach_element = _bind$4[_];
      const _k = _foreach_element._0;
      const _v = _foreach_element._1;
      _M0MP319moonbit_2dcommunity7rabbita2js6Object3setGsRP319moonbit_2dcommunity7rabbita2js5ValueE(obj, _k, _v);
      _tmp$2 = _ + 1 | 0;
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
function _M0FP36vectie14moontown_2dweb6bridge7checked(action) {
  return _M0MP319moonbit_2dcommunity7rabbita2js7Error__4wrapGRP319moonbit_2dcommunity7rabbita2js5ValueE(action, undefined);
}
function _M0FP36vectie14moontown_2dweb6bridge7invalid(error) {
  return new _M0DTPC16result6ResultGRP319moonbit_2dcommunity7rabbita2js5ValueRP36vectie14moontown_2dweb6bridge7InvalidE3Err(new _M0DTPC15error5Error52vectie_2fmoontown_2dweb_2fbridge_2eInvalid_2eInvalid(error));
}
function _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS840(_state) {
  const _State_0 = _state;
  const _cont_param = _State_0._0;
  if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "0"))) {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "1")));
  } else {
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param, "1"));
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$2));
  }
}
function _M0FP36vectie14moontown_2dweb6bridge4wait(action, _cont, _err_cont) {
  const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Promise");
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge7checked(action);
  let _tmp$3;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$3 = _ok._0;
  } else {
    return _bind$3;
  }
  const promise = _M0FP36vectie14moontown_2dweb6bridge4call(_tmp$2, "resolve", [_tmp$3]);
  const _p = (data) => _M0FP36vectie14moontown_2dweb6bridge4list([true, data]);
  const _p$2 = (cause) => _M0FP36vectie14moontown_2dweb6bridge4list([false, cause]);
  const guarded = _M0FP36vectie14moontown_2dweb6bridge4call(promise, "then", [_p, _p$2]);
  const _bind$4 = _M0MP311moonbitlang5async9js__async7Promise4waitGRP319moonbit_2dcommunity7rabbita2js5ValueE(guarded, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async15AbortControllerE4None__, (_cont_param) => {
    let _err;
    _L: {
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS840(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_cont_param));
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        const _err$2 = _bind$5;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        _cont(_payload);
        return;
      } else {
        return;
      }
    }
    _err_cont(_err);
  }, _err_cont);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$5 = _tmp$4;
  if (_tmp$5.$tag === 1) {
    const _Some = _tmp$5;
    const _payload = _Some._0;
    return _M0FP36vectie14moontown_2dweb6bridge4waitN16_2aasync__driverS840(new _M0DTP36vectie14moontown_2dweb6bridge42_24vectie_2fmoontown_2dweb_2fbridge_2ewaitL5StateS2368State__0(_payload));
  } else {
    return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
  }
}
function _M0FP36vectie14moontown_2dweb6bridge6reject(error) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Promise"), "reject", [error]);
}
function _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS859(_state) {
  const _$42$try$47$187 = _state;
  const _try_err = _$42$try$47$187._0;
  let cause;
  _L: {
    switch (_try_err.$tag) {
      case 2: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE3Err(_try_err);
      }
      case 1: {
        const _Error_ = _try_err;
        const _cause = _Error_._0;
        cause = _cause;
        break _L;
      }
      case 3: {
        const _Invalid = _try_err;
        const _cause$2 = _Invalid._0;
        cause = _cause$2;
        break _L;
      }
      default: {
        const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
        const _p = _M0FP15Error10to__string(_try_err);
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6reject(_M0FP36vectie14moontown_2dweb6bridge9construct(_tmp$2, [_p]))));
      }
    }
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6reject(cause)));
}
function _M0FP36vectie14moontown_2dweb6bridge7promise(action) {
  const _p = _M0MP311moonbitlang5async9js__async7Promise11from__asyncGRP319moonbit_2dcommunity7rabbita2js5ValueE((_cont, _err_cont) => {
    let _err;
    _L: {
      const _bind$3 = action(_cont, (_cont_param) => {
        let _err$2;
        _L$2: {
          const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS859(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_cont_param));
          let _tmp$2;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp$2 = _ok._0;
          } else {
            const _err$3 = _bind$4;
            _err$2 = _err$3._0;
            break _L$2;
          }
          const _tmp$3 = _tmp$2;
          if (_tmp$3.$tag === 1) {
            const _Some = _tmp$3;
            const _payload = _Some._0;
            _cont(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont(_err$2);
      });
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        const _err$2 = _bind$3;
        _err = _err$2._0;
        break _L;
      }
      const _tmp$3 = _tmp$2;
      if (_tmp$3.$tag === 1) {
        const _Some = _tmp$3;
        const _payload = _Some._0;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_payload));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    }
    return _M0FP36vectie14moontown_2dweb6bridge7promiseN16_2aasync__driverS859(new _M0DTP36vectie14moontown_2dweb6bridge45_24vectie_2fmoontown_2dweb_2fbridge_2epromiseL5StateS25012_2atry_2f187(_err));
  }, _M0DTPC16option6OptionGRP311moonbitlang5async9js__async11AbortSignalE4None__);
  return _p;
}
function _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(callback, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge6invoke(callback, args));
}
function _M0FP36vectie14moontown_2dweb6bridge7resolve(item, _cont, _err_cont) {
  return _M0FP36vectie14moontown_2dweb6bridge4wait(() => item, _cont, _err_cont);
}
function _M0FP36vectie14moontown_2dweb6bridge13checked__call(target, key, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge4call(target, key, args));
}
function _M0FP36vectie14moontown_2dweb6bridge18checked__construct(target, args) {
  return _M0FP36vectie14moontown_2dweb6bridge7checked(() => _M0FP36vectie14moontown_2dweb6bridge9construct(target, args));
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4sizeS891(b) {
  return _M0MPC16double6Double7to__int(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(b, "length")));
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN2atS892(b, i) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(b, "readUInt32BE", [i]);
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN5sliceS893(input, start, stop) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(input, "subarray", [start, stop]);
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN6concatS894(parts) {
  return _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "concat", [_M0FP36vectie14moontown_2dweb6bridge4list(parts)]);
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4wordS895(n) {
  const buffer = _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge6global("Buffer"), "alloc", [4]);
  _M0FP36vectie14moontown_2dweb6bridge4call(buffer, "writeUInt32BE", [n]);
  return buffer;
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__png(input, zlib) {
  if (_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4sizeS891(input) > 32 && (_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN2atS892(input, 0)) === 2303741511 && _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN2atS892(input, 4)) === 218765834)) {
    let cursor = 8;
    let first = -1;
    const pieces = new _M0TPB5ArrayGRP319moonbit_2dcommunity7rabbita2js5ValueE([], 0);
    while (true) {
      if ((cursor + 12 | 0) <= _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4sizeS891(input)) {
        const length = _M0MPC16double6Double7to__int(_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN2atS892(input, cursor)));
        if (length >= 0 && length <= ((_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4sizeS891(input) - cursor | 0) - 12 | 0)) {
          if (_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN2atS892(input, cursor + 4 | 0)) === 1229209940) {
            if (first < 0) {
              first = cursor;
            }
            const checksum = _M0FP36vectie14moontown_2dweb6bridge4call(zlib, "crc32", [_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN5sliceS893(input, cursor + 4 | 0, (cursor + 8 | 0) + length | 0)]);
            if (_M0FP36vectie14moontown_2dweb6bridge5equal(checksum, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN2atS892(input, (cursor + 8 | 0) + length | 0))) {
              _M0MPC15array5Array4pushGRP319moonbit_2dcommunity7rabbita2js5ValueE(pieces, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN5sliceS893(input, cursor + 8 | 0, (cursor + 8 | 0) + length | 0));
            } else {
              $panic("Corrupt PNG image data");
            }
          } else {
            if (first >= 0) {
              break;
            }
          }
          cursor = cursor + (length + 12 | 0) | 0;
        } else {
          return input;
        }
        continue;
      } else {
        break;
      }
    }
    if (first >= 0) {
      const data = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN6concatS894(_M0MPC15array10FixedArray11from__arrayGRP319moonbit_2dcommunity7rabbita2js5ValueE(new _M0TPB9ArrayViewGRP319moonbit_2dcommunity7rabbita2js5ValueE(pieces.buf, 0, pieces.len)));
      const raw = _M0FP36vectie14moontown_2dweb6bridge4call(zlib, "inflateSync", [data]);
      let best = data;
      let _bind_buf = [0, 1];
      let _bind_len = 2;
      const _bind$3 = _bind_len;
      const _bind$4 = _bind_buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$3) {
          const strategy = _bind$4[_];
          const candidate = _M0FP36vectie14moontown_2dweb6bridge4call(zlib, "deflateSync", [raw, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "level", _1: 9 }, { _0: "strategy", _1: strategy }], 2))]);
          if (_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4sizeS891(candidate) < _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4sizeS891(best)) {
            best = candidate;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if ((_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4sizeS891(best) + 12 | 0) >= (cursor - first | 0)) {
        return input;
      }
      if (_M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge4call(raw, "equals", [_M0FP36vectie14moontown_2dweb6bridge4call(zlib, "inflateSync", [best])]))) {
        const chunk = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN6concatS894([_M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN5sliceS893(input, first + 4 | 0, first + 8 | 0), best]);
        const _tmp$3 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN5sliceS893(input, 0, first);
        const _p = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4sizeS891(best);
        return _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN6concatS894([_tmp$3, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4wordS895(_p), chunk, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4wordS895(_M0FP36vectie14moontown_2dweb6bridge4call(zlib, "crc32", [chunk])), _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN5sliceS893(input, cursor, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__pngN4sizeS891(input))]);
      } else {
        return $panic("PNG round trip mismatch");
      }
    } else {
      return input;
    }
  } else {
    return input;
  }
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS925(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_files = _State_0._1;
        const _cont_param = _State_0._0;
        v_files.val = _cont_param;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge6global("console");
        const _p = `Static MoonBit product assembled: ${_M0FP36vectie14moontown_2dweb6bridge4text(_M0FP36vectie14moontown_2dweb6bridge3get(v_files.val, "length"))} files`;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "log", [_p]);
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([], 0))));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_files$2 = _State_1._3;
        const v_files_under = _State_1._2;
        const v_dist_root = _State_1._1;
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_files_under.val, [v_dist_root.val]);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param$2) => {
          let _err;
          _L$2: {
            const _bind$6 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__0(_cont_param$2, v_files$2));
            let _tmp$5;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _tmp$5 = _ok._0;
            } else {
              const _err$2 = _bind$6;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$5;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$5 = _ok._0;
        } else {
          return _bind$5;
        }
        const _tmp$6 = _tmp$5;
        if (_tmp$6.$tag === 1) {
          const _Some = _tmp$6;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__0(_payload, v_files$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_2 = _state$2;
        const _arg = _State_2._8;
        const _err_cont$2 = _State_2._7;
        const _cont$2 = _State_2._6;
        const v_files$3 = _State_2._5;
        const v_assemble = _State_2._4;
        const v_files_under$2 = _State_2._3;
        const v__b_r_o_w_s_e_r__f_i_l_e_s = _State_2._2;
        const v_dist_root$2 = _State_2._1;
        const _cont_param$2 = _State_2._0;
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg, "parse", [_cont_param$2]);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        v__b_r_o_w_s_e_r__f_i_l_e_s.val = _tmp$7;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_assemble.val, []);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$9 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__1(_cont_param$3, v_dist_root$2, v_files_under$2, v_files$3, _cont$2, _err_cont$2));
            let _tmp$9;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _tmp$9 = _ok._0;
            } else {
              const _err$2 = _bind$9;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$10 = _tmp$9;
            if (_tmp$10.$tag === 1) {
              const _Some = _tmp$10;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$10 = _tmp$9;
        if (_tmp$10.$tag === 1) {
          const _Some = _tmp$10;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__1(_payload, v_dist_root$2, v_files_under$2, v_files$3, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS926(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_target_path = _State_1._3;
        const v_source_path = _State_1._2;
        const bindings = _State_1._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "copyFile"), [v_source_path, v_target_path]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__0(_cont_param));
            let _tmp$4;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$5 = _tmp$4;
            if (_tmp$5.$tag === 1) {
              const _Some = _tmp$5;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._6;
        const _cont$2 = _State_2._5;
        const v_target_path$2 = _State_2._4;
        const v_relative_path = _State_2._3;
        const v_source_path$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _cont_param = _State_2._0;
        const _p = "// Generated from src/ui/town-web/";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param, "startsWith", [_p]);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$6)) {
          const _p$2 = "platform-base.js";
          const _p$3 = "platform-scope.js";
          const _p$4 = "performance-probe.js";
          const _p$5 = "viewport.js";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge4list([_p$2, _p$3, _p$4, _p$5]), "includes", [v_relative_path]);
          let _tmp$7;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$7 = _ok._0;
          } else {
            return _bind$6;
          }
          const _p$6 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$7);
          const v_module = _p$6;
          const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "writeFile");
          const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "transformSync");
          const _tmp$10 = { _0: "minify", _1: true };
          const _p$7 = "utf8";
          const _tmp$11 = { _0: "charset", _1: _p$7 };
          const _p$8 = "es2022";
          const _tmp$12 = { _0: "target", _1: _p$8 };
          let _tmp$13;
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(v_module)) {
            const _p$9 = "esm";
            _tmp$13 = _p$9;
          } else {
            const _p$9 = "iife";
            _tmp$13 = _p$9;
          }
          const _tmp$14 = { _0: "format", _1: _tmp$13 };
          const _p$9 = "inline";
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_cont_param, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$10, _tmp$11, _tmp$12, _tmp$14, { _0: "legalComments", _1: _p$9 }], 5))]);
          let _tmp$15;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$15 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$8, [v_target_path$2, _M0FP36vectie14moontown_2dweb6bridge3get(_tmp$15, "code")]);
          let _tmp$16;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$16 = _ok._0;
          } else {
            return _bind$8;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$16));
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__1(undefined, bindings$2, v_source_path$2, v_target_path$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const relative = _State_3._5;
        const v_target_path$3 = _State_3._4;
        const v_relative_path$2 = _State_3._3;
        const v_source_path$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        if (_M0MPC16string6String11has__suffix(relative, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS931)) {
          const _tmp$7 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "readFile");
          const _p$2 = "utf8";
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$7, [v_source_path$3, _p$2]);
          let _tmp$8;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$8 = _ok._0;
          } else {
            return _bind$6;
          }
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param$2) => {
            let _err;
            _L$2: {
              const _bind$8 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__2(_cont_param$2, bindings$3, v_source_path$3, v_relative_path$2, v_target_path$3, _cont$3, _err_cont$3));
              let _tmp$9;
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$9 = _ok._0;
              } else {
                const _err$2 = _bind$8;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$10 = _tmp$9;
              if (_tmp$10.$tag === 1) {
                const _Some = _tmp$10;
                const _payload = _Some._0;
                _cont$3(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$3(_err);
          }, _err_cont$3);
          let _tmp$9;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$9 = _ok._0;
          } else {
            return _bind$7;
          }
          const _tmp$10 = _tmp$9;
          if (_tmp$10.$tag === 1) {
            const _Some = _tmp$10;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__2(_payload, bindings$3, v_source_path$3, v_relative_path$2, v_target_path$3, _cont$3, _err_cont$3);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__1(undefined, bindings$3, v_source_path$3, v_target_path$3, _cont$3, _err_cont$3);
          continue _L;
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const v_target_path$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "writeFile"), [v_target_path$4, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs9pack__png(_cont_param$2, _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "zlib"))]);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$7));
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$4 = _State_5._7;
        const _cont$4 = _State_5._6;
        const relative$2 = _State_5._5;
        const v_target_path$5 = _State_5._4;
        const v_relative_path$3 = _State_5._3;
        const v_source_path$4 = _State_5._2;
        const bindings$5 = _State_5._1;
        if (_M0MPC16string6String11has__prefix(relative$2, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS932) && _M0MPC16string6String11has__suffix(relative$2, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS933)) {
          const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "readFile"), [v_source_path$4]);
          let _tmp$8;
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _tmp$8 = _ok._0;
          } else {
            return _bind$7;
          }
          const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$8, (_cont_param$3) => {
            let _err;
            _L$2: {
              const _bind$9 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__4(_cont_param$3, bindings$5, v_target_path$5));
              let _tmp$9;
              if (_bind$9.$tag === 1) {
                const _ok = _bind$9;
                _tmp$9 = _ok._0;
              } else {
                const _err$2 = _bind$9;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$10 = _tmp$9;
              if (_tmp$10.$tag === 1) {
                const _Some = _tmp$10;
                const _payload = _Some._0;
                _cont$4(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$4(_err);
          }, _err_cont$4);
          let _tmp$9;
          if (_bind$8.$tag === 1) {
            const _ok = _bind$8;
            _tmp$9 = _ok._0;
          } else {
            return _bind$8;
          }
          const _tmp$10 = _tmp$9;
          if (_tmp$10.$tag === 1) {
            const _Some = _tmp$10;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__4(_payload, bindings$5, v_target_path$5);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__3(undefined, bindings$5, v_source_path$4, v_relative_path$3, v_target_path$5, relative$2, _cont$4, _err_cont$4);
          continue _L;
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _arg = _State_6._3;
        const _arg$2 = _State_6._2;
        const v_target_path$6 = _State_6._1;
        const _cont_param$3 = _State_6._0;
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_arg, [_cont_param$3]);
        let _tmp$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_arg$2, [v_target_path$6, _tmp$8]);
        let _tmp$9;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$9 = _ok._0;
        } else {
          return _bind$8;
        }
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$9));
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$5 = _State_7._6;
        const _cont$5 = _State_7._5;
        const v_target_path$7 = _State_7._4;
        const v_relative_path$4 = _State_7._3;
        const v_source_path$5 = _State_7._2;
        const bindings$6 = _State_7._1;
        const relative$3 = _M0FP36vectie14moontown_2dweb6bridge4text(v_relative_path$4);
        let _tmp$10;
        if (_M0MPC16string6String11has__prefix(relative$3, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS934) && _M0MPC16string6String11has__suffix(relative$3, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS935)) {
          _tmp$10 = true;
        } else {
          const _p$2 = "communication-hall.js";
          const _p$3 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_relative_path$4, _p$2);
          _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge5truth(_M0FP36vectie14moontown_2dweb6bridge11alternative(_p$3, () => {
            const _p$4 = "communication-hall-replay.js";
            const _p$5 = _M0FP36vectie14moontown_2dweb6bridge5equal(v_relative_path$4, _p$4);
            return _p$5;
          }));
        }
        if (_tmp$10) {
          const _arg$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$6, "writeFile");
          const _arg$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$6, "compact");
          const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$6, "readFile");
          const _p$2 = "utf8";
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$11, [v_source_path$5, _p$2]);
          let _tmp$12;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _tmp$12 = _ok._0;
          } else {
            return _bind$9;
          }
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$12, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$11 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__6(_cont_param$4, v_target_path$7, _arg$3, _arg$4));
              let _tmp$13;
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _tmp$13 = _ok._0;
              } else {
                const _err$2 = _bind$11;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$14 = _tmp$13;
              if (_tmp$14.$tag === 1) {
                const _Some = _tmp$14;
                const _payload = _Some._0;
                _cont$5(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$5(_err);
          }, _err_cont$5);
          let _tmp$13;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$13 = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$14 = _tmp$13;
          if (_tmp$14.$tag === 1) {
            const _Some = _tmp$14;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__6(_payload, v_target_path$7, _arg$3, _arg$4);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__5(undefined, bindings$6, v_source_path$5, v_relative_path$4, v_target_path$7, relative$3, _cont$5, _err_cont$5);
          continue _L;
        }
      }
      default: {
        const _State_8 = _state$2;
        const _err_cont$6 = _State_8._6;
        const _cont$6 = _State_8._5;
        const v_relative_path$5 = _State_8._4;
        const v_source_path$6 = _State_8._3;
        const v_staging_root = _State_8._2;
        const bindings$7 = _State_8._1;
        const _cont_param$4 = _State_8._0;
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$4, "isFile", []);
        let _tmp$11;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$11 = _ok._0;
        } else {
          return _bind$9;
        }
        const _p$2 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$11);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$2)) {
          const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$3 = `Required product input is not a file: ${_M0FP36vectie14moontown_2dweb6bridge4text(v_source_path$6)}`;
          const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$12, [_p$3]);
          let _tmp$13;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _tmp$13 = _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$13);
          let _tmp$14;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            _tmp$14 = _ok._0;
          } else {
            return _bind$11;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$14));
        }
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$7, "path"), "join", [v_staging_root.val, v_relative_path$5]);
        let v_target_path$8;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          v_target_path$8 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$12 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$7, "mkdir");
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$7, "path"), "dirname", [v_target_path$8]);
        let _tmp$13;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$13 = _ok._0;
        } else {
          return _bind$11;
        }
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$12, [_tmp$13, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
        let _tmp$14;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$14 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param$5) => {
          let _err;
          _L$2: {
            const _bind$14 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__7(_cont_param$5, bindings$7, v_source_path$6, v_relative_path$5, v_target_path$8, _cont$6, _err_cont$6));
            let _tmp$15;
            if (_bind$14.$tag === 1) {
              const _ok = _bind$14;
              _tmp$15 = _ok._0;
            } else {
              const _err$2 = _bind$14;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _cont$6(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$6(_err);
        }, _err_cont$6);
        let _tmp$15;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$15 = _ok._0;
        } else {
          return _bind$13;
        }
        const _tmp$16 = _tmp$15;
        if (_tmp$16.$tag === 1) {
          const _Some = _tmp$16;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__7(_payload, bindings$7, v_source_path$6, v_relative_path$5, v_target_path$8, _cont$6, _err_cont$6);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS927(_cont, _state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        const _State_0 = _state$2;
        const v_files = _State_0._1;
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(v_files));
      }
      case 1: {
        const _$42$for_1 = _state$2;
        const _err_cont = _$42$for_1._8;
        const _bind$3 = _$42$for_1._7;
        const _bind$4 = _$42$for_1._6;
        const v_files$2 = _$42$for_1._5;
        const v_relative_directory = _$42$for_1._4;
        const v_root = _$42$for_1._3;
        const v_files_under = _$42$for_1._2;
        const bindings = _$42$for_1._1;
        const _ = _$42$for_1._0;
        if (_ < _bind$4) {
          const item_2185 = _bind$3[_];
          const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path"), "posix"), "join", [v_relative_directory, _M0FP36vectie14moontown_2dweb6bridge3get(item_2185, "name")]);
          let v_relative_path;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            v_relative_path = _ok._0;
          } else {
            return _bind$5;
          }
          const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(item_2185, "isDirectory", []);
          let _tmp$3;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$3 = _ok._0;
          } else {
            return _bind$6;
          }
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$3)) {
            const _arg = _M0FP36vectie14moontown_2dweb6bridge6global("Array");
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_files_under.val, [v_root, v_relative_path]);
            let _tmp$4;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$4 = _ok._0;
            } else {
              return _bind$7;
            }
            const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$9 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS927(_cont, new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__3(_cont_param, bindings, v_files_under, v_root, v_relative_directory, v_files$2, _, _bind$4, _bind$3, _err_cont, _arg));
                let _tmp$5;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _tmp$5 = _ok._0;
                } else {
                  const _err$2 = _bind$9;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$6 = _tmp$5;
                if (_tmp$6.$tag === 1) {
                  const _Some = _tmp$6;
                  const _payload = _Some._0;
                  _cont(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont(_err);
            }, _err_cont);
            let _tmp$5;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$5 = _ok._0;
            } else {
              return _bind$8;
            }
            const _tmp$6 = _tmp$5;
            if (_tmp$6.$tag === 1) {
              const _Some = _tmp$6;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__3(_payload, bindings, v_files_under, v_root, v_relative_directory, v_files$2, _, _bind$4, _bind$3, _err_cont, _arg);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(item_2185, "isFile", []);
            let _tmp$4;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$4 = _ok._0;
            } else {
              return _bind$7;
            }
            if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$4)) {
              const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_files$2, "push", [v_relative_path]);
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _ok._0;
              } else {
                return _bind$8;
              }
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__2(undefined, bindings, v_files_under, v_root, v_relative_directory, v_files$2, _, _bind$4, _bind$3, _err_cont);
              continue _L;
            } else {
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__2(undefined, bindings, v_files_under, v_root, v_relative_directory, v_files$2, _, _bind$4, _bind$3, _err_cont);
              continue _L;
            }
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__0(undefined, v_files$2);
          continue _L;
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._9;
        const _bind$5 = _State_2._8;
        const _bind$6 = _State_2._7;
        const _$2 = _State_2._6;
        const v_files$3 = _State_2._5;
        const v_relative_directory$2 = _State_2._4;
        const v_root$2 = _State_2._3;
        const v_files_under$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2219_2afor__1(_$2 + 1 | 0, bindings$2, v_files_under$2, v_root$2, v_relative_directory$2, v_files$3, _bind$6, _bind$5, _err_cont$2);
        continue _L;
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg = _State_3._10;
        const _err_cont$3 = _State_3._9;
        const _bind$7 = _State_3._8;
        const _bind$8 = _State_3._7;
        const _$3 = _State_3._6;
        const v_files$4 = _State_3._5;
        const v_relative_directory$3 = _State_3._4;
        const v_root$3 = _State_3._3;
        const v_files_under$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param = _State_3._0;
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_files$4, "push", _M0FP36vectie14moontown_2dweb6bridge6spread([_M0FP36vectie14moontown_2dweb6bridge4call(_arg, "from", [_cont_param])]));
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__2(undefined, bindings$3, v_files_under$3, v_root$3, v_relative_directory$3, v_files$4, _$3, _bind$8, _bind$7, _err_cont$3);
        continue _L;
      }
      default: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._5;
        const v_relative_directory$4 = _State_4._4;
        const v_root$4 = _State_4._3;
        const v_files_under$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        const v_files$5 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _p = (v_left, v_right) => _M0FP36vectie14moontown_2dweb6bridge4call(_M0FP36vectie14moontown_2dweb6bridge3get(v_left, "name"), "localeCompare", [_M0FP36vectie14moontown_2dweb6bridge3get(v_right, "name")]);
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$2, "sort", [_p]);
        let _tmp$3;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$3 = _ok._0;
        } else {
          return _bind$10;
        }
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7entries(_tmp$3);
        const _bind$12 = _bind$11.len;
        const _bind$13 = _bind$11.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2219_2afor__1(0, bindings$4, v_files_under$4, v_root$4, v_relative_directory$4, v_files$5, _bind$12, _bind$13, _err_cont$4);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS928(_state) {
  const _State_0 = _state;
  const _arg = _State_0._1;
  const _cont_param = _State_0._0;
  const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_arg, "update", [_cont_param]);
  let _tmp$2;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp$2 = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$3 = _tmp$2;
  const _p = "hex";
  const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$3, "digest", [_p]);
  let _tmp$4;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$4 = _ok._0;
  } else {
    return _bind$4;
  }
  return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$4));
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_files = _State_1._3;
        const v_staging_root = _State_1._2;
        const bindings = _State_1._1;
        const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "writeFile");
        const _tmp$4 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
        const _tmp$5 = v_staging_root.val;
        const _p = "asset-manifest.json";
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$4, "join", [_tmp$5, _p]);
        let _tmp$6;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$6 = _ok._0;
        } else {
          return _bind$3;
        }
        const _tmp$7 = _tmp$6;
        const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
        const _p$2 = "moontown.static-product.v1";
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "stringify", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "schema", _1: _p$2 }, { _0: "files", _1: v_files }], 2))]);
        let _tmp$9;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$9 = _ok._0;
        } else {
          return _bind$4;
        }
        const _p$3 = `${_M0FP36vectie14moontown_2dweb6bridge4text(_tmp$9)}\n`;
        const _p$4 = "utf8";
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$3, [_tmp$7, _p$3, _p$4]);
        let _tmp$10;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$10 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$10, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__0(_cont_param));
            let _tmp$11;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$11 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$12 = _tmp$11;
            if (_tmp$12.$tag === 1) {
              const _Some = _tmp$12;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$11;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$11 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$12 = _tmp$11;
        if (_tmp$12.$tag === 1) {
          const _Some = _tmp$12;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _$42$for_2 = _state$2;
        const _err_cont$2 = _$42$for_2._8;
        const _cont$2 = _$42$for_2._7;
        const _bind$7 = _$42$for_2._6;
        const _bind$8 = _$42$for_2._5;
        const v_files$2 = _$42$for_2._4;
        const v_file_digest = _$42$for_2._3;
        const v_staging_root$2 = _$42$for_2._2;
        const bindings$2 = _$42$for_2._1;
        const _ = _$42$for_2._0;
        if (_ < _bind$8) {
          const item_2764 = _bind$7[_];
          const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "path"), "join", [v_staging_root$2.val, item_2764]);
          let v_file_path;
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            v_file_path = _ok._0;
          } else {
            return _bind$9;
          }
          const relative = _M0FP36vectie14moontown_2dweb6bridge4text(item_2764);
          if (_M0MPC16string6String11has__suffix(relative, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS936) && (_M0MPC16string6String11has__prefix(relative, _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN6recordS937) || relative === "main.js.gz")) {
            const path = _M0FP36vectie14moontown_2dweb6bridge4text(v_file_path);
            const _tmp$13 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "readFile");
            const _p$5 = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(path, 0, path.length - 3 | 0));
            const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$13, [_p$5]);
            let _tmp$14;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$14 = _ok._0;
            } else {
              return _bind$10;
            }
            const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$14, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$12 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__9(_cont_param, bindings$2, v_staging_root$2, v_file_digest, v_files$2, item_2764, v_file_path, relative, _, _bind$8, _bind$7, _cont$2, _err_cont$2));
                let _tmp$15;
                if (_bind$12.$tag === 1) {
                  const _ok = _bind$12;
                  _tmp$15 = _ok._0;
                } else {
                  const _err$2 = _bind$12;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$16 = _tmp$15;
                if (_tmp$16.$tag === 1) {
                  const _Some = _tmp$16;
                  const _payload = _Some._0;
                  _cont$2(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$2(_err);
            }, _err_cont$2);
            let _tmp$15;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$15 = _ok._0;
            } else {
              return _bind$11;
            }
            const _tmp$16 = _tmp$15;
            if (_tmp$16.$tag === 1) {
              const _Some = _tmp$16;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__9(_payload, bindings$2, v_staging_root$2, v_file_digest, v_files$2, item_2764, v_file_path, relative, _, _bind$8, _bind$7, _cont$2, _err_cont$2);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__5(undefined, bindings$2, v_staging_root$2, v_file_digest, v_files$2, item_2764, v_file_path, _, _bind$8, _bind$7, _cont$2, _err_cont$2);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__1(undefined, bindings$2, v_staging_root$2, v_files$2, _cont$2, _err_cont$2);
          continue _L;
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _arg = _State_3._11;
        const _arg$2 = _State_3._10;
        const _err_cont$3 = _State_3._9;
        const _cont$3 = _State_3._8;
        const _bind$9 = _State_3._7;
        const _bind$10 = _State_3._6;
        const _$2 = _State_3._5;
        const v_files$3 = _State_3._4;
        const v_file_digest$2 = _State_3._3;
        const v_staging_root$3 = _State_3._2;
        const bindings$3 = _State_3._1;
        const _cont_param = _State_3._0;
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_files$3, "push", [_M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_arg$2, _arg, { _0: "sha256", _1: _cont_param }], 3))]);
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _ok._0;
        } else {
          return _bind$11;
        }
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2999_2afor__2(_$2 + 1 | 0, bindings$3, v_staging_root$3, v_file_digest$2, v_files$3, _bind$10, _bind$9, _cont$3, _err_cont$3);
        continue _L;
      }
      case 4: {
        const _State_4 = _state$2;
        const _arg$3 = _State_4._11;
        const _err_cont$4 = _State_4._10;
        const _cont$4 = _State_4._9;
        const _bind$12 = _State_4._8;
        const _bind$13 = _State_4._7;
        const _$3 = _State_4._6;
        const v_file_path = _State_4._5;
        const v_files$4 = _State_4._4;
        const v_file_digest$3 = _State_4._3;
        const v_staging_root$4 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _cont_param$2 = _State_4._0;
        const _arg$4 = { _0: "bytes", _1: _M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$2, "size") };
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_file_digest$3.val, [v_file_path]);
        let _tmp$13;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$13 = _ok._0;
        } else {
          return _bind$14;
        }
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$13, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$16 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__3(_cont_param$3, bindings$4, v_staging_root$4, v_file_digest$3, v_files$4, _$3, _bind$13, _bind$12, _cont$4, _err_cont$4, _arg$3, _arg$4));
            let _tmp$14;
            if (_bind$16.$tag === 1) {
              const _ok = _bind$16;
              _tmp$14 = _ok._0;
            } else {
              const _err$2 = _bind$16;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$15 = _tmp$14;
            if (_tmp$15.$tag === 1) {
              const _Some = _tmp$15;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$14;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$14 = _ok._0;
        } else {
          return _bind$15;
        }
        const _tmp$15 = _tmp$14;
        if (_tmp$15.$tag === 1) {
          const _Some = _tmp$15;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__3(_payload, bindings$4, v_staging_root$4, v_file_digest$3, v_files$4, _$3, _bind$13, _bind$12, _cont$4, _err_cont$4, _arg$3, _arg$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _State_5 = _state$2;
        const _err_cont$5 = _State_5._11;
        const _cont$5 = _State_5._10;
        const _bind$16 = _State_5._9;
        const _bind$17 = _State_5._8;
        const _$4 = _State_5._7;
        const v_file_path$2 = _State_5._6;
        const v_relative_path = _State_5._5;
        const v_files$5 = _State_5._4;
        const v_file_digest$4 = _State_5._3;
        const v_staging_root$5 = _State_5._2;
        const bindings$5 = _State_5._1;
        const _arg$5 = { _0: "path", _1: v_relative_path };
        const _bind$18 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "stat"), [v_file_path$2]);
        let _tmp$16;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$16 = _ok._0;
        } else {
          return _bind$18;
        }
        const _bind$19 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$16, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$20 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__4(_cont_param$3, bindings$5, v_staging_root$5, v_file_digest$4, v_files$5, v_file_path$2, _$4, _bind$17, _bind$16, _cont$5, _err_cont$5, _arg$5));
            let _tmp$17;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$17 = _ok._0;
            } else {
              const _err$2 = _bind$20;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$18 = _tmp$17;
            if (_tmp$18.$tag === 1) {
              const _Some = _tmp$18;
              const _payload = _Some._0;
              _cont$5(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$5(_err);
        }, _err_cont$5);
        let _tmp$17;
        if (_bind$19.$tag === 1) {
          const _ok = _bind$19;
          _tmp$17 = _ok._0;
        } else {
          return _bind$19;
        }
        const _tmp$18 = _tmp$17;
        if (_tmp$18.$tag === 1) {
          const _Some = _tmp$18;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__4(_payload, bindings$5, v_staging_root$5, v_file_digest$4, v_files$5, v_file_path$2, _$4, _bind$17, _bind$16, _cont$5, _err_cont$5, _arg$5);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._11;
        const _cont$6 = _State_6._10;
        const _bind$20 = _State_6._9;
        const _bind$21 = _State_6._8;
        const _$5 = _State_6._7;
        const v_file_path$3 = _State_6._6;
        const v_relative_path$2 = _State_6._5;
        const v_files$6 = _State_6._4;
        const v_file_digest$5 = _State_6._3;
        const v_staging_root$6 = _State_6._2;
        const bindings$6 = _State_6._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__5(undefined, bindings$6, v_staging_root$6, v_file_digest$5, v_files$6, v_relative_path$2, v_file_path$3, _$5, _bind$21, _bind$20, _cont$6, _err_cont$6);
        continue _L;
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._12;
        const _cont$7 = _State_7._11;
        const _bind$22 = _State_7._10;
        const _bind$23 = _State_7._9;
        const _$6 = _State_7._8;
        const packed = _State_7._7;
        const v_file_path$4 = _State_7._6;
        const v_relative_path$3 = _State_7._5;
        const v_files$7 = _State_7._4;
        const v_file_digest$6 = _State_7._3;
        const v_staging_root$7 = _State_7._2;
        const bindings$7 = _State_7._1;
        const _cont_param$3 = _State_7._0;
        if (_M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(packed, "length")) < _M0FP36vectie14moontown_2dweb6bridge6number(_M0FP36vectie14moontown_2dweb6bridge3get(_cont_param$3, "size"))) {
          const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$7, "writeFile"), [v_file_path$4, packed]);
          let _tmp$19;
          if (_bind$24.$tag === 1) {
            const _ok = _bind$24;
            _tmp$19 = _ok._0;
          } else {
            return _bind$24;
          }
          const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$19, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$26 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__6(_cont_param$4, bindings$7, v_staging_root$7, v_file_digest$6, v_files$7, v_relative_path$3, v_file_path$4, _$6, _bind$23, _bind$22, _cont$7, _err_cont$7));
              let _tmp$20;
              if (_bind$26.$tag === 1) {
                const _ok = _bind$26;
                _tmp$20 = _ok._0;
              } else {
                const _err$2 = _bind$26;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$21 = _tmp$20;
              if (_tmp$21.$tag === 1) {
                const _Some = _tmp$21;
                const _payload = _Some._0;
                _cont$7(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$7(_err);
          }, _err_cont$7);
          let _tmp$20;
          if (_bind$25.$tag === 1) {
            const _ok = _bind$25;
            _tmp$20 = _ok._0;
          } else {
            return _bind$25;
          }
          const _tmp$21 = _tmp$20;
          if (_tmp$21.$tag === 1) {
            const _Some = _tmp$21;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__6(_payload, bindings$7, v_staging_root$7, v_file_digest$6, v_files$7, v_relative_path$3, v_file_path$4, _$6, _bind$23, _bind$22, _cont$7, _err_cont$7);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__5(undefined, bindings$7, v_staging_root$7, v_file_digest$6, v_files$7, v_relative_path$3, v_file_path$4, _$6, _bind$23, _bind$22, _cont$7, _err_cont$7);
          continue _L;
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._13;
        const _cont$8 = _State_8._12;
        const _bind$24 = _State_8._11;
        const _bind$25 = _State_8._10;
        const _$7 = _State_8._9;
        const source = _State_8._8;
        const relative = _State_8._7;
        const v_file_path$5 = _State_8._6;
        const v_relative_path$4 = _State_8._5;
        const v_files$8 = _State_8._4;
        const v_file_digest$7 = _State_8._3;
        const v_staging_root$8 = _State_8._2;
        const bindings$8 = _State_8._1;
        const _cont_param$4 = _State_8._0;
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$8, "zlib"), "gunzipSync", [_cont_param$4]);
        let decoded;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          decoded = _ok._0;
        } else {
          return _bind$26;
        }
        const _bind$27 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(source, "equals", [decoded]);
        let _tmp$19;
        if (_bind$27.$tag === 1) {
          const _ok = _bind$27;
          _tmp$19 = _ok._0;
        } else {
          return _bind$27;
        }
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$19)) {
          const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$8, "stat"), [v_file_path$5]);
          let _tmp$20;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$20 = _ok._0;
          } else {
            return _bind$28;
          }
          const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param$5) => {
            let _err;
            _L$2: {
              const _bind$30 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__7(_cont_param$5, bindings$8, v_staging_root$8, v_file_digest$7, v_files$8, v_relative_path$4, v_file_path$5, _cont_param$4, _$7, _bind$25, _bind$24, _cont$8, _err_cont$8));
              let _tmp$21;
              if (_bind$30.$tag === 1) {
                const _ok = _bind$30;
                _tmp$21 = _ok._0;
              } else {
                const _err$2 = _bind$30;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$22 = _tmp$21;
              if (_tmp$22.$tag === 1) {
                const _Some = _tmp$22;
                const _payload = _Some._0;
                _cont$8(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$8(_err);
          }, _err_cont$8);
          let _tmp$21;
          if (_bind$29.$tag === 1) {
            const _ok = _bind$29;
            _tmp$21 = _ok._0;
          } else {
            return _bind$29;
          }
          const _tmp$22 = _tmp$21;
          if (_tmp$22.$tag === 1) {
            const _Some = _tmp$22;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__7(_payload, bindings$8, v_staging_root$8, v_file_digest$7, v_files$8, v_relative_path$4, v_file_path$5, _cont_param$4, _$7, _bind$25, _bind$24, _cont$8, _err_cont$8);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          const _p$5 = `Invalid precompressed file ${relative}`;
          const _bind$28 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_p$5);
          let _tmp$20;
          if (_bind$28.$tag === 1) {
            const _ok = _bind$28;
            _tmp$20 = _ok._0;
          } else {
            return _bind$28;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$20));
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._12;
        const _cont$9 = _State_9._11;
        const _bind$28 = _State_9._10;
        const _bind$29 = _State_9._9;
        const _$8 = _State_9._8;
        const relative$2 = _State_9._7;
        const v_file_path$6 = _State_9._6;
        const v_relative_path$5 = _State_9._5;
        const v_files$9 = _State_9._4;
        const v_file_digest$8 = _State_9._3;
        const v_staging_root$9 = _State_9._2;
        const bindings$9 = _State_9._1;
        const _cont_param$5 = _State_9._0;
        const _p$5 = relative$2 === "main.js.gz" ? 3 : 25;
        const options = _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "numiterations", _1: _p$5 }], 1));
        const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$9, "gzipAsync"), [_cont_param$5, options]);
        let _tmp$20;
        if (_bind$30.$tag === 1) {
          const _ok = _bind$30;
          _tmp$20 = _ok._0;
        } else {
          return _bind$30;
        }
        const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$20, (_cont_param$6) => {
          let _err;
          _L$2: {
            const _bind$32 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__8(_cont_param$6, bindings$9, v_staging_root$9, v_file_digest$8, v_files$9, v_relative_path$5, v_file_path$6, relative$2, _cont_param$5, _$8, _bind$29, _bind$28, _cont$9, _err_cont$9));
            let _tmp$21;
            if (_bind$32.$tag === 1) {
              const _ok = _bind$32;
              _tmp$21 = _ok._0;
            } else {
              const _err$2 = _bind$32;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$22 = _tmp$21;
            if (_tmp$22.$tag === 1) {
              const _Some = _tmp$22;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$21;
        if (_bind$31.$tag === 1) {
          const _ok = _bind$31;
          _tmp$21 = _ok._0;
        } else {
          return _bind$31;
        }
        const _tmp$22 = _tmp$21;
        if (_tmp$22.$tag === 1) {
          const _Some = _tmp$22;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2998State__8(_payload, bindings$9, v_staging_root$9, v_file_digest$8, v_files$9, v_relative_path$5, v_file_path$6, relative$2, _cont_param$5, _$8, _bind$29, _bind$28, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      default: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._5;
        const _cont$10 = _State_10._4;
        const v_file_digest$9 = _State_10._3;
        const v_staging_root$10 = _State_10._2;
        const bindings$10 = _State_10._1;
        const _cont_param$6 = _State_10._0;
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_cont_param$6, "sort", []);
        let v_paths;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          v_paths = _ok._0;
        } else {
          return _bind$32;
        }
        const v_files$10 = _M0FP36vectie14moontown_2dweb6bridge4list([]);
        const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge7entries(v_paths);
        const _bind$34 = _bind$33.len;
        const _bind$35 = _bind$33.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2999_2afor__2(0, bindings$10, v_staging_root$10, v_file_digest$9, v_files$10, _bind$34, _bind$35, _cont$10, _err_cont$10);
        continue _L;
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(_state) {
  let _tmp$2 = _state;
  _L: while (true) {
    const _state$2 = _tmp$2;
    switch (_state$2.$tag) {
      case 0: {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_M0FP36vectie14moontown_2dweb6bridge7missing));
      }
      case 1: {
        const _State_1 = _state$2;
        const _err_cont = _State_1._5;
        const _cont = _State_1._4;
        const v_staging_root = _State_1._3;
        const v_dist_root = _State_1._2;
        const bindings = _State_1._1;
        const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "rename"), [v_staging_root.val, v_dist_root.val]);
        let _tmp$3;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$3 = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$5 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__0(_cont_param));
            let _tmp$4;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$4 = _ok._0;
            } else {
              const _err$2 = _bind$5;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$5 = _tmp$4;
            if (_tmp$5.$tag === 1) {
              const _Some = _tmp$5;
              const _payload = _Some._0;
              _cont(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont(_err);
        }, _err_cont);
        let _tmp$4;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$4 = _ok._0;
        } else {
          return _bind$4;
        }
        const _tmp$5 = _tmp$4;
        if (_tmp$5.$tag === 1) {
          const _Some = _tmp$5;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__0(_payload);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 2: {
        const _State_2 = _state$2;
        const _err_cont$2 = _State_2._5;
        const _cont$2 = _State_2._4;
        const v_staging_root$2 = _State_2._3;
        const v_dist_root$2 = _State_2._2;
        const bindings$2 = _State_2._1;
        const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$2, "rm"), [v_dist_root$2.val, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "force", _1: true }], 2))]);
        let _tmp$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$6, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$7 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__1(_cont_param, bindings$2, v_dist_root$2, v_staging_root$2, _cont$2, _err_cont$2));
            let _tmp$7;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$7 = _ok._0;
            } else {
              const _err$2 = _bind$7;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$8 = _tmp$7;
            if (_tmp$8.$tag === 1) {
              const _Some = _tmp$8;
              const _payload = _Some._0;
              _cont$2(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$2(_err);
        }, _err_cont$2);
        let _tmp$7;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _tmp$7 = _ok._0;
        } else {
          return _bind$6;
        }
        const _tmp$8 = _tmp$7;
        if (_tmp$8.$tag === 1) {
          const _Some = _tmp$8;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__1(_payload, bindings$2, v_dist_root$2, v_staging_root$2, _cont$2, _err_cont$2);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 3: {
        const _State_3 = _state$2;
        const _err_cont$3 = _State_3._7;
        const _cont$3 = _State_3._6;
        const v_write_asset_manifest = _State_3._5;
        const v_staging_root$3 = _State_3._4;
        const v_dist_root$3 = _State_3._3;
        const v_frontend_root = _State_3._2;
        const bindings$3 = _State_3._1;
        const _tmp$9 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "execFileSync");
        const _p = "moon";
        const _p$2 = "run";
        const _p$3 = "scripts/pack-wenyu-browser-geometry.mbtx";
        const _tmp$10 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$2, _p$3, v_staging_root$3.val]);
        const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "path");
        const _tmp$12 = v_frontend_root.val;
        const _p$4 = "../../..";
        const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "resolve", [_tmp$12, _p$4]);
        let _tmp$13;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$13 = _ok._0;
        } else {
          return _bind$7;
        }
        const _tmp$14 = { _0: "cwd", _1: _tmp$13 };
        const _p$5 = "inherit";
        const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$9, [_p, _tmp$10, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$14, { _0: "stdio", _1: _p$5 }], 2))]);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$15 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "execFileSync");
        const _tmp$16 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge6global("process"), "execPath");
        const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "path");
        const _tmp$18 = v_frontend_root.val;
        const _p$6 = "scripts/bake-public-world.mjs";
        const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$17, "join", [_tmp$18, _p$6]);
        let _tmp$19;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$19 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$20 = _M0FP36vectie14moontown_2dweb6bridge4list([_tmp$19, v_staging_root$3.val]);
        const _p$7 = "inherit";
        const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$15, [_tmp$16, _tmp$20, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "stdio", _1: _p$7 }], 1))]);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$21 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "execFileSync");
        const _p$8 = "moon";
        const _p$9 = "run";
        const _p$10 = "scripts/optimize-town-ui.mbtx";
        const _tmp$22 = _M0FP36vectie14moontown_2dweb6bridge4list([_p$9, _p$10, v_staging_root$3.val]);
        const _tmp$23 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$3, "path");
        const _tmp$24 = v_frontend_root.val;
        const _p$11 = "../../..";
        const _bind$11 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$23, "resolve", [_tmp$24, _p$11]);
        let _tmp$25;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$25 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$26 = { _0: "cwd", _1: _tmp$25 };
        const _p$12 = "inherit";
        const _bind$12 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$21, [_p$8, _tmp$22, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([_tmp$26, { _0: "stdio", _1: _p$12 }], 2))]);
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_write_asset_manifest.val, []);
        let _tmp$27;
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _tmp$27 = _ok._0;
        } else {
          return _bind$13;
        }
        const _bind$14 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$27, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$15 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__2(_cont_param, bindings$3, v_dist_root$3, v_staging_root$3, _cont$3, _err_cont$3));
            let _tmp$28;
            if (_bind$15.$tag === 1) {
              const _ok = _bind$15;
              _tmp$28 = _ok._0;
            } else {
              const _err$2 = _bind$15;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$29 = _tmp$28;
            if (_tmp$29.$tag === 1) {
              const _Some = _tmp$29;
              const _payload = _Some._0;
              _cont$3(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$3(_err);
        }, _err_cont$3);
        let _tmp$28;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          _tmp$28 = _ok._0;
        } else {
          return _bind$14;
        }
        const _tmp$29 = _tmp$28;
        if (_tmp$29.$tag === 1) {
          const _Some = _tmp$29;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__2(_payload, bindings$3, v_dist_root$3, v_staging_root$3, _cont$3, _err_cont$3);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 4: {
        const _State_4 = _state$2;
        const _err_cont$4 = _State_4._8;
        const _cont$4 = _State_4._7;
        const v_write_asset_manifest$2 = _State_4._6;
        const v_copy_required_file = _State_4._5;
        const v_staging_root$4 = _State_4._4;
        const v_dist_root$4 = _State_4._3;
        const v_frontend_root$2 = _State_4._2;
        const bindings$4 = _State_4._1;
        const _tmp$30 = v_copy_required_file.val;
        const _bind$15 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "path"), "resolve", [v_frontend_root$2.val, _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "KNOWLEDGE_DOMAIN_CATALOG_SOURCE")]);
        let _tmp$31;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$31 = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$30, [_tmp$31, _M0FP36vectie14moontown_2dweb6bridge3get(bindings$4, "KNOWLEDGE_DOMAIN_CATALOG_TARGET")]);
        let _tmp$32;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _tmp$32 = _ok._0;
        } else {
          return _bind$16;
        }
        const _bind$17 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$32, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$18 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__3(_cont_param, bindings$4, v_frontend_root$2, v_dist_root$4, v_staging_root$4, v_write_asset_manifest$2, _cont$4, _err_cont$4));
            let _tmp$33;
            if (_bind$18.$tag === 1) {
              const _ok = _bind$18;
              _tmp$33 = _ok._0;
            } else {
              const _err$2 = _bind$18;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$34 = _tmp$33;
            if (_tmp$34.$tag === 1) {
              const _Some = _tmp$34;
              const _payload = _Some._0;
              _cont$4(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$4(_err);
        }, _err_cont$4);
        let _tmp$33;
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _tmp$33 = _ok._0;
        } else {
          return _bind$17;
        }
        const _tmp$34 = _tmp$33;
        if (_tmp$34.$tag === 1) {
          const _Some = _tmp$34;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__3(_payload, bindings$4, v_frontend_root$2, v_dist_root$4, v_staging_root$4, v_write_asset_manifest$2, _cont$4, _err_cont$4);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 5: {
        const _$42$for_5 = _state$2;
        const _err_cont$5 = _$42$for_5._11;
        const _cont$5 = _$42$for_5._10;
        const _bind$18 = _$42$for_5._9;
        const _bind$19 = _$42$for_5._8;
        const v_write_asset_manifest$3 = _$42$for_5._7;
        const v_copy_required_file$2 = _$42$for_5._6;
        const v_staging_root$5 = _$42$for_5._5;
        const v_dist_root$5 = _$42$for_5._4;
        const v_asset_root = _$42$for_5._3;
        const v_frontend_root$3 = _$42$for_5._2;
        const bindings$5 = _$42$for_5._1;
        const _ = _$42$for_5._0;
        if (_ < _bind$19) {
          const item_3687 = _bind$18[_];
          const _p$13 = "landmark-studio/wlxk.html";
          const _p$14 = _M0FP36vectie14moontown_2dweb6bridge5equal(item_3687, _p$13);
          if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$14)) {
            const _bind$20 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$5, "reviewedTour"), []);
            let _tmp$35;
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _tmp$35 = _ok._0;
            } else {
              return _bind$20;
            }
            const _bind$21 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$35, (_cont_param) => {
              let _err;
              _L$2: {
                const _bind$22 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__9(_cont_param, bindings$5, v_frontend_root$3, v_asset_root, v_dist_root$5, v_staging_root$5, v_copy_required_file$2, v_write_asset_manifest$3, item_3687, _, _bind$19, _bind$18, _cont$5, _err_cont$5));
                let _tmp$36;
                if (_bind$22.$tag === 1) {
                  const _ok = _bind$22;
                  _tmp$36 = _ok._0;
                } else {
                  const _err$2 = _bind$22;
                  _err = _err$2._0;
                  break _L$2;
                }
                const _tmp$37 = _tmp$36;
                if (_tmp$37.$tag === 1) {
                  const _Some = _tmp$37;
                  const _payload = _Some._0;
                  _cont$5(_payload);
                  return;
                } else {
                  return;
                }
              }
              _err_cont$5(_err);
            }, _err_cont$5);
            let _tmp$36;
            if (_bind$21.$tag === 1) {
              const _ok = _bind$21;
              _tmp$36 = _ok._0;
            } else {
              return _bind$21;
            }
            const _tmp$37 = _tmp$36;
            if (_tmp$37.$tag === 1) {
              const _Some = _tmp$37;
              const _payload = _Some._0;
              _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__9(_payload, bindings$5, v_frontend_root$3, v_asset_root, v_dist_root$5, v_staging_root$5, v_copy_required_file$2, v_write_asset_manifest$3, item_3687, _, _bind$19, _bind$18, _cont$5, _err_cont$5);
              continue _L;
            } else {
              return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
            }
          } else {
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__7(undefined, bindings$5, v_frontend_root$3, v_asset_root, v_dist_root$5, v_staging_root$5, v_copy_required_file$2, v_write_asset_manifest$3, item_3687, _, _bind$19, _bind$18, _cont$5, _err_cont$5);
            continue _L;
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__4(undefined, bindings$5, v_frontend_root$3, v_dist_root$5, v_staging_root$5, v_copy_required_file$2, v_write_asset_manifest$3, _cont$5, _err_cont$5);
          continue _L;
        }
      }
      case 6: {
        const _State_6 = _state$2;
        const _err_cont$6 = _State_6._12;
        const _cont$6 = _State_6._11;
        const _bind$20 = _State_6._10;
        const _bind$21 = _State_6._9;
        const _$2 = _State_6._8;
        const v_write_asset_manifest$4 = _State_6._7;
        const v_copy_required_file$3 = _State_6._6;
        const v_staging_root$6 = _State_6._5;
        const v_dist_root$6 = _State_6._4;
        const v_asset_root$2 = _State_6._3;
        const v_frontend_root$4 = _State_6._2;
        const bindings$6 = _State_6._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829_2afor__5(_$2 + 1 | 0, bindings$6, v_frontend_root$4, v_asset_root$2, v_dist_root$6, v_staging_root$6, v_copy_required_file$3, v_write_asset_manifest$4, _bind$21, _bind$20, _cont$6, _err_cont$6);
        continue _L;
      }
      case 7: {
        const _State_7 = _state$2;
        const _err_cont$7 = _State_7._13;
        const _cont$7 = _State_7._12;
        const _bind$22 = _State_7._11;
        const _bind$23 = _State_7._10;
        const _$3 = _State_7._9;
        const v_relative_path = _State_7._8;
        const v_write_asset_manifest$5 = _State_7._7;
        const v_copy_required_file$4 = _State_7._6;
        const v_staging_root$7 = _State_7._5;
        const v_dist_root$7 = _State_7._4;
        const v_asset_root$3 = _State_7._3;
        const v_frontend_root$5 = _State_7._2;
        const bindings$7 = _State_7._1;
        const _tmp$35 = v_copy_required_file$4.val;
        const _bind$24 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$7, "resolveRuntimeAssetPath"), [v_asset_root$3.val, v_relative_path]);
        let _tmp$36;
        if (_bind$24.$tag === 1) {
          const _ok = _bind$24;
          _tmp$36 = _ok._0;
        } else {
          return _bind$24;
        }
        const _bind$25 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$35, [_tmp$36, v_relative_path]);
        let _tmp$37;
        if (_bind$25.$tag === 1) {
          const _ok = _bind$25;
          _tmp$37 = _ok._0;
        } else {
          return _bind$25;
        }
        const _bind$26 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$37, (_cont_param) => {
          let _err;
          _L$2: {
            const _bind$27 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__6(_cont_param, bindings$7, v_frontend_root$5, v_asset_root$3, v_dist_root$7, v_staging_root$7, v_copy_required_file$4, v_write_asset_manifest$5, _$3, _bind$23, _bind$22, _cont$7, _err_cont$7));
            let _tmp$38;
            if (_bind$27.$tag === 1) {
              const _ok = _bind$27;
              _tmp$38 = _ok._0;
            } else {
              const _err$2 = _bind$27;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$39 = _tmp$38;
            if (_tmp$39.$tag === 1) {
              const _Some = _tmp$39;
              const _payload = _Some._0;
              _cont$7(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$7(_err);
        }, _err_cont$7);
        let _tmp$38;
        if (_bind$26.$tag === 1) {
          const _ok = _bind$26;
          _tmp$38 = _ok._0;
        } else {
          return _bind$26;
        }
        const _tmp$39 = _tmp$38;
        if (_tmp$39.$tag === 1) {
          const _Some = _tmp$39;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__6(_payload, bindings$7, v_frontend_root$5, v_asset_root$3, v_dist_root$7, v_staging_root$7, v_copy_required_file$4, v_write_asset_manifest$5, _$3, _bind$23, _bind$22, _cont$7, _err_cont$7);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 8: {
        const _State_8 = _state$2;
        const _err_cont$8 = _State_8._14;
        const _cont$8 = _State_8._13;
        const _bind$27 = _State_8._12;
        const _bind$28 = _State_8._11;
        const _$4 = _State_8._10;
        const v_runtime = _State_8._9;
        const v_relative_path$2 = _State_8._8;
        const v_write_asset_manifest$6 = _State_8._7;
        const v_copy_required_file$5 = _State_8._6;
        const v_staging_root$8 = _State_8._5;
        const v_dist_root$8 = _State_8._4;
        const v_asset_root$4 = _State_8._3;
        const v_frontend_root$6 = _State_8._2;
        const bindings$8 = _State_8._1;
        const _cont_param = _State_8._0;
        const _bind$29 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(v_runtime, "equals", [_cont_param]);
        let _tmp$40;
        if (_bind$29.$tag === 1) {
          const _ok = _bind$29;
          _tmp$40 = _ok._0;
        } else {
          return _bind$29;
        }
        const _p$13 = !_M0FP36vectie14moontown_2dweb6bridge5truth(_tmp$40);
        if (_M0FP36vectie14moontown_2dweb6bridge5truth(_p$13)) {
          const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge6global("Error");
          const _p$14 = "Run node scripts/derive-wlxk.mjs before packaging WLXK";
          const _bind$30 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$41, [_p$14]);
          let _tmp$42;
          if (_bind$30.$tag === 1) {
            const _ok = _bind$30;
            _tmp$42 = _ok._0;
          } else {
            return _bind$30;
          }
          const _bind$31 = _M0FP36vectie14moontown_2dweb6bridge7invalid(_tmp$42);
          let _tmp$43;
          if (_bind$31.$tag === 1) {
            const _ok = _bind$31;
            _tmp$43 = _ok._0;
          } else {
            return _bind$31;
          }
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(new _M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4Some(_tmp$43));
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__7(undefined, bindings$8, v_frontend_root$6, v_asset_root$4, v_dist_root$8, v_staging_root$8, v_copy_required_file$5, v_write_asset_manifest$6, v_relative_path$2, _$4, _bind$28, _bind$27, _cont$8, _err_cont$8);
          continue _L;
        }
      }
      case 9: {
        const _State_9 = _state$2;
        const _err_cont$9 = _State_9._13;
        const _cont$9 = _State_9._12;
        const _bind$30 = _State_9._11;
        const _bind$31 = _State_9._10;
        const _$5 = _State_9._9;
        const v_relative_path$3 = _State_9._8;
        const v_write_asset_manifest$7 = _State_9._7;
        const v_copy_required_file$6 = _State_9._6;
        const v_staging_root$9 = _State_9._5;
        const v_dist_root$9 = _State_9._4;
        const v_asset_root$5 = _State_9._3;
        const v_frontend_root$7 = _State_9._2;
        const bindings$9 = _State_9._1;
        const _cont_param$2 = _State_9._0;
        const _tmp$41 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$9, "readFile");
        const _bind$32 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$9, "resolveRuntimeAssetPath"), [v_asset_root$5.val, v_relative_path$3]);
        let _tmp$42;
        if (_bind$32.$tag === 1) {
          const _ok = _bind$32;
          _tmp$42 = _ok._0;
        } else {
          return _bind$32;
        }
        const _bind$33 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$41, [_tmp$42]);
        let _tmp$43;
        if (_bind$33.$tag === 1) {
          const _ok = _bind$33;
          _tmp$43 = _ok._0;
        } else {
          return _bind$33;
        }
        const _bind$34 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$43, (_cont_param$3) => {
          let _err;
          _L$2: {
            const _bind$35 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__8(_cont_param$3, bindings$9, v_frontend_root$7, v_asset_root$5, v_dist_root$9, v_staging_root$9, v_copy_required_file$6, v_write_asset_manifest$7, v_relative_path$3, _cont_param$2, _$5, _bind$31, _bind$30, _cont$9, _err_cont$9));
            let _tmp$44;
            if (_bind$35.$tag === 1) {
              const _ok = _bind$35;
              _tmp$44 = _ok._0;
            } else {
              const _err$2 = _bind$35;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$45 = _tmp$44;
            if (_tmp$45.$tag === 1) {
              const _Some = _tmp$45;
              const _payload = _Some._0;
              _cont$9(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$9(_err);
        }, _err_cont$9);
        let _tmp$44;
        if (_bind$34.$tag === 1) {
          const _ok = _bind$34;
          _tmp$44 = _ok._0;
        } else {
          return _bind$34;
        }
        const _tmp$45 = _tmp$44;
        if (_tmp$45.$tag === 1) {
          const _Some = _tmp$45;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4828State__8(_payload, bindings$9, v_frontend_root$7, v_asset_root$5, v_dist_root$9, v_staging_root$9, v_copy_required_file$6, v_write_asset_manifest$7, v_relative_path$3, _cont_param$2, _$5, _bind$31, _bind$30, _cont$9, _err_cont$9);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 10: {
        const _State_10 = _state$2;
        const _err_cont$10 = _State_10._9;
        const _cont$10 = _State_10._8;
        const v_write_asset_manifest$8 = _State_10._7;
        const v_copy_required_file$7 = _State_10._6;
        const v_staging_root$10 = _State_10._5;
        const v_dist_root$10 = _State_10._4;
        const v_asset_root$6 = _State_10._3;
        const v_frontend_root$8 = _State_10._2;
        const bindings$10 = _State_10._1;
        const _cont_param$3 = _State_10._0;
        const _bind$35 = _M0FP36vectie14moontown_2dweb6bridge7entries(_cont_param$3);
        const _bind$36 = _bind$35.len;
        const _bind$37 = _bind$35.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829_2afor__5(0, bindings$10, v_frontend_root$8, v_asset_root$6, v_dist_root$10, v_staging_root$10, v_copy_required_file$7, v_write_asset_manifest$8, _bind$36, _bind$37, _cont$10, _err_cont$10);
        continue _L;
      }
      case 11: {
        const _State_11 = _state$2;
        const _err_cont$11 = _State_11._9;
        const _cont$11 = _State_11._8;
        const v_write_asset_manifest$9 = _State_11._7;
        const v_copy_required_file$8 = _State_11._6;
        const v_staging_root$11 = _State_11._5;
        const v_dist_root$11 = _State_11._4;
        const v_asset_root$7 = _State_11._3;
        const v_frontend_root$9 = _State_11._2;
        const bindings$11 = _State_11._1;
        const _bind$38 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$11, "runtimeAssetPaths"), [v_asset_root$7.val]);
        let _tmp$46;
        if (_bind$38.$tag === 1) {
          const _ok = _bind$38;
          _tmp$46 = _ok._0;
        } else {
          return _bind$38;
        }
        const _bind$39 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$46, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$40 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__10(_cont_param$4, bindings$11, v_frontend_root$9, v_asset_root$7, v_dist_root$11, v_staging_root$11, v_copy_required_file$8, v_write_asset_manifest$9, _cont$11, _err_cont$11));
            let _tmp$47;
            if (_bind$40.$tag === 1) {
              const _ok = _bind$40;
              _tmp$47 = _ok._0;
            } else {
              const _err$2 = _bind$40;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$48 = _tmp$47;
            if (_tmp$48.$tag === 1) {
              const _Some = _tmp$48;
              const _payload = _Some._0;
              _cont$11(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$11(_err);
        }, _err_cont$11);
        let _tmp$47;
        if (_bind$39.$tag === 1) {
          const _ok = _bind$39;
          _tmp$47 = _ok._0;
        } else {
          return _bind$39;
        }
        const _tmp$48 = _tmp$47;
        if (_tmp$48.$tag === 1) {
          const _Some = _tmp$48;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__10(_payload, bindings$11, v_frontend_root$9, v_asset_root$7, v_dist_root$11, v_staging_root$11, v_copy_required_file$8, v_write_asset_manifest$9, _cont$11, _err_cont$11);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 12: {
        const _State_12 = _state$2;
        const _err_cont$12 = _State_12._10;
        const _cont$12 = _State_12._9;
        const v_write_asset_manifest$10 = _State_12._8;
        const v_copy_required_file$9 = _State_12._7;
        const v_compiled_main_path = _State_12._6;
        const v_staging_root$12 = _State_12._5;
        const v_dist_root$12 = _State_12._4;
        const v_asset_root$8 = _State_12._3;
        const v_frontend_root$10 = _State_12._2;
        const bindings$12 = _State_12._1;
        const _tmp$49 = v_copy_required_file$9.val;
        const _tmp$50 = v_compiled_main_path.val;
        const _p$14 = "main.js";
        const _bind$40 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$49, [_tmp$50, _p$14]);
        let _tmp$51;
        if (_bind$40.$tag === 1) {
          const _ok = _bind$40;
          _tmp$51 = _ok._0;
        } else {
          return _bind$40;
        }
        const _bind$41 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$51, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$42 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__11(_cont_param$4, bindings$12, v_frontend_root$10, v_asset_root$8, v_dist_root$12, v_staging_root$12, v_copy_required_file$9, v_write_asset_manifest$10, _cont$12, _err_cont$12));
            let _tmp$52;
            if (_bind$42.$tag === 1) {
              const _ok = _bind$42;
              _tmp$52 = _ok._0;
            } else {
              const _err$2 = _bind$42;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$53 = _tmp$52;
            if (_tmp$53.$tag === 1) {
              const _Some = _tmp$53;
              const _payload = _Some._0;
              _cont$12(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$12(_err);
        }, _err_cont$12);
        let _tmp$52;
        if (_bind$41.$tag === 1) {
          const _ok = _bind$41;
          _tmp$52 = _ok._0;
        } else {
          return _bind$41;
        }
        const _tmp$53 = _tmp$52;
        if (_tmp$53.$tag === 1) {
          const _Some = _tmp$53;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__11(_payload, bindings$12, v_frontend_root$10, v_asset_root$8, v_dist_root$12, v_staging_root$12, v_copy_required_file$9, v_write_asset_manifest$10, _cont$12, _err_cont$12);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 13: {
        const _State_13 = _state$2;
        const _err_cont$13 = _State_13._10;
        const _cont$13 = _State_13._9;
        const v_write_asset_manifest$11 = _State_13._8;
        const v_copy_required_file$10 = _State_13._7;
        const v_compiled_main_path$2 = _State_13._6;
        const v_staging_root$13 = _State_13._5;
        const v_dist_root$13 = _State_13._4;
        const v_asset_root$9 = _State_13._3;
        const v_frontend_root$11 = _State_13._2;
        const bindings$13 = _State_13._1;
        const _tmp$54 = v_copy_required_file$10.val;
        const _tmp$55 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings$13, "path");
        const _tmp$56 = v_frontend_root$11.val;
        const _p$15 = "../coffee-display/display-awards.js";
        const _bind$42 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$55, "join", [_tmp$56, _p$15]);
        let _tmp$57;
        if (_bind$42.$tag === 1) {
          const _ok = _bind$42;
          _tmp$57 = _ok._0;
        } else {
          return _bind$42;
        }
        const _tmp$58 = _tmp$57;
        const _p$16 = "coffee-archive.js";
        const _bind$43 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$54, [_tmp$58, _p$16]);
        let _tmp$59;
        if (_bind$43.$tag === 1) {
          const _ok = _bind$43;
          _tmp$59 = _ok._0;
        } else {
          return _bind$43;
        }
        const _bind$44 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$59, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$45 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__12(_cont_param$4, bindings$13, v_frontend_root$11, v_asset_root$9, v_dist_root$13, v_staging_root$13, v_compiled_main_path$2, v_copy_required_file$10, v_write_asset_manifest$11, _cont$13, _err_cont$13));
            let _tmp$60;
            if (_bind$45.$tag === 1) {
              const _ok = _bind$45;
              _tmp$60 = _ok._0;
            } else {
              const _err$2 = _bind$45;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$61 = _tmp$60;
            if (_tmp$61.$tag === 1) {
              const _Some = _tmp$61;
              const _payload = _Some._0;
              _cont$13(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$13(_err);
        }, _err_cont$13);
        let _tmp$60;
        if (_bind$44.$tag === 1) {
          const _ok = _bind$44;
          _tmp$60 = _ok._0;
        } else {
          return _bind$44;
        }
        const _tmp$61 = _tmp$60;
        if (_tmp$61.$tag === 1) {
          const _Some = _tmp$61;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__12(_payload, bindings$13, v_frontend_root$11, v_asset_root$9, v_dist_root$13, v_staging_root$13, v_compiled_main_path$2, v_copy_required_file$10, v_write_asset_manifest$11, _cont$13, _err_cont$13);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
      case 14: {
        const _$42$for_14 = _state$2;
        const _err_cont$14 = _$42$for_14._12;
        const _cont$14 = _$42$for_14._11;
        const _bind$45 = _$42$for_14._10;
        const _bind$46 = _$42$for_14._9;
        const v_write_asset_manifest$12 = _$42$for_14._8;
        const v_copy_required_file$11 = _$42$for_14._7;
        const v_compiled_main_path$3 = _$42$for_14._6;
        const v_staging_root$14 = _$42$for_14._5;
        const v_dist_root$14 = _$42$for_14._4;
        const v_asset_root$10 = _$42$for_14._3;
        const v_frontend_root$12 = _$42$for_14._2;
        const bindings$14 = _$42$for_14._1;
        const _$6 = _$42$for_14._0;
        if (_$6 < _bind$46) {
          const item_3315 = _bind$45[_$6];
          const _tmp$62 = v_copy_required_file$11.val;
          const _bind$47 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$14, "path"), "join", [v_frontend_root$12.val, item_3315]);
          let _tmp$63;
          if (_bind$47.$tag === 1) {
            const _ok = _bind$47;
            _tmp$63 = _ok._0;
          } else {
            return _bind$47;
          }
          const _bind$48 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$62, [_tmp$63, item_3315]);
          let _tmp$64;
          if (_bind$48.$tag === 1) {
            const _ok = _bind$48;
            _tmp$64 = _ok._0;
          } else {
            return _bind$48;
          }
          const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$64, (_cont_param$4) => {
            let _err;
            _L$2: {
              const _bind$50 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__15(_cont_param$4, bindings$14, v_frontend_root$12, v_asset_root$10, v_dist_root$14, v_staging_root$14, v_compiled_main_path$3, v_copy_required_file$11, v_write_asset_manifest$12, _$6, _bind$46, _bind$45, _cont$14, _err_cont$14));
              let _tmp$65;
              if (_bind$50.$tag === 1) {
                const _ok = _bind$50;
                _tmp$65 = _ok._0;
              } else {
                const _err$2 = _bind$50;
                _err = _err$2._0;
                break _L$2;
              }
              const _tmp$66 = _tmp$65;
              if (_tmp$66.$tag === 1) {
                const _Some = _tmp$66;
                const _payload = _Some._0;
                _cont$14(_payload);
                return;
              } else {
                return;
              }
            }
            _err_cont$14(_err);
          }, _err_cont$14);
          let _tmp$65;
          if (_bind$49.$tag === 1) {
            const _ok = _bind$49;
            _tmp$65 = _ok._0;
          } else {
            return _bind$49;
          }
          const _tmp$66 = _tmp$65;
          if (_tmp$66.$tag === 1) {
            const _Some = _tmp$66;
            const _payload = _Some._0;
            _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__15(_payload, bindings$14, v_frontend_root$12, v_asset_root$10, v_dist_root$14, v_staging_root$14, v_compiled_main_path$3, v_copy_required_file$11, v_write_asset_manifest$12, _$6, _bind$46, _bind$45, _cont$14, _err_cont$14);
            continue _L;
          } else {
            return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
          }
        } else {
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__13(undefined, bindings$14, v_frontend_root$12, v_asset_root$10, v_dist_root$14, v_staging_root$14, v_compiled_main_path$3, v_copy_required_file$11, v_write_asset_manifest$12, _cont$14, _err_cont$14);
          continue _L;
        }
      }
      case 15: {
        const _State_15 = _state$2;
        const _err_cont$15 = _State_15._13;
        const _cont$15 = _State_15._12;
        const _bind$47 = _State_15._11;
        const _bind$48 = _State_15._10;
        const _$7 = _State_15._9;
        const v_write_asset_manifest$13 = _State_15._8;
        const v_copy_required_file$12 = _State_15._7;
        const v_compiled_main_path$4 = _State_15._6;
        const v_staging_root$15 = _State_15._5;
        const v_dist_root$15 = _State_15._4;
        const v_asset_root$11 = _State_15._3;
        const v_frontend_root$13 = _State_15._2;
        const bindings$15 = _State_15._1;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS48210_2afor__14(_$7 + 1 | 0, bindings$15, v_frontend_root$13, v_asset_root$11, v_dist_root$15, v_staging_root$15, v_compiled_main_path$4, v_copy_required_file$12, v_write_asset_manifest$13, _bind$48, _bind$47, _cont$15, _err_cont$15);
        continue _L;
      }
      case 16: {
        const _State_16 = _state$2;
        const _err_cont$16 = _State_16._11;
        const _cont$16 = _State_16._10;
        const v_write_asset_manifest$14 = _State_16._9;
        const v_copy_required_file$13 = _State_16._8;
        const v__b_r_o_w_s_e_r__f_i_l_e_s = _State_16._7;
        const v_compiled_main_path$5 = _State_16._6;
        const v_staging_root$16 = _State_16._5;
        const v_dist_root$16 = _State_16._4;
        const v_asset_root$12 = _State_16._3;
        const v_frontend_root$14 = _State_16._2;
        const bindings$16 = _State_16._1;
        const _bind$49 = _M0FP36vectie14moontown_2dweb6bridge7entries(v__b_r_o_w_s_e_r__f_i_l_e_s.val);
        const _bind$50 = _bind$49.len;
        const _bind$51 = _bind$49.buf;
        _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS48210_2afor__14(0, bindings$16, v_frontend_root$14, v_asset_root$12, v_dist_root$16, v_staging_root$16, v_compiled_main_path$5, v_copy_required_file$13, v_write_asset_manifest$14, _bind$50, _bind$51, _cont$16, _err_cont$16);
        continue _L;
      }
      default: {
        const _State_17 = _state$2;
        const _err_cont$17 = _State_17._11;
        const _cont$17 = _State_17._10;
        const v_write_asset_manifest$15 = _State_17._9;
        const v_copy_required_file$14 = _State_17._8;
        const v__b_r_o_w_s_e_r__f_i_l_e_s$2 = _State_17._7;
        const v_compiled_main_path$6 = _State_17._6;
        const v_staging_root$17 = _State_17._5;
        const v_dist_root$17 = _State_17._4;
        const v_asset_root$13 = _State_17._3;
        const v_frontend_root$15 = _State_17._2;
        const bindings$17 = _State_17._1;
        const _bind$52 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings$17, "mkdir"), [v_staging_root$17.val, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }], 1))]);
        let _tmp$62;
        if (_bind$52.$tag === 1) {
          const _ok = _bind$52;
          _tmp$62 = _ok._0;
        } else {
          return _bind$52;
        }
        const _bind$53 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$62, (_cont_param$4) => {
          let _err;
          _L$2: {
            const _bind$54 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__16(_cont_param$4, bindings$17, v_frontend_root$15, v_asset_root$13, v_dist_root$17, v_staging_root$17, v_compiled_main_path$6, v__b_r_o_w_s_e_r__f_i_l_e_s$2, v_copy_required_file$14, v_write_asset_manifest$15, _cont$17, _err_cont$17));
            let _tmp$63;
            if (_bind$54.$tag === 1) {
              const _ok = _bind$54;
              _tmp$63 = _ok._0;
            } else {
              const _err$2 = _bind$54;
              _err = _err$2._0;
              break _L$2;
            }
            const _tmp$64 = _tmp$63;
            if (_tmp$64.$tag === 1) {
              const _Some = _tmp$64;
              const _payload = _Some._0;
              _cont$17(_payload);
              return;
            } else {
              return;
            }
          }
          _err_cont$17(_err);
        }, _err_cont$17);
        let _tmp$63;
        if (_bind$53.$tag === 1) {
          const _ok = _bind$53;
          _tmp$63 = _ok._0;
        } else {
          return _bind$53;
        }
        const _tmp$64 = _tmp$63;
        if (_tmp$64.$tag === 1) {
          const _Some = _tmp$64;
          const _payload = _Some._0;
          _tmp$2 = new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__16(_payload, bindings$17, v_frontend_root$15, v_asset_root$13, v_dist_root$17, v_staging_root$17, v_compiled_main_path$6, v__b_r_o_w_s_e_r__f_i_l_e_s$2, v_copy_required_file$14, v_write_asset_manifest$15, _cont$17, _err_cont$17);
          continue _L;
        } else {
          return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
        }
      }
    }
  }
}
function _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initialize(bindings) {
  return _M0FP36vectie14moontown_2dweb6bridge7promise((_cont, _err_cont) => {
    const v_frontend_root = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_asset_root = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_dist_root = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_staging_root = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_compiled_main_path = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v__b_r_o_w_s_e_r__f_i_l_e_s = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_copy_required_file = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_files_under = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_file_digest = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_write_asset_manifest = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_assemble = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const v_files = _M0MPC13ref3Ref3RefGRP319moonbit_2dcommunity7rabbita2js5ValueE(_M0FP36vectie14moontown_2dweb6bridge7missing);
    const _p = (v_source_path, v_relative_path) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "stat"), [v_source_path]);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__8(_cont_param, bindings, v_staging_root, v_source_path, v_relative_path, _cont$2, _err_cont$2));
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS926(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1128State__8(_payload, bindings, v_staging_root, v_source_path, v_relative_path, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_copy_required_file.val = _p;
    const _p$2 = (v_root, arg_1) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const v_relative_directory = _M0FP36vectie14moontown_2dweb6bridge9defaulted(arg_1, () => {
        const _p$3 = "";
        return _p$3;
      });
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readdir");
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path"), "join", [v_root, v_relative_directory]);
      let _tmp$3;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$3 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_tmp$3, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "withFileTypes", _1: true }], 1))]);
      let _tmp$4;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$4 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$4, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS927(_cont$2, new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__4(_cont_param, bindings, v_files_under, v_root, v_relative_directory, _err_cont$2));
          let _tmp$5;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$5 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$6 = _tmp$5;
          if (_tmp$6.$tag === 1) {
            const _Some = _tmp$6;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$5;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$5 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$6 = _tmp$5;
      if (_tmp$6.$tag === 1) {
        const _Some = _tmp$6;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS927(_cont$2, new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2218State__4(_payload, bindings, v_files_under, v_root, v_relative_directory, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_files_under.val = _p$2;
    const _p$3 = (v_file_path) => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "createHash");
      const _p$4 = "sha256";
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$2, [_p$4]);
      let _arg;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _arg = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile"), [v_file_path]);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$3, (_cont_param) => {
        let _err;
        _L: {
          const _bind$6 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2838State__0(_cont_param, _arg));
          let _tmp$4;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$4 = _ok._0;
          } else {
            const _err$2 = _bind$6;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$5 = _tmp$4;
          if (_tmp$5.$tag === 1) {
            const _Some = _tmp$5;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$4;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$4 = _ok._0;
      } else {
        return _bind$5;
      }
      const _tmp$5 = _tmp$4;
      if (_tmp$5.$tag === 1) {
        const _Some = _tmp$5;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS928(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2838State__0(_payload, _arg));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_file_digest.val = _p$3;
    const _p$4 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(v_files_under.val, [v_staging_root.val]);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2999State__10(_cont_param, bindings, v_staging_root, v_file_digest, _cont$2, _err_cont$2));
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS929(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS2999State__10(_payload, bindings, v_staging_root, v_file_digest, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_write_asset_manifest.val = _p$4;
    const _p$5 = () => _M0FP36vectie14moontown_2dweb6bridge7promise((_cont$2, _err_cont$2) => {
      const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "rm"), [v_staging_root.val, _M0FP36vectie14moontown_2dweb6bridge6object(new _M0TPB5ArrayGUsRP319moonbit_2dcommunity7rabbita2js5ValueEE([{ _0: "recursive", _1: true }, { _0: "force", _1: true }], 2))]);
      let _tmp$2;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp$2 = _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$2, (_cont_param) => {
        let _err;
        _L: {
          const _bind$5 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__17(_cont_param, bindings, v_frontend_root, v_asset_root, v_dist_root, v_staging_root, v_compiled_main_path, v__b_r_o_w_s_e_r__f_i_l_e_s, v_copy_required_file, v_write_asset_manifest, _cont$2, _err_cont$2));
          let _tmp$3;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$3 = _ok._0;
          } else {
            const _err$2 = _bind$5;
            _err = _err$2._0;
            break _L;
          }
          const _tmp$4 = _tmp$3;
          if (_tmp$4.$tag === 1) {
            const _Some = _tmp$4;
            const _payload = _Some._0;
            _cont$2(_payload);
            return;
          } else {
            return;
          }
        }
        _err_cont$2(_err);
      }, _err_cont$2);
      let _tmp$3;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _tmp$3 = _ok._0;
      } else {
        return _bind$4;
      }
      const _tmp$4 = _tmp$3;
      if (_tmp$4.$tag === 1) {
        const _Some = _tmp$4;
        const _payload = _Some._0;
        return _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS930(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS4829State__17(_payload, bindings, v_frontend_root, v_asset_root, v_dist_root, v_staging_root, v_compiled_main_path, v__b_r_o_w_s_e_r__f_i_l_e_s, v_copy_required_file, v_write_asset_manifest, _cont$2, _err_cont$2));
      } else {
        return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
      }
    });
    v_assemble.val = _p$5;
    const _tmp$2 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
    const _tmp$3 = _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "dirname");
    const _p$6 = "..";
    const _bind$3 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$2, "resolve", [_tmp$3, _p$6]);
    let _tmp$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$4 = _ok._0;
    } else {
      return _bind$3;
    }
    v_frontend_root.val = _tmp$4;
    const _tmp$5 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
    const _tmp$6 = v_frontend_root.val;
    const _p$7 = "../assets";
    const _bind$4 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$5, "resolve", [_tmp$6, _p$7]);
    let _tmp$7;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$7 = _ok._0;
    } else {
      return _bind$4;
    }
    v_asset_root.val = _tmp$7;
    const _tmp$8 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
    const _tmp$9 = v_frontend_root.val;
    const _p$8 = "dist";
    const _bind$5 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$8, "join", [_tmp$9, _p$8]);
    let _tmp$10;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      _tmp$10 = _ok._0;
    } else {
      return _bind$5;
    }
    v_dist_root.val = _tmp$10;
    const _tmp$11 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
    const _tmp$12 = v_frontend_root.val;
    const _p$9 = ".dist-next";
    const _bind$6 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$11, "join", [_tmp$12, _p$9]);
    let _tmp$13;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$13 = _ok._0;
    } else {
      return _bind$6;
    }
    v_staging_root.val = _tmp$13;
    const _tmp$14 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "path");
    const _tmp$15 = v_frontend_root.val;
    const _p$10 = "_build/js/release/build/vectie/moontown-rabbita/main/main.js";
    const _bind$7 = _M0FP36vectie14moontown_2dweb6bridge13checked__call(_tmp$14, "join", [_tmp$15, _p$10]);
    let _tmp$16;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$16 = _ok._0;
    } else {
      return _bind$7;
    }
    v_compiled_main_path.val = _tmp$16;
    const _arg = _M0FP36vectie14moontown_2dweb6bridge6global("JSON");
    const _tmp$17 = _M0FP36vectie14moontown_2dweb6bridge3get(bindings, "readFile");
    const _tmp$18 = _M0FP36vectie14moontown_2dweb6bridge6global("URL");
    const _p$11 = "./assemble-production-files.json";
    const _bind$8 = _M0FP36vectie14moontown_2dweb6bridge18checked__construct(_tmp$18, [_p$11, _M0FP36vectie14moontown_2dweb6bridge3get(_M0FP36vectie14moontown_2dweb6bridge3get(bindings, "meta"), "url")]);
    let _tmp$19;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$19 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$20 = _tmp$19;
    const _p$12 = "utf8";
    const _bind$9 = _M0FP36vectie14moontown_2dweb6bridge15checked__invoke(_tmp$17, [_tmp$20, _p$12]);
    let _tmp$21;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$21 = _ok._0;
    } else {
      return _bind$9;
    }
    const _bind$10 = _M0FP36vectie14moontown_2dweb6bridge7resolve(_tmp$21, (_cont_param) => {
      let _err;
      _L: {
        const _bind$11 = _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__2(_cont_param, v_dist_root, v__b_r_o_w_s_e_r__f_i_l_e_s, v_files_under, v_assemble, v_files, _cont, _err_cont, _arg));
        let _tmp$22;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$22 = _ok._0;
        } else {
          const _err$2 = _bind$11;
          _err = _err$2._0;
          break _L;
        }
        const _tmp$23 = _tmp$22;
        if (_tmp$23.$tag === 1) {
          const _Some = _tmp$23;
          const _payload = _Some._0;
          _cont(_payload);
          return;
        } else {
          return;
        }
      }
      _err_cont(_err);
    }, _err_cont);
    let _tmp$22;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$22 = _ok._0;
    } else {
      return _bind$10;
    }
    const _tmp$23 = _tmp$22;
    if (_tmp$23.$tag === 1) {
      const _Some = _tmp$23;
      const _payload = _Some._0;
      return _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initializeN16_2aasync__driverS925(new _M0DTP36vectie14moontown_2dweb32assemble__production__build__mjs74_24vectie_2fmoontown_2dweb_2fassemble__production__build__mjs_2einitializeL5StateS1088State__2(_payload, v_dist_root, v__b_r_o_w_s_e_r__f_i_l_e_s, v_files_under, v_assemble, v_files, _cont, _err_cont, _arg));
    } else {
      return new _M0DTPC16result6ResultGORP319moonbit_2dcommunity7rabbita2js5ValueRPC15error5ErrorE2Ok(_M0DTPC16option6OptionGRP319moonbit_2dcommunity7rabbita2js5ValueE4None__);
    }
  });
}

await _M0FP36vectie14moontown_2dweb32assemble__production__build__mjs10initialize({meta: import.meta, "gzipAsync": townImport0["gzipAsync"], "zlib": townImport1, "compact": townImport2["compact"], "transformSync": townImport3["transformSync"], "createHash": townImport4["createHash"], "reviewedTour": townImport5["reviewedTour"], "copyFile": townImport6["copyFile"], "mkdir": townImport6["mkdir"], "readFile": townImport6["readFile"], "readdir": townImport6["readdir"], "rename": townImport6["rename"], "rm": townImport6["rm"], "stat": townImport6["stat"], "writeFile": townImport6["writeFile"], "path": townImport7["default"], "execFileSync": townImport8["execFileSync"], "KNOWLEDGE_DOMAIN_CATALOG_SOURCE": townImport9["KNOWLEDGE_DOMAIN_CATALOG_SOURCE"], "KNOWLEDGE_DOMAIN_CATALOG_TARGET": townImport9["KNOWLEDGE_DOMAIN_CATALOG_TARGET"], "resolveRuntimeAssetPath": townImport9["resolveRuntimeAssetPath"], "runtimeAssetPaths": townImport9["runtimeAssetPaths"]});
